(function () {
  const FB = (window.FB = window.FB || {});

  class CryoAudio {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.droneGain = null;
      this.muted = false;
      this.unlocked = false;
    }

    unlock() {
      if (this.unlocked) {
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      try {
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.42;
        this.master.connect(this.ctx.destination);
        this.startDrone();
        this.unlocked = true;
      } catch (e) {
        // Audio unavailable
      }
    }

    toggleMute() {
      this.muted = !this.muted;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.42, this.ctx.currentTime, 0.05);
      }
      return this.muted;
    }

    startDrone() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const gain = this.ctx.createGain();
      gain.gain.value = 0.08;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 260;

      const osc1 = this.ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.value = 55; // A1
      const osc2 = this.ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.value = 82.41; // E2
      const osc3 = this.ctx.createOscillator();
      osc3.type = "sine";
      osc3.frequency.value = 110.25; // slight shimmer

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 70;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      osc1.connect(filter);
      osc2.connect(filter);
      osc3.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);

      osc1.start(now);
      osc2.start(now);
      osc3.start(now);
      lfo.start(now);
      this.droneGain = gain;
    }

    _pluckVoice(freq, dur, vol, delay = 0) {
      if (!this.ctx || this.muted) return;
      const clamped = Math.max(90, Math.min(1800, freq));
      const now = this.ctx.currentTime + delay;

      const out = this.ctx.createGain();
      out.gain.setValueAtTime(0.0001, now);
      out.gain.exponentialRampToValueAtTime(vol, now + 0.012);
      out.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(clamped * 5.2, now);
      filter.frequency.exponentialRampToValueAtTime(clamped * 1.4, now + dur * 0.85);
      filter.Q.value = 3.2;

      const o1 = this.ctx.createOscillator();
      o1.type = "triangle";
      o1.frequency.setValueAtTime(clamped, now);

      const o2 = this.ctx.createOscillator();
      o2.type = "sawtooth";
      o2.frequency.setValueAtTime(clamped, now);
      const o2g = this.ctx.createGain();
      o2g.gain.value = 0.22;

      const o3 = this.ctx.createOscillator();
      o3.type = "sine";
      o3.frequency.setValueAtTime(clamped * 2, now);
      const o3g = this.ctx.createGain();
      o3g.gain.value = 0.16;

      o1.connect(filter);
      o2.connect(o2g);
      o2g.connect(filter);
      o3.connect(o3g);
      o3g.connect(filter);
      filter.connect(out);
      out.connect(this.master);

      o1.start(now);
      o2.start(now);
      o3.start(now);
      o1.stop(now + dur + 0.05);
      o2.stop(now + dur + 0.05);
      o3.stop(now + dur + 0.05);
    }

    pluckMonochord(baseFreq, ratio, matched = false) {
      this.unlock();
      if (!this.ctx || this.muted) return;
      const r = Math.max(0.08, Math.min(0.92, ratio));
      const f1 = baseFreq / r;
      const f2 = baseFreq / (1 - r);
      this._pluckVoice(f1, matched ? 1.85 : 1.15, matched ? 0.28 : 0.22, 0);
      this._pluckVoice(f2, matched ? 1.85 : 1.15, matched ? 0.24 : 0.18, 0.045);
      if (matched) {
        this._pluckVoice(baseFreq * 2, 2.2, 0.14, 0.11);
      }
    }

    phaseShift(phase) {
      this.unlock();
      if (!this.ctx || this.muted) return;
      if (phase === "red") {
        this._pluckVoice(220, 0.9, 0.18, 0);
        this._pluckVoice(330, 1.1, 0.18, 0.07);
      } else if (phase === "amber") {
        this._pluckVoice(293.66, 0.75, 0.2, 0);
        this._pluckVoice(392.0, 0.85, 0.18, 0.06);
      } else {
        this._pluckVoice(329.63, 0.95, 0.18, 0);
        this._pluckVoice(493.88, 1.25, 0.18, 0.06);
        this.noiseBurst(0.28, 1400, 0.08);
      }
    }

    noiseBurst(dur, cutoff, vol) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const len = Math.floor(this.ctx.sampleRate * dur);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = cutoff;
      filter.Q.value = 1.6;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(filter);
      filter.connect(g);
      g.connect(this.master);
      src.start(now);
    }

    jump() {
      this.unlock();
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(160, now);
      o.frequency.exponentialRampToValueAtTime(360, now + 0.12);
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      o.connect(g);
      g.connect(this.master);
      o.start(now);
      o.stop(now + 0.18);
    }

    land(intensity = 0.5) {
      if (!this.ctx || this.muted) return;
      this.noiseBurst(0.08, 420 + intensity * 300, Math.min(0.14, 0.05 + intensity * 0.08));
    }

    step() {
      if (!this.ctx || this.muted) return;
      this.noiseBurst(0.032, 1800 + Math.random() * 500, 0.025);
    }

    switchFlip() {
      this.unlock();
      if (!this.ctx || this.muted) return;
      this._pluckVoice(520, 0.16, 0.16, 0);
      this._pluckVoice(780, 0.24, 0.11, 0.04);
    }

    iceCrack() {
      if (!this.ctx || this.muted) return;
      this.noiseBurst(0.14, 2900, 0.12);
      this._pluckVoice(980, 0.08, 0.06, 0.01);
    }

    iceShatter() {
      if (!this.ctx || this.muted) return;
      this.noiseBurst(0.32, 2400, 0.18);
      this._pluckVoice(1240, 0.16, 0.08, 0);
      this._pluckVoice(880, 0.2, 0.07, 0.03);
    }

    checkpoint() {
      this.unlock();
      if (!this.ctx || this.muted) return;
      [392, 493.88, 587.33, 783.99].forEach((f, i) => {
        this._pluckVoice(f, 1.1, 0.13, i * 0.06);
      });
    }

    respawn() {
      if (!this.ctx || this.muted) return;
      this.noiseBurst(0.26, 900, 0.12);
      this._pluckVoice(220, 0.45, 0.12, 0.05);
    }

    doorUnseal() {
      this.unlock();
      if (!this.ctx || this.muted) return;
      this.noiseBurst(0.55, 650, 0.16);
      [220, 277.18, 329.63, 440, 659.25].forEach((f, i) => {
        this._pluckVoice(f, 1.8, 0.15, i * 0.09);
      });
    }

    tunerOpen() {
      this.unlock();
      if (!this.ctx || this.muted) return;
      this._pluckVoice(523.25, 0.45, 0.11, 0);
      this._pluckVoice(659.25, 0.55, 0.10, 0.05);
      this._pluckVoice(783.99, 0.70, 0.08, 0.10);
    }

    bellowsExhale() {
      if (!this.ctx || this.muted) return;
      this.noiseBurst(0.45, 1100, 0.09);
    }

    harmonicCombo(step = 0) {
      this.unlock();
      if (!this.ctx || this.muted) return;
      const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 659.25];
      const f = scale[Math.min(scale.length - 1, Math.max(0, step))];
      this._pluckVoice(f, 1.2, 0.18, 0);
      this._pluckVoice(f * 1.5, 1.4, 0.12, 0.05);
    }

    uiClick() {
      this.unlock();
      if (!this.ctx || this.muted) return;
      this._pluckVoice(660, 0.09, 0.07, 0);
    }

    finaleFanfare() {
      this.unlock();
      if (!this.ctx || this.muted) return;
      this.noiseBurst(0.7, 900, 0.14);
      [196, 246.94, 293.66, 392, 493.88, 587.33, 783.99].forEach((f, i) => {
        this._pluckVoice(f, 2.4, 0.15, i * 0.11);
      });
    }
  }

  FB.audio = new CryoAudio();
})();
