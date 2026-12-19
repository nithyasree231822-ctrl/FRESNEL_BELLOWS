(function () {
  const FB = (window.FB = window.FB || {});

  const COLORS = {
    red: { main: "#ff4d6d", light: "#ffb0c0", dark: "#4a1020", glow: "rgba(255,77,109,0.55)" },
    amber: { main: "#ffb703", light: "#ffe699", dark: "#4a3000", glow: "rgba(255,183,3,0.55)" },
    cyan: { main: "#2be4ff", light: "#b6f6ff", dark: "#073445", glow: "rgba(43,228,255,0.55)" },
  };
  FB.COLORS = COLORS;

  function roundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  class VaultRenderer {
    constructor(canvas, monoCanvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.monoCanvas = monoCanvas;
      this.mctx = monoCanvas ? monoCanvas.getContext("2d") : null;
      this.motes = [];
      for (let i = 0; i < 95; i++) {
        this.motes.push({
          x: Math.random() * 2400,
          y: Math.random() * 880,
          r: 0.7 + Math.random() * 2.1,
          vx: -8 + Math.random() * 16,
          vy: 10 + Math.random() * 26,
          alpha: 0.16 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
        });
      }
      this.vapors = [];
      for (let i = 0; i < 28; i++) {
        this.vapors.push({
          x: Math.random() * 2400,
          y: 350 + Math.random() * 480,
          w: 90 + Math.random() * 190,
          h: 22 + Math.random() * 34,
          speed: 8 + Math.random() * 18,
          alpha: 0.03 + Math.random() * 0.055,
        });
      }
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.viewW = w;
      this.viewH = h;
    }

    render(state) {
      const ctx = this.ctx;
      const w = this.viewW || window.innerWidth;
      const h = this.viewH || window.innerHeight;
      const t = state.time;
      const lvl = state.level;

      // Sky/Vault deep gradient
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#040d16");
      bg.addColorStop(0.45, "#081c2c");
      bg.addColorStop(0.85, "#0c2b40");
      bg.addColorStop(1, "#061522");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Parallax background cathedral arches & Fresnel condenser rings
      this._drawBackground(ctx, w, h, state.cam, t);

      // World transform
      ctx.save();
      const shakeX = state.shake > 0 ? (Math.random() * 2 - 1) * state.shake * 7 : 0;
      const shakeY = state.shake > 0 ? (Math.random() * 2 - 1) * state.shake * 7 : 0;
      ctx.translate(
        Math.round(-state.cam.x * state.cam.scale + w / 2 + shakeX),
        Math.round(-state.cam.y * state.cam.scale + h / 2 + shakeY)
      );
      ctx.scale(state.cam.scale, state.cam.scale);

      // World-space cold vapor ribbons behind gameplay
      this._drawVapors(ctx, lvl.worldW, t);

      // Animated bellows pistons in vault backdrop
      this._drawBellowsPistons(ctx, lvl.worldW, lvl.worldH, t);

      // Connecting phase pipes
      if (lvl.pipes) {
        lvl.pipes.forEach((p) => this._drawPipe(ctx, p, state, t));
      }

      // Background laboratory props (cryo canisters, hanging lamps)
      if (lvl.props) {
        lvl.props.forEach((pr) => this._drawProp(ctx, pr, t));
      }

      // Platforms (steel, ice, beam, wall, cyan-phase)
      lvl.platforms.forEach((pl) => this._drawPlatform(ctx, pl, state, t));

      // Moving cryo bridges / lifts
      lvl.movingPlatforms.forEach((mp) => this._drawMovingPlatform(ctx, mp, t));

      // Brittle frost fractures
      lvl.fractures.forEach((fr) => this._drawFracture(ctx, fr, state.fractureStates[fr.id], t));

      // Checkpoints
      lvl.checkpoints.forEach((cp) => this._drawCheckpoint(ctx, cp, state.activeCheckpointId === cp.id, t));

      // Exit Iris Door
      this._drawExitDoor(ctx, lvl.exit, state, t);

      // Interactive switches
      lvl.switches.forEach((sw) => this._drawSwitch(ctx, sw, state, t));

      // Frost-valve monochord arrays
      lvl.monochords.forEach((mc) => this._drawWorldMonochord(ctx, mc, state, t));

      // Color-coded barriers
      lvl.barriers.forEach((b) => this._drawBarrier(ctx, b, state, t));

      // Player character
      this._drawPlayer(ctx, state.player, state, t);

      // Particles (ice shards, harmonic sparks, breath puffs, shockwaves)
      this._drawParticles(ctx, state.particles);

      // Shockwave rings
      state.shockwaves.forEach((sw) => {
        ctx.save();
        ctx.strokeStyle = sw.color;
        ctx.globalAlpha = Math.max(0, sw.alpha);
        ctx.lineWidth = sw.lineW || 3;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // World-space floating feedback texts
      if (state.floaters) {
        ctx.save();
        ctx.textAlign = "center";
        state.floaters.forEach((fl) => {
          ctx.globalAlpha = Math.max(0, fl.life / fl.maxLife);
          ctx.font = "bold 12px Consolas, monospace";
          ctx.fillStyle = "rgba(4, 15, 24, 0.85)";
          ctx.fillText(fl.text, fl.x + 1, fl.y + 1);
          ctx.fillStyle = fl.color || "#dff9ff";
          ctx.fillText(fl.text, fl.x, fl.y);
        });
        ctx.restore();
      }

      // Ambient drifting ice dust motes (world space)
      this._drawMotes(ctx, lvl.worldW, lvl.worldH, t);

      // Abyssal cold mist at bottom
      const mist = ctx.createLinearGradient(0, lvl.worldH - 130, 0, lvl.worldH + 90);
      mist.addColorStop(0, "rgba(25, 110, 150, 0)");
      mist.addColorStop(0.6, "rgba(20, 130, 175, 0.24)");
      mist.addColorStop(1, "rgba(8, 55, 80, 0.72)");
      ctx.fillStyle = mist;
      ctx.fillRect(-100, lvl.worldH - 130, lvl.worldW + 200, 260);

      ctx.restore();
    }

    _drawBackground(ctx, w, h, cam, t) {
      // Shimmering arctic aurora curtains high inside the skylight
      ctx.save();
      for (let band = 0; band < 3; band++) {
        ctx.beginPath();
        const baseY = 58 + band * 42;
        ctx.moveTo(0, 0);
        for (let x = 0; x <= w; x += 36) {
          const wave = Math.sin(x * 0.0055 + t * (0.45 + band * 0.14) + band * 2.1) * 28;
          ctx.lineTo(x, baseY + wave);
        }
        ctx.lineTo(w, 0);
        ctx.closePath();
        const ag = ctx.createLinearGradient(0, 0, 0, baseY + 70);
        if (band === 0) {
          ag.addColorStop(0, "rgba(43, 228, 255, 0.14)");
          ag.addColorStop(1, "rgba(43, 228, 255, 0)");
        } else if (band === 1) {
          ag.addColorStop(0, "rgba(94, 242, 182, 0.10)");
          ag.addColorStop(1, "rgba(94, 242, 182, 0)");
        } else {
          ag.addColorStop(0, "rgba(150, 210, 255, 0.08)");
          ag.addColorStop(1, "rgba(150, 210, 255, 0)");
        }
        ctx.fillStyle = ag;
        ctx.fill();
      }
      ctx.restore();

      // Distant vertical vaulted pillars
      const px = -(cam.x * 0.16) % 260;
      ctx.save();
      for (let x = px - 260; x < w + 260; x += 260) {
        const g = ctx.createLinearGradient(x, 0, x + 78, 0);
        g.addColorStop(0, "rgba(10, 32, 48, 0.0)");
        g.addColorStop(0.3, "rgba(19, 54, 78, 0.36)");
        g.addColorStop(0.7, "rgba(15, 42, 62, 0.30)");
        g.addColorStop(1, "rgba(10, 32, 48, 0.0)");
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, 78, h);

        // Volumetric skylight cone
        const cone = ctx.createLinearGradient(x + 150, 0, x + 150, h * 0.85);
        cone.addColorStop(0, "rgba(120, 224, 255, 0.075)");
        cone.addColorStop(0.65, "rgba(65, 180, 220, 0.025)");
        cone.addColorStop(1, "rgba(65, 180, 220, 0)");
        ctx.fillStyle = cone;
        ctx.beginPath();
        ctx.moveTo(x + 125, 0);
        ctx.lineTo(x + 175, 0);
        ctx.lineTo(x + 290, h * 0.9);
        ctx.lineTo(x + 10, h * 0.9);
        ctx.closePath();
        ctx.fill();
      }

      // Giant slowly rotating Fresnel condenser ring in the deep background
      const fx = w * 0.5 - (cam.x - 900) * 0.07;
      const fy = h * 0.36;
      const rad = Math.min(w, h) * 0.42;
      ctx.translate(fx, fy);

      for (let i = 0; i < 4; i++) {
        const rr = rad * (0.45 + i * 0.22);
        ctx.save();
        ctx.rotate(t * (0.04 + i * 0.015) * (i % 2 === 0 ? 1 : -1));
        ctx.strokeStyle = i === 1 ? "rgba(120, 232, 255, 0.11)" : "rgba(95, 188, 225, 0.07)";
        ctx.lineWidth = i === 2 ? 4 : 2;
        if (i % 2 === 1) ctx.setLineDash([28, 18]);
        ctx.beginPath();
        ctx.arc(0, 0, rr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Subtle core halo
      const halo = ctx.createRadialGradient(0, 0, 10, 0, 0, rad * 0.65);
      halo.addColorStop(0, "rgba(85, 220, 255, 0.10)");
      halo.addColorStop(0.5, "rgba(35, 130, 175, 0.04)");
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, rad * 0.65, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    _drawVapors(ctx, worldW, t) {
      ctx.save();
      this.vapors.forEach((v) => {
        const vx = ((v.x + t * v.speed) % (worldW + 240)) - 120;
        const g = ctx.createRadialGradient(vx, v.y, 4, vx, v.y, v.w * 0.55);
        g.addColorStop(0, `rgba(145, 232, 255, ${v.alpha})`);
        g.addColorStop(1, "rgba(145, 232, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(vx, v.y, v.w * 0.55, v.h, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    _drawBellowsPistons(ctx, worldW, worldH, t) {
      ctx.save();
      for (let x = 220; x < worldW - 140; x += 480) {
        const stroke = Math.sin(t * 1.15 + x * 0.008) * 18;
        const topY = 95;
        // Accordion cryo-bellows silhouette
        ctx.fillStyle = "rgba(15, 42, 62, 0.45)";
        ctx.fillRect(x - 28, topY, 56, 120 + stroke);
        ctx.strokeStyle = "rgba(115, 212, 245, 0.18)";
        ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
          const yy = topY + (i + 1) * ((120 + stroke) / 7);
          ctx.beginPath();
          ctx.moveTo(x - 32, yy);
          ctx.lineTo(x + 32, yy);
          ctx.stroke();
        }
        // Brass nozzle cap
        ctx.fillStyle = "rgba(210, 178, 108, 0.28)";
        ctx.fillRect(x - 20, topY + 120 + stroke, 40, 12);
        // Subtle exhale frost cone
        if (Math.cos(t * 1.15 + x * 0.008) > 0.3) {
          const exh = ctx.createRadialGradient(x, topY + 148 + stroke, 4, x, topY + 178 + stroke, 56);
          exh.addColorStop(0, "rgba(165, 240, 255, 0.14)");
          exh.addColorStop(1, "rgba(165, 240, 255, 0)");
          ctx.fillStyle = exh;
          ctx.beginPath();
          ctx.arc(x, topY + 178 + stroke, 56, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    _drawMotes(ctx, worldW, worldH, t) {
      ctx.save();
      this.motes.forEach((m) => {
        const x = ((m.x + t * m.vx + Math.sin(t * 0.9 + m.phase) * 14) % worldW + worldW) % worldW;
        const y = ((m.y + t * m.vy) % worldH + worldH) % worldH;
        const a = m.alpha * (0.65 + 0.35 * Math.sin(t * 2 + m.phase));
        ctx.fillStyle = `rgba(210, 246, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(x, y, m.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    _drawPipe(ctx, pipe, state, t) {
      const col = COLORS[pipe.phase] || COLORS.cyan;
      const active =
        pipe.phase === "red"
          ? !!state.lockedTargets[pipe.link]
          : pipe.phase === "amber"
          ? state.amberSet === 2
          : !!state.cyanHigh;

      ctx.save();
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();
      pipe.points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.strokeStyle = "#162d3d";
      ctx.lineWidth = 10;
      ctx.stroke();

      ctx.strokeStyle = active ? col.main : col.dark;
      ctx.lineWidth = active ? 4 : 3;
      if (active) {
        ctx.shadowColor = col.main;
        ctx.shadowBlur = 10;
        ctx.setLineDash([14, 10]);
        ctx.lineDashOffset = -t * 58;
      }
      ctx.stroke();
      ctx.restore();
    }

    _drawProp(ctx, prop, t) {
      ctx.save();
      if (prop.type === "canister") {
        const x = prop.x;
        const y = prop.y;
        // Pedestal
        ctx.fillStyle = "#1b394e";
        ctx.fillRect(x - 20, y - 14, 40, 14);
        // Glass cryo tank
        const tank = ctx.createLinearGradient(x - 16, y - 92, x + 16, y - 14);
        tank.addColorStop(0, "rgba(43, 228, 255, 0.25)");
        tank.addColorStop(0.5, "rgba(155, 240, 255, 0.45)");
        tank.addColorStop(1, "rgba(12, 65, 92, 0.3)");
        ctx.fillStyle = tank;
        roundRect(ctx, x - 15, y - 96, 30, 82, 8);
        ctx.fill();
        ctx.strokeStyle = "rgba(165, 232, 255, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        // Top cap
        ctx.fillStyle = "#22465e";
        ctx.fillRect(x - 18, y - 104, 36, 9);
        // Rising bubbles
        for (let i = 0; i < 4; i++) {
          const by = y - 22 - ((t * 28 + i * 21) % 68);
          const bx = x + Math.sin(t * 2 + i * 1.9) * 6;
          ctx.fillStyle = "rgba(220, 252, 255, 0.65)";
          ctx.beginPath();
          ctx.arc(bx, by, 2 + (i % 2), 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (prop.type === "lamp") {
        const x = prop.x;
        const y = prop.y;
        ctx.strokeStyle = "rgba(145, 200, 225, 0.3)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y - 260);
        ctx.lineTo(x, y);
        ctx.stroke();
        const glow = ctx.createRadialGradient(x, y + 6, 4, x, y + 6, 90);
        glow.addColorStop(0, "rgba(175, 242, 255, 0.30)");
        glow.addColorStop(1, "rgba(175, 242, 255, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y + 6, 90, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#d9fbff";
        roundRect(ctx, x - 14, y, 28, 7, 3);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawPlatform(ctx, pl, state, t) {
      ctx.save();
      if (pl.style === "cyan-phase") {
        const solid = !!state.cyanHigh;
        if (solid) {
          const g = ctx.createLinearGradient(pl.x, pl.y, pl.x, pl.y + pl.h);
          g.addColorStop(0, "#b8f7ff");
          g.addColorStop(0.45, "#2be4ff");
          g.addColorStop(1, "#0d7491");
          ctx.fillStyle = g;
          ctx.shadowColor = COLORS.cyan.main;
          ctx.shadowBlur = 18;
          roundRect(ctx, pl.x, pl.y, pl.w, pl.h, 6);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "#e8fdff";
          ctx.lineWidth = 1.6;
          ctx.stroke();
          // Tiny crystalline sheen
          ctx.fillStyle = "rgba(255,255,255,0.45)";
          ctx.fillRect(pl.x + 8, pl.y + 3, pl.w - 16, 4);
          // Icicles underneath
          this._drawIcicles(ctx, pl.x + 6, pl.y + pl.h, pl.w - 12, "rgba(145, 242, 255, 0.72)");
        } else {
          ctx.strokeStyle = `rgba(43, 228, 255, ${0.42 + 0.16 * Math.sin(t * 4)})`;
          ctx.fillStyle = "rgba(43, 228, 255, 0.08)";
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 6]);
          roundRect(ctx, pl.x, pl.y, pl.w, pl.h, 6);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = "rgba(165, 242, 255, 0.75)";
          ctx.font = 'bold 9.5px Consolas, monospace';
          ctx.textAlign = "center";
          ctx.fillText("CYAN HIGH", pl.x + pl.w / 2, pl.y + pl.h / 2 + 3.5);
        }
        ctx.restore();
        return;
      }

      if (pl.style === "wall") {
        const g = ctx.createLinearGradient(pl.x, pl.y, pl.x + pl.w, pl.y);
        g.addColorStop(0, "#0b2030");
        g.addColorStop(0.5, "#153349");
        g.addColorStop(1, "#091b28");
        ctx.fillStyle = g;
        ctx.fillRect(pl.x, pl.y, pl.w, pl.h);
        ctx.strokeStyle = "rgba(145, 224, 255, 0.18)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(pl.x, pl.y, pl.w, pl.h);
        ctx.restore();
        return;
      }

      if (pl.style === "beam") {
        const g = ctx.createLinearGradient(pl.x, pl.y, pl.x, pl.y + pl.h);
        g.addColorStop(0, "#244963");
        g.addColorStop(1, "#0f2637");
        ctx.fillStyle = g;
        roundRect(ctx, pl.x, pl.y, pl.w, pl.h, 4);
        ctx.fill();
        ctx.strokeStyle = "rgba(154, 228, 255, 0.25)";
        ctx.stroke();
        this._drawIcicles(ctx, pl.x + 12, pl.y + pl.h, pl.w - 24, "rgba(155, 232, 255, 0.45)");
        ctx.restore();
        return;
      }

      // Steel or Ice walkable platform
      const body = ctx.createLinearGradient(pl.x, pl.y, pl.x, pl.y + Math.min(pl.h, 120));
      if (pl.style === "ice") {
        body.addColorStop(0, "#4e9cb8");
        body.addColorStop(0.35, "#235c78");
        body.addColorStop(1, "#0d2a3d");
      } else {
        body.addColorStop(0, "#204761");
        body.addColorStop(0.18, "#16354a");
        body.addColorStop(1, "#081926");
      }
      ctx.fillStyle = body;
      roundRect(ctx, pl.x, pl.y, pl.w, pl.h, 5);
      ctx.fill();

      // Frosted snow/ice cap along top edge
      const cap = ctx.createLinearGradient(pl.x, pl.y, pl.x, pl.y + 8);
      cap.addColorStop(0, "#e5fbff");
      cap.addColorStop(1, "#79d9f5");
      ctx.fillStyle = cap;
      roundRect(ctx, pl.x, pl.y, pl.w, 6, 3);
      ctx.fill();

      // Structural trim line & rivets
      ctx.strokeStyle = "rgba(135, 225, 255, 0.25)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(pl.x + 1, pl.y + 1, pl.w - 2, pl.h - 2);

      if (pl.style === "steel" && pl.h > 40) {
        ctx.strokeStyle = "rgba(120, 210, 245, 0.10)";
        for (let sx = pl.x + 48; sx < pl.x + pl.w - 20; sx += 56) {
          ctx.beginPath();
          ctx.moveTo(sx, pl.y + 12);
          ctx.lineTo(sx, pl.y + pl.h);
          ctx.stroke();
        }
        // Subtle glowing cyan cryo seams
        ctx.fillStyle = "rgba(43, 228, 255, 0.35)";
        for (let sx = pl.x + 28; sx < pl.x + pl.w - 28; sx += 110) {
          ctx.fillRect(sx, pl.y + 20, 34, 3);
        }
      }

      if (pl.style === "ice") {
        this._drawIcicles(ctx, pl.x + 10, pl.y + pl.h, pl.w - 20, "rgba(155, 232, 255, 0.65)");
      }
      ctx.restore();
    }

    _drawIcicles(ctx, startX, y, width, color) {
      ctx.fillStyle = color;
      const step = 18;
      for (let x = startX; x < startX + width - 6; x += step) {
        const ih = 5 + ((Math.sin(x * 0.31) * 0.5 + 0.5) * 11);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 7, y);
        ctx.lineTo(x + 3.5, y + ih);
        ctx.closePath();
        ctx.fill();
      }
    }

    _drawMovingPlatform(ctx, mp, t) {
      ctx.save();
      // Guide rail connecting endpoints
      ctx.strokeStyle = "rgba(120, 215, 255, 0.25)";
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(mp.x1 + mp.w / 2, mp.y1 + mp.h / 2);
      ctx.lineTo(mp.x2 + mp.w / 2, mp.y2 + mp.h / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Platform carriage
      const g = ctx.createLinearGradient(mp.x, mp.y, mp.x, mp.y + mp.h);
      g.addColorStop(0, "#d2f5ff");
      g.addColorStop(0.28, "#3e83a6");
      g.addColorStop(1, "#122f45");
      ctx.fillStyle = g;
      roundRect(ctx, mp.x, mp.y, mp.w, mp.h, 6);
      ctx.fill();
      ctx.strokeStyle = "#9ef0ff";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Glowing brass-cyan underside thruster light
      const pulse = 0.65 + 0.35 * Math.sin(t * 6);
      ctx.fillStyle = `rgba(255, 198, 72, ${pulse})`;
      ctx.fillRect(mp.x + 12, mp.y + mp.h - 4, 16, 3);
      ctx.fillRect(mp.x + mp.w - 28, mp.y + mp.h - 4, 16, 3);
      ctx.restore();
    }

    _drawFracture(ctx, fr, fs, t) {
      if (fs && fs.state === "gone") {
        // Faint ice outline showing it will regenerate
        ctx.save();
        ctx.strokeStyle = "rgba(145, 232, 255, 0.25)";
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(fr.x + 2, fr.y + 2, fr.w - 4, fr.h - 4);
        ctx.restore();
        return;
      }

      ctx.save();
      const cracking = fs && fs.state === "cracking";
      const jx = cracking ? (Math.random() - 0.5) * 4.5 : 0;
      const jy = cracking ? (Math.random() - 0.5) * 3 : 0;
      const x = fr.x + jx;
      const y = fr.y + jy;

      const g = ctx.createLinearGradient(x, y, x, y + fr.h);
      g.addColorStop(0, cracking ? "#ffe1ec" : "#c7f4ff");
      g.addColorStop(0.55, cracking ? "#ff7aa2" : "#44b3d4");
      g.addColorStop(1, cracking ? "#7d1c38" : "#16506b");
      ctx.fillStyle = g;
      roundRect(ctx, x, y, fr.w, fr.h, 4);
      ctx.fill();

      ctx.strokeStyle = cracking ? "#ff4d6d" : "#e3fcff";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Jagged crystalline fracture cracks
      ctx.strokeStyle = cracking
        ? "#ffffff"
        : `rgba(255, 255, 255, ${0.55 + 0.2 * Math.sin(t * 3 + x * 0.05)})`;
      ctx.lineWidth = cracking ? 2 : 1.3;
      ctx.beginPath();
      ctx.moveTo(x + fr.w * 0.18, y);
      ctx.lineTo(x + fr.w * 0.34, y + fr.h * 0.55);
      ctx.lineTo(x + fr.w * 0.28, y + fr.h);
      ctx.moveTo(x + fr.w * 0.34, y + fr.h * 0.55);
      ctx.lineTo(x + fr.w * 0.62, y + fr.h * 0.42);
      ctx.lineTo(x + fr.w * 0.78, y + fr.h);
      ctx.moveTo(x + fr.w * 0.62, y + fr.h * 0.42);
      ctx.lineTo(x + fr.w * 0.76, y);
      ctx.stroke();

      // Tiny warning triangle glyph on hover/cracking
      if (cracking) {
        ctx.fillStyle = "rgba(255, 77, 109, 0.9)";
        ctx.font = "bold 10px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillText("!", x + fr.w / 2, y - 5);
      }
      ctx.restore();
    }

    _drawBarrier(ctx, b, state, t) {
      const open = FB.isBarrierOpen(b, state);
      const col = COLORS[b.phase];
      ctx.save();

      // Top & bottom projector caps
      ctx.fillStyle = "#1c394d";
      ctx.fillRect(b.x - 4, b.y - 8, b.w + 8, 10);
      ctx.fillRect(b.x - 4, b.y + b.h - 2, b.w + 8, 10);
      ctx.fillStyle = open ? "rgba(255,255,255,0.22)" : col.main;
      ctx.fillRect(b.x, b.y - 4, b.w, 4);
      ctx.fillRect(b.x, b.y + b.h, b.w, 4);

      if (open) {
        ctx.strokeStyle = col.main;
        ctx.globalAlpha = 0.24;
        ctx.setLineDash([7, 9]);
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x + 5, b.y + 4, b.w - 10, b.h - 8);
        ctx.setLineDash([]);
        ctx.globalAlpha = 0.65;
        ctx.fillStyle = col.light;
        ctx.font = "bold 11px Consolas, monospace";
        ctx.textAlign = "center";
        const tag = b.phase === "amber" ? (b.group === 1 ? "I" : "II") : "OPEN";
        ctx.fillText(tag, b.x + b.w / 2, b.y + b.h / 2 + 4);
        ctx.restore();
        return;
      }

      // Solid glowing barrier
      const pulse = 0.78 + 0.22 * Math.sin(t * 6.5 + b.x * 0.02);
      const g = ctx.createLinearGradient(b.x, b.y, b.x + b.w, b.y);
      g.addColorStop(0, col.dark);
      g.addColorStop(0.3, col.main);
      g.addColorStop(0.5, col.light);
      g.addColorStop(0.7, col.main);
      g.addColorStop(1, col.dark);

      ctx.shadowColor = col.main;
      ctx.shadowBlur = 22 * pulse;
      ctx.fillStyle = g;
      ctx.globalAlpha = 0.88;
      roundRect(ctx, b.x + 2, b.y + 2, b.w - 4, b.h - 4, 4);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      // Distinct internal motif per phase
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 1.4;
      if (b.phase === "red") {
        // Horizontal laser-lock ribs
        for (let yy = b.y + 18; yy < b.y + b.h - 12; yy += 22) {
          ctx.beginPath();
          ctx.moveTo(b.x + 4, yy);
          ctx.lineTo(b.x + b.w - 4, yy);
          ctx.stroke();
        }
      } else if (b.phase === "amber") {
        // Diagonal chevrons
        for (let yy = b.y + 14; yy < b.y + b.h - 10; yy += 24) {
          ctx.beginPath();
          ctx.moveTo(b.x + 4, yy + 10);
          ctx.lineTo(b.x + b.w / 2, yy);
          ctx.lineTo(b.x + b.w - 4, yy + 10);
          ctx.stroke();
        }
      } else {
        // Vertical frost wave lines
        ctx.beginPath();
        for (let yy = b.y + 6; yy < b.y + b.h - 6; yy += 6) {
          const xx = b.x + b.w / 2 + Math.sin(yy * 0.08 + t * 5) * 6;
          yy === b.y + 6 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy);
        }
        ctx.stroke();
      }

      // Badge on barrier center
      ctx.fillStyle = "rgba(5, 16, 26, 0.85)";
      roundRect(ctx, b.x - 3, b.y + b.h / 2 - 14, b.w + 6, 28, 6);
      ctx.fill();
      ctx.strokeStyle = col.main;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = col.light;
      ctx.font = "bold 11px Consolas, monospace";
      ctx.textAlign = "center";
      const label = b.phase === "amber" ? (b.group === 1 ? "I" : "II") : b.phase === "red" ? "R" : "C";
      ctx.fillText(label, b.x + b.w / 2, b.y + b.h / 2 + 4);

      ctx.restore();
    }

    _drawSwitch(ctx, sw, state, t) {
      const col = COLORS[sw.phase];
      const active =
        sw.phase === "amber" ? state.amberSet === 2 : sw.phase === "cyan" ? state.cyanHigh : state.redActive;
      ctx.save();
      // Pedestal
      ctx.fillStyle = "#19364a";
      roundRect(ctx, sw.x - 16, sw.y - 10, 32, 10, 3);
      ctx.fill();
      // Lever arm
      const angle = active ? 0.52 : -0.52;
      ctx.save();
      ctx.translate(sw.x, sw.y - 10);
      ctx.rotate(angle);
      ctx.strokeStyle = "#b8e6f5";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -32);
      ctx.stroke();
      ctx.fillStyle = col.main;
      ctx.shadowColor = col.main;
      ctx.shadowBlur = 14 + 6 * Math.sin(t * 5);
      ctx.beginPath();
      ctx.arc(0, -34, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.shadowBlur = 0;
      ctx.fillStyle = col.light;
      ctx.font = "bold 9.5px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(sw.label || sw.phase.toUpperCase(), sw.x, sw.y - 54);
      ctx.restore();
    }

    _drawWorldMonochord(ctx, mc, state, t) {
      ctx.save();
      const x = mc.x;
      const y = mc.y;
      const w = mc.w;
      const allLocked = mc.targets.every((tg) => state.lockedTargets[tg.id]);
      const primaryTarget = mc.targets.find((tg) => !state.lockedTargets[tg.id]) || mc.targets[0];
      const col = COLORS[primaryTarget.phase];

      // Support legs down to floor
      ctx.fillStyle = "#193649";
      ctx.fillRect(x + 8, y + 18, 12, 52);
      ctx.fillRect(x + w - 20, y + 18, 12, 52);

      // Resonance box base
      const box = ctx.createLinearGradient(x, y, x, y + 26);
      box.addColorStop(0, "#2d5873");
      box.addColorStop(1, "#122b3d");
      ctx.fillStyle = box;
      roundRect(ctx, x, y + 10, w, 18, 5);
      ctx.fill();
      ctx.strokeStyle = allLocked ? "#5ef2b6" : col.main;
      ctx.lineWidth = allLocked ? 2 : 1.6;
      ctx.stroke();

      // Anchor valve towers
      [x + 6, x + w - 6].forEach((ax) => {
        ctx.fillStyle = "#d9c287";
        roundRect(ctx, ax - 5, y - 10, 10, 26, 3);
        ctx.fill();
        ctx.fillStyle = allLocked ? "#5ef2b6" : col.main;
        ctx.shadowColor = allLocked ? "#5ef2b6" : col.main;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(ax, y - 10, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Vibrating string divided at bridgePos
      const sx1 = x + 6;
      const sx2 = x + w - 6;
      const span = sx2 - sx1;
      const bx = sx1 + span * mc.bridgePos;
      const amp = (mc.pluckAmp || 0) * 14 + (allLocked ? 2.5 : 1.2);
      const sy = y - 1;

      const drawSeg = (xA, xB, freqMult, stroke) => {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 2.4;
        ctx.shadowColor = stroke;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        const segW = xB - xA;
        const steps = 20;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const xx = xA + segW * u;
          const yy = sy + Math.sin(u * Math.PI) * Math.sin(t * 28 * freqMult) * amp;
          i === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      };

      drawSeg(sx1, bx, 1 / Math.max(0.15, mc.bridgePos), col.light);
      drawSeg(bx, sx2, 1 / Math.max(0.15, 1 - mc.bridgePos), allLocked ? "#5ef2b6" : col.main);

      // Movable bridge carriage
      ctx.fillStyle = "#f2cf78";
      roundRect(ctx, bx - 5, y - 12, 10, 26, 3);
      ctx.fill();
      ctx.strokeStyle = "#5c3f05";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Floating rotating Fresnel prism crystal beside monochord
      const px = x + w + 22;
      const py = y - 24 + Math.sin(t * 2.4 + x * 0.01) * 5;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(t * 0.7);
      ctx.fillStyle = allLocked ? "#5ef2b6" : col.main;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(7, 0);
      ctx.lineTo(0, 10);
      ctx.lineTo(-7, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Target signifier floating above
      const bob = Math.sin(t * 3 + x * 0.02) * 3;
      ctx.fillStyle = "rgba(6, 20, 32, 0.88)";
      roundRect(ctx, x + w / 2 - 48, y - 48 + bob, 96, 22, 11);
      ctx.fill();
      ctx.strokeStyle = allLocked ? "#5ef2b6" : col.main;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = allLocked ? "#8dffcf" : col.light;
      ctx.font = "bold 10.5px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(
        allLocked ? "TUNED ✓" : `${primaryTarget.a}:${primaryTarget.b} ${primaryTarget.phase.toUpperCase()}`,
        x + w / 2,
        y - 33.5 + bob
      );

      ctx.restore();
    }

    _drawCheckpoint(ctx, cp, active, t) {
      ctx.save();
      const x = cp.x;
      const y = cp.y;
      // Base
      ctx.fillStyle = "#19364a";
      roundRect(ctx, x - 18, y - 10, 36, 10, 3);
      ctx.fill();
      // Crystal spire
      ctx.fillStyle = active ? "#6ff7cb" : "#3a657f";
      if (active) {
        ctx.shadowColor = "#5ef2b6";
        ctx.shadowBlur = 20;
      }
      ctx.beginPath();
      ctx.moveTo(x, y - 62);
      ctx.lineTo(x + 11, y - 36);
      ctx.lineTo(x + 8, y - 10);
      ctx.lineTo(x - 8, y - 10);
      ctx.lineTo(x - 11, y - 36);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;

      if (active) {
        ctx.save();
        ctx.translate(x, y - 38);
        ctx.rotate(t * 1.4);
        ctx.strokeStyle = "rgba(94, 242, 182, 0.75)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawExitDoor(ctx, exit, state, t) {
      const unlocked = FB.areExitSealsSatisfied(state);
      const x = exit.x;
      const y = exit.y;
      const r = 64;
      ctx.save();

      // Floor anchor plinth
      ctx.fillStyle = "#163144";
      roundRect(ctx, x - 78, y + r - 12, 156, 20, 6);
      ctx.fill();

      // Outer armored iris frame
      ctx.fillStyle = "#1a3c52";
      ctx.beginPath();
      ctx.arc(x, y, r + 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = unlocked ? "#8cffe0" : "rgba(154, 224, 255, 0.45)";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Interior aurora portal or sealed shutters
      if (unlocked) {
        const portal = ctx.createRadialGradient(x, y, 4, x, y, r);
        portal.addColorStop(0, "#ffffff");
        portal.addColorStop(0.35, "#7ef7ff");
        portal.addColorStop(0.75, "#118db3");
        portal.addColorStop(1, "#052538");
        ctx.fillStyle = portal;
        ctx.shadowColor = "#7ef7ff";
        ctx.shadowBlur = 32;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Rotating Fresnel rings inside portal
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(t * 0.9);
        ctx.strokeStyle = "rgba(255,255,255,0.65)";
        ctx.lineWidth = 2;
        ctx.setLineDash([16, 12]);
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = "#0a1e2e";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        // Closed radial iris blades
        ctx.strokeStyle = "rgba(154, 224, 255, 0.35)";
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3 + 0.25;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
          ctx.stroke();
        }
      }

      // Seal indicator gems along top arc
      const req = state.level.sealsRequired;
      req.forEach((ph, i) => {
        const ang = -Math.PI / 2 + (i - (req.length - 1) / 2) * 0.38;
        const gx = x + Math.cos(ang) * (r + 14);
        const gy = y + Math.sin(ang) * (r + 14);
        const lit = FB.isSealLit(ph, state);
        const col = COLORS[ph];
        ctx.fillStyle = lit ? col.main : "#0f2433";
        ctx.strokeStyle = col.main;
        ctx.lineWidth = 2;
        if (lit) {
          ctx.shadowColor = col.main;
          ctx.shadowBlur = 12;
        }
        ctx.beginPath();
        ctx.arc(gx, gy, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      ctx.fillStyle = unlocked ? "#d8fffa" : "#9dc5db";
      ctx.font = "bold 10.5px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(unlocked ? "EXIT UNSEALED" : "SEALS LOCKED", x, y - r - 24);
      ctx.restore();
    }

    _drawPlayer(ctx, p, state, t) {
      ctx.save();
      const cx = p.x + p.w / 2;
      const bottomY = p.y + p.h;
      const dir = p.facing;

      // Ground contact shadow
      if (p.onGround) {
        ctx.fillStyle = "rgba(0, 10, 20, 0.45)";
        ctx.beginPath();
        ctx.ellipse(cx, bottomY, 14, 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Trailing physics scarf
      if (p.scarf && p.scarf.length > 1) {
        ctx.save();
        ctx.strokeStyle = "#ffb703";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        p.scarf.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.stroke();
        ctx.restore();
      }

      ctx.translate(cx, bottomY);
      ctx.scale(p.squashX * dir, p.squashY);

      const walkCycle = p.onGround && Math.abs(p.vx) > 12 ? Math.sin(t * 13) * 6 : 0;

      // Back Fresnel bellows pack
      ctx.fillStyle = "#c9a45c";
      roundRect(ctx, -16, -33, 10, 20, 3);
      ctx.fill();
      ctx.fillStyle = "#2be4ff";
      ctx.shadowColor = "#2be4ff";
      ctx.shadowBlur = 10;
      ctx.fillRect(-14, -27, 6, 8);
      ctx.shadowBlur = 0;

      // Legs
      ctx.fillStyle = "#122638";
      roundRect(ctx, -7 + walkCycle, -12, 7, 12, 3);
      ctx.fill();
      roundRect(ctx, 1 - walkCycle, -12, 7, 12, 3);
      ctx.fill();

      // Parka torso
      const coat = ctx.createLinearGradient(0, -34, 0, -10);
      coat.addColorStop(0, "#d7eef7");
      coat.addColorStop(1, "#5f9db8");
      ctx.fillStyle = coat;
      roundRect(ctx, -10, -32, 20, 22, 6);
      ctx.fill();
      ctx.strokeStyle = "#19394f";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Hood & glowing visor
      ctx.fillStyle = "#eef9ff";
      ctx.beginPath();
      ctx.arc(0, -37, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#204963";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = "#2be4ff";
      ctx.shadowColor = "#2be4ff";
      ctx.shadowBlur = 8;
      roundRect(ctx, 1, -41, 9, 6, 3);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Subtle cold breathing puff
      if (Math.sin(t * 2.5) > 0.7) {
        ctx.fillStyle = "rgba(220, 248, 255, 0.35)";
        ctx.beginPath();
        ctx.arc(13, -36 - (Math.sin(t * 2.5) - 0.7) * 16, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    _drawParticles(ctx, particles) {
      ctx.save();
      particles.forEach((pt) => {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        if (pt.shape === "shard") {
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y - pt.size);
          ctx.lineTo(pt.x + pt.size * 0.8, pt.y);
          ctx.lineTo(pt.x, pt.y + pt.size);
          ctx.lineTo(pt.x - pt.size * 0.6, pt.y);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.restore();
    }

    // Magnified interactive monochord console renderer
    renderMonochordPanel(mc, activeTarget, state, t) {
      const ctx = this.mctx;
      if (!ctx || !mc) return;
      const W = this.monoCanvas.width;
      const H = this.monoCanvas.height;
      const padX = 52;
      const span = W - padX * 2;
      const sy = H * 0.52;

      ctx.clearRect(0, 0, W, H);

      // Subtle technical grid
      ctx.strokeStyle = "rgba(130, 210, 245, 0.08)";
      ctx.lineWidth = 1;
      for (let gx = padX; gx <= W - padX; gx += span / 12) {
        ctx.beginPath();
        ctx.moveTo(gx, 16);
        ctx.lineTo(gx, H - 16);
        ctx.stroke();
      }

      // Draw notch markers
      ctx.font = "11px Consolas, monospace";
      ctx.textAlign = "center";
      (mc.notches || []).forEach((n) => {
        const nx = padX + span * n;
        ctx.strokeStyle = "rgba(170, 232, 255, 0.28)";
        ctx.beginPath();
        ctx.moveTo(nx, sy - 30);
        ctx.lineTo(nx, sy + 30);
        ctx.stroke();

        // Friendly fraction label
        const fracLabel = this._prettyFrac(n);
        ctx.fillStyle = "rgba(165, 224, 245, 0.65)";
        ctx.fillText(fracLabel, nx, H - 14);
      });

      // Highlight target tolerance halos
      mc.targets.forEach((tg) => {
        const tx = padX + span * tg.pos;
        const tw = span * tg.tolerance * 2;
        const col = COLORS[tg.phase];
        const isCurrent = activeTarget && activeTarget.id === tg.id;
        ctx.fillStyle = isCurrent ? col.glow : "rgba(255,255,255,0.08)";
        ctx.globalAlpha = isCurrent ? 0.42 : 0.25;
        roundRect(ctx, tx - tw / 2, sy - 46, tw, 92, 8);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = col.main;
        ctx.lineWidth = isCurrent ? 2 : 1;
        ctx.stroke();
        ctx.fillStyle = col.light;
        ctx.font = "bold 11px Consolas, monospace";
        ctx.fillText(`${tg.a}:${tg.b}`, tx, 22);
      });

      // Rail beam beneath string
      ctx.fillStyle = "#16354d";
      roundRect(ctx, padX - 10, sy + 32, span + 20, 12, 6);
      ctx.fill();
      ctx.strokeStyle = "rgba(154, 224, 255, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Anchor pins
      [padX, W - padX].forEach((ax) => {
        ctx.fillStyle = "#e3c57c";
        roundRect(ctx, ax - 7, sy - 26, 14, 62, 4);
        ctx.fill();
      });

      // Vibrating segments
      const bx = padX + span * mc.bridgePos;
      const col = COLORS[(activeTarget && activeTarget.phase) || "cyan"];
      const matched = activeTarget && Math.abs(mc.bridgePos - activeTarget.pos) <= activeTarget.tolerance;
      const amp = (mc.pluckAmp || 0) * 28 + (matched ? 9 : 4);

      const drawWave = (x1, x2, freq, color) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = matched ? 3.8 : 3;
        ctx.shadowColor = color;
        ctx.shadowBlur = matched ? 18 : 10;
        ctx.beginPath();
        const segW = x2 - x1;
        for (let i = 0; i <= 48; i++) {
          const u = i / 48;
          const xx = x1 + segW * u;
          const yy =
            sy +
            Math.sin(u * Math.PI) * Math.sin(t * 24 * freq) * amp +
            Math.sin(u * Math.PI * 2) * Math.sin(t * 48 * freq) * amp * 0.16;
          i === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      };

      drawWave(padX, bx, 1 / Math.max(0.15, mc.bridgePos), matched ? "#5ef2b6" : col.light);
      drawWave(bx, W - padX, 1 / Math.max(0.15, 1 - mc.bridgePos), matched ? "#5ef2b6" : col.main);

      // Movable bridge carriage handle
      ctx.fillStyle = matched ? "#5ef2b6" : "#f5cf6e";
      ctx.shadowColor = matched ? "#5ef2b6" : "#ffb703";
      ctx.shadowBlur = 16;
      roundRect(ctx, bx - 9, sy - 34, 18, 78, 6);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#082030";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Segment dimension labels
      ctx.fillStyle = "#e3f9ff";
      ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText(`L₁ = ${(mc.bridgePos).toFixed(2)}`, (padX + bx) / 2, sy - 20);
      ctx.fillText(`L₂ = ${(1 - mc.bridgePos).toFixed(2)}`, (bx + W - padX) / 2, sy - 20);
    }

    _prettyFrac(v) {
      const table = [
        [1/5, "1/5"], [1/4, "1/4"], [2/7, "2/7"], [1/3, "1/3"], [3/8, "3/8"],
        [2/5, "2/5"], [3/7, "3/7"], [4/9, "4/9"], [1/2, "1/2"], [5/9, "5/9"],
        [4/7, "4/7"], [3/5, "3/5"], [5/8, "5/8"], [2/3, "2/3"], [5/7, "5/7"],
        [3/4, "3/4"], [4/5, "4/5"],
      ];
      for (const [n, s] of table) {
        if (Math.abs(v - n) < 0.01) return s;
      }
      return v.toFixed(2);
    }
  }

  FB.VaultRenderer = VaultRenderer;
})();
