(() => {
  const canvas = document.getElementById('field');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, dpr = 1, raf = 0, last = 0, clock = 0;
  let scrollProgress = 0, scrollRaf = 0;
  let nodes = [], pulses = [], ripples = [];
  let pointer = { x: -9999, y: -9999, active: false };
  let palette = {};

  function syncPalette() {
    const light = document.documentElement.dataset.theme === 'light';
    palette = light
      ? {
          cyan: '0,133,119',
          crimson: '214,31,69',
          edge: 0.14,
          node: 0.42,
          wave: 0.16,
          pulse: 0.85,
          glowCyanAlpha: 0.09,
          glowRedAlpha: 0.07,
        }
      : {
          cyan: '56,232,212',
          crimson: '255,46,84',
          edge: 0.16,
          node: 0.55,
          wave: 0.2,
          pulse: 0.95,
          glowCyanAlpha: 0.11,
          glowRedAlpha: 0.09,
        };
  }

  function isCalm() {
    return reduceQuery.matches || document.documentElement.dataset.dyslexia === '1';
  }

  function syncScrollProgress() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / max));
    if (progress === scrollProgress) return;
    scrollProgress = progress;
    if (isCalm()) renderFrame(0);
  }

  function queueScrollProgress() {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      syncScrollProgress();
    });
  }

  function initNodes() {
    const area = width * height;
    const target = Math.max(26, Math.min(68, Math.round(area / 22000)));
    const aspect = width / Math.max(1, height);
    const cols = Math.max(4, Math.round(Math.sqrt(target * aspect)));
    const rows = Math.max(4, Math.round(target / cols));
    const cellW = width / cols;
    const cellH = height / rows;
    nodes = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ang = Math.random() * Math.PI * 2;
        const speed = 7 + Math.random() * 11;
        nodes.push({
          x: (c + 0.14 + Math.random() * 0.72) * cellW,
          y: (r + 0.14 + Math.random() * 0.72) * cellH,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          ang,
          speed,
          turn: (Math.random() - 0.5) * 0.5,
          r: 1.4 + Math.random() * 1.6,
          glow: 0,
          crimson: Math.random() < 0.22,
        });
      }
    }
    pulses = [];
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initNodes();
    if (isCalm()) renderFrame(0);
  }

  function spawnPulse(fromIdx, crimson, hops) {
    if (pulses.length > 42) return;
    const a = nodes[fromIdx];
    if (!a) return;
    const maxDist2 = 210 * 210;
    let best = -1;
    let bestScore = Infinity;
    for (let i = 0; i < nodes.length; i++) {
      if (i === fromIdx) continue;
      const dx = nodes[i].x - a.x;
      const dy = nodes[i].y - a.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < maxDist2 && d2 > 900) {
        const score = d2 * (0.5 + Math.random());
        if (score < bestScore) {
          bestScore = score;
          best = i;
        }
      }
    }
    if (best !== -1) {
      pulses.push({
        a: fromIdx,
        b: best,
        t: 0,
        speed: 0.75 + Math.random() * 0.9,
        crimson: crimson ?? (Math.random() < 0.24),
        hops: hops ?? (1 + (Math.random() < 0.45 ? 1 : 0)),
      });
    }
  }

  function triggerRipple(x, y) {
    ripples.push({
      x: x ?? width * 0.35,
      y: y ?? height * 0.32,
      r: 8,
      maxR: Math.max(width, height) * 0.42,
      alpha: 0.65,
    });
    if (ripples.length > 5) ripples.shift();
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const dx = n.x - (x ?? width * 0.35);
      const dy = n.y - (y ?? height * 0.32);
      const d = Math.hypot(dx, dy);
      if (d < 220 && d > 1) {
        n.glow = Math.min(1, n.glow + 0.9);
        n.vx += (dx / d) * 26;
        n.vy += (dy / d) * 26;
        if (Math.random() < 0.55) spawnPulse(i, Math.random() < 0.42);
      }
    }
  }

  window.__pulseField = triggerRipple;

  function drawTelemetryWave() {
    const baseY = height * 0.89;
    const step = 6;
    const cycle = 340;
    const drift = clock * 85;
    const sampleY = (x) => {
      const p = ((x + drift) % cycle) / cycle;
      let spike = 0;
      if (p > 0.44 && p < 0.47) spike = -4 * Math.sin(((p - 0.44) / 0.03) * Math.PI);
      else if (p >= 0.47 && p < 0.5) spike = 8 * Math.sin(((p - 0.47) / 0.03) * Math.PI);
      else if (p >= 0.5 && p < 0.535) spike = -26 * Math.sin(((p - 0.5) / 0.035) * Math.PI);
      else if (p >= 0.535 && p < 0.565) spike = 12 * Math.sin(((p - 0.535) / 0.03) * Math.PI);
      else if (p >= 0.61 && p < 0.69) spike = -6 * Math.sin(((p - 0.61) / 0.08) * Math.PI);
      return baseY + spike + Math.sin(x * 0.025 + clock * 1.9) * 1.4;
    };
    ctx.beginPath();
    for (let x = 0; x <= width + step; x += step) {
      const y = sampleY(x);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(${palette.cyan},${palette.wave})`;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    const sweepX = (clock * 115) % Math.max(1, width);
    const sweepY = sampleY(sweepX);
    ctx.beginPath();
    ctx.arc(sweepX, sweepY, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${palette.crimson},0.85)`;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sweepX, sweepY, 8, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${palette.crimson},0.16)`;
    ctx.fill();
  }

  function drawAtmosphere() {
    const progress = isCalm() ? 0 : scrollProgress;
    const glow = (x, y, radius, color, alpha) => {
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(${color},${alpha})`);
      gradient.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };
    glow(width * 0.1 - 100, -height * 0.08 - progress * 100, Math.max(420, width * 0.46), palette.cyan, palette.glowCyanAlpha);
    glow(width * 0.92 + 140, height + 120 - progress * 240, Math.max(360, width * 0.38), palette.crimson, palette.glowRedAlpha);
  }

  function renderFrame(dt) {
    clock += dt;
    ctx.clearRect(0, 0, width, height);
    drawAtmosphere();

    const linkDist = width < 640 ? 135 : 175;
    const linkDist2 = linkDist * linkDist;
    const minDist = linkDist * 0.56;
    const minDist2 = minDist * minDist;
    const ptrDist2 = 205 * 205;

    // Update node motion (independent wandering + gentle pairwise anti-clumping)
    if (dt > 0) {
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.turn += (Math.random() - 0.5) * dt * 2.4;
        n.turn = Math.max(-0.9, Math.min(0.9, n.turn * (1 - dt * 0.8)));
        n.ang += n.turn * dt;
        const targetVx = Math.cos(n.ang) * n.speed;
        const targetVy = Math.sin(n.ang) * n.speed;
        const blend = Math.min(1, dt * 1.4);
        n.vx += (targetVx - n.vx) * blend;
        n.vy += (targetVy - n.vy) * blend;
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        n.glow = Math.max(0, n.glow - dt * 1.15);

        if (n.x < -30) n.x = width + 30;
        else if (n.x > width + 30) n.x = -30;
        if (n.y < -30) n.y = height + 30;
        else if (n.y > height + 30) n.y = -30;
      }

      if (Math.random() < dt * 2.2 && nodes.length > 2) {
        spawnPulse(Math.floor(Math.random() * nodes.length));
      }
    }

    // Draw sparse attention edges & apply soft repulsion so nodes never bunch up
    ctx.lineWidth = 0.85;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (dt > 0 && d2 < minDist2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const push = ((minDist - d) / minDist) * 28 * dt;
          const nx = dx / d;
          const ny = dy / d;
          a.vx += nx * push;
          a.vy += ny * push;
          b.vx -= nx * push;
          b.vy -= ny * push;
        }
        if (d2 < linkDist2) {
          const factor = 1 - d2 / linkDist2;
          let boost = 0;
          if (pointer.active) {
            const mx = (a.x + b.x) * 0.5 - pointer.x;
            const my = (a.y + b.y) * 0.5 - pointer.y;
            const md2 = mx * mx + my * my;
            if (md2 < ptrDist2) boost = (1 - md2 / ptrDist2) * 0.28;
          }
          const col = (a.crimson && b.crimson) ? palette.crimson : palette.cyan;
          ctx.strokeStyle = `rgba(${col},${(factor * palette.edge + boost).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      if (pointer.active) {
        const pdx = a.x - pointer.x;
        const pdy = a.y - pointer.y;
        const pd2 = pdx * pdx + pdy * pdy;
        if (pd2 < ptrDist2) {
          const f = 1 - pd2 / ptrDist2;
          ctx.strokeStyle = `rgba(${palette.crimson},${(f * 0.24).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    }

    // Draw expanding prompt ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      if (dt > 0) {
        rp.r += dt * 290;
        rp.alpha = Math.max(0, 0.6 * (1 - rp.r / rp.maxR));
      }
      if (rp.alpha <= 0.01) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${palette.crimson},${(rp.alpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r * 0.84, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${palette.cyan},${(rp.alpha * 0.45).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Draw propagating token pulses
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      if (dt > 0) p.t += dt * p.speed;
      if (p.t >= 1) {
        const dst = nodes[p.b];
        if (dst) {
          dst.glow = 1;
          if (p.hops > 0) {
            spawnPulse(p.b, p.crimson, p.hops - 1);
          }
        }
        pulses.splice(i, 1);
        continue;
      }
      const a = nodes[p.a], b = nodes[p.b];
      if (!a || !b) {
        pulses.splice(i, 1);
        continue;
      }
      const x = a.x + (b.x - a.x) * p.t;
      const y = a.y + (b.y - a.y) * p.t;
      const col = p.crimson ? palette.crimson : palette.cyan;
      ctx.beginPath();
      ctx.arc(x, y, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col},${palette.pulse})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col},0.16)`;
      ctx.fill();
    }

    // Draw nodes
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const col = n.crimson ? palette.crimson : palette.cyan;
      const alpha = Math.min(1, palette.node + n.glow * 0.45);
      if (n.glow > 0.05) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 6 * n.glow, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col},${(n.glow * 0.22).toFixed(3)})`;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r + n.glow * 1.1, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col},${alpha.toFixed(3)})`;
      ctx.fill();
    }

    drawTelemetryWave();
  }

  function loop(ts) {
    if (document.hidden || isCalm()) {
      raf = 0;
      return;
    }
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
    last = ts;
    renderFrame(dt);
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (isCalm()) {
      renderFrame(0);
      return;
    }
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(loop);
    }
  }

  function stop() {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  syncPalette();
  resize();
  syncScrollProgress();
  start();

  setTimeout(() => {
    if (!isCalm()) triggerRipple(width * 0.28, height * 0.28);
  }, 320);

  window.addEventListener('resize', () => { resize(); queueScrollProgress(); }, { passive: true });
  window.addEventListener('scroll', queueScrollProgress, { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  window.addEventListener('themechange', () => {
    syncPalette();
    if (isCalm()) {
      stop();
      renderFrame(0);
    } else {
      start();
    }
  });
  reduceQuery.addEventListener?.('change', () => {
    if (isCalm()) {
      stop();
      renderFrame(0);
    } else {
      start();
    }
  });

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointer.active = false;
  }, { passive: true });

  window.addEventListener('click', (e) => {
    if (isCalm()) return;
    if (e.target.closest('a,button,dialog,.log')) return;
    triggerRipple(e.clientX, e.clientY);
  });
})();
