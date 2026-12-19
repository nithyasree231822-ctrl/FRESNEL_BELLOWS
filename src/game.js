(function () {
  const FB = (window.FB = window.FB || {});

  const STORAGE_KEY = "fresnel_bellows_save_v1";

  // Shared phase rule helpers used by renderer and physics
  FB.isBarrierOpen = function (b, state) {
    if (b.phase === "red") {
      return b.link ? !!state.lockedTargets[b.link] : !!state.redActive;
    }
    if (b.phase === "amber") {
      return state.amberSet !== b.group;
    }
    if (b.phase === "cyan") {
      return b.openWhenCyanHigh ? !!state.cyanHigh : !state.cyanHigh;
    }
    return false;
  };

  FB.isSealLit = function (phase, state) {
    const hasLocked = (state.level.monochords || []).some((mc) =>
      mc.targets.some((tg) => tg.phase === phase && state.lockedTargets[tg.id])
    );
    if (phase === "red") return hasLocked || !!state.redActive;
    if (phase === "amber") return hasLocked || state.amberSet === 2;
    if (phase === "cyan") return hasLocked || !!state.cyanHigh;
    return false;
  };

  FB.areExitSealsSatisfied = function (state) {
    return (state.level.sealsRequired || []).every((ph) => FB.isSealLit(ph, state));
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function aabb(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function approxRatioString(r) {
    let bestA = 1,
      bestB = 1,
      bestErr = 99;
    for (let den = 2; den <= 12; den++) {
      for (let num = 1; num < den; num++) {
        const val = num / den;
        const err = Math.abs(val - r);
        if (err < bestErr) {
          bestErr = err;
          bestA = num;
          bestB = den - num;
        }
      }
    }
    const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
    const g = gcd(bestA, bestB);
    return `${bestA / g} : ${bestB / g}`;
  }

  function formatTime(sec) {
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  // DOM refs
  const dom = {
    canvas: document.getElementById("game-canvas"),
    monoCanvas: document.getElementById("mono-canvas"),
    hud: document.getElementById("hud"),
    hudCode: document.getElementById("hud-level-code"),
    hudName: document.getElementById("hud-level-name"),
    pillRed: document.getElementById("pill-red"),
    pillAmber: document.getElementById("pill-amber"),
    pillCyan: document.getElementById("pill-cyan"),
    stateRed: document.getElementById("state-red"),
    stateAmber: document.getElementById("state-amber"),
    stateCyan: document.getElementById("state-cyan"),
    hudSeals: document.getElementById("hud-seals"),
    objectiveBanner: document.getElementById("objective-banner"),
    objectiveText: document.getElementById("objective-text"),
    interactPrompt: document.getElementById("interact-prompt"),
    promptKey: document.getElementById("prompt-key"),
    promptText: document.getElementById("prompt-text"),
    toast: document.getElementById("toast"),
    controlsBar: document.getElementById("controls-bar"),
    titleOverlay: document.getElementById("title-overlay"),
    levelsOverlay: document.getElementById("levels-overlay"),
    levelsGrid: document.getElementById("levels-grid"),
    levelsProgress: document.getElementById("levels-progress"),
    sectorTabs: document.getElementById("sector-tabs"),
    transitionVeil: document.getElementById("transition-veil"),
    helpOverlay: document.getElementById("help-overlay"),
    clearOverlay: document.getElementById("clear-overlay"),
    clearEyebrow: document.getElementById("clear-eyebrow"),
    clearTitle: document.getElementById("clear-title"),
    clearTime: document.getElementById("clear-time"),
    clearPlucks: document.getElementById("clear-plucks"),
    clearDeaths: document.getElementById("clear-deaths"),
    clearNote: document.getElementById("clear-note"),
    btnStart: document.getElementById("btn-start"),
    btnContinue: document.getElementById("btn-continue"),
    btnTitleLevels: document.getElementById("btn-title-levels"),
    btnHelp: document.getElementById("btn-help"),
    btnMute: document.getElementById("btn-mute"),
    btnLevels: document.getElementById("btn-levels"),
    btnReset: document.getElementById("btn-reset"),
    btnLevelsClose: document.getElementById("btn-levels-close"),
    btnHelpClose: document.getElementById("btn-help-close"),
    btnHelpOk: document.getElementById("btn-help-ok"),
    btnNextLevel: document.getElementById("btn-next-level"),
    btnReplayLevel: document.getElementById("btn-replay-level"),
    btnClearLevels: document.getElementById("btn-clear-levels"),
    monoPanel: document.getElementById("monochord-panel"),
    monoTitle: document.getElementById("mono-title"),
    monoTargetChip: document.getElementById("mono-target-chip"),
    monoTargetRatio: document.getElementById("mono-target-ratio"),
    monoCurrentRatio: document.getElementById("mono-current-ratio"),
    monoLengths: document.getElementById("mono-lengths"),
    monoFreq: document.getElementById("mono-freq"),
    monoStatus: document.getElementById("mono-status"),
    monoTargetsRow: document.getElementById("mono-targets-row"),
    monoClose: document.getElementById("mono-close"),
    monoPluck: document.getElementById("mono-pluck"),
    monoNudgeLeft: document.getElementById("mono-nudge-left"),
    monoNudgeRight: document.getElementById("mono-nudge-right"),
  };

  class GameController {
    constructor() {
      this.renderer = new FB.VaultRenderer(dom.canvas, dom.monoCanvas);
      this.keys = new Set();
      this.mode = "title"; // title | play | tune | clear | modal
      this.prevMode = "play";
      this.levelIndex = 0;
      this.save = this.loadSave();
      this.state = null;
      this.toastTimer = 0;
      this.activeMono = null;
      this.activeTarget = null;
      this.draggingMono = false;
      this.lastFrame = performance.now();
      this.stepTimer = 0;
      this.sectorFilter = "all";
      this.comboCount = 0;

      this.renderer.resize();
      this.loadLevel(0, false);
      this.bindEvents();
      this.refreshSaveUI();
      requestAnimationFrame((now) => this.loop(now));
    }

    loadSave() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
      } catch (e) {}
      return { completed: {}, lastLevel: 0 };
    }

    persistSave() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.save));
      } catch (e) {}
    }

    refreshSaveUI() {
      const hasProgress = Object.keys(this.save.completed || {}).length > 0 || (this.save.lastLevel || 0) > 0;
      dom.btnContinue.classList.toggle("hidden", !hasProgress);
    }

    loadLevel(idx, enterPlay = true) {
      this.levelIndex = clamp(idx, 0, FB.LEVELS.length - 1);
      const src = FB.LEVELS[this.levelIndex];
      // Deep clone mutable elements
      const level = {
        ...src,
        movingPlatforms: src.movingPlatforms.map((mp) => ({
          ...mp,
          t: 0,
          dx: 0,
          dy: 0,
        })),
        monochords: src.monochords.map((mc) => ({
          ...mc,
          pluckAmp: 0,
        })),
      };

      const fractureStates = {};
      level.fractures.forEach((fr) => {
        fractureStates[fr.id] = { state: "intact", timer: 0 };
      });

      this.state = {
        level,
        time: 0,
        elapsed: 0,
        plucks: 0,
        deaths: 0,
        redActive: !!level.initialState.redActive,
        amberSet: level.initialState.amberSet || 1,
        cyanHigh: !!level.initialState.cyanHigh,
        lockedTargets: {},
        fractureStates,
        activeCheckpointId: null,
        respawnPos: { ...level.spawn },
        exitAnnounced: false,
        particles: [],
        shockwaves: [],
        floaters: [],
        shake: 0,
        player: {
          x: level.spawn.x,
          y: level.spawn.y,
          w: 26,
          h: 44,
          vx: 0,
          vy: 0,
          facing: 1,
          onGround: false,
          coyote: 0,
          jumpBuf: 0,
          squashX: 1,
          squashY: 1,
          scarf: Array.from({ length: 6 }, (_, i) => ({ x: level.spawn.x - i * 6, y: level.spawn.y + 18 })),
        },
        cam: { x: level.spawn.x + 220, y: level.spawn.y - 70, scale: 1 },
      };

      this.closeTuner(false);
      this.save.lastLevel = this.levelIndex;
      this.persistSave();

      dom.hudCode.textContent = level.code;
      dom.hudName.textContent = level.name;
      dom.objectiveText.textContent = level.hint;
      this.updateHUD();

      if (enterPlay) {
        this.setMode("play");
        if (dom.transitionVeil) {
          dom.transitionVeil.classList.add("show");
          requestAnimationFrame(() => {
            setTimeout(() => dom.transitionVeil.classList.remove("show"), 90);
          });
        }
      }
    }

    setMode(mode) {
      this.mode = mode;
      const inGame = mode === "play" || mode === "tune";
      dom.titleOverlay.classList.toggle("hidden", mode !== "title");
      dom.clearOverlay.classList.toggle("hidden", mode !== "clear");
      dom.hud.classList.toggle("hidden", !inGame && mode !== "clear");
      dom.objectiveBanner.classList.toggle("hidden", mode !== "play");
      dom.controlsBar.classList.toggle("hidden", mode !== "play");
      if (mode !== "play") dom.interactPrompt.classList.add("hidden");
    }

    bindEvents() {
      window.addEventListener("resize", () => this.renderer.resize());

      window.addEventListener("keydown", (e) => {
        const code = e.code;
        if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(code)) {
          e.preventDefault();
        }
        FB.audio.unlock();

        if (code === "KeyM") {
          const muted = FB.audio.toggleMute();
          dom.btnMute.textContent = muted ? "✕" : "♪";
          this.showToast(muted ? "AUDIO MUTED" : "AUDIO ACTIVE");
          return;
        }

        if (code === "KeyH") {
          if (this.mode === "play" || this.mode === "tune") this.openHelp();
          else if (!dom.helpOverlay.classList.contains("hidden")) this.closeHelp();
          return;
        }

        if (code === "Escape") {
          if (!dom.helpOverlay.classList.contains("hidden")) { this.closeHelp(); return; }
          if (!dom.levelsOverlay.classList.contains("hidden")) { this.closeLevels(); return; }
          if (this.mode === "tune") { this.closeTuner(); return; }
        }

        if (this.mode === "tune") {
          if (code === "KeyE") { this.closeTuner(); return; }
          if (code === "KeyF" || code === "Space") { this.pluckActiveMonochord(); return; }
        }

        if (this.mode === "play") {
          if (!this.keys.has(code)) {
            if (code === "Space" || code === "KeyW" || code === "ArrowUp") {
              this.state.player.jumpBuf = 0.14;
            }
            if (code === "KeyE") this.handleInteract();
            if (code === "KeyF") this.handleQuickPluck();
            if (code === "KeyR") {
              this.loadLevel(this.levelIndex, true);
              this.showToast("CHAMBER RESET");
            }
          }
        }

        this.keys.add(code);
      });

      window.addEventListener("keyup", (e) => {
        this.keys.delete(e.code);
        // Variable jump height cut
        if (["Space", "KeyW", "ArrowUp"].includes(e.code) && this.state && this.state.player.vy < -210) {
          this.state.player.vy *= 0.56;
        }
      });

      // Buttons
      dom.btnStart.addEventListener("click", () => {
        FB.audio.unlock();
        this.loadLevel(0, true);
      });
      dom.btnContinue.addEventListener("click", () => {
        FB.audio.unlock();
        this.loadLevel(this.save.lastLevel || 0, true);
      });
      dom.btnTitleLevels.addEventListener("click", () => this.openLevels());
      dom.btnLevels.addEventListener("click", () => { FB.audio.uiClick(); this.openLevels(); });
      dom.btnLevelsClose.addEventListener("click", () => { FB.audio.uiClick(); this.closeLevels(); });
      if (dom.sectorTabs) {
        dom.sectorTabs.addEventListener("click", (e) => {
          const btn = e.target.closest(".sector-tab");
          if (!btn) return;
          FB.audio.uiClick();
          this.sectorFilter = btn.dataset.sector || "all";
          dom.sectorTabs.querySelectorAll(".sector-tab").forEach((el) => {
            el.classList.toggle("active", el === btn);
          });
          this.renderLevelsGrid();
        });
      }
      dom.btnHelp.addEventListener("click", () => this.openHelp());
      dom.btnHelpClose.addEventListener("click", () => this.closeHelp());
      dom.btnHelpOk.addEventListener("click", () => this.closeHelp());
      dom.btnMute.addEventListener("click", () => {
        const muted = FB.audio.toggleMute();
        dom.btnMute.textContent = muted ? "✕" : "♪";
      });
      dom.btnReset.addEventListener("click", () => {
        this.loadLevel(this.levelIndex, true);
        this.showToast("CHAMBER RESET");
      });

      dom.btnNextLevel.addEventListener("click", () => {
        if (this.levelIndex + 1 < FB.LEVELS.length) {
          this.loadLevel(this.levelIndex + 1, true);
        } else {
          this.loadLevel(0, true);
        }
      });
      dom.btnReplayLevel.addEventListener("click", () => this.loadLevel(this.levelIndex, true));
      dom.btnClearLevels.addEventListener("click", () => {
        dom.clearOverlay.classList.add("hidden");
        this.openLevels();
      });

      // Monochord console interactions
      dom.monoClose.addEventListener("click", () => this.closeTuner());
      dom.monoPluck.addEventListener("click", () => this.pluckActiveMonochord());
      dom.monoNudgeLeft.addEventListener("click", () => this.nudgeBridge(-0.02));
      dom.monoNudgeRight.addEventListener("click", () => this.nudgeBridge(0.02));

      const setFromPointer = (ev) => {
        if (!this.activeMono) return;
        const rect = dom.monoCanvas.getBoundingClientRect();
        const scaleX = dom.monoCanvas.width / rect.width;
        const px = (ev.clientX - rect.left) * scaleX;
        const padX = 52;
        const span = dom.monoCanvas.width - padX * 2;
        let pos = clamp((px - padX) / span, 0.08, 0.92);
        // Gentle magnetic snap near exact notches
        for (const n of this.activeMono.notches || []) {
          if (Math.abs(pos - n) < 0.015) {
            pos = n;
            break;
          }
        }
        this.activeMono.bridgePos = pos;
        this.updateTunerUI();
      };

      dom.monoCanvas.addEventListener("pointerdown", (ev) => {
        this.draggingMono = true;
        dom.monoCanvas.setPointerCapture(ev.pointerId);
        setFromPointer(ev);
      });
      dom.monoCanvas.addEventListener("pointermove", (ev) => {
        if (this.draggingMono) setFromPointer(ev);
      });
      dom.monoCanvas.addEventListener("pointerup", () => {
        this.draggingMono = false;
      });
    }

    openLevels() {
      this.prevMode = this.mode;
      this.renderLevelsGrid();
      dom.levelsOverlay.classList.remove("hidden");
    }

    renderLevelsGrid() {
      const doneCount = FB.LEVELS.filter((l) => this.save.completed && this.save.completed[l.id]).length;
      if (dom.levelsProgress) {
        dom.levelsProgress.textContent = `${doneCount} / ${FB.LEVELS.length} CHAMBERS UNSEALED`;
      }
      dom.levelsGrid.innerHTML = "";
      FB.LEVELS.forEach((lvl, idx) => {
        if (this.sectorFilter !== "all" && !(lvl.sector || "").startsWith(this.sectorFilter)) {
          return;
        }
        const done = !!(this.save.completed && this.save.completed[lvl.id]);
        const btn = document.createElement("button");
        btn.className = "level-tile" + (done ? " completed" : "");
        btn.innerHTML = `
          <div class="lt-top"><span>${lvl.code}</span><span class="lt-done">${done ? "UNSEALED ✓" : ""}</span></div>
          <div class="lt-name">${lvl.name}</div>
          <div class="lt-desc">${lvl.subtitle}</div>
        `;
        btn.addEventListener("click", () => {
          FB.audio.uiClick();
          dom.levelsOverlay.classList.add("hidden");
          this.loadLevel(idx, true);
        });
        dom.levelsGrid.appendChild(btn);
      });
    }

    closeLevels() {
      dom.levelsOverlay.classList.add("hidden");
    }

    openHelp() {
      this.prevMode = this.mode;
      dom.helpOverlay.classList.remove("hidden");
    }

    closeHelp() {
      dom.helpOverlay.classList.add("hidden");
    }

    showToast(msg, variant = "") {
      dom.toast.textContent = msg;
      dom.toast.className = "toast" + (variant ? " " + variant : "");
      this.toastTimer = 2.4;
    }

    findNearbyMonochord() {
      const p = this.state.player;
      const pcx = p.x + p.w / 2;
      const pcy = p.y + p.h / 2;
      let best = null;
      let bestDist = 115;
      for (const mc of this.state.level.monochords) {
        const cx = mc.x + mc.w / 2;
        const cy = mc.y + 10;
        const d = Math.hypot(pcx - cx, pcy - cy);
        if (d < bestDist) {
          best = mc;
          bestDist = d;
        }
      }
      return best;
    }

    findNearbySwitch() {
      const p = this.state.player;
      const pcx = p.x + p.w / 2;
      const pcy = p.y + p.h / 2;
      let best = null;
      let bestDist = 72;
      for (const sw of this.state.level.switches) {
        const d = Math.hypot(pcx - sw.x, pcy - (sw.y - 22));
        if (d < bestDist) {
          best = sw;
          bestDist = d;
        }
      }
      return best;
    }

    handleInteract() {
      const sw = this.findNearbySwitch();
      if (sw) {
        this.flipSwitch(sw);
        return;
      }
      const mc = this.findNearbyMonochord();
      if (mc) {
        this.openTuner(mc);
      }
    }

    handleQuickPluck() {
      const mc = this.findNearbyMonochord();
      if (!mc) return;
      this.activeMono = mc;
      this.activeTarget = mc.targets.find((tg) => !this.state.lockedTargets[tg.id]) || mc.targets[0];
      this.pluckActiveMonochord();
      if (this.mode !== "tune") {
        this.activeMono = null;
      }
    }

    flipSwitch(sw) {
      FB.audio.switchFlip();
      if (sw.phase === "amber") {
        this.state.amberSet = this.state.amberSet === 1 ? 2 : 1;
        FB.audio.phaseShift("amber");
        this.spawnBurst(sw.x, sw.y - 34, FB.COLORS.amber.main, 16);
        this.addShockwave(sw.x, sw.y - 34, FB.COLORS.amber.main, 120);
        this.addFloater(sw.x, sw.y - 54, `SET ${this.state.amberSet === 1 ? "I" : "II"}`, FB.COLORS.amber.light);
        this.showToast(`AMBER PHASE → SET ${this.state.amberSet === 1 ? "I" : "II"}`, "amber");
      } else if (sw.phase === "cyan") {
        this.state.cyanHigh = !this.state.cyanHigh;
        FB.audio.phaseShift("cyan");
        FB.audio.bellowsExhale();
        this.spawnBurst(sw.x, sw.y - 34, FB.COLORS.cyan.main, 18);
        this.addShockwave(sw.x, sw.y - 34, FB.COLORS.cyan.main, 140);
        this.addFloater(sw.x, sw.y - 54, this.state.cyanHigh ? "CRYO HIGH" : "CRYO LOW", FB.COLORS.cyan.light);
        this.showToast(`CYAN CRYO FLOW → ${this.state.cyanHigh ? "HIGH (BRIDGES FROZEN)" : "LOW"}`);
      } else {
        this.state.redActive = !this.state.redActive;
        FB.audio.phaseShift("red");
        this.spawnBurst(sw.x, sw.y - 34, FB.COLORS.red.main, 16);
        this.showToast(`RED VALVE → ${this.state.redActive ? "OPEN" : "LOCKED"}`, "red");
      }
      this.updateHUD();
      this.checkExitUnsealed();
    }

    openTuner(mc) {
      this.activeMono = mc;
      this.activeTarget = mc.targets.find((tg) => !this.state.lockedTargets[tg.id]) || mc.targets[0];
      FB.audio.tunerOpen();
      dom.monoTitle.textContent = mc.name;
      dom.monoPanel.classList.remove("hidden");
      this.setMode("tune");
      this.state.player.vx = 0;
      this.renderTargetBadges();
      this.updateTunerUI();
    }

    closeTuner(returnToPlay = true) {
      dom.monoPanel.classList.add("hidden");
      this.activeMono = null;
      this.activeTarget = null;
      if (returnToPlay && this.mode === "tune") {
        this.setMode("play");
      }
    }

    renderTargetBadges() {
      dom.monoTargetsRow.innerHTML = "";
      if (!this.activeMono) return;
      this.activeMono.targets.forEach((tg) => {
        const b = document.createElement("button");
        b.type = "button";
        const locked = !!this.state.lockedTargets[tg.id];
        const active = this.activeTarget && this.activeTarget.id === tg.id;
        b.className = `target-badge ${tg.phase}` + (active ? " active" : "") + (locked ? " locked" : "");
        b.textContent = `${tg.phase.toUpperCase()}  ${tg.label}`;
        b.addEventListener("click", () => {
          this.activeTarget = tg;
          this.renderTargetBadges();
          this.updateTunerUI();
        });
        dom.monoTargetsRow.appendChild(b);
      });
    }

    nudgeBridge(delta) {
      if (!this.activeMono) return;
      this.activeMono.bridgePos = clamp(this.activeMono.bridgePos + delta, 0.08, 0.92);
      this.updateTunerUI();
    }

    updateTunerUI() {
      const mc = this.activeMono;
      const tg = this.activeTarget;
      if (!mc || !tg) return;
      const r = mc.bridgePos;
      const f1 = Math.round(mc.baseFreq / r);
      const f2 = Math.round(mc.baseFreq / (1 - r));
      const err = Math.abs(r - tg.pos);
      const matched = err <= tg.tolerance;

      dom.monoTargetChip.className = `mono-target-chip ${tg.phase}`;
      dom.monoTargetRatio.textContent = `${tg.a} : ${tg.b}`;
      dom.monoCurrentRatio.textContent = matched ? `${tg.a} : ${tg.b}` : approxRatioString(r);
      dom.monoLengths.textContent = `${r.toFixed(2)} / ${(1 - r).toFixed(2)}`;
      dom.monoFreq.textContent = `${f1} Hz : ${f2} Hz`;

      if (matched) {
        dom.monoStatus.textContent = this.state.lockedTargets[tg.id] ? "SEALED ✓" : "HARMONIC MATCH — PLUCK [F]";
        dom.monoStatus.className = "m-val matched";
      } else if (err < 0.07) {
        dom.monoStatus.textContent = "ALMOST TUNED";
        dom.monoStatus.className = "m-val close";
      } else {
        dom.monoStatus.textContent = r < tg.pos ? "SLIDE RIGHT →" : "← SLIDE LEFT";
        dom.monoStatus.className = "m-val";
      }
    }

    pluckActiveMonochord() {
      const mc = this.activeMono;
      if (!mc) return;
      this.state.plucks++;
      mc.pluckAmp = 1.0;

      // Check match against ANY target on this monochord (prefer activeTarget)
      let hit = null;
      if (this.activeTarget && Math.abs(mc.bridgePos - this.activeTarget.pos) <= this.activeTarget.tolerance) {
        hit = this.activeTarget;
      } else {
        hit = mc.targets.find((tg) => Math.abs(mc.bridgePos - tg.pos) <= tg.tolerance) || null;
      }

      FB.audio.pluckMonochord(mc.baseFreq, mc.bridgePos, !!hit);
      const bx = mc.x + 6 + (mc.w - 12) * mc.bridgePos;

      if (hit) {
        mc.bridgePos = hit.pos; // crisp snap on harmonic match
        this.state.lockedTargets[hit.id] = true;
        this.state.shake = 0.45;
        const col = FB.COLORS[hit.phase];
        this.spawnBurst(bx, mc.y, col.main, 26);
        this.addShockwave(bx, mc.y, col.main, 165);
        this.addFloater(bx, mc.y - 28, `LOCKED ${hit.a}:${hit.b}!`, col.light);
        FB.audio.harmonicCombo(this.comboCount++);

        if (hit.phase === "red") {
          FB.audio.phaseShift("red");
          this.showToast(`RED HARMONIC ${hit.a}:${hit.b} LOCKED!`, "red");
        } else if (hit.phase === "amber") {
          this.state.amberSet = this.state.amberSet === 1 ? 2 : 1;
          FB.audio.phaseShift("amber");
          this.showToast(`AMBER ${hit.a}:${hit.b} → SET ${this.state.amberSet === 1 ? "I" : "II"}!`, "amber");
        } else if (hit.phase === "cyan") {
          this.state.cyanHigh = true;
          FB.audio.phaseShift("cyan");
          this.showToast(`CYAN ${hit.a}:${hit.b} → CRYO FLOW HIGH!`);
        }

        // Advance activeTarget to next unlocked target on this rail
        const next = mc.targets.find((t) => !this.state.lockedTargets[t.id]);
        if (next) this.activeTarget = next;
        this.renderTargetBadges();
        this.updateHUD();
        this.checkExitUnsealed();
      } else {
        this.spawnBurst(bx, mc.y, "#bfefff", 8);
        if (this.mode !== "tune") {
          this.showToast("OFF-RATIO — PRESS [E] TO TUNE");
        }
      }
      this.updateTunerUI();
    }

    checkExitUnsealed() {
      if (!this.state.exitAnnounced && FB.areExitSealsSatisfied(this.state)) {
        this.state.exitAnnounced = true;
        FB.audio.doorUnseal();
        const ex = this.state.level.exit;
        this.addShockwave(ex.x, ex.y, "#7ef7ff", 240);
        this.spawnBurst(ex.x, ex.y, "#7ef7ff", 32);
        this.showToast("EXIT IRIS UNSEALED — PROCEED TO THE PORTAL!", "ok");
      }
    }

    spawnBurst(x, y, color, count, shape = "circle") {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 60 + Math.random() * 210;
        const life = 0.35 + Math.random() * 0.45;
        this.state.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 45,
          size: 2.5 + Math.random() * 4.5,
          color,
          life,
          maxLife: life,
          shape,
          grav: 360,
        });
      }
    }

    addShockwave(x, y, color, maxR) {
      this.state.shockwaves.push({ x, y, r: 8, maxR, color, alpha: 0.9, lineW: 4 });
    }

    addFloater(x, y, text, color) {
      if (!this.state.floaters) this.state.floaters = [];
      this.state.floaters.push({ x, y, text, color, life: 1.25, maxLife: 1.25 });
    }

    updateHUD() {
      const s = this.state;
      dom.pillRed.classList.toggle("active", FB.isSealLit("red", s));
      dom.stateRed.textContent = FB.isSealLit("red", s) ? "OPEN" : "LOCKED";

      dom.pillAmber.classList.toggle("active", s.amberSet === 2);
      dom.stateAmber.textContent = s.amberSet === 1 ? "SET I" : "SET II";

      dom.pillCyan.classList.toggle("active", s.cyanHigh);
      dom.stateCyan.textContent = s.cyanHigh ? "HIGH" : "LOW";

      dom.hudSeals.innerHTML = "";
      s.level.sealsRequired.forEach((ph) => {
        const pip = document.createElement("span");
        pip.className = `seal-pip ${ph}` + (FB.isSealLit(ph, s) ? " lit" : "");
        dom.hudSeals.appendChild(pip);
      });
    }

    getSolidBoxes() {
      const s = this.state;
      const solids = [];

      for (const pl of s.level.platforms) {
        if (pl.style === "cyan-phase" && !s.cyanHigh) continue;
        solids.push(pl);
      }
      for (const mp of s.level.movingPlatforms) {
        solids.push(mp);
      }
      for (const fr of s.level.fractures) {
        const fs = s.fractureStates[fr.id];
        if (fs && fs.state !== "gone") solids.push({ ...fr, isFracture: true, refId: fr.id });
      }
      for (const b of s.level.barriers) {
        if (!FB.isBarrierOpen(b, s)) solids.push(b);
      }
      return solids;
    }

    update(dt) {
      const s = this.state;
      s.time += dt;
      if (this.toastTimer > 0) {
        this.toastTimer -= dt;
        if (this.toastTimer <= 0) dom.toast.classList.add("hidden");
      }
      if (s.shake > 0) s.shake = Math.max(0, s.shake - dt * 2.2);

      // Decay monochord vibration amps
      s.level.monochords.forEach((mc) => {
        if (mc.pluckAmp > 0) mc.pluckAmp = Math.max(0, mc.pluckAmp - dt * 1.15);
      });

      // Moving platforms always animate gently
      s.level.movingPlatforms.forEach((mp) => {
        const prevX = mp.x;
        const prevY = mp.y;
        mp.t += dt * mp.speed;
        const u = 0.5 - 0.5 * Math.cos(mp.t * Math.PI * 2);
        mp.x = mp.x1 + (mp.x2 - mp.x1) * u;
        mp.y = mp.y1 + (mp.y2 - mp.y1) * u;
        mp.dx = mp.x - prevX;
        mp.dy = mp.y - prevY;
      });

      // Update particles & shockwaves
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const pt = s.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) { s.particles.splice(i, 1); continue; }
        pt.vy += (pt.grav || 0) * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
      }
      for (let i = s.shockwaves.length - 1; i >= 0; i--) {
        const sw = s.shockwaves[i];
        sw.r += (sw.maxR - sw.r) * dt * 6 + 90 * dt;
        sw.alpha -= dt * 1.5;
        if (sw.alpha <= 0) s.shockwaves.splice(i, 1);
      }
      if (s.floaters) {
        for (let i = s.floaters.length - 1; i >= 0; i--) {
          const fl = s.floaters[i];
          fl.life -= dt;
          fl.y -= 28 * dt;
          if (fl.life <= 0) s.floaters.splice(i, 1);
        }
      }

      // Keyboard control inside Tuner Mode
      if (this.mode === "tune" && this.activeMono) {
        const fine = this.keys.has("ShiftLeft") || this.keys.has("ShiftRight");
        const spd = fine ? 0.12 : 0.42;
        let move = 0;
        if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) move -= 1;
        if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) move += 1;
        if (move !== 0) {
          this.activeMono.bridgePos = clamp(this.activeMono.bridgePos + move * spd * dt, 0.08, 0.92);
          this.updateTunerUI();
        }
        this.renderer.renderMonochordPanel(this.activeMono, this.activeTarget, s, s.time);
        this.updateCamera(dt, true);
        return;
      }

      if (this.mode !== "play") {
        // Gentle idle camera drift on title screen
        this.updateCamera(dt, false);
        return;
      }

      s.elapsed += dt;

      // Update brittle fractures
      for (const fr of s.level.fractures) {
        const fs = s.fractureStates[fr.id];
        if (fs.state === "cracking") {
          fs.timer -= dt;
          if (fs.timer <= 0) {
            fs.state = "gone";
            fs.timer = 3.2; // regenerates cleanly
            FB.audio.iceShatter();
            this.spawnBurst(fr.x + fr.w / 2, fr.y + fr.h / 2, "#b5f3ff", 16, "shard");
          }
        } else if (fs.state === "gone") {
          fs.timer -= dt;
          if (fs.timer <= 0) {
            fs.state = "intact";
            this.spawnBurst(fr.x + fr.w / 2, fr.y + fr.h / 2, "#9eefff", 6);
          }
        }
      }

      this.updatePlayer(dt);
      this.updateCamera(dt, false);
      this.updateInteractPrompt();
    }

    updatePlayer(dt) {
      const s = this.state;
      const p = s.player;

      const left = this.keys.has("KeyA") || this.keys.has("ArrowLeft");
      const right = this.keys.has("KeyD") || this.keys.has("ArrowRight");
      const moveDir = (right ? 1 : 0) - (left ? 1 : 0);

      const maxSpeed = 295;
      const accel = p.onGround ? 2300 : 1550;
      const targetVx = moveDir * maxSpeed;

      if (p.vx < targetVx) p.vx = Math.min(targetVx, p.vx + accel * dt);
      else if (p.vx > targetVx) p.vx = Math.max(targetVx, p.vx - accel * dt);

      if (moveDir !== 0) p.facing = moveDir;

      // Coyote & jump buffer
      if (p.onGround) p.coyote = 0.12;
      else p.coyote = Math.max(0, p.coyote - dt);
      if (p.jumpBuf > 0) p.jumpBuf = Math.max(0, p.jumpBuf - dt);

      if (p.jumpBuf > 0 && p.coyote > 0) {
        p.vy = -595;
        p.onGround = false;
        p.coyote = 0;
        p.jumpBuf = 0;
        p.squashX = 0.78;
        p.squashY = 1.24;
        FB.audio.jump();
        this.spawnBurst(p.x + p.w / 2, p.y + p.h, "#d7f8ff", 6);
      }

      // Gravity
      p.vy = Math.min(920, p.vy + 1500 * dt);

      const solids = this.getSolidBoxes();

      // Horizontal move & collide
      p.x += p.vx * dt;
      for (const box of solids) {
        if (aabb(p, box)) {
          if (p.vx > 0) {
            p.x = box.x - p.w;
            p.vx = 0;
          } else if (p.vx < 0) {
            p.x = box.x + box.w;
            p.vx = 0;
          }
        }
      }

      // Vertical move & collide
      const wasOnGround = p.onGround;
      const prevVy = p.vy;
      p.onGround = false;
      p.y += p.vy * dt;

      let ridingPlatform = null;
      for (const box of solids) {
        if (aabb(p, box)) {
          if (p.vy >= 0) {
            p.y = box.y - p.h;
            p.vy = 0;
            p.onGround = true;
            if (box.dx !== undefined) ridingPlatform = box;
            if (box.isFracture) {
              const fs = s.fractureStates[box.refId];
              if (fs && fs.state === "intact") {
                fs.state = "cracking";
                fs.timer = 0.58;
                FB.audio.iceCrack();
              }
            }
          } else {
            p.y = box.y + box.h;
            p.vy = 0;
          }
        }
      }

      // Carry player smoothly with moving platform
      if (ridingPlatform) {
        p.x += ridingPlatform.dx;
        p.y += ridingPlatform.dy;
      }

      // Landing juice
      if (p.onGround && !wasOnGround && prevVy > 140) {
        p.squashX = 1.22;
        p.squashY = 0.80;
        FB.audio.land(clamp(prevVy / 700, 0, 1));
        this.spawnBurst(p.x + p.w / 2, p.y + p.h, "#d4f7ff", 5);
      }

      // Soft squash recovery
      p.squashX += (1 - p.squashX) * Math.min(1, dt * 12);
      p.squashY += (1 - p.squashY) * Math.min(1, dt * 12);

      // Footsteps
      if (p.onGround && Math.abs(p.vx) > 65) {
        this.stepTimer -= dt;
        if (this.stepTimer <= 0) {
          FB.audio.step();
          this.stepTimer = 0.25;
        }
      }

      // Scarf trail physics
      const anchorX = p.x + p.w / 2 - p.facing * 5;
      const anchorY = p.y + 16;
      p.scarf[0].x = anchorX;
      p.scarf[0].y = anchorY;
      for (let i = 1; i < p.scarf.length; i++) {
        const prev = p.scarf[i - 1];
        const cur = p.scarf[i];
        cur.x += (-p.facing * 26 - p.vx * 0.14) * dt;
        cur.y += (Math.sin(s.time * 7 + i) * 18) * dt;
        const dx = cur.x - prev.x;
        const dy = cur.y - prev.y;
        const dist = Math.hypot(dx, dy) || 1;
        const maxD = 6.5;
        if (dist > maxD) {
          cur.x = prev.x + (dx / dist) * maxD;
          cur.y = prev.y + (dy / dist) * maxD;
        }
      }

      // Checkpoints
      for (const cp of s.level.checkpoints) {
        if (s.activeCheckpointId !== cp.id) {
          if (Math.hypot(p.x + p.w / 2 - cp.x, p.y + p.h - cp.y) < 58) {
            s.activeCheckpointId = cp.id;
            s.respawnPos = { x: cp.x - p.w / 2, y: cp.y - p.h - 4 };
            FB.audio.checkpoint();
            this.spawnBurst(cp.x, cp.y - 36, "#5ef2b6", 22);
            this.addShockwave(cp.x, cp.y - 36, "#5ef2b6", 120);
            this.addFloater(cp.x, cp.y - 72, "CHECKPOINT", "#8dffcf");
            this.showToast("CHECKPOINT ACTIVATED", "ok");
          }
        }
      }

      // Abyss fall respawn
      if (p.y > s.level.worldH + 70) {
        s.deaths++;
        FB.audio.respawn();
        p.x = s.respawnPos.x;
        p.y = s.respawnPos.y;
        p.vx = 0;
        p.vy = 0;
        this.spawnBurst(p.x + p.w / 2, p.y + p.h / 2, "#9eefff", 18);
        this.showToast("RETURNED TO CHECKPOINT");
      }

      // Exit portal check
      const ex = s.level.exit;
      if (
        FB.areExitSealsSatisfied(s) &&
        Math.hypot(p.x + p.w / 2 - ex.x, p.y + p.h / 2 - ex.y) < 58
      ) {
        this.completeLevel();
      }
    }

    updateInteractPrompt() {
      const sw = this.findNearbySwitch();
      if (sw) {
        dom.promptKey.textContent = "E";
        dom.promptText.textContent = `Toggle ${sw.label || sw.phase.toUpperCase()}`;
        dom.interactPrompt.classList.remove("hidden");
        return;
      }
      const mc = this.findNearbyMonochord();
      if (mc) {
        dom.promptKey.textContent = "E";
        dom.promptText.textContent = `Tune ${mc.name}  •  [F] Quick Pluck`;
        dom.interactPrompt.classList.remove("hidden");
        return;
      }
      dom.interactPrompt.classList.add("hidden");
    }

    updateCamera(dt, focusingMono) {
      const s = this.state;
      const vw = this.renderer.viewW || window.innerWidth;
      const vh = this.renderer.viewH || window.innerHeight;
      const scale = clamp(Math.min(vw / 1180, vh / 700), 0.72, 1.18);
      s.cam.scale = scale;

      let tx = s.player.x + s.player.w / 2 + s.player.facing * 55;
      let ty = s.player.y - 38;

      if (focusingMono && this.activeMono) {
        tx = this.activeMono.x + this.activeMono.w / 2;
        ty = this.activeMono.y + 85;
      } else if (this.mode === "title") {
        tx = s.level.worldW * 0.42 + Math.sin(s.time * 0.25) * 160;
        ty = 455;
      }

      const halfW = vw / (2 * scale);
      const halfH = vh / (2 * scale);
      tx = clamp(tx, halfW - 10, Math.max(halfW - 10, s.level.worldW - halfW + 10));
      ty = clamp(ty, halfH - 20, Math.max(halfH - 20, s.level.worldH - halfH + 20));

      s.cam.x += (tx - s.cam.x) * Math.min(1, dt * 6.5);
      s.cam.y += (ty - s.cam.y) * Math.min(1, dt * 6.5);
    }

    completeLevel() {
      const lvl = this.state.level;
      const isFinal = this.levelIndex === FB.LEVELS.length - 1;
      if (isFinal) FB.audio.finaleFanfare();
      else FB.audio.doorUnseal();
      this.save.completed[lvl.id] = {
        time: this.state.elapsed,
        plucks: this.state.plucks,
        deaths: this.state.deaths,
      };
      this.save.lastLevel = Math.min(this.levelIndex + 1, FB.LEVELS.length - 1);
      this.persistSave();
      this.refreshSaveUI();

      dom.clearEyebrow.textContent = isFinal ? "ARCHIVE COMPLETE // ALL 20 CHAMBERS UNSEALED" : `${lvl.code} UNSEALED`;
      dom.clearTitle.textContent = isFinal ? "The Cryo-Monochord Awakens" : lvl.name;
      dom.clearTime.textContent = formatTime(this.state.elapsed);
      dom.clearPlucks.textContent = String(this.state.plucks);
      dom.clearDeaths.textContent = String(this.state.deaths);
      dom.clearNote.textContent = isFinal
        ? "Every harmonic seal across all twenty cryogenic chambers resonates in unison. You have mastered the Fresnel Bellows."
        : `Proceed deeper into the vault to face ${FB.LEVELS[this.levelIndex + 1].name}.`;
      dom.btnNextLevel.textContent = isFinal ? "PLAY AGAIN" : "NEXT CHAMBER";
      this.setMode("clear");
    }

    loop(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrame) / 1000));
      this.lastFrame = now;
      this.update(dt);
      this.renderer.render(this.state);
      requestAnimationFrame((t) => this.loop(t));
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    FB.game = new GameController();
  });
})();
