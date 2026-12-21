/* === MODULE: CANVAS RENDERER (Reverse: 1999 British Vintage Arena - Upgraded VFX) === */

function drawStarPolygon(ctx, cx, cy, spikes, outerR, innerR, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rot + (i * Math.PI) / spikes;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawJaggedLightning(ctx, x1, y1, x2, y2, segments, jitter, seed) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const wave = Math.sin(seed + i * 2.7) * 0.65 + Math.cos(seed * 1.4 + i * 4.1) * 0.35;
    const off = wave * jitter * Math.sin(t * Math.PI);
    ctx.lineTo(x1 + dx * t + nx * off, y1 + dy * t + ny * off);
  }
  ctx.lineTo(x2, y2);
}

function drawArena(ctx) {
  const S = state.arenaSize;
  const C = state.cellSize;
  const now = state.battleTime || (performance.now() * 0.001);
  ctx.save();

  // Screen shake
  if (state.shakeTime > 0) {
    const sx = (Math.random() - 0.5) * 2 * state.shakeMag;
    const sy = (Math.random() - 0.5) * 2 * state.shakeMag;
    ctx.translate(sx, sy);
  }

  // 1. Vintage British Checkered Board + Art-Deco Compass
  for (let r = 0; r < GRID_CELLS; r++) {
    for (let c = 0; c < GRID_CELLS; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#1b1612' : '#15110e';
      ctx.fillRect(c * C, r * C, C, C);
    }
  }
  ctx.strokeStyle = 'rgba(207, 169, 104, 0.13)';
  ctx.lineWidth = 1;
  for (let i = 1; i < GRID_CELLS; i++) {
    const pos = Math.round(i * C) + 0.5;
    ctx.beginPath(); ctx.moveTo(pos, 0); ctx.lineTo(pos, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, pos); ctx.lineTo(S, pos); ctx.stroke();
  }
  // Center compass emblem
  ctx.strokeStyle = 'rgba(207, 169, 104, 0.16)';
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(S / 2, S / 2, C * 1.1, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(S / 2, S / 2, C * 0.25, 0, Math.PI * 2); ctx.stroke();

  // 2. Isolde Burning Outer Zone (even-odd fire exterior + glowing ring + orbiting embers)
  if (state.isoldeZone) {
    const iz = state.isoldeZone;
    const pulse = 0.5 + 0.5 * Math.sin(now * 6.5);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, S, S);
    ctx.arc(iz.cx, iz.cy, Math.max(2, iz.radius), 0, Math.PI * 2, true);
    ctx.fillStyle = `rgba(220, 56, 22, ${0.22 + pulse * 0.08})`;
    ctx.fill('evenodd');

    // Inner rim glow
    ctx.beginPath();
    ctx.arc(iz.cx, iz.cy, Math.max(2, iz.radius), 0, Math.PI * 2);
    ctx.shadowColor = '#f97316';
    ctx.shadowBlur = 14;
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 2.8;
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = -now * 28;
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.75)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.setLineDash([]);

    // Orbiting fire embers along perimeter
    const emberCount = 12;
    for (let i = 0; i < emberCount; i++) {
      const ea = now * 0.9 + (i * Math.PI * 2) / emberCount;
      const ex = iz.cx + Math.cos(ea) * iz.radius;
      const ey = iz.cy + Math.sin(ea) * iz.radius;
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#fb923c';
      ctx.beginPath();
      ctx.arc(ex, ey, 2.2 + (i % 3) * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 3. Hedone 2s Glowing Fire Trails
  for (const ft of state.fireTrails) {
    const ratio = Math.max(0, Math.min(1, ft.life / 2.0));
    ctx.save();
    const grad = ctx.createRadialGradient(ft.x, ft.y, 1, ft.x, ft.y, ft.radius * 1.2);
    grad.addColorStop(0, `rgba(254, 215, 170, ${0.52 * ratio})`);
    grad.addColorStop(0.5, `rgba(249, 115, 22, ${0.38 * ratio})`);
    grad.addColorStop(1, 'rgba(225, 29, 72, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(ft.x, ft.y, ft.radius * 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // 4. Ground Zones (Beryl Rune, Aisling Rune, Sotheby Pool, Hedone Fire)
  for (const z of state.zones) {
    ctx.save();
    if (z.type === 'echosong_droplet') {
      const prog = Math.max(0, Math.min(1, 1 - z.delay / (z.maxDelay || 0.27)));
      // Landing ring on ground (0.25 cell radius)
      ctx.fillStyle = `rgba(45, 212, 191, ${0.14 + prog * 0.22})`;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(94, 234, 212, ${0.45 + prog * 0.45})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.stroke();
      // Falling teardrop descending onto target ring
      const dropY = z.y - (1 - prog) * 30;
      const dropS = 4.2 + prog * 2.4;
      ctx.fillStyle = z.team === 'player' ? 'rgba(94, 234, 212, 0.92)' : 'rgba(56, 189, 248, 0.92)';
      ctx.beginPath();
      ctx.moveTo(z.x, dropY - dropS * 1.35);
      ctx.quadraticCurveTo(z.x + dropS, dropY, z.x, dropY + dropS * 0.85);
      ctx.quadraticCurveTo(z.x - dropS, dropY, z.x, dropY - dropS * 1.35);
      ctx.fill();
    } else if (z.type === 'beryl_rune' || z.type === 'aisling_rune') {
      const prog = Math.max(0, Math.min(1, 1 - z.delay / (z.maxDelay || 0.5)));
      const isBeryl = z.type === 'beryl_rune';
      const rgb = isBeryl ? '167, 139, 250' : '56, 189, 248';
      const grad = ctx.createRadialGradient(z.x, z.y, 2, z.x, z.y, z.radius);
      grad.addColorStop(0, `rgba(${rgb}, ${0.34 + prog * 0.18})`);
      grad.addColorStop(0.7, `rgba(${rgb}, ${0.14 + prog * 0.12})`);
      grad.addColorStop(1, `rgba(${rgb}, 0.04)`);
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.fill();

      // Rotating arcane dashed outer border
      ctx.strokeStyle = z.color;
      ctx.lineWidth = 2.2;
      ctx.shadowColor = z.color;
      ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;

      // Converging inner warning ring (from outer edge inward or expanding core)
      ctx.strokeStyle = isBeryl ? '#f5d0fe' : '#e0f2fe';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(z.x, z.y, Math.max(2, z.radius * (1 - prog * 0.85)), 0, Math.PI * 2); ctx.stroke();

      // Filling core blast indicator
      ctx.fillStyle = `rgba(${rgb}, ${0.22 + prog * 0.32})`;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius * prog, 0, Math.PI * 2); ctx.fill();

      // Inner geometric star sigil
      ctx.save();
      ctx.translate(z.x, z.y);
      ctx.rotate(now * (isBeryl ? 1.8 : -2.2));
      ctx.strokeStyle = isBeryl ? 'rgba(245, 208, 254, 0.55)' : 'rgba(224, 242, 254, 0.6)';
      ctx.lineWidth = 1.2;
      drawStarPolygon(ctx, 0, 0, isBeryl ? 6 : 4, z.radius * 0.45, z.radius * 0.22, 0);
      ctx.stroke();
      ctx.restore();
    } else if (z.type === 'sotheby_pool') {
      const lifeRatio = Math.max(0, Math.min(1, z.life / (z.maxLife || 5.0)));
      const fade = Math.min(1, z.life / 0.6);
      const grad = ctx.createRadialGradient(z.x, z.y, 3, z.x, z.y, z.radius);
      grad.addColorStop(0, `rgba(110, 231, 183, ${0.42 * fade})`);
      grad.addColorStop(0.65, `rgba(16, 185, 129, ${0.26 * fade})`);
      grad.addColorStop(1, `rgba(5, 150, 105, ${0.06 * fade})`);
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.fill();

      // Dashed rim + countdown arc
      ctx.strokeStyle = `rgba(52, 211, 153, ${0.55 * fade})`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = `rgba(167, 243, 208, ${0.9 * fade})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(z.x, z.y, z.radius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lifeRatio);
      ctx.stroke();

      // Bubbling potion motes
      for (let k = 0; k < 5; k++) {
        const ang = k * 1.37 + now * 0.9;
        const distR = z.radius * (0.2 + 0.55 * ((Math.sin(now * 2.2 + k * 2.1) + 1) * 0.5));
        const bx = z.x + Math.cos(ang) * distR;
        const by = z.y + Math.sin(ang) * distR;
        ctx.fillStyle = `rgba(209, 250, 229, ${0.65 * fade})`;
        ctx.beginPath(); ctx.arc(bx, by, 2.2 + (k % 2) * 1.1, 0, Math.PI * 2); ctx.fill();
      }

      // Remaining timer label
      ctx.fillStyle = `rgba(236, 253, 245, ${0.88 * fade})`;
      ctx.font = '700 10px Inter, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(`${z.life.toFixed(1)}s`, z.x, z.y + z.radius * 0.55);
    } else if (z.type === 'hedone_fire') {
      const fade = Math.min(1, z.life / 0.5);
      const pulse = 0.5 + 0.5 * Math.sin(now * 10);
      const grad = ctx.createRadialGradient(z.x, z.y, 4, z.x, z.y, z.radius);
      grad.addColorStop(0, `rgba(254, 205, 211, ${(0.38 + pulse * 0.1) * fade})`);
      grad.addColorStop(0.55, `rgba(244, 63, 94, ${0.30 * fade})`);
      grad.addColorStop(1, `rgba(159, 18, 57, ${0.05 * fade})`);
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = `rgba(251, 113, 133, ${0.85 * fade})`;
      ctx.lineWidth = 2;
      ctx.shadowColor = '#f43f5e';
      ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;

      // Flickering flame licks
      for (let k = 0; k < 6; k++) {
        const a = now * 2.1 + k * (Math.PI / 3);
        const fx = z.x + Math.cos(a) * z.radius * 0.85;
        const fy = z.y + Math.sin(a) * z.radius * 0.85;
        ctx.fillStyle = `rgba(253, 224, 71, ${0.7 * fade})`;
        ctx.beginPath(); ctx.arc(fx, fy, 2.3, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  // 5. Semmelweis Blood Domain & Rubuska Shadow Domain (with Tether & 9 Flapping Bats)
  for (const b of state.balls) {
    if (b.hp <= 0) continue;
    if (b.echosongRainTimer > 0 && !b.offField) {
      ctx.save();
      const grad = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, 1.8 * C);
      grad.addColorStop(0, 'rgba(45, 212, 191, 0.16)');
      grad.addColorStop(1, 'rgba(45, 212, 191, 0.03)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(b.x, b.y, 1.8 * C, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.55)';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.arc(b.x, b.y, 1.8 * C, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    if ((b.bkornMarkTimer || 0) > 0 && !b.offField) {
      ctx.save();
      const rot = now * 3.0;
      const rr = b.radius + 6;
      ctx.strokeStyle = 'rgba(96, 165, 250, 0.92)';
      ctx.lineWidth = 2.2;
      for (let k = 0; k < 4; k++) {
        const a0 = rot + k * Math.PI * 0.5 - 0.3;
        ctx.beginPath();
        ctx.arc(b.x, b.y, rr, a0, a0 + 0.6);
        ctx.stroke();
      }
      ctx.restore();
    }
    if (b.id === 'bkornblume' && !b.offField) {
      const scanR = 3.75 * C;
      const ang = b.bkornScanAngle || 0;
      ctx.save();
      // Dashed 3.5-cell radar boundary
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.25)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(b.x, b.y, scanR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      // Trailing radar sweep wedge
      const trailArc = 0.55;
      ctx.fillStyle = 'rgba(59, 130, 246, 0.14)';
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.arc(b.x, b.y, scanR, ang - trailArc, ang);
      ctx.closePath();
      ctx.fill();
      // Leading crisp radar beam
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.85)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x + Math.cos(ang) * scanR, b.y + Math.sin(ang) * scanR);
      ctx.stroke();
      ctx.restore();
    }
    if (b.id === 'echosong' && !b.offField) {
      ctx.save();
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.24)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(b.x, b.y, 3.0 * C, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (b.id === 'semmelweis' && !b.offField) {
      const domR = 1.75 * C;
      const pulse = 0.5 + 0.5 * Math.sin(now * 5.2);
      ctx.save();
      const grad = ctx.createRadialGradient(b.x, b.y, b.radius * 0.5, b.x, b.y, domR);
      grad.addColorStop(0, `rgba(220, 38, 38, ${0.24 + pulse * 0.08})`);
      grad.addColorStop(0.7, 'rgba(153, 27, 27, 0.14)');
      grad.addColorStop(1, 'rgba(127, 29, 29, 0.02)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(b.x, b.y, domR, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = 'rgba(248, 113, 113, 0.65)';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(b.x, b.y, domR, 0, Math.PI * 2); ctx.stroke();

      ctx.strokeStyle = 'rgba(252, 165, 165, 0.38)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = -now * 18;
      ctx.beginPath(); ctx.arc(b.x, b.y, domR * 0.72, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
    if (b.rubuskaShadow) {
      const sh = b.rubuskaShadow;
      const domR = 2.25 * C;
      const lifeRatio = Math.max(0, Math.min(1, sh.timer / (sh.maxTimer || 5.0)));
      ctx.save();
      // Dark crimson radial domain (Rubuska body is off-field inside the shadow)
      // Remaining duration arc
      ctx.strokeStyle = 'rgba(253, 164, 175, 0.85)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(sh.x, sh.y, domR + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lifeRatio);
      ctx.stroke();

      // Dark crimson radial domain
      const grad = ctx.createRadialGradient(sh.x, sh.y, 4, sh.x, sh.y, domR);
      grad.addColorStop(0, 'rgba(76, 5, 25, 0.58)');
      grad.addColorStop(0.65, 'rgba(159, 18, 57, 0.32)');
      grad.addColorStop(1, 'rgba(159, 18, 57, 0.06)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, domR, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2.2;
      ctx.shadowColor = '#e11d48';
      ctx.shadowBlur = 12;
      ctx.setLineDash([8, 5]);
      ctx.lineDashOffset = now * 22;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, domR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.shadowBlur = 0;

      // 9 animated flapping bat silhouettes orbiting inside domain
      for (let i = 0; i < 9; i++) {
        const orbitA = now * (1.8 + (i % 3) * 0.45) * (i % 2 === 0 ? 1 : -1) + i * 0.72;
        const orbitR = domR * (0.28 + ((i * 19) % 10) * 0.062);
        const bx = sh.x + Math.cos(orbitA) * orbitR;
        const by = sh.y + Math.sin(orbitA) * orbitR;
        const flap = Math.sin(now * 16 + i * 1.7) * 4.2;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(orbitA + Math.PI / 2);
        ctx.fillStyle = i % 3 === 0 ? '#fda4af' : '#1f0711';
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(0, -2.5);
        ctx.quadraticCurveTo(-5, -4 + flap, -8.5, 1 + flap * 0.5);
        ctx.quadraticCurveTo(-3.5, 1.5, 0, 3);
        ctx.quadraticCurveTo(3.5, 1.5, 8.5, 1 + flap * 0.5);
        ctx.quadraticCurveTo(5, -4 + flap, 0, -2.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Shadow core silhouette at center (indicates where Rubuska will emerge)
      const cPulse = 0.85 + 0.15 * Math.sin(now * 9);
      const coreGrad = ctx.createRadialGradient(sh.x, sh.y, 2, sh.x, sh.y, b.radius * 0.9 * cPulse);
      coreGrad.addColorStop(0, 'rgba(251, 113, 133, 0.72)');
      coreGrad.addColorStop(0.55, 'rgba(136, 19, 55, 0.55)');
      coreGrad.addColorStop(1, 'rgba(76, 5, 25, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, b.radius * 0.9 * cPulse, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  // 6. Drake Circular Fiery Sword Arenas
  for (const dom of (state.sonettoDomains || [])) {
    const ratio = Math.max(0, dom.life / (dom.maxLife || 4.0));
    const pulse = 0.5 + 0.5 * Math.sin(now * 4.5);
    ctx.save();
    const grad = ctx.createRadialGradient(dom.cx, dom.cy, dom.radius * 0.15, dom.cx, dom.cy, dom.radius);
    grad.addColorStop(0, `rgba(251, 191, 36, ${(0.08 + pulse * 0.04) * Math.min(1, ratio * 2)})`);
    grad.addColorStop(0.75, `rgba(245, 158, 11, ${(0.12 + pulse * 0.05) * Math.min(1, ratio * 2)})`);
    grad.addColorStop(1, `rgba(254, 243, 199, ${0.26 * Math.min(1, ratio * 2)})`);
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(dom.cx, dom.cy, dom.radius, 0, Math.PI * 2); ctx.fill();
    // Outer solid golden boundary ring
    ctx.strokeStyle = `rgba(251, 191, 36, ${0.85 * Math.min(1, ratio * 2.5)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(dom.cx, dom.cy, dom.radius, 0, Math.PI * 2); ctx.stroke();
    // Inner rotating dashed scripture ring
    ctx.translate(dom.cx, dom.cy);
    ctx.rotate(now * 0.55);
    ctx.strokeStyle = `rgba(254, 243, 199, ${0.55 * Math.min(1, ratio * 2.5)})`;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(0, 0, dom.radius - 7, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  for (const da of state.drakeArenas) {
    const lifeRatio = da.maxLife ? Math.max(0, da.life / da.maxLife) : 1;
    ctx.save();
    const grad = ctx.createRadialGradient(da.cx, da.cy, da.radius * 0.2, da.cx, da.cy, da.radius);
    grad.addColorStop(0, 'rgba(30, 12, 8, 0.14)');
    grad.addColorStop(0.82, 'rgba(234, 88, 12, 0.16)');
    grad.addColorStop(1, 'rgba(249, 115, 22, 0.34)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(da.cx, da.cy, da.radius, 0, Math.PI * 2); ctx.fill();

    // Fiery outer wall
    ctx.shadowColor = '#f97316';
    ctx.shadowBlur = 12;
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(da.cx, da.cy, da.radius, 0, Math.PI * 2); ctx.stroke();

    // Remaining duration golden arc
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(da.cx, da.cy, da.radius + 3.5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lifeRatio);
    ctx.stroke();
    ctx.restore();
  }

  // 7. Marcus Golden Lantern Zones & Arcane Page Glyphs
  for (const l of state.marcusLanterns) {
    const ratio = Math.max(0, l.life / (l.maxLife || 0.55));
    ctx.save();
    const grad = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, l.radius);
    grad.addColorStop(0, `rgba(254, 249, 195, ${0.42 * ratio})`);
    grad.addColorStop(0.55, `rgba(250, 204, 21, ${0.22 * ratio})`);
    grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(l.x, l.y, l.radius, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = `rgba(253, 224, 71, ${0.85 * ratio})`;
    ctx.lineWidth = 2.2;
    ctx.shadowColor = '#facc15';
    ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(l.x, l.y, l.radius, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  for (const g of state.marcusGlyphs) {
    ctx.save();
    const blastR = 0.7 * C;
    const pulse = 0.5 + 0.5 * Math.sin(now * (g.triggered ? 18 : 5));
    const grad = ctx.createRadialGradient(g.x, g.y, 2, g.x, g.y, blastR);
    if (g.triggered) {
      grad.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
      grad.addColorStop(0.7, 'rgba(250, 204, 21, 0.25)');
      grad.addColorStop(1, 'rgba(245, 158, 11, 0.05)');
    } else {
      grad.addColorStop(0, 'rgba(125, 211, 252, 0.28)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0.04)');
    }
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(g.x, g.y, blastR, 0, Math.PI * 2); ctx.fill();

    // Dashed blast radius ring
    ctx.strokeStyle = g.triggered ? '#facc15' : 'rgba(56, 189, 248, 0.65)';
    ctx.lineWidth = g.triggered ? 2.2 : 1.3;
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(g.x, g.y, blastR, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    // Triggered fuse countdown ring
    if (g.triggered) {
      const fRatio = Math.max(0, Math.min(1, g.fuse / 0.25));
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(g.x, g.y, blastR * (0.3 + 0.7 * fRatio), 0, Math.PI * 2);
      ctx.stroke();
    }

    // Floating parchment page card
    ctx.fillStyle = g.triggered ? '#fef9c3' : '#1e293b';
    ctx.strokeStyle = g.triggered ? '#f59e0b' : '#7dd3fc';
    ctx.lineWidth = 1.5;
    ctx.fillRect(g.x - 8, g.y - 10, 16, 20);
    ctx.strokeRect(g.x - 8, g.y - 10, 16, 20);

    ctx.fillStyle = g.triggered ? '#b45309' : `rgba(224, 242, 254, ${0.8 + pulse * 0.2})`;
    ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('§', g.x, g.y);
    ctx.restore();
  }

  // 8. Enigma 4 Corner Decoders & Jagged Electric Ring Pulse
  for (const d of state.decoders) {
    ctx.save();
    if (d.waveRadius > 0) {
      // Soft electric fill
      const wGrad = ctx.createRadialGradient(d.x, d.y, Math.max(1, d.waveRadius * 0.7), d.x, d.y, d.waveRadius);
      wGrad.addColorStop(0, 'rgba(56, 189, 248, 0.04)');
      wGrad.addColorStop(0.85, 'rgba(56, 189, 248, 0.16)');
      wGrad.addColorStop(1, 'rgba(125, 211, 252, 0.34)');
      ctx.fillStyle = wGrad;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.waveRadius, 0, Math.PI * 2); ctx.fill();

      // Jagged animated double electric ring
      const segs = 28;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const j = Math.sin(now * 28 + i * 3.1) * 3.2;
        const px = d.x + Math.cos(a) * (d.waveRadius + j);
        const py = d.y + Math.sin(a) * (d.waveRadius + j);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const j = Math.cos(now * 34 + i * 4.3) * 2.2;
        const px = d.x + Math.cos(a) * (d.waveRadius + j);
        const py = d.y + Math.sin(a) * (d.waveRadius + j);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
    }

    // Metallic octagonal decoder body
    const dr = C * 0.25;
    ctx.fillStyle = d.charge >= 6 ? '#0c4a6e' : '#241e18';
    ctx.strokeStyle = d.charge >= 6 ? '#7dd3fc' : '#cfa968';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4 + Math.PI / 8;
      const px = d.x + Math.cos(a) * dr, py = d.y + Math.sin(a) * dr;
      k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Charge arc (0 -> 6)
    const cRatio = Math.min(1, (d.charge || 0) / 6);
    if (cRatio > 0) {
      ctx.strokeStyle = d.charge >= 6 ? '#38bdf8' : '#facc15';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(d.x, d.y, dr + 3.5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * cRatio);
      ctx.stroke();
    }

    ctx.fillStyle = '#f3ead8';
    ctx.font = '800 10px Inter, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(d.charge), d.x, d.y);
    ctx.restore();
  }

  // 9. Molten Earth Fissures (J & Spathodea) with Jagged Volcanic Chasm, Forked Magma Cracks & Flame Wave Crest
  for (const f of state.fissures) {
    const fade = Math.min(1, f.life / 0.45);
    const isJ = f.type === 'charJ';
    const pulse = 0.86 + 0.14 * Math.sin(now * 10 + f.uid);
    const hw = f.width * 0.5;
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.angle);

    if (f.len > 4) {
      const segs = Math.max(5, Math.floor(f.len / 20));
      // Build organic jagged volcanic chasm polygon instead of a rigid rectangle
      ctx.beginPath();
      ctx.moveTo(0, -hw * 0.55);
      for (let i = 1; i <= segs; i++) {
        const px = (f.len * i) / segs;
        const jag = Math.sin(i * 2.9 + f.uid * 1.3) * hw * 0.16;
        const taper = i === segs ? 0.72 : 1.0;
        ctx.lineTo(px, -(hw * 0.92 + jag) * taper);
      }
      ctx.lineTo(f.len + 6, 0);
      for (let i = segs; i >= 1; i--) {
        const px = (f.len * i) / segs;
        const jag = Math.cos(i * 3.1 + f.uid * 1.7) * hw * 0.16;
        const taper = i === segs ? 0.72 : 1.0;
        ctx.lineTo(px, (hw * 0.92 + jag) * taper);
      }
      ctx.lineTo(0, hw * 0.55);
      ctx.closePath();

      // Deep charred obsidian outer crust + glowing molten magma core
      const tGrad = ctx.createLinearGradient(0, -hw, 0, hw);
      tGrad.addColorStop(0, `rgba(28, 14, 10, ${0.72 * fade})`);
      tGrad.addColorStop(0.22, isJ ? `rgba(185, 28, 28, ${0.58 * fade * pulse})` : `rgba(234, 88, 12, ${0.55 * fade * pulse})`);
      tGrad.addColorStop(0.5, isJ ? `rgba(251, 146, 60, ${0.72 * fade * pulse})` : `rgba(253, 224, 71, ${0.68 * fade * pulse})`);
      tGrad.addColorStop(0.78, isJ ? `rgba(185, 28, 28, ${0.58 * fade * pulse})` : `rgba(234, 88, 12, ${0.55 * fade * pulse})`);
      tGrad.addColorStop(1, `rgba(28, 14, 10, ${0.72 * fade})`);
      ctx.fillStyle = tGrad;
      ctx.fill();

      // Scorched glowing fracture rim
      ctx.strokeStyle = isJ ? `rgba(249, 115, 22, ${0.78 * fade})` : `rgba(251, 191, 36, ${0.82 * fade})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Shattered dark volcanic rock chips along both chasm edges
      ctx.fillStyle = `rgba(34, 22, 18, ${0.85 * fade})`;
      ctx.strokeStyle = `rgba(251, 146, 60, ${0.55 * fade})`;
      ctx.lineWidth = 0.9;
      for (let i = 1; i < segs; i++) {
        const rx = (f.len * i) / segs;
        const side = (i % 2 === 0) ? 1 : -1;
        const ry = side * (hw * 0.86 + Math.sin(i * 5.1 + f.uid) * 4);
        const rsz = 3.5 + (i % 3) * 1.4;
        ctx.beginPath();
        ctx.moveTo(rx - rsz, ry);
        ctx.lineTo(rx, ry - side * rsz * 0.85);
        ctx.lineTo(rx + rsz * 1.1, ry + side * rsz * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Blazing white-gold central magma fault line + forked side cracks
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 12;
      ctx.strokeStyle = `rgba(254, 249, 195, ${0.96 * fade})`;
      ctx.lineWidth = 3.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const spinePts = [[0, 0]];
      ctx.moveTo(0, 0);
      for (let i = 1; i <= segs; i++) {
        const px = (f.len * i) / segs;
        const py = i === segs ? 0 : Math.sin(i * 3.7 + f.uid) * (hw * 0.32);
        spinePts.push([px, py]);
        ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Forked molten sub-cracks branching outward from the central fault
      ctx.shadowBlur = 6;
      ctx.strokeStyle = `rgba(251, 146, 60, ${0.82 * fade})`;
      ctx.lineWidth = 1.4;
      for (let i = 1; i < spinePts.length - 1; i++) {
        const [sx, sy] = spinePts[i];
        const dir = (i % 2 === 0) ? 1 : -1;
        const ex = sx + 10 + (i % 3) * 5;
        const ey = sy + dir * (hw * (0.48 + (i % 2) * 0.22));
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo((sx + ex) * 0.5, sy + dir * hw * 0.24);
        ctx.lineTo(ex, ey);
        ctx.stroke();
      }

      // Drifting glowing embers along the burning trench
      ctx.shadowBlur = 0;
      for (let e = 0; e < 6; e++) {
        const t = ((now * 1.4 + e * 0.37 + f.uid * 0.13) % 1);
        const ex = t * f.len;
        const ey = Math.sin(e * 4.7 + now * 5 + f.uid) * (hw * 0.65);
        ctx.fillStyle = `rgba(254, 240, 138, ${(1 - t) * 0.9 * fade})`;
        ctx.beginPath();
        ctx.arc(ex, ey, 1.8 + (e % 2) * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Curved blazing sword-wave shock crest at the advancing tip
      if (f.len < f.maxLen - 4) {
        const bow = 16;
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 16;
        ctx.strokeStyle = `rgba(251, 146, 60, ${0.95 * fade})`;
        ctx.lineWidth = 8.5;
        ctx.beginPath();
        ctx.moveTo(f.len - bow * 0.7, -hw * 0.95);
        ctx.quadraticCurveTo(f.len + bow, 0, f.len - bow * 0.7, hw * 0.95);
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.98 * fade})`;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(f.len - bow * 0.5, -hw * 0.82);
        ctx.quadraticCurveTo(f.len + bow * 0.92, 0, f.len - bow * 0.5, hw * 0.82);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // 10. Lorenz Butterfly Prismatic Walls
  for (const w of state.lorenzWalls) {
    ctx.save();
    const isGhost = w.phaseTimer > 0;
    ctx.globalAlpha = isGhost ? 0.3 : 0.96;
    if (isGhost) ctx.setLineDash([7, 5]);

    // Outer violet-cyan prismatic glow
    ctx.shadowColor = '#a855f7';
    ctx.shadowBlur = isGhost ? 4 : 14;
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(w.x1, w.y1); ctx.lineTo(w.x2, w.y2); ctx.stroke();

    // Inner bright iridescent core
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#f5f3ff';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(w.x1, w.y1); ctx.lineTo(w.x2, w.y2); ctx.stroke();
    ctx.setLineDash([]);

    // Crystal diamond nodes at endpoints
    [[w.x1, w.y1], [w.x2, w.y2]].forEach(([px, py]) => {
      ctx.fillStyle = '#e9d5ff';
      ctx.strokeStyle = '#7e22ce';
      ctx.lineWidth = 1.4;
      drawStarPolygon(ctx, px, py, 4, 6.5, 3, now * 2);
      ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  }

  // 11. Voyager Constellation Lines (Sweeping Ribbon) & 5-Point Twinkling Stars
  for (const l of state.voyagerLines) {
    ctx.save();
    // Glowing golden-indigo chord
    ctx.shadowColor = '#818cf8';
    ctx.shadowBlur = 12;
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.72)';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke();

    // 5-point golden-indigo star endpoints
    [[l.x1, l.y1], [l.x2, l.y2]].forEach(([x, y]) => {
      ctx.fillStyle = '#fde68a';
      ctx.strokeStyle = '#6366f1';
      ctx.lineWidth = 1.4;
      drawStarPolygon(ctx, x, y, 5, 9, 4, now * 1.6);
      ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  }
  for (const st of state.voyagerStars) {
    ctx.save();
    const tw = 0.85 + 0.25 * Math.sin(now * 7 + st.uid);
    ctx.shadowColor = '#818cf8';
    ctx.shadowBlur = 10;
    ctx.fillStyle = st.anchored ? '#fef08a' : '#c7d2fe';
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 1.3;
    drawStarPolygon(ctx, st.x, st.y, 5, 8.5 * tw, 3.6 * tw, now * 2.2);
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // 12. Druvis III Tracking Vines (Dual-stroke + Leaves + Berries + Glowing Tip)
  for (const v of state.vines) {
    ctx.save();
    const pts = v.points.concat([{ x: v.headX, y: v.headY }]);
    if (pts.length >= 2) {
      // Dark forest outer vine stroke
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 6.5;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath();
      pts.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.stroke();

      // Bright emerald inner vine stroke
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      pts.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
      ctx.stroke();

      // Alternating leaves & crimson berries along vine
      for (let i = 1; i < pts.length - 1; i += 2) {
        const p0 = pts[i - 1], p1 = pts[i];
        const segA = Math.atan2(p1.y - p0.y, p1.x - p0.x);
        const side = i % 4 === 1 ? 1 : -1;
        ctx.save();
        ctx.translate(p1.x, p1.y);
        ctx.rotate(segA + side * 0.9);
        ctx.fillStyle = '#4ade80';
        ctx.beginPath(); ctx.ellipse(4, 0, 5.5, 2.4, 0, 0, Math.PI * 2); ctx.fill();
        if (i % 6 === 1) {
          ctx.fillStyle = '#fb7185';
          ctx.beginPath(); ctx.arc(-2, side * 3, 2.1, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }
    // Glowing vine tip
    ctx.shadowColor = '#4ade80';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#bbf7d0';
    ctx.beginPath(); ctx.arc(v.headX, v.headY, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // 13. Corvus Ramping Lightning Chain & Exact Capture (1.4-cell) / Break (2.1-cell) Range Rings
  for (const b of state.balls) {
    if (b.id === 'corvus' && b.hp > 0 && !b.offField) {
      const tgt = b.corvusTargetUid
        ? state.balls.find(x => x.uid === b.corvusTargetUid && x.hp > 0 && !x.offField)
        : null;

      if (tgt) {
        // Exact 2.1-cell edge-to-edge break range ring (radius = b.radius + 2.1 * C)
        ctx.save();
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius + 2.0 * C, 0, Math.PI * 2);
        ctx.setLineDash([5, 6]);
        ctx.lineDashOffset = -now * 18;
        ctx.strokeStyle = 'rgba(220, 38, 38, 0.46)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.setLineDash([]);

        // Jagged animated blood-crimson lightning chain scaling with connection time
        const ramp = Math.min(1, (b.corvusConnTime || 0) / 5.0);
        ctx.shadowColor = '#dc2626';
        ctx.shadowBlur = 12 + ramp * 14;
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3.2 + ramp * 3.2;
        ctx.lineCap = 'round';
        drawJaggedLightning(ctx, b.x, b.y, tgt.x, tgt.y, 8, 12 + ramp * 8, now * 38);
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#fecaca';
        ctx.lineWidth = 1.4 + ramp * 1.2;
        drawJaggedLightning(ctx, b.x, b.y, tgt.x, tgt.y, 8, 7 + ramp * 5, now * 45 + 1.9);
        ctx.stroke();
        ctx.restore();
      } else if (b.skillCd <= 0) {
        // Exact 1.4-cell edge-to-edge capture range ring when ready (radius = b.radius + 1.4 * C)
        ctx.save();
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius + 1.5 * C, 0, Math.PI * 2);
        ctx.setLineDash([4, 6]);
        ctx.lineDashOffset = -now * 14;
        ctx.strokeStyle = 'rgba(220, 38, 38, 0.38)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }
  }

  // 13b. Twins Convergence Tether, Accelerating Lasers & Orbital Laser Zones
  for (const pairId of Object.keys(state.twinPairs || {})) {
    const pair = state.twinPairs[pairId];
    if (pair.duoPhase === 'converge') {
      const a = state.balls.find(x => x.uid === pair.duoAnchorUid && x.hp > 0);
      const m = state.balls.find(x => x.uid === pair.duoMoverUid && x.hp > 0);
      if (a && m) {
        ctx.save();
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([6, 4]);
        ctx.lineDashOffset = -now * 40;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(m.x, m.y); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }
  }
  for (const l of (state.twinLasers || [])) {
    const alpha = l.done ? Math.max(0, l.fadeTimer / 0.24) : 1;
    const tx = l.x + Math.cos(l.angle) * l.len;
    const ty = l.y + Math.sin(l.angle) * l.len;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineCap = 'round';
    ctx.shadowColor = '#f59e0b';
    ctx.shadowBlur = 16;
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
    ctx.lineWidth = 0.30 * C;
    ctx.beginPath(); ctx.moveTo(l.x, l.y); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 0.12 * C;
    ctx.beginPath(); ctx.moveTo(l.x, l.y); ctx.lineTo(tx, ty); ctx.stroke();
    if (!l.done) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(tx, ty, 0.16 * C, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  for (const z of (state.twinOrbitalZones || [])) {
    ctx.save();
    if (z.phase === 'telegraph') {
      const prog = Math.max(0, Math.min(1, 1 - z.timer / 0.5));
      ctx.fillStyle = `rgba(220, 38, 38, ${0.10 + prog * 0.20})`;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
      ctx.lineWidth = 2.0;
      ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Converging lock-on ring
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius * (1 - prog * 0.72), 0, Math.PI * 2); ctx.stroke();
    } else {
      const pulse = 0.5 + 0.5 * Math.sin(now * 12);
      const g = ctx.createRadialGradient(z.x, z.y, z.radius * 0.1, z.x, z.y, z.radius);
      g.addColorStop(0, `rgba(254, 240, 138, ${0.38 + pulse * 0.18})`);
      g.addColorStop(0.55, `rgba(239, 68, 68, ${0.34 + pulse * 0.12})`);
      g.addColorStop(1, 'rgba(185, 28, 28, 0.08)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.82)';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2); ctx.stroke();
      // Vertical orbital laser beam column flash
      if (z.beamFlash > 0) {
        const bf = Math.min(1, z.beamFlash / 0.36);
        const colW = z.radius * 0.55 * bf;
        const bGrad = ctx.createLinearGradient(z.x - colW, 0, z.x + colW, 0);
        bGrad.addColorStop(0, 'rgba(239, 68, 68, 0)');
        bGrad.addColorStop(0.5, `rgba(254, 249, 195, ${0.9 * bf})`);
        bGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = bGrad;
        ctx.fillRect(z.x - colW, 0, colW * 2, z.y);
      }
    }
    ctx.restore();
  }

  // 14. Charon Spectral Wraiths & Sweeping Styx Laser Beams
  for (const w of state.wraiths) {
    const bob = Math.sin(now * 5.5 + w.uid) * 2.5;
    ctx.save();
    ctx.translate(w.x, w.y + bob);
    const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, w.radius * 1.45);
    grad.addColorStop(0, 'rgba(224, 242, 254, 0.92)');
    grad.addColorStop(0.55, 'rgba(148, 163, 184, 0.55)');
    grad.addColorStop(1, 'rgba(51, 65, 85, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(0, 0, w.radius * 1.45, 0, Math.PI * 2); ctx.fill();

    // Ghostly soul teardrop core
    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, -1, w.radius * 0.62, Math.PI, 0);
    ctx.quadraticCurveTo(w.radius * 0.62, w.radius * 0.7, 0, w.radius * 1.05);
    ctx.quadraticCurveTo(-w.radius * 0.62, w.radius * 0.7, -w.radius * 0.62, -1);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  for (const l of state.lasers) {
    const owner = state.balls.find(b => b.uid === l.ownerUid);
    if (!owner || l.len <= 2) continue;
    const isBlue = l.team === 'player';
    const hw = l.width * 0.5;
    const startX = Math.min(owner.radius * 0.45, l.len * 0.3);
    const tipR = Math.min(hw, Math.max(2, (l.len - startX) * 0.5));
    const bodyEnd = Math.max(startX, l.len - tipR);

    ctx.save();
    ctx.translate(owner.x, owner.y);
    ctx.rotate(l.angle);

    // Build clean rounded capsule path (prevents abrupt square end & bleeding behind owner)
    const buildBeamPath = () => {
      ctx.beginPath();
      ctx.moveTo(startX, -hw);
      ctx.lineTo(bodyEnd, -hw);
      ctx.arc(bodyEnd, 0, tipR, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(startX, hw);
      ctx.closePath();
    };

    // Outer Styx spectral aura (team-tinted: icy cyan-slate for player, crimson-slate for AI)
    ctx.shadowColor = isBlue ? '#38bdf8' : '#f43f5e';
    ctx.shadowBlur = 14;
    const bGrad = ctx.createLinearGradient(0, -hw, 0, hw);
    if (isBlue) {
      bGrad.addColorStop(0, 'rgba(56, 189, 248, 0.18)');
      bGrad.addColorStop(0.22, 'rgba(148, 163, 184, 0.65)');
      bGrad.addColorStop(0.5, 'rgba(240, 249, 255, 0.95)');
      bGrad.addColorStop(0.78, 'rgba(148, 163, 184, 0.65)');
      bGrad.addColorStop(1, 'rgba(56, 189, 248, 0.18)');
    } else {
      bGrad.addColorStop(0, 'rgba(244, 63, 94, 0.22)');
      bGrad.addColorStop(0.22, 'rgba(148, 163, 184, 0.65)');
      bGrad.addColorStop(0.5, 'rgba(255, 241, 242, 0.95)');
      bGrad.addColorStop(0.78, 'rgba(148, 163, 184, 0.65)');
      bGrad.addColorStop(1, 'rgba(244, 63, 94, 0.22)');
    }
    ctx.fillStyle = bGrad;
    buildBeamPath();
    ctx.fill();

    // Soft glowing edge contour matching capsule shape
    ctx.shadowBlur = 0;
    ctx.strokeStyle = isBlue ? 'rgba(125, 211, 252, 0.85)' : 'rgba(251, 113, 133, 0.85)';
    ctx.lineWidth = 1.6;
    buildBeamPath();
    ctx.stroke();

    // Clip rushing spectral soul comets strictly inside beam capsule
    ctx.save();
    buildBeamPath();
    ctx.clip();
    const span = Math.max(16, l.len - startX);
    for (let k = 0; k < 5; k++) {
      const cx = startX + ((now * 340 + k * (span / 5)) % span);
      const cy = Math.sin(now * 14 + k * 2.3) * (hw * 0.45);
      ctx.fillStyle = isBlue ? 'rgba(224, 242, 254, 0.85)' : 'rgba(254, 226, 226, 0.85)';
      ctx.beginPath(); ctx.ellipse(cx, cy, 9, 2.4, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Soft radial muzzle glow (capped so it never forms an oversized flat white blob)
    const muzX = Math.min(owner.radius * 0.72, l.len * 0.5);
    const muzR = Math.min(owner.radius * 0.75, hw * 0.95);
    const mGrad = ctx.createRadialGradient(muzX, 0, 1, muzX, 0, muzR);
    mGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    mGrad.addColorStop(0.55, isBlue ? 'rgba(186, 230, 253, 0.65)' : 'rgba(254, 205, 211, 0.65)');
    mGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = mGrad;
    ctx.beginPath(); ctx.arc(muzX, 0, muzR, 0, Math.PI * 2); ctx.fill();

    // Soft energy flare at beam tip
    const tipGrad = ctx.createRadialGradient(bodyEnd, 0, 1, bodyEnd, 0, tipR * 1.15);
    tipGrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
    tipGrad.addColorStop(0.6, isBlue ? 'rgba(56, 189, 248, 0.4)' : 'rgba(244, 63, 94, 0.4)');
    tipGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = tipGrad;
    ctx.beginPath(); ctx.arc(bodyEnd, 0, tipR * 1.15, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // 15. Bozeti Clay Pickups, Ulrich Analyzer Turrets, Hedone Arrows, Hissabeth Snakes
  for (const cp of state.clayPickups) {
    const pulse = 0.5 + 0.5 * Math.sin(now * 5 + cp.uid);
    ctx.save();
    // Soft pulsing ripple ring
    ctx.strokeStyle = `rgba(251, 191, 36, ${0.35 + pulse * 0.4})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cp.x, cp.y, cp.radius + 3 + pulse * 3, 0, Math.PI * 2); ctx.stroke();

    // Terracotta-gold clay lump with sheen
    const grad = ctx.createRadialGradient(cp.x - 3, cp.y - 3, 1, cp.x, cp.y, cp.radius);
    grad.addColorStop(0, '#fde68a');
    grad.addColorStop(0.5, '#d97706');
    grad.addColorStop(1, '#78350f');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cp.x, cp.y, cp.radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  // Ulrich 2.5-cell electric field aura
  for (const ub of state.balls) {
    if (ub.id !== 'ulrich' || ub.hp <= 0 || ub.offField) continue;
    const efR = 2.5 * C;
    ctx.save();
    const efGrad = ctx.createRadialGradient(ub.x, ub.y, efR * 0.25, ub.x, ub.y, efR);
    efGrad.addColorStop(0, 'rgba(250, 204, 21, 0.02)');
    efGrad.addColorStop(0.82, 'rgba(250, 204, 21, 0.07)');
    efGrad.addColorStop(1, 'rgba(250, 204, 21, 0.16)');
    ctx.fillStyle = efGrad;
    ctx.beginPath(); ctx.arc(ub.x, ub.y, efR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.42)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([6, 5]);
    ctx.lineDashOffset = -now * 18;
    ctx.beginPath(); ctx.arc(ub.x, ub.y, efR, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }
  for (const t of state.turrets) {
    const opp = getNearestEnemyUnit(t.x, t.y, t.team);
    const aimA = opp ? Math.atan2(opp.y - t.y, opp.x - t.x) : 0;
    const fireProg = t.fireTick !== undefined ? Math.max(0, Math.min(1, 1 - t.fireTick / 1.5)) : 0;
    ctx.save();
    ctx.translate(t.x, t.y);
    if (t.inElectricField) {
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.88)';
      ctx.fillStyle = 'rgba(250, 204, 21, 0.14)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, t.radius + 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Octagonal brass turret base
    ctx.fillStyle = '#3b1d06';
    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4 + Math.PI / 8;
      const px = Math.cos(a) * t.radius, py = Math.sin(a) * t.radius;
      k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Charge arc
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, t.radius + 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * fireProg);
    ctx.stroke();

    // Aiming emitter barrel
    ctx.save();
    ctx.rotate(aimA);
    ctx.fillStyle = '#ca8a04';
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1;
    ctx.fillRect(2, -3, t.radius + 5, 6);
    ctx.strokeRect(2, -3, t.radius + 5, 6);
    ctx.restore();

    // Glowing core
    ctx.shadowColor = '#facc15';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#fef08a';
    ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  for (const a of state.arrows) {
    const owner = state.balls.find(b => b.uid === a.ownerUid);
    const detonating = owner && owner.hedoneDetonateTimer > 0;
    ctx.save();
    // Detonation preview ring when Hedone is about to detonate
    if (detonating) {
      ctx.strokeStyle = 'rgba(251, 113, 133, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.5 * C, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.translate(a.x, a.y);
    ctx.rotate(a.angle);
    // Cyan-silver shaft distinct from orange fire trails
    ctx.shadowColor = detonating ? '#fb7185' : '#22d3ee';
    ctx.shadowBlur = detonating ? 12 : 6;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(10, 0); ctx.stroke();

    // Fletching feathers
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-14, 0); ctx.lineTo(-18, -4.5);
    ctx.moveTo(-14, 0); ctx.lineTo(-18, 4.5);
    ctx.moveTo(-10, 0); ctx.lineTo(-13.5, -3.8);
    ctx.moveTo(-10, 0); ctx.lineTo(-13.5, 3.8);
    ctx.stroke();

    // Glowing broadhead tip
    ctx.fillStyle = detonating ? '#fde047' : '#67e8f9';
    ctx.beginPath();
    ctx.moveTo(14, 0); ctx.lineTo(7, -4); ctx.lineTo(9, 0); ctx.lineTo(7, 4); ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  for (const sn of state.snakes) {
    ctx.save();
    ctx.translate(sn.x, sn.y);
    if (sn.dormant) {
      // Spiral coiled dormant emerald serpent + wake ring + Zzz
      const wakeR = C * 0.34;
      ctx.fillStyle = 'rgba(13, 148, 136, 0.25)';
      ctx.beginPath(); ctx.arc(0, 0, wakeR, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#14b8a6';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let t = 0; t <= 18; t++) {
        const ang = t * 0.58;
        const rad = 2.2 + t * 0.85;
        const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad;
        t === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Wake progress arc
      const wRatio = Math.max(0, Math.min(1, 1 - (sn.dormantTimer || 0) / 2.5));
      ctx.strokeStyle = '#99f6e4';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, wakeR + 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * wRatio); ctx.stroke();

      ctx.fillStyle = '#ccfbf1';
      ctx.font = '700 9px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Zzz', 8, -wakeR - 2);
    } else {
      // Slithering sinusoidal viper with golden scales & forked crimson tongue
      ctx.rotate(sn.angle);
      const len = C * 0.85;
      ctx.strokeStyle = '#0f766e';
      ctx.lineWidth = 7.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const sx = len * 0.45 - t * len;
        const sy = Math.sin(now * 14 - t * 6.5 + sn.uid) * (4.5 * t + 1.2);
        i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // Inner bright teal body
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineWidth = 3.8;
      ctx.stroke();

      // Golden dorsal scale dashes
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([2.5, 4.5]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Forked crimson tongue & glowing eyes
      const hx = len * 0.45;
      const hy = Math.sin(now * 14 + sn.uid) * 1.2;
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(hx + 3, hy); ctx.lineTo(hx + 9, hy);
      ctx.lineTo(hx + 12, hy - 2.5);
      ctx.moveTo(hx + 9, hy); ctx.lineTo(hx + 12, hy + 2.5);
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(hx + 1, hy - 2.2, 1.4, 0, Math.PI * 2);
      ctx.arc(hx + 1, hy + 2.2, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 16. Kakania Swap Flashes, A Knight Glowing Crescent Slashes, Chengheguang Katana Scars
  for (const bm of (state.sonettoBeams || [])) {
    const ratio = Math.max(0, bm.life / (bm.maxLife || 0.32));
    ctx.save();
    ctx.globalAlpha = ratio;
    ctx.shadowColor = bm.color || '#fbbf24';
    ctx.shadowBlur = 14;
    ctx.strokeStyle = bm.color || '#fbbf24';
    ctx.lineWidth = 7 * ratio + 2;
    ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#fffbeb';
    ctx.lineWidth = 2.5 * ratio + 0.8;
    ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
    ctx.restore();
  }
  for (const sf of state.swapFlashes) {
    const ratio = Math.max(0, sf.life / (sf.maxLife || 0.3));
    ctx.save();
    ctx.globalAlpha = ratio;
    ctx.shadowColor = sf.color || '#2dd4bf';
    ctx.shadowBlur = 12;
    ctx.strokeStyle = sf.color || '#2dd4bf';
    ctx.lineWidth = 5 * ratio + 1.5;
    ctx.beginPath(); ctx.moveTo(sf.x1, sf.y1); ctx.lineTo(sf.x2, sf.y2); ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#f0fdfa';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sf.x1, sf.y1); ctx.lineTo(sf.x2, sf.y2); ctx.stroke();

    [[sf.x1, sf.y1], [sf.x2, sf.y2]].forEach(([px, py]) => {
      ctx.fillStyle = '#ccfbf1';
      drawStarPolygon(ctx, px, py, 4, 10 * ratio + 4, 3, now * 4);
      ctx.fill();
    });
    ctx.restore();
  }
  for (const sl of state.slashes) {
    const ratio = Math.max(0, sl.life / (sl.maxLife || 0.28));
    const prog = 1 - ratio;
    const isFull = !!sl.isFull;
    ctx.save();
    ctx.translate(sl.x, sl.y);
    ctx.rotate(sl.angle);
    ctx.globalAlpha = Math.min(1, ratio * 1.4);

    // Sweeping crescent slash arc (supports A Knight cleave & Dikke 150deg flame judgment)
    const isFlame = !!sl.isFlame;
    const sweepHalf = sl.halfAngle != null ? sl.halfAngle : (isFull ? 1.45 : 1.15);
    const outerR = sl.radius * (0.88 + 0.14 * prog);
    const innerR = outerR * (isFlame ? 0.42 : (isFull ? 0.56 : 0.66));

    ctx.shadowColor = isFlame ? '#ea580c' : (isFull ? '#fde047' : '#e2b86b');
    ctx.shadowBlur = isFlame ? 20 : (isFull ? 22 : 12);

    // Outer luminous crescent
    ctx.beginPath();
    ctx.arc(0, 0, outerR, -sweepHalf, sweepHalf);
    ctx.arc(0, 0, innerR, sweepHalf, -sweepHalf, true);
    ctx.closePath();
    const sGrad = ctx.createRadialGradient(0, 0, innerR * 0.8, 0, 0, outerR);
    if (isFlame) {
      sGrad.addColorStop(0, 'rgba(234, 88, 12, 0.18)');
      sGrad.addColorStop(0.55, 'rgba(249, 115, 22, 0.82)');
      sGrad.addColorStop(1, 'rgba(254, 240, 138, 0.96)');
    } else if (isFull) {
      sGrad.addColorStop(0, 'rgba(253, 224, 71, 0.15)');
      sGrad.addColorStop(0.65, 'rgba(253, 224, 71, 0.85)');
      sGrad.addColorStop(1, 'rgba(255, 255, 255, 0.98)');
    } else {
      sGrad.addColorStop(0, 'rgba(226, 184, 107, 0.12)');
      sGrad.addColorStop(0.65, 'rgba(226, 184, 107, 0.72)');
      sGrad.addColorStop(1, 'rgba(248, 250, 252, 0.92)');
    }
    ctx.fillStyle = sGrad;
    ctx.fill();

    // Crisp leading blade edge
    ctx.strokeStyle = isFull ? '#fef9c3' : '#f8fafc';
    ctx.lineWidth = isFull ? 3.2 : 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, outerR, -sweepHalf * 0.9, sweepHalf * 0.9);
    ctx.stroke();
    ctx.restore();
  }
  for (const cs of state.chengSlashes) {
    ctx.save();
    if (!cs.triggered) {
      // Dashed cyan-teal telegraph line + endpoint nodes
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.62)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.lineDashOffset = -now * 30;
      ctx.beginPath(); ctx.moveTo(cs.x1, cs.y1); ctx.lineTo(cs.x2, cs.y2); ctx.stroke();
      ctx.setLineDash([]);
      [[cs.x1, cs.y1], [cs.x2, cs.y2]].forEach(([px, py]) => {
        ctx.fillStyle = '#5eead4';
        ctx.beginPath(); ctx.arc(px, py, 3.8, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      // Blazing teal-white katana slash scar
      const ratio = Math.max(0, Math.min(1, cs.life / 0.8));
      ctx.globalAlpha = ratio;
      ctx.shadowColor = '#2dd4bf';
      ctx.shadowBlur = 16;
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineWidth = 9 * ratio + 2;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cs.x1, cs.y1); ctx.lineTo(cs.x2, cs.y2); ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#f0fdfa';
      ctx.lineWidth = 3.2 * ratio + 0.8;
      ctx.beginPath(); ctx.moveTo(cs.x1, cs.y1); ctx.lineTo(cs.x2, cs.y2); ctx.stroke();
    }
    ctx.restore();
  }

  // 17. Kakania Indestructible Mirror Clones (translucent teal mirror frame + "分身" badge)
  for (const cl of state.clones) {
    ctx.save();
    ctx.globalAlpha = 0.68;
    drawUnitToken(ctx, cl, true);
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 4]);
    ctx.lineDashOffset = -now * 20;
    ctx.beginPath(); ctx.arc(cl.x, cl.y, Math.max(2, cl.radius - 0.9), 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    // Crisp "分身" tag
    ctx.fillStyle = 'rgba(13, 148, 136, 0.9)';
    ctx.fillRect(cl.x - 14, cl.y + cl.radius - 7, 28, 12);
    ctx.fillStyle = '#f0fdfa';
    ctx.font = '700 9px Inter, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('分身', cl.x, cl.y + cl.radius - 1);
    ctx.restore();
  }

  // 18. Summons (Glyndwr 1.75-cell Healing Aura & Rhiannon Tether + Mud Golem Earth Aura)
  for (const s of state.summons) {
    if (s.hp <= 0 && !(s.summonType === 'nameless_moth' && s.mothFusing)) continue;
    if (s.summonType === 'nameless_moth') {
      const spawning = (s.mothSpawnDelay || 0) > 0;
      const fusing = !!s.mothFusing;
      const flap = spawning ? 0.18 : Math.sin(state.battleTime * 28 + (s.uid || 0)) * 0.42;
      const R = s.radius;
      ctx.save();
      ctx.translate(s.x, s.y);
      if (fusing) {
        const fProg = 1 - Math.max(0, Math.min(1, (s.mothFuseTimer || 0) / 0.2));
        const blastR = 0.6 * C;
        ctx.fillStyle = `rgba(139, 92, 246, ${0.14 + 0.22 * fProg})`;
        ctx.strokeStyle = `rgba(216, 180, 254, ${0.65 + 0.35 * fProg})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(0, 0, blastR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      if (spawning) {
        const spProg = 1 - Math.min(1, s.mothSpawnDelay / 0.7);
        ctx.globalAlpha = 0.45 + 0.55 * spProg;
        const sc = 0.7 + 0.3 * spProg;
        ctx.scale(sc, sc);
      }
      ctx.rotate((s.mothAngle || 0) + Math.PI / 2);
      const wingSpread = 1.0 - Math.abs(flap) * 0.35;
      // Upper wings (twilight lavender-silver)
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.scale(dir * wingSpread, 1);
        ctx.fillStyle = fusing ? '#f5d0fe' : (s.team === 'player' ? '#a78bfa' : '#c084fc');
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, -R * 0.15);
        ctx.bezierCurveTo(R * 0.9, -R * 0.95, R * 1.35, -R * 0.1, R * 0.85, R * 0.38);
        ctx.bezierCurveTo(R * 0.55, R * 0.55, R * 0.2, R * 0.35, 0, R * 0.2);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Eye-spot marking
        ctx.fillStyle = fusing ? '#ef4444' : '#312e81';
        ctx.beginPath(); ctx.arc(R * 0.68, -R * 0.08, R * 0.18, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      // Moth body
      ctx.fillStyle = fusing ? '#ffffff' : '#1e1b4b';
      ctx.beginPath(); ctx.ellipse(0, 0, R * 0.19, R * 0.52, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // Tiny HP bar when alive & not fusing
      if (!fusing && s.hp > 0) {
        const bw = R * 1.7, bh = 3;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.fillRect(s.x - bw / 2, s.y - R - 7, bw, bh);
        ctx.fillStyle = '#c4b5fd';
        ctx.fillRect(s.x - bw / 2, s.y - R - 7, bw * Math.max(0, Math.min(1, s.hp / (s.maxHp || 7))), bh);
      }
      continue;
    }
    if (s.summonType === 'shadow_bat') {
      const isRet = s.batPhase === 'return';
      const spawning = (s.batSpawnDelay || 0) > 0;
      const flap = spawning ? 0.15 : Math.sin(state.battleTime * 22 + (s.x + s.y) * 0.05) * 0.45;
      const R = s.radius;
      ctx.save();
      ctx.translate(s.x, s.y);
      if (spawning) {
        const spProg = 1 - Math.min(1, s.batSpawnDelay / 0.8);
        ctx.globalAlpha = 0.45 + 0.55 * spProg;
        const sc = 0.72 + 0.28 * spProg;
        ctx.scale(sc, sc);
      }
      const bg = ctx.createRadialGradient(0, 0, R * 0.2, 0, 0, R * (isRet ? 1.8 : 1.4));
      bg.addColorStop(0, isRet ? 'rgba(244, 63, 94, 0.55)' : 'rgba(159, 18, 57, 0.42)');
      bg.addColorStop(1, 'rgba(159, 18, 57, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(0, 0, R * (isRet ? 1.8 : 1.4), 0, Math.PI * 2); ctx.fill();

      ctx.rotate(s.batAngle || 0);
      ctx.fillStyle = isRet ? '#881337' : '#270a14';
      ctx.strokeStyle = isRet ? '#fb7185' : (s.team === 'player' ? '#60a5fa' : '#f43f5e');
      ctx.lineWidth = 1.3;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(1, side);
        ctx.rotate(flap);
        ctx.beginPath();
        ctx.moveTo(R * 0.15, R * 0.15);
        ctx.quadraticCurveTo(-R * 0.2, R * 1.15, -R * 0.95, R * 0.95);
        ctx.quadraticCurveTo(-R * 0.55, R * 0.55, -R * 0.75, R * 0.25);
        ctx.quadraticCurveTo(-R * 0.35, R * 0.35, -R * 0.35, R * 0.1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = isRet ? '#be123c' : '#3b0a1a';
      ctx.beginPath();
      ctx.ellipse(0, 0, R * 0.55, R * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isRet ? '#fef08a' : '#fb7185';
      ctx.beginPath();
      ctx.arc(R * 0.25, -R * 0.12, 1.8, 0, Math.PI * 2);
      ctx.arc(R * 0.25, R * 0.12, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const bw = R * 2.1, bh = 3.2;
      const bx = s.x - bw / 2, by = s.y + R + 3;
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = isRet ? '#4ade80' : '#fb7185';
      ctx.fillRect(bx, by, bw * Math.max(0, Math.min(1, s.hp / Math.max(1, s.maxHp))), bh);
      continue;
    }
    if (s.summonType === 'glyndwr') {
      const auraR = 1.5 * C;
      ctx.save();
      const grad = ctx.createRadialGradient(s.x, s.y, s.radius * 0.5, s.x, s.y, auraR);
      grad.addColorStop(0, 'rgba(45, 212, 191, 0.22)');
      grad.addColorStop(0.75, 'rgba(45, 212, 191, 0.08)');
      grad.addColorStop(1, 'rgba(250, 204, 21, 0.02)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(s.x, s.y, auraR, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = 'rgba(94, 234, 212, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 5]);
      ctx.lineDashOffset = -now * 16;
      ctx.beginPath(); ctx.arc(s.x, s.y, auraR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      // Tether beam to owner Rhiannon when within aura
      const owner = state.balls.find(b => b.uid === s.ownerUid && b.hp > 0);
      if (owner && dist(s.x, s.y, owner.x, owner.y) <= auraR + owner.radius) {
        ctx.strokeStyle = 'rgba(94, 234, 212, 0.55)';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(owner.x, owner.y); ctx.stroke();
      }
      if (s.charging) {
        const tx = s.chargeTargetX, ty = s.chargeTargetY;
        const isWindup = s.chargeWindup > 0;
        const prog = isWindup ? Math.max(0, Math.min(1, 1 - s.chargeWindup / 0.75)) : 1;
        const ang = Math.atan2(ty - s.y, tx - s.x);
        const pathLen = dist(s.x, s.y, tx, ty);

        // 1) Dash trajectory corridor & animated dashed centerline
        ctx.save();
        ctx.strokeStyle = isWindup ? 'rgba(45, 212, 191, 0.24)' : 'rgba(45, 212, 191, 0.14)';
        ctx.lineWidth = s.radius * 1.4;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(tx, ty); ctx.stroke();

        ctx.strokeStyle = isWindup ? '#fef08a' : 'rgba(94, 234, 212, 0.72)';
        ctx.lineWidth = isWindup ? 2.4 : 1.6;
        ctx.setLineDash([7, 5]);
        ctx.lineDashOffset = -now * 48;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.setLineDash([]);

        // Directional chevron arrow along path
        if (pathLen > 18) {
          const mx = s.x + Math.cos(ang) * (pathLen * 0.55);
          const my = s.y + Math.sin(ang) * (pathLen * 0.55);
          ctx.translate(mx, my);
          ctx.rotate(ang);
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(-6, -5.5); ctx.lineTo(2, 0); ctx.lineTo(-6, 5.5);
          ctx.stroke();
        }
        ctx.restore();

        // 2) Arrival 1.5-cell AoE damage range ring at target destination
        ctx.save();
        const blastR = 1.5 * C;
        const bGrad = ctx.createRadialGradient(tx, ty, 3, tx, ty, blastR);
        bGrad.addColorStop(0, isWindup ? 'rgba(254, 240, 138, 0.28)' : 'rgba(45, 212, 191, 0.20)');
        bGrad.addColorStop(0.7, isWindup ? 'rgba(45, 212, 191, 0.16)' : 'rgba(45, 212, 191, 0.08)');
        bGrad.addColorStop(1, 'rgba(45, 212, 191, 0.02)');
        ctx.fillStyle = bGrad;
        ctx.beginPath(); ctx.arc(tx, ty, blastR, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = isWindup ? '#fef08a' : 'rgba(94, 234, 212, 0.75)';
        ctx.lineWidth = isWindup ? 2.2 : 1.5;
        ctx.shadowColor = '#2dd4bf';
        ctx.shadowBlur = isWindup ? 10 : 5;
        ctx.setLineDash([6, 4]);
        ctx.lineDashOffset = -now * 24;
        ctx.beginPath(); ctx.arc(tx, ty, blastR, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;

        // Converging inner warning ring during windup
        if (isWindup) {
          ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(tx, ty, Math.max(4, blastR * (1 - prog * 0.78)), 0, Math.PI * 2); ctx.stroke();
        }

        // Target center marker
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx - 6, ty); ctx.lineTo(tx + 6, ty);
        ctx.moveTo(tx, ty - 6); ctx.lineTo(tx, ty + 6);
        ctx.stroke();
        ctx.restore();
      }
      if (s.selfHaltTimer > 0) {
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.6;
        ctx.shadowColor = '#2dd4bf';
        ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.radius + 4, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    } else if (s.summonType === 'mud_golem') {
      ctx.save();
      const grad = ctx.createRadialGradient(s.x, s.y, s.radius * 0.7, s.x, s.y, s.radius + 8);
      grad.addColorStop(0, 'rgba(217, 119, 6, 0.35)');
      grad.addColorStop(1, 'rgba(217, 119, 6, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.radius + 8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (s.summonType === 'kakania_clone') {
      ctx.save();
      ctx.globalAlpha = 0.72;
      drawUnitToken(ctx, s, true);
      ctx.globalAlpha = 0.92;
      ctx.strokeStyle = '#5eead4';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.lineDashOffset = -now * 20;
      ctx.beginPath(); ctx.arc(s.x, s.y, Math.max(2, s.radius - 0.9), 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(13, 148, 136, 0.9)';
      ctx.fillRect(s.x - 14, s.y + s.radius - 7, 28, 12);
      ctx.fillStyle = '#f0fdfa';
      ctx.font = '700 9px Inter, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('分身', s.x, s.y + s.radius - 1);
      ctx.restore();
      continue;
    } else if (s.summonType === 'paper_lantern') {
      const teamCol = s.team === 'player' ? '#38bdf8' : '#f87171';
      ctx.save();
      // 1.5-cell warm healing radius ring
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.34)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.arc(s.x, s.y, 1.5 * C, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Soft lantern glow
      const glow = ctx.createRadialGradient(s.x, s.y, 2, s.x, s.y, s.radius + 10);
      glow.addColorStop(0, 'rgba(254, 240, 138, 0.72)');
      glow.addColorStop(0.5, 'rgba(220, 38, 38, 0.42)');
      glow.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.radius + 10, 0, Math.PI * 2); ctx.fill();
      // Paper lantern body
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(s.x, s.y, s.radius * 0.82, s.radius * 0.96, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Vertical ribs
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(s.x, s.y, s.radius * 0.36, s.radius * 0.94, 0, 0, Math.PI * 2); ctx.stroke();
      // Team ring indicator + 1 HP badge
      ctx.strokeStyle = teamCol;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(15, 11, 8, 0.88)';
      ctx.fillRect(s.x - 10, s.y + s.radius - 7, 20, 11);
      ctx.fillStyle = '#fde68a';
      ctx.font = '800 9px Inter, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(Math.ceil(s.hp)), s.x, s.y + s.radius - 1.5);
      ctx.restore();
      continue;
    } else if (s.summonType === 'paper_giant') {
      const teamCol = s.team === 'player' ? '#38bdf8' : '#f87171';
      const facing = Math.hypot(s.vx, s.vy) > 1 ? Math.atan2(s.vy, s.vx) : 0;
      ctx.save();
      // 1.4-cell slash trigger range ring
      ctx.strokeStyle = s.paperSlashCd > 0 ? 'rgba(148, 163, 184, 0.26)' : 'rgba(239, 68, 68, 0.36)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.arc(s.x, s.y, 1.4 * C, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      // Crimson paper-cut armored general (video reference: dark maroon/vermilion armor + ink talisman + gold filigree)
      ctx.save();
      ctx.beginPath(); ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2); ctx.clip();
      const gGrad = ctx.createRadialGradient(s.x, s.y - s.radius * 0.25, 2, s.x, s.y, s.radius);
      gGrad.addColorStop(0, '#dc2626');
      gGrad.addColorStop(0.55, '#991b1b');
      gGrad.addColorStop(1, '#3b0a0a');
      ctx.fillStyle = gGrad;
      ctx.fillRect(s.x - s.radius, s.y - s.radius, s.radius * 2, s.radius * 2);

      // Stepped paper-cut shoulder pauldrons & chestplate
      const R = s.radius;
      ctx.fillStyle = '#7f1d1d';
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(s.x - R * 0.85, s.y + R * 0.55);
      ctx.lineTo(s.x - R * 0.72, s.y - R * 0.12);
      ctx.lineTo(s.x - R * 0.32, s.y - R * 0.26);
      ctx.lineTo(s.x + R * 0.32, s.y - R * 0.26);
      ctx.lineTo(s.x + R * 0.72, s.y - R * 0.12);
      ctx.lineTo(s.x + R * 0.85, s.y + R * 0.55);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Helmet crown & horns
      ctx.fillStyle = '#450a0a';
      ctx.beginPath();
      ctx.moveTo(s.x - R * 0.36, s.y - R * 0.24);
      ctx.lineTo(s.x - R * 0.44, s.y - R * 0.62);
      ctx.lineTo(s.x - R * 0.18, s.y - R * 0.54);
      ctx.lineTo(s.x, s.y - R * 0.82);
      ctx.lineTo(s.x + R * 0.18, s.y - R * 0.54);
      ctx.lineTo(s.x + R * 0.44, s.y - R * 0.62);
      ctx.lineTo(s.x + R * 0.36, s.y - R * 0.24);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Fierce glowing golden eyes
      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.moveTo(s.x - R * 0.22, s.y - R * 0.40); ctx.lineTo(s.x - R * 0.06, s.y - R * 0.36); ctx.lineTo(s.x - R * 0.20, s.y - R * 0.31); ctx.closePath();
      ctx.moveTo(s.x + R * 0.22, s.y - R * 0.40); ctx.lineTo(s.x + R * 0.06, s.y - R * 0.36); ctx.lineTo(s.x + R * 0.20, s.y - R * 0.31); ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;

      // Central vermilion talisman slip with dark-ink brush calligraphy strokes
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(s.x - R * 0.20, s.y - R * 0.16, R * 0.40, R * 0.58);
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 1;
      ctx.strokeRect(s.x - R * 0.20, s.y - R * 0.16, R * 0.40, R * 0.58);
      ctx.strokeStyle = '#1c0a0a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(s.x - R * 0.11, s.y - R * 0.04); ctx.lineTo(s.x + R * 0.11, s.y - R * 0.04);
      ctx.moveTo(s.x, s.y - R * 0.10); ctx.lineTo(s.x, s.y + R * 0.34);
      ctx.moveTo(s.x - R * 0.10, s.y + R * 0.10); ctx.quadraticCurveTo(s.x, s.y + R * 0.18, s.x + R * 0.10, s.y + R * 0.10);
      ctx.moveTo(s.x - R * 0.09, s.y + R * 0.25); ctx.lineTo(s.x + R * 0.09, s.y + R * 0.25);
      ctx.stroke();
      ctx.restore();

      // Team border strictly inside radius
      ctx.strokeStyle = teamCol;
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(s.x, s.y, Math.max(2, s.radius - 1.3), 0, Math.PI * 2); ctx.stroke();

      // Helper to draw the Giant's ornate crimson paper-cut broadsword
      function drawPaperBroadsword(bladeAngle, bladeLen, glowing) {
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(bladeAngle);
        const hiltR = s.radius * 0.72;
        const tipR = hiltR + bladeLen;
        if (glowing) { ctx.shadowColor = '#f97316'; ctx.shadowBlur = 16; }
        // Hilt & pommel
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(hiltR - 7, 0); ctx.lineTo(hiltR + 2, 0); ctx.stroke();
        // Ornate cloud-scroll crossguard
        ctx.fillStyle = '#fde047';
        ctx.strokeStyle = '#7f1d1d';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(hiltR + 2, -8); ctx.lineTo(hiltR + 7, 0); ctx.lineTo(hiltR + 2, 8); ctx.lineTo(hiltR - 2, 0);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Broad crimson paper-cut blade
        ctx.fillStyle = glowing ? '#ef4444' : '#991b1b';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(hiltR + 4, -4.5);
        ctx.lineTo(tipR - 9, -5.5);
        ctx.lineTo(tipR, 0);
        ctx.lineTo(tipR - 9, 5.5);
        ctx.lineTo(hiltR + 4, 4.5);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Hollow-carved golden spine filigree along blade center
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(hiltR + 9, 0); ctx.lineTo(tipR - 8, 0); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Post-slash 1.6s recovery ring
      if (s.paperSlashCd > 0) {
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (s.paperSlashCd / 1.8));
        ctx.stroke();
      }

      // Active swinging broadsword + fiery crimson slash arc during slash, or carried sword at rest
      if (s.paperSlashFx) {
        const dur = s.paperSlashFx.maxLife || 0.28;
        const prog = 1 - Math.max(0, s.paperSlashFx.life / dur);
        const sr = Math.max(0, s.paperSlashFx.life / dur);
        const startA = s.paperSlashFx.ang - 1.05;
        const curA = startA + prog * 2.10;
        // Glowing swept crescent fan
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.globalAlpha = sr * 0.45;
        const fGrad = ctx.createRadialGradient(0, 0, s.radius * 0.7, 0, 0, 1.4 * C);
        fGrad.addColorStop(0, 'rgba(220, 38, 38, 0.05)');
        fGrad.addColorStop(0.65, 'rgba(239, 68, 68, 0.65)');
        fGrad.addColorStop(1, 'rgba(254, 240, 138, 0.92)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(0, 0, 1.4 * C, startA, curA);
        ctx.arc(0, 0, s.radius * 0.7, curA, startA, true);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = sr;
        ctx.strokeStyle = '#ef4444';
        ctx.shadowColor = '#dc2626';
        ctx.shadowBlur = 14;
        ctx.lineWidth = 7 * sr + 2;
        ctx.beginPath(); ctx.arc(0, 0, 1.38 * C, startA, curA); ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.4 * sr + 0.8;
        ctx.stroke();
        ctx.restore();
        // Actual sweeping crimson paper-cut broadsword!
        drawPaperBroadsword(curA, 1.05 * C, true);
      } else {
        // Carried broadsword poised along flank while advancing
        drawPaperBroadsword(facing - 0.85, 0.78 * C, false);
      }
      // HP badge
      const hpTxt = String(Math.ceil(s.hp));
      ctx.fillStyle = 'rgba(15, 11, 8, 0.90)';
      ctx.fillRect(s.x - 13, s.y + s.radius - 9, 26, 13);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
      ctx.lineWidth = 0.8;
      ctx.strokeRect(s.x - 13, s.y + s.radius - 9, 26, 13);
      ctx.fillStyle = '#fef08a';
      ctx.font = '800 10px Inter, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(hpTxt, s.x, s.y + s.radius - 2.5);
      ctx.restore();
      continue;
    }
    drawUnitToken(ctx, s, false);
  }

  // 19. Character Balls + Per-Character Underlays, Weapons, Telegraphs, Pips & Auras
  for (const b of state.balls) {
    if (b.hp <= 0 || (b.offField && !(b.id === 'nautika' && b.nautikaAscendActive))) continue;
    if (b.id === 'nameless' && b.namelessForm) {
      const nf = b.namelessForm;
      const spawning = (nf.spawnDelay || 0) > 0;
      const fusing = !!nf.fusing;
      const flap = spawning ? 0.18 : Math.sin(state.battleTime * 28 + (b.uid || 0)) * 0.42;
      const R = C * 0.22;
      ctx.save();
      ctx.translate(b.x, b.y);
      if (fusing) {
        const fProg = 1 - Math.max(0, Math.min(1, (nf.fuseTimer || 0) / 0.2));
        const blastR = 1.2 * C;
        ctx.fillStyle = `rgba(139, 92, 246, ${0.14 + 0.22 * fProg})`;
        ctx.strokeStyle = `rgba(216, 180, 254, ${0.65 + 0.35 * fProg})`;
        ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.arc(0, 0, blastR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.rotate((nf.angle || 0) + Math.PI / 2);
      const wingSpread = 1.0 - Math.abs(flap) * 0.35;
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.scale(dir * wingSpread, 1);
        ctx.fillStyle = fusing ? '#f5d0fe' : (b.team === 'player' ? '#a78bfa' : '#c084fc');
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, -R * 0.15);
        ctx.bezierCurveTo(R * 0.9, -R * 0.95, R * 1.35, -R * 0.1, R * 0.85, R * 0.38);
        ctx.bezierCurveTo(R * 0.55, R * 0.55, R * 0.2, R * 0.35, 0, R * 0.2);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = fusing ? '#ef4444' : '#312e81';
        ctx.beginPath(); ctx.arc(R * 0.68, -R * 0.08, R * 0.18, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = fusing ? '#ffffff' : '#1e1b4b';
      ctx.beginPath(); ctx.ellipse(0, 0, R * 0.19, R * 0.52, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      if (!fusing && nf.hp > 0) {
        const bw = R * 1.7, bh = 3;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.fillRect(b.x - bw / 2, b.y - R - 7, bw, bh);
        ctx.fillStyle = '#c4b5fd';
        ctx.fillRect(b.x - bw / 2, b.y - R - 7, bw * Math.max(0, Math.min(1, nf.hp / (nf.maxHp || 12))), bh);
      }
      continue;
    }

    // --- Nautika: 0.05s light spear aim line ---
    if (b.id === 'nautika' && !b.nautikaAscendActive && b.nautikaSpearWindup > 0) {
      const ang = b.nautikaSpearAimAng || 0;
      ctx.save();
      ctx.strokeStyle = 'rgba(233, 213, 255, 0.85)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x + Math.cos(ang) * C * 3.5, b.y + Math.sin(ang) * C * 3.5);
      ctx.stroke();
      ctx.restore();
    }

    // --- Nautika: Ascended violet arcane rune circle ---
    if (b.id === 'nautika' && b.nautikaAscendActive) {
      ctx.save();
      ctx.translate(b.x, b.y);
      const rArc = C * 0.92;
      const g = ctx.createRadialGradient(0, 0, rArc * 0.1, 0, 0, rArc);
      g.addColorStop(0, 'rgba(168, 85, 247, 0.34)');
      g.addColorStop(0.7, 'rgba(109, 40, 217, 0.22)');
      g.addColorStop(1, 'rgba(109, 40, 217, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, rArc, 0, Math.PI * 2); ctx.fill();
      ctx.rotate(now * 1.4);
      ctx.strokeStyle = 'rgba(233, 213, 255, 0.85)';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, rArc * 0.86, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(0, 0, rArc * 0.72, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < 8; k++) {
        const ka = (k * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ka) * rArc * 0.42, Math.sin(ka) * rArc * 0.42);
        ctx.lineTo(Math.cos(ka) * rArc * 0.86, Math.sin(ka) * rArc * 0.86);
        ctx.stroke();
      }
      ctx.restore();
      // Airborne hovering portrait silhouette (elevated above ground, untargetable & no hitbox)
      ctx.save();
      const hoverY = b.y - C * 0.42 + Math.sin(now * 6) * 3;
      const rAir = b.radius * 1.12;
      ctx.globalAlpha = 0.88;
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(b.x, hoverY, rAir, 0, Math.PI * 2); ctx.clip();
      const nImg = IMAGE_CACHE['nautika'];
      if (nImg && nImg.complete && nImg.naturalWidth > 0) {
        ctx.drawImage(nImg, b.x - rAir, hoverY - rAir, rAir * 2, rAir * 2);
      } else {
        ctx.fillStyle = '#38bdf8';
        ctx.fill();
      }
      ctx.restore();
      ctx.save();
      const hoverY2 = b.y - C * 0.42 + Math.sin(now * 6) * 3;
      ctx.strokeStyle = '#e9d5ff';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(b.x, hoverY2, b.radius * 1.12, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      continue;
    }

    // --- A Knight (未锈铠): 1-cell trigger range ring & progressive glowing orbiting greatsword ---
    if (b.id === 'aknight') {
      const ratio = b.aknightCharging ? (b.aknightChargeTime / 8.0) : 0;
      const isFull = b.aknightCharging && b.aknightChargeTime >= 7.95;

      // 1-cell trigger range indicator when charging
      if (b.aknightCharging) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius + C, 0, Math.PI * 2);
        ctx.setLineDash([5, 6]);
        ctx.lineDashOffset = -now * (isFull ? 32 : 16);
        ctx.strokeStyle = isFull
          ? 'rgba(253, 224, 71, 0.55)'
          : `rgba(226, 184, 107, ${0.18 + ratio * 0.28})`;
        ctx.lineWidth = isFull ? 2.1 : 1.3;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Orbiting greatsword with progressive golden sheen
      ctx.save();
      ctx.translate(b.x, b.y);
      const swAngle = (now * (1.25 + ratio * 1.6)) % (Math.PI * 2);
      ctx.rotate(swAngle);
      ctx.translate(b.radius + 4.5, 0);
      ctx.rotate(Math.PI / 2);

      if (ratio > 0.04) {
        ctx.shadowColor = isFull ? '#fde047' : '#fef08a';
        ctx.shadowBlur = 4 + ratio * 18;
      }
      const bladeLen = b.radius * 1.1;
      ctx.fillStyle = isFull ? '#fef9c3' : '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(0, -bladeLen * 0.72);
      ctx.lineTo(3.8, bladeLen * 0.16);
      ctx.lineTo(-3.8, bladeLen * 0.16);
      ctx.closePath();
      ctx.fill();

      if (ratio > 0.04) {
        ctx.fillStyle = isFull ? 'rgba(253, 224, 71, 0.96)' : `rgba(253, 224, 71, ${0.28 + ratio * 0.65})`;
        ctx.beginPath();
        ctx.moveTo(0, -bladeLen * 0.72);
        ctx.lineTo(2.3, -bladeLen * 0.72 + bladeLen * 0.88 * ratio);
        ctx.lineTo(-2.3, -bladeLen * 0.72 + bladeLen * 0.88 * ratio);
        ctx.closePath();
        ctx.fill();
      }

      // Golden crossguard & steel hilt
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#d4a346';
      ctx.fillRect(-7.5, bladeLen * 0.13, 15, 3.2);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-1.9, bladeLen * 0.16, 3.8, 7.5);
      ctx.restore();
    }

    // --- Lucy: Orbiting electric sparks (up to 10) & high-voltage windup ring ---
    if (b.id === 'lucy') {
      const orbs = Math.min(10, b.lucyOrbs || 0);
      if (orbs > 0) {
        ctx.save();
        for (let i = 0; i < orbs; i++) {
          const a = now * 3.4 + (i * Math.PI * 2) / orbs;
          const ox = b.x + Math.cos(a) * (b.radius + 5.5);
          const oy = b.y + Math.sin(a) * (b.radius + 5.5);
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 8;
          ctx.fillStyle = '#e0f2fe';
          ctx.beginPath(); ctx.arc(ox, oy, 3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      if (b.lucyFiring) {
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.0;
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 6;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.radius + 1.4 + Math.sin(now * 26) * 0.5, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
    }

    // --- Druvis III: Channeling shield halo ---
    if (b.id === 'druvis' && b.druvisActive) {
      ctx.save();
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2.6;
      ctx.shadowColor = '#22c55e';
      ctx.shadowBlur = 5;
      ctx.setLineDash([7, 4]);
      ctx.lineDashOffset = -now * 24;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.radius + 1.2, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // --- J: Horizontal 1.7-cell greatsword guard + counter-step + 180° cleave ---
    if (b.id === 'igor' && b.igorBarrageActive) {
      const ang = b.igorAimAngle !== undefined ? b.igorAimAngle : 0;
      ctx.save();
      // Tactical command ring
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.78)';
      ctx.lineWidth = 2.0;
      ctx.setLineDash([5, 4]);
      ctx.lineDashOffset = -now * 24;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.radius + 2.5, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Drawn military cavalry saber pointing toward enemy
      ctx.translate(b.x, b.y);
      ctx.rotate(ang);
      const hiltX = b.radius + 3;
      const bladeLen = C * 0.92;
      // Brass knuckle-bow guard & grip
      ctx.strokeStyle = '#d4a853';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(hiltX - 4, 0);
      ctx.lineTo(hiltX + 4, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(hiltX + 1, 0, 5.5, -Math.PI * 0.55, Math.PI * 0.55);
      ctx.stroke();
      // Slightly curved gleaming steel saber blade
      ctx.shadowColor = '#fde68a';
      ctx.shadowBlur = 7;
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(hiltX + 4, -2.4);
      ctx.quadraticCurveTo(hiltX + bladeLen * 0.58, -4.4, hiltX + bladeLen, -1.2);
      ctx.quadraticCurveTo(hiltX + bladeLen * 0.58, 1.4, hiltX + 4, 2.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (b.id === 'charJ') {
      const swordW = 1.7 * C;
      if (b.jBlocking) {
        const ang = b.jFacingAngle !== undefined ? b.jFacingAngle : 0;
        ctx.save();
        // Warm molten guard ring
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 2.6;
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 6;
        ctx.setLineDash([6, 4]);
        ctx.lineDashOffset = now * 22;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.radius + 1.8, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        // 1.7-cell greatsword held horizontally in front of J
        ctx.translate(b.x, b.y);
        ctx.rotate(ang);
        const gx = b.radius + 8;
        const halfW = swordW * 0.5;
        // Blade body (molten steel with orange edge)
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 8;
        ctx.fillStyle = '#292524';
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(gx - 5, -halfW + 10);
        ctx.lineTo(gx + 5, -halfW + 10);
        ctx.lineTo(gx + 6, halfW - 14);
        ctx.lineTo(gx, halfW);
        ctx.lineTo(gx - 6, halfW - 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Molten core ridge
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(gx, -halfW + 14);
        ctx.lineTo(gx, halfW - 8);
        ctx.stroke();
        // Crossguard & hilt at top end
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(gx - 10, -halfW + 7, 20, 4);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(gx - 2.5, -halfW - 4, 5, 11);
        ctx.restore();
      } else if (b.jChargeTimer > 0) {
        const ang = b.jFacingAngle !== undefined ? b.jFacingAngle : 0;
        const prog = Math.max(0, Math.min(1, 1 - b.jChargeTimer / 0.30));
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.4;
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(0, 0, b.radius + 2 + prog * 3, 0, Math.PI * 2); ctx.stroke();
        ctx.rotate(ang);
        ctx.strokeStyle = 'rgba(251, 146, 60, 0.75)';
        ctx.lineWidth = 2.0;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(b.radius + 4, 0);
        ctx.lineTo(b.radius + 4 + 1.2 * C * prog, 0);
        ctx.stroke();
        ctx.restore();
      } else if (b.jDashing) {
        const ang = b.jDashAngle !== undefined ? b.jDashAngle : 0;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 2.8;
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(0, 0, b.radius + 2.5, 0, Math.PI * 2); ctx.stroke();
        ctx.rotate(ang + Math.PI);
        ctx.strokeStyle = 'rgba(251, 146, 60, 0.85)';
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        for (const [oy, len] of [[-9, 20], [0, 28], [9, 20]]) {
          ctx.beginPath();
          ctx.moveTo(b.radius + 5, oy);
          ctx.lineTo(b.radius + 5 + len, oy);
          ctx.stroke();
        }
        ctx.restore();
      } else if (b.jSlashTimer > 0) {
        const dur = b.jSlashDuration || 0.20;
        const prog = Math.max(0, Math.min(1, 1 - b.jSlashTimer / dur));
        const startAng = b.jSlashAngle - Math.PI * 0.5;
        const curAng = startAng + Math.PI * prog;
        ctx.save();
        ctx.translate(b.x, b.y);
        // 180° fiery cleave arc fill
        const grad = ctx.createRadialGradient(0, 0, b.radius * 0.5, 0, 0, swordW);
        grad.addColorStop(0, 'rgba(239, 68, 68, 0.06)');
        grad.addColorStop(0.65, 'rgba(249, 115, 22, 0.34)');
        grad.addColorStop(1, 'rgba(253, 224, 71, 0.62)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, swordW, startAng, curAng);
        ctx.closePath();
        ctx.fill();
        // Bright outer fiery edge
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 10;
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(0, 0, swordW, startAng, curAng);
        ctx.stroke();
        // Sweeping greatsword blade at curAng
        ctx.rotate(curAng);
        ctx.fillStyle = '#292524';
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(b.radius * 0.4, -5);
        ctx.lineTo(swordW - 12, -6);
        ctx.lineTo(swordW, 0);
        ctx.lineTo(swordW - 12, 6);
        ctx.lineTo(b.radius * 0.4, 5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // --- Semmelweis: Pounce windup / lunge crimson aura ---
    if (b.id === 'semmelweis' && (b.semmelWindup > 0 || b.semmelLungeTimer > 0)) {
      ctx.save();
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = 2.0;
      ctx.shadowColor = '#dc2626';
      ctx.shadowBlur = 5;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.radius + 1.2, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // --- Greyblue: Perimeter orbit route trajectory + edge-orbit dragon flame aura ---
    if (b.id === 'greyblue' && b.greyLapActive) {
      const pad = b.radius + 3;
      const span = S - pad * 2;
      ctx.save();

      // 1) Soft fiery outer glow along the full clockwise perimeter route
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.22)';
      ctx.lineWidth = 7;
      ctx.lineJoin = 'round';
      ctx.strokeRect(pad, pad, span, span);

      // 2) Animated clockwise marching dashed trajectory
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.85)';
      ctx.lineWidth = 2.2;
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 10;
      ctx.setLineDash([10, 7]);
      ctx.lineDashOffset = -now * 68;
      ctx.strokeRect(pad, pad, span, span);
      ctx.setLineDash([]);
      ctx.shadowBlur = 0;

      // 3) Clockwise directional chevrons at the midpoint of each edge
      const mid = S / 2;
      const arrows = [
        [mid, pad, 0],
        [S - pad, mid, Math.PI / 2],
        [mid, S - pad, Math.PI],
        [pad, mid, -Math.PI / 2]
      ];
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      for (const [ax, ay, ang] of arrows) {
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.moveTo(-5, -4.5); ctx.lineTo(2.5, 0); ctx.lineTo(-5, 4.5);
        ctx.stroke();
        ctx.restore();
      }

      // 4) Approach trajectory line from Greyblue to nearest edge entry point
      if (b.greyLapPhase === 'approach') {
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([6, 5]);
        ctx.lineDashOffset = -now * 56;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.greyApproachX, b.greyApproachY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#fef08a';
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(b.greyApproachX, b.greyApproachY, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 5) Dragon flame aura around Greyblue
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 2.0;
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 5;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.radius + 1.2, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // --- Enigma: Hexagonal Electric Barrier (0.5-cell side visual) & Double-Braided Chain Lightning ---
    if (b.id === 'enigma' && !b.offField) {
      const bhp = b.enigmaBarrierHp || 0;
      if (bhp > 0) {
        const hexR = b.radius + 7.5;
        const rot = now * 0.45 + 0.35;
        ctx.save();
        // Outer dashed halo ring + twin cyan triangular ticks (matching reference style)
        const dashR = hexR + 4.5;
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.58)';
        ctx.lineWidth = 1.25;
        ctx.setLineDash([4.5, 4.5]);
        ctx.beginPath(); ctx.arc(b.x, b.y, dashR, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#bae6fd';
        for (let s = 0; s < 2; s++) {
          const ta = rot * 0.6 + s * Math.PI;
          const tx = b.x + Math.cos(ta) * (dashR + 4.5);
          const ty = b.y + Math.sin(ta) * (dashR + 4.5);
          ctx.save();
          ctx.translate(tx, ty);
          ctx.rotate(ta);
          ctx.beginPath();
          ctx.moveTo(3.5, 0); ctx.lineTo(-2.5, -4.2); ctx.lineTo(-2.5, 4.2);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        // Glowing cyan hexagonal frame
        const verts = [];
        for (let k = 0; k < 6; k++) {
          const a = rot + k * (Math.PI / 3);
          verts.push([b.x + Math.cos(a) * hexR, b.y + Math.sin(a) * hexR]);
        }
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 9;
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.92)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        verts.forEach(([vx, vy], idx) => { if (idx === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy); });
        ctx.closePath();
        ctx.stroke();
        // Inner bright white-cyan hexagon hairline
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
        // Crisp white-cyan hexagon vertex nodes
        for (let k = 0; k < 6; k++) {
          const [vx, vy] = verts[k];
          ctx.fillStyle = '#e0f2fe';
          ctx.beginPath(); ctx.arc(vx, vy, 2.0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      // 5 diamond stack indicators above portrait (lit by enigmaChainStacks 0..5)
      const stacks = Math.min(5, Math.max(0, b.enigmaChainStacks || 0));
      const dStep = 8.4;
      const dR = 3.6;
      const dY = b.y - b.radius - 16.5;
      const startX = b.x - 2 * dStep;
      ctx.save();
      for (let k = 0; k < 5; k++) {
        const cx = startX + k * dStep;
        const lit = k < stacks;
        ctx.beginPath();
        ctx.moveTo(cx, dY - dR);
        ctx.lineTo(cx + dR, dY);
        ctx.lineTo(cx, dY + dR);
        ctx.lineTo(cx - dR, dY);
        ctx.closePath();
        if (lit) {
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 7;
          ctx.fillStyle = '#7dd3fc';
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = '#f0f9ff';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = 'rgba(15, 42, 58, 0.82)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.58)';
          ctx.lineWidth = 1.05;
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // --- Beryl: Orbiting colored crystals (up to 4: green / blue / purple) ---
    if (b.id === 'beryl' && b.berylGems && b.berylGems.length > 0) {
      const gems = b.berylGems;
      ctx.save();
      for (let i = 0; i < gems.length; i++) {
        const g = gems[i];
        const a = now * 2.4 + (i * Math.PI * 2) / gems.length;
        const gx = b.x + Math.cos(a) * (b.radius + 6.5);
        const gy = b.y + Math.sin(a) * (b.radius + 6.5);
        const fill = g === 'green' ? '#34d399' : (g === 'blue' ? '#38bdf8' : '#c084fc');
        const core = g === 'green' ? '#d1fae5' : (g === 'blue' ? '#e0f2fe' : '#f5d0fe');
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(a + Math.PI / 4);
        ctx.shadowColor = fill;
        ctx.shadowBlur = 7;
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(0, -5.2);
        ctx.lineTo(3.8, 0);
        ctx.lineTo(0, 5.2);
        ctx.lineTo(-3.8, 0);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.moveTo(0, -2.5);
        ctx.lineTo(1.8, 0);
        ctx.lineTo(0, 2.5);
        ctx.lineTo(-1.8, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // --- Spathodea: Orbiting flame pips (1-3) + trigger ring + lava telegraph ---
    if (b.id === 'spathodea') {
      const stacks = b.spathStacks || 0;
      if (stacks > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 146, 60, 0.28)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 5]);
        ctx.beginPath(); ctx.arc(b.x, b.y, 1.5 * C, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);

        for (let i = 0; i < stacks; i++) {
          const a = now * 3.2 + (i * Math.PI * 2) / stacks;
          const fx = b.x + Math.cos(a) * (b.radius + 5.5);
          const fy = b.y + Math.sin(a) * (b.radius + 5.5);
          ctx.shadowColor = '#f97316';
          ctx.shadowBlur = 8;
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.arc(fx, fy, 4, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      if (b.spathWindup > 0) {
        const opp = getNearestEnemyUnit(b.x, b.y, b.team);
        const ang = opp ? Math.atan2(opp.y - b.y, opp.x - b.x) : 0;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(ang);
        ctx.fillStyle = 'rgba(249, 115, 22, 0.18)';
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.fillRect(0, -1.2 * C, 4.0 * C, 2.4 * C);
        ctx.strokeRect(0, -1.2 * C, 4.0 * C, 2.4 * C);
        ctx.setLineDash([]);
        ctx.restore();
      }
    }

    // --- Hissabeth: Summoning channel shield ring ---
    if (b.id === 'hissabeth' && b.hissabethChanneling) {
      ctx.save();
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineWidth = 2.8;
      ctx.shadowColor = '#14b8a6';
      ctx.shadowBlur = 5;
      ctx.setLineDash([6, 4]);
      ctx.lineDashOffset = -now * 28;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.radius + 1.2, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // --- Charon: Laser charge telegraph ---
    if (b.id === 'charon' && b.charonWindup > 0) {
      const opp = getNearestEnemyUnit(b.x, b.y, b.team);
      const ang = opp ? Math.atan2(opp.y - b.y, opp.x - b.x) : 0;
      ctx.save();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.72)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 5]);
      ctx.lineDashOffset = -now * 40;
      ctx.beginPath(); ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x + Math.cos(ang) * 8 * C, b.y + Math.sin(ang) * 8 * C);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // --- Dread Bullet Buff indicator on any buffed character ---
    if ((b.dreadBuffTimer || 0) > 0 && (b.dreadBuffStacks || 0) > 0 && !b.offField) {
      ctx.save();
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.8)';
      ctx.lineWidth = 1.6 + b.dreadBuffStacks * 0.45;
      ctx.shadowColor = '#a855f7';
      ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.radius + 3.2, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // --- Marianna: Sniper Charge Ring & Aiming Laser Sight ---
    if (b.id === 'marianna' && b.mariannaCharging && !b.offField) {
      const ratio = Math.max(0, Math.min(1, (b.mariannaChargeTime || 0) / 1.5));
      const opp = getNearestEnemyChar(b.x, b.y, b.team) || getNearestEnemyUnit(b.x, b.y, b.team);
      ctx.save();
      ctx.strokeStyle = '#e9d5ff';
      ctx.lineWidth = 3.0;
      ctx.shadowColor = '#a855f7';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius + 5.5, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * ratio);
      ctx.stroke();
      if (opp) {
        const ang = Math.atan2(opp.y - b.y, opp.x - b.x);
        const ex = b.x + Math.cos(ang) * S * 1.5;
        const ey = b.y + Math.sin(ang) * S * 1.5;
        ctx.strokeStyle = `rgba(216, 180, 254, ${0.35 + ratio * 0.6})`;
        ctx.lineWidth = 1.4 + ratio * 1.8;
        ctx.setLineDash([8, 5]);
        ctx.lineDashOffset = -now * 50;
        ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }

    // --- Mercuria: Dashed orbital track & tilted ringed celestial planets ---
    if (b.id === 'mercuria') {
      const orbR = 1.5 * C;
      ctx.save();
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 5]);
      ctx.beginPath(); ctx.arc(b.x, b.y, orbR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      for (const st of b.mercuriaStars) {
        const sx = b.x + Math.cos(st.angle) * orbR;
        const sy = b.y + Math.sin(st.angle) * orbR;
        const pr = C * 0.14;
        ctx.save();
        ctx.translate(sx, sy);
        // Back half of planetary ring
        ctx.rotate(-0.42);
        ctx.strokeStyle = 'rgba(216, 180, 254, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(0, 0, pr * 1.85, pr * 0.52, 0, Math.PI, Math.PI * 2); ctx.stroke();
        // Shimmering planet sphere
        const pGrad = ctx.createRadialGradient(-pr * 0.3, -pr * 0.3, 1, 0, 0, pr);
        pGrad.addColorStop(0, '#ffffff');
        pGrad.addColorStop(0.55, '#d8b4fe');
        pGrad.addColorStop(1, '#7e22ce');
        ctx.fillStyle = pGrad;
        ctx.beginPath(); ctx.arc(0, 0, pr, 0, Math.PI * 2); ctx.fill();
        // Front half of planetary ring
        ctx.strokeStyle = '#f5f3ff';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(0, 0, pr * 1.85, pr * 0.52, 0, 0, Math.PI); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    // --- Cooper Garland: Straight crimson-gold starlight shield bar + 0.4-cell absorption capsule + star caps ---
    if (b.id === 'cooper' && b.cooperShieldHp > 0) {
      const ep = getCooperShieldEndpoints(b);
      ctx.save();
      // Soft 0.4-cell absorption capsule glow
      ctx.strokeStyle = 'rgba(251, 113, 133, 0.20)';
      ctx.lineWidth = 0.72 * C;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ep.x1, ep.y1); ctx.lineTo(ep.x2, ep.y2); ctx.stroke();

      // Main crimson-gold shield bar
      ctx.shadowColor = '#fb7185';
      ctx.shadowBlur = 12;
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(ep.x1, ep.y1); ctx.lineTo(ep.x2, ep.y2); ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(ep.x1, ep.y1); ctx.lineTo(ep.x2, ep.y2); ctx.stroke();

      // Golden star end-caps
      [[ep.x1, ep.y1], [ep.x2, ep.y2]].forEach(([px, py]) => {
        ctx.fillStyle = '#fde047';
        ctx.strokeStyle = '#e11d48';
        ctx.lineWidth = 1.2;
        drawStarPolygon(ctx, px, py, 5, 7, 3, now * 2.5);
        ctx.fill(); ctx.stroke();
      });
      ctx.restore();
    }

    // --- Drake: Teleport tether & Obsidian-Crimson Gothic Greatsword with swing arc trail ---
    if (b.id === 'drake') {
      if (b.drakeTeleportWindup > 0) {
        const myArena = state.drakeArenas.find(da => da.ownerUid === b.uid);
        ctx.save();
        // Fiery teleportation sigil ring around Drake
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 2.5;
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 5;
        ctx.setLineDash([6, 4]);
        ctx.lineDashOffset = -now * 32;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.radius + 1.3, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        if (myArena) {
          ctx.shadowBlur = 0;
          ctx.strokeStyle = 'rgba(249, 115, 22, 0.72)';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);
          ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(myArena.cx, myArena.cy); ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
      }
      if (b.inOwnDrakeArena) {
        const reach = b.radius + 0.85 * C;
        ctx.save();
        ctx.translate(b.x, b.y);

        // Sweeping crimson motion arc trail behind rotating greatsword
        ctx.beginPath();
        ctx.arc(0, 0, reach * 0.92, b.drakeSwordAngle - 0.85, b.drakeSwordAngle);
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.32)';
        ctx.lineWidth = 12;
        ctx.stroke();

        // Gothic obsidian-crimson greatsword
        ctx.rotate(b.drakeSwordAngle);
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 10;
        // Blade
        ctx.fillStyle = '#1c1917';
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(b.radius * 0.55, -5.5);
        ctx.lineTo(reach - 8, -4);
        ctx.lineTo(reach + 3, 0);
        ctx.lineTo(reach - 8, 4);
        ctx.lineTo(b.radius * 0.55, 5.5);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Glowing crimson fuller groove
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(b.radius * 0.7, 0); ctx.lineTo(reach - 10, 0); ctx.stroke();

        // Crossguard
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(b.radius * 0.5, -10, 4, 20);
        ctx.restore();
      }
    }

    // --- Peshta: Charge windup line & curved crimson-edged machete ---
    if (b.id === 'peshta' && (b.peshtaWindup > 0 || b.peshtaDashTimer > 0)) {
      const ang = b.peshtaDashAngle || 0;
      ctx.save();
      if (b.peshtaWindup > 0) {
        ctx.strokeStyle = 'rgba(251, 113, 133, 0.65)';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(b.x, b.y);
        ctx.lineTo(b.x + Math.cos(ang) * 2.5 * C, b.y + Math.sin(ang) * 2.5 * C);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.translate(b.x, b.y);
      ctx.rotate(ang);
      const mLen = b.radius + 0.45 * C;
      ctx.shadowColor = '#f43f5e';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#27272a';
      ctx.strokeStyle = '#fda4af';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(b.radius * 0.55, -4);
      ctx.quadraticCurveTo(mLen * 0.85, -8, mLen + 4, 1);
      ctx.quadraticCurveTo(mLen * 0.8, 5, b.radius * 0.55, 3.5);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // --- Jiuniangzi: Orbiting wine-liquor amber droplets + warm drinking aura ---
    if (b.id === 'jiuniangzi') {
      const stacks = Math.min(9, b.jiuStacks || 0);
      if (stacks > 0) {
        ctx.save();
        for (let k = 0; k < stacks; k++) {
          const ang = now * 2.6 + (Math.PI * 2 * k) / stacks;
          const ox = b.x + Math.cos(ang) * (b.radius + 7);
          const oy = b.y + Math.sin(ang) * (b.radius + 7);
          ctx.fillStyle = '#fbbf24';
          ctx.shadowColor = '#d97706';
          ctx.shadowBlur = 8;
          ctx.beginPath(); ctx.arc(ox, oy, 3.6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      if (b.jiuDrinking) {
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.9)';
        ctx.lineWidth = 2.0;
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 5;
        ctx.beginPath();
        ctx.arc(0, 0, b.radius + 1.2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, 1 - (b.jiuDrinkTick || 0) / (b.jiuDrinkInterval || 0.7)));
        ctx.stroke();
        ctx.restore();
      }
    }

    // --- Evelyn: Evidence Chain red-gold string + 0.4s Truth Ceremony windup ---
    if (b.id === 'evelyn') {
      const nodes = b.evelynChainNodes || [];
      if (nodes.length > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.62)';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.lineDashOffset = -now * 24;
        ctx.beginPath();
        ctx.moveTo(nodes[0].x, nodes[0].y);
        for (let ni = 1; ni < nodes.length; ni++) ctx.lineTo(nodes[ni].x, nodes[ni].y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.setLineDash([]);
        for (let ni = 0; ni < nodes.length; ni++) {
          const nd = nodes[ni];
          ctx.fillStyle = '#f97316';
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(nd.x, nd.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      }
      if (b.evelynUltTimer > 0) {
        const prog = Math.max(0, Math.min(1, 1 - b.evelynUltTimer / 0.2));
        // Preview closed evidence-chain polygon about to snap shut
        if (nodes.length >= 3) {
          const cx = nodes.reduce((s, n) => s + n.x, 0) / nodes.length;
          const cy = nodes.reduce((s, n) => s + n.y, 0) / nodes.length;
          const poly = nodes.slice().sort((p1, p2) => Math.atan2(p1.y - cy, p1.x - cx) - Math.atan2(p2.y - cy, p2.x - cx));
          ctx.save();
          ctx.fillStyle = `rgba(249, 115, 22, ${0.12 + prog * 0.22})`;
          ctx.strokeStyle = `rgba(254, 240, 138, ${0.55 + prog * 0.45})`;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(poly[0].x, poly[0].y);
          for (let pi = 1; pi < poly.length; pi++) ctx.lineTo(poly[pi].x, poly[pi].y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.strokeStyle = '#a3e635';
        ctx.lineWidth = 2.0;
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 5;
        ctx.beginPath();
        ctx.arc(0, 0, b.radius + 1.4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
        ctx.stroke();
        ctx.restore();
      }
    }

    // --- Lusijian: Crimson-gold paper-cut channeling circle during 化五军 ---
    if (b.id === 'lusijian' && b.lusiChannelTimer > 0) {
      const prog = Math.max(0, Math.min(1, 1 - b.lusiChannelTimer / 1.0));
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.9)';
      ctx.lineWidth = 2.0;
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 5;
      ctx.beginPath();
      ctx.arc(0, 0, b.radius + 1.4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 4]);
      ctx.lineDashOffset = -now * 30;
      ctx.beginPath(); ctx.arc(0, 0, b.radius + 2.4, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // --- Liangyue: Jade-gold ink charge aura (Phase 1) & 2.2-cell sword-wave aim preview (Phase 2) ---
    if (b.id === 'liangyue' && b.liangyuePhase > 0) {
      ctx.save();
      ctx.translate(b.x, b.y);
      if (b.liangyuePhase === 1) {
        const prog = Math.max(0, Math.min(1, 1 - b.liangyueTimer / 0.5));
        const castR = b.radius + 6 - prog * 2;
        ctx.strokeStyle = 'rgba(45, 212, 191, 0.9)';
        ctx.lineWidth = 2.4;
        ctx.shadowColor = '#14b8a6';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(0, 0, castR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 4]);
        ctx.lineDashOffset = -now * 36;
        ctx.beginPath();
        ctx.arc(0, 0, castR + 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (b.liangyuePhase === 2) {
        const prog = Math.max(0, Math.min(1, 1 - b.liangyueTimer / 0.3));
        ctx.rotate(b.liangyueAimAng || 0);
        // Subtle 2.2-cell width aim corridor preview
        const halfW = 1.1 * C;
        const previewLen = 3.2 * C;
        const g = ctx.createLinearGradient(0, 0, previewLen, 0);
        g.addColorStop(0, `rgba(45, 212, 191, ${0.22 + prog * 0.16})`);
        g.addColorStop(1, 'rgba(45, 212, 191, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, -halfW, previewLen, halfW * 2);
        // Charging crescent arc in front of Liangyue
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.6 + prog * 1.4;
        ctx.shadowColor = '#2dd4bf';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(b.radius * 0.4, 0, b.radius + 7, -Math.PI * 0.42, Math.PI * 0.42);
        ctx.stroke();
      }
      ctx.restore();
    }

    // --- Twins Right (右伶): 540deg/s 2-cell spinning golden-crimson blade whirlwind ---
    if (b.id === 'twins' && b.twinRole === 'right' && b.twinSpinTimer > 0) {
      const spinA = b.twinSpinAngle || 0;
      const spinR = 2.0 * C;
      ctx.save();
      ctx.translate(b.x, b.y);
      // Outer 2-cell whirlwind ring
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.arc(0, 0, spinR, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Sweeping golden-red arc behind current spin heading
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(0, 0, spinR, spinA - 1.35, spinA);
      ctx.arc(0, 0, spinR * 0.35, spinA, spinA - 1.35, true);
      ctx.closePath();
      const g = ctx.createRadialGradient(0, 0, spinR * 0.3, 0, 0, spinR);
      g.addColorStop(0, 'rgba(220, 38, 38, 0.14)');
      g.addColorStop(0.65, 'rgba(245, 158, 11, 0.68)');
      g.addColorStop(1, 'rgba(254, 240, 138, 0.94)');
      ctx.fillStyle = g;
      ctx.fill();
      // Leading crimson-gold blade streak
      ctx.rotate(spinA);
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(b.radius * 0.6, 0); ctx.lineTo(spinR, 0); ctx.stroke();
      ctx.restore();
    }

    // --- Dikke (帕米埃): Windup, 0.2s 3-cell 150° Flame Flamberge Slash, and 0.4s 5x2-cell Flame Thrust ---
    if (b.id === 'dikke' && b.dikkePhase && b.dikkePhase !== 'idle') {
      const ang = b.dikkeAngle || 0;
      const drawFlameSword = (bladeLen, scaleW = 1) => {
        // Ornate dark crossguard + glowing crimson-orange wavy flamberge blade
        ctx.save();
        // Dark iron hilt & grip
        ctx.fillStyle = '#272022';
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 1.2;
        ctx.fillRect(-14 * scaleW, -2.6 * scaleW, 16 * scaleW, 5.2 * scaleW);
        // Ornate curved crossguard
        ctx.beginPath();
        ctx.moveTo(0, -11 * scaleW);
        ctx.quadraticCurveTo(5 * scaleW, -5 * scaleW, 4 * scaleW, 0);
        ctx.quadraticCurveTo(5 * scaleW, 5 * scaleW, 0, 11 * scaleW);
        ctx.lineTo(-4 * scaleW, 7 * scaleW);
        ctx.lineTo(-2 * scaleW, 0);
        ctx.lineTo(-4 * scaleW, -7 * scaleW);
        ctx.closePath();
        ctx.fillStyle = '#1f191c';
        ctx.fill();
        ctx.stroke();

        // Wavy crimson-orange flamberge blade
        const segs = 12;
        ctx.shadowColor = '#ea580c';
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.moveTo(4 * scaleW, -4.5 * scaleW);
        for (let k = 1; k <= segs; k++) {
          const t = k / segs;
          const x = 4 * scaleW + (bladeLen - 4 * scaleW) * t;
          const taper = (1 - t * 0.72) * 5.2 * scaleW;
          const wave = Math.sin(k * Math.PI * 0.9) * 2.2 * scaleW * (1 - t * 0.4);
          ctx.lineTo(x, -taper + wave);
        }
        ctx.lineTo(bladeLen + 8 * scaleW, 0);
        for (let k = segs; k >= 1; k--) {
          const t = k / segs;
          const x = 4 * scaleW + (bladeLen - 4 * scaleW) * t;
          const taper = (1 - t * 0.72) * 5.2 * scaleW;
          const wave = Math.sin(k * Math.PI * 0.9) * 2.2 * scaleW * (1 - t * 0.4);
          ctx.lineTo(x, taper + wave);
        }
        ctx.lineTo(4 * scaleW, 4.5 * scaleW);
        ctx.closePath();
        const bGrad = ctx.createLinearGradient(0, 0, bladeLen + 8 * scaleW, 0);
        bGrad.addColorStop(0, '#991b1b');
        bGrad.addColorStop(0.45, '#ea580c');
        bGrad.addColorStop(0.85, '#f97316');
        bGrad.addColorStop(1, '#fef08a');
        ctx.fillStyle = bGrad;
        ctx.fill();

        // Glowing golden fuller core
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.9)';
        ctx.lineWidth = 1.6 * scaleW;
        ctx.beginPath();
        ctx.moveTo(6 * scaleW, 0);
        ctx.lineTo(bladeLen * 0.92, 0);
        ctx.stroke();
        ctx.restore();
      };

      ctx.save();
      ctx.translate(b.x, b.y);
      if (b.dikkePhase === 'windup') {
        const prog = Math.max(0, Math.min(1, 1 - (b.dikkeTimer || 0) / 0.30));
        const isThrustNext = (b.dikkeCount || 0) >= 2;
        ctx.rotate(ang);
        // Subtle fiery telegraph preview
        if (isThrustNext) {
          ctx.fillStyle = `rgba(239, 68, 68, ${0.10 + prog * 0.16})`;
          ctx.strokeStyle = `rgba(251, 146, 60, ${0.45 + prog * 0.45})`;
          ctx.lineWidth = 1.8;
          ctx.setLineDash([7, 5]);
          ctx.beginPath();
          ctx.rect(0, -1.0 * C, 4.0 * C, 2.0 * C);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);
          // Pulling fixed-length greatsword back ready to thrust
          ctx.translate(-14 * prog, 0);
          drawFlameSword(C * 2.0, 1.08);
        } else {
          const halfC = 75 * Math.PI / 180;
          ctx.fillStyle = `rgba(234, 88, 12, ${0.08 + prog * 0.12})`;
          ctx.strokeStyle = `rgba(251, 146, 60, ${0.4 + prog * 0.4})`;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, 2.5 * C, -halfC, halfC);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);
          // Raising sword to start angle (-75deg)
          ctx.rotate(-halfC);
          ctx.translate(b.radius * 0.55, 0);
          drawFlameSword(C * 1.6, 0.9);
        }
      } else if (b.dikkePhase === 'slash') {
        const prog = Math.max(0, Math.min(1, 1 - (b.dikkeTimer || 0) / 0.20));
        const halfC = 75 * Math.PI / 180;
        const startA = ang - halfC;
        const curA = startA + halfC * 2 * prog;
        const outerR = 2.5 * C;
        const innerR = outerR * 0.36;

        // Swept crimson-gold flame crescent trail
        ctx.save();
        ctx.shadowColor = '#ea580c';
        ctx.shadowBlur = 22;
        ctx.beginPath();
        ctx.arc(0, 0, outerR, startA, curA);
        ctx.arc(0, 0, innerR, curA, startA, true);
        ctx.closePath();
        const sGrad = ctx.createRadialGradient(0, 0, innerR * 0.85, 0, 0, outerR);
        sGrad.addColorStop(0, 'rgba(234, 88, 12, 0.12)');
        sGrad.addColorStop(0.55, 'rgba(249, 115, 22, 0.62)');
        sGrad.addColorStop(0.88, 'rgba(251, 191, 36, 0.88)');
        sGrad.addColorStop(1, 'rgba(254, 249, 195, 0.96)');
        ctx.fillStyle = sGrad;
        ctx.fill();
        ctx.restore();

        // Outer blazing edge arc
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(0, 0, outerR, Math.max(startA, curA - 1.1), curA);
        ctx.stroke();

        // Flamberge sword sweeping across the 3-cell radius
        ctx.rotate(curA);
        ctx.translate(b.radius * 0.45, 0);
        drawFlameSword(outerR - b.radius * 0.5, 1.05);
      } else if (b.dikkePhase === 'thrust') {
        const prog = Math.max(0, Math.min(1, 1 - (b.dikkeTimer || 0) / 0.40));
        const reachFrac = prog < 0.15 ? 0 : Math.min(1, (prog - 0.15) / 0.45);
        const fade = prog > 0.72 ? Math.max(0, 1 - (prog - 0.72) / 0.28) : 1;
        const maxLen = 4.0 * C;
        const curLen = maxLen * reachFrac;
        const halfW = 1.0 * C;

        ctx.rotate(ang);
        ctx.globalAlpha = fade;

        // 5x2-cell fiery thrust corridor shockwave
        if (curLen > 4) {
          const cGrad = ctx.createLinearGradient(0, 0, curLen, 0);
          cGrad.addColorStop(0, 'rgba(185, 28, 28, 0.22)');
          cGrad.addColorStop(0.6, 'rgba(234, 88, 12, 0.48)');
          cGrad.addColorStop(1, 'rgba(254, 240, 138, 0.78)');
          ctx.fillStyle = cGrad;
          ctx.fillRect(0, -halfW, curLen, halfW * 2);

          // Blazing side rails + lance-head energy burst
          ctx.strokeStyle = 'rgba(254, 215, 170, 0.85)';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(0, -halfW); ctx.lineTo(curLen, -halfW * 0.55);
          ctx.moveTo(0, halfW);  ctx.lineTo(curLen, halfW * 0.55);
          ctx.stroke();

          // Fixed-length flame greatsword lunging forward (no stretching)
          const fixedSwordLen = C * 2.0;
          const swordOffset = curLen - fixedSwordLen;
          ctx.save();
          ctx.translate(swordOffset, 0);
          drawFlameSword(fixedSwordLen, 1.08);
          ctx.restore();
        } else {
          // Brief 0.06s pull-back with same fixed sword length
          ctx.translate(-14 - 8 * (prog / 0.15), 0);
          drawFlameSword(C * 2.0, 1.08);
        }
      }
      ctx.restore();
    }

    // --- Liangyue: 150° jade-gold sword sweep arc + blade ---
    if (b.id === 'liangyue' && b.liangyueSweep) {
      const swp = b.liangyueSweep;
      const alpha = Math.max(0.15, Math.min(1, swp.timer / (swp.dur * 0.55)));
      const outerR = b.radius + swp.len;
      ctx.save();
      ctx.translate(b.x, b.y);
      // Swept jade-gold crescent fan from startAng to curAng
      ctx.globalAlpha = alpha * 0.42;
      const fanGrad = ctx.createRadialGradient(0, 0, b.radius, 0, 0, outerR);
      fanGrad.addColorStop(0, 'rgba(20, 184, 166, 0.08)');
      fanGrad.addColorStop(0.65, 'rgba(45, 212, 191, 0.55)');
      fanGrad.addColorStop(1, 'rgba(254, 240, 138, 0.85)');
      ctx.fillStyle = fanGrad;
      ctx.beginPath();
      ctx.arc(0, 0, outerR, swp.startAng, swp.curAng);
      ctx.arc(0, 0, b.radius, swp.curAng, swp.startAng, true);
      ctx.closePath();
      ctx.fill();
      // Glowing outer sweep rim
      ctx.globalAlpha = alpha * 0.92;
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2.6;
      ctx.shadowColor = '#14b8a6';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(0, 0, outerR, swp.startAng, swp.curAng);
      ctx.stroke();
      // Ornate straight sword blade at curAng
      ctx.rotate(swp.curAng);
      ctx.globalAlpha = 1;
      // Crossguard
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(b.radius + 2, -6);
      ctx.lineTo(b.radius + 2, 6);
      ctx.stroke();
      // Blade body
      ctx.strokeStyle = '#5eead4';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(b.radius + 2, 0);
      ctx.lineTo(outerR, 0);
      ctx.stroke();
      // Bright white-gold core edge
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fefce8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(b.radius + 3, 0);
      ctx.lineTo(outerR, 0);
      ctx.stroke();
      ctx.restore();
    }

    // --- Aisling: Icy-crystal arcane casting circle during rune cast / staff channel ---
    if (b.id === 'aisling' && (b.aislingRuneWindup > 0 || b.aislingStaffActive || b.selfHaltTimer > 0)) {
      ctx.save();
      ctx.translate(b.x, b.y);
      const castR = b.radius + 5.5;
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(0, 0, castR, 0, Math.PI * 2); ctx.stroke();
      ctx.rotate(now * 2.8);
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.65)';
      ctx.lineWidth = 1.2;
      drawStarPolygon(ctx, 0, 0, 4, castR + 3, castR * 0.68, 0);
      ctx.stroke();
      ctx.restore();
    }

    // --- Aisling: Crystal sword-staff with candelabra flames & thrust/sweep trails ---
    if (b.id === 'aisling' && b.aislingStaffActive) {
      const isThrust = b.aislingStaffPhase === 0;
      const curAng = isThrust
        ? b.aislingStaffAngle
        : (b.aislingStaffAngle + Math.PI / 2) - (1 - b.aislingStaffTimer / 0.25) * Math.PI;
      const reach = isThrust ? 1.7 * C : 1.25 * C;
      ctx.save();
      ctx.translate(b.x, b.y);

      if (!isThrust) {
        // Wide crystal sweep arc trail
        ctx.beginPath();
        ctx.arc(0, 0, reach * 0.9, curAng, b.aislingStaffAngle + Math.PI / 2);
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.34)';
        ctx.lineWidth = 14;
        ctx.stroke();
      }

      ctx.rotate(curAng);
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      // Crystal blade-staff
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(reach, 0); ctx.stroke();

      ctx.strokeStyle = '#f0f9ff';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(reach, 0); ctx.stroke();

      // Candelabra crossguard + tiny golden flames
      const gx = b.radius * 0.85;
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(gx, -9); ctx.lineTo(gx, 9); ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(gx + 2, -9, 2.5, 0, Math.PI * 2);
      ctx.arc(gx + 2, 9, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // --- Bozeti: Orbiting clay-stack pips ---
    if (b.id === 'bozeti' && b.bozetiClay > 0) {
      const shown = Math.min(8, b.bozetiClay);
      ctx.save();
      for (let i = 0; i < shown; i++) {
        const a = now * 2.2 + (i * Math.PI * 2) / shown;
        const cx = b.x + Math.cos(a) * (b.radius + 5);
        const cy = b.y + Math.sin(a) * (b.radius + 5);
        ctx.fillStyle = '#d97706';
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    // --- Rhiannon Glyndwr Buff Aura (drawn inside token rim in drawUnitToken) ---

    if (b.id === 'marsha' && b.marshaCharging && b.hp > 0 && !b.offField) {
      ctx.save();
      const prog = Math.max(0, Math.min(1, 1 - (b.marshaChargeTimer || 0) / 1.5));
      const haloR = b.radius + C * (0.28 + 0.16 * prog);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
      ctx.lineWidth = 2.4;
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(b.x, b.y, haloR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
      ctx.stroke();
      // 12 clock-direction radiating telegraph ticks
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = `rgba(254, 240, 138, ${0.35 + 0.55 * prog})`;
      for (let k = 0; k < 12; k++) {
        const a = -Math.PI / 2 + k * (Math.PI / 6);
        const r1 = b.radius + 3;
        const r2 = haloR + C * (0.14 + 0.18 * prog);
        ctx.beginPath();
        ctx.moveTo(b.x + Math.cos(a) * r1, b.y + Math.sin(a) * r1);
        ctx.lineTo(b.x + Math.cos(a) * r2, b.y + Math.sin(a) * r2);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawUnitToken(ctx, b, false);
  }

  // 19a. Recoleta Center Page 7s Respawn Countdown & Hovering Nib Light Spears
  function drawRecoletaNibSpear(ctx, len, wid) {
    const hl = len * 0.5;
    const hw = wid * 0.5;
    ctx.shadowColor = '#fde047';
    ctx.shadowBlur = 12;
    // Segmented glowing tail dashes behind the shaft (matching nib spear silhouette)
    ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
    ctx.fillRect(-hl * 1.48, -hw * 0.16, hl * 0.28, hw * 0.32);
    ctx.fillRect(-hl * 1.12, -hw * 0.20, hl * 0.32, hw * 0.40);
    // Main fountain-pen nib spear body
    const g = ctx.createLinearGradient(-hl * 0.72, 0, hl, 0);
    g.addColorStop(0, '#fef08a');
    g.addColorStop(0.55, '#fef9c3');
    g.addColorStop(1, '#ffffff');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(hl, 0);                      // Sharp nib point
    ctx.lineTo(hl * 0.28, -hw * 0.95);      // Upper nib wing
    ctx.lineTo(hl * 0.08, -hw * 0.48);      // Concave neck notch
    ctx.lineTo(-hl * 0.14, -hw * 0.52);     // Collar flare
    ctx.lineTo(-hl * 0.72, -hw * 0.22);     // Tapered shaft
    ctx.lineTo(-hl * 0.72, hw * 0.22);
    ctx.lineTo(-hl * 0.14, hw * 0.52);
    ctx.lineTo(hl * 0.08, hw * 0.48);
    ctx.lineTo(hl * 0.28, hw * 0.95);       // Lower nib wing
    ctx.closePath();
    ctx.fill();
    // Fountain-pen breather hole & slit inside the nib
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(120, 82, 24, 0.72)';
    ctx.beginPath();
    ctx.arc(hl * 0.28, 0, Math.max(1.2, hw * 0.16), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(120, 82, 24, 0.72)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(hl * 0.32, 0);
    ctx.lineTo(hl * 0.76, 0);
    ctx.stroke();
  }

  for (const rb of state.balls) {
    if (rb.id !== 'recoleta' || rb.hp <= 0) continue;
    // Center respawn countdown ring when waiting 7.0s for next 虚构故事集 page
    if (rb.recoletaPageTimer > 0) {
      const cx = S * 0.5, cy = S * 0.5;
      const prog = Math.max(0, Math.min(1, 1 - rb.recoletaPageTimer / 7.0));
      const rRing = C * 0.36;
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 14, 0.55)';
      ctx.beginPath(); ctx.arc(cx, cy, rRing, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(163, 230, 53, 0.28)';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(cx, cy, rRing, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#bef264';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, cy, rRing, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
      ctx.stroke();
      ctx.fillStyle = '#fef9c3';
      ctx.font = '800 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${rb.recoletaPageTimer.toFixed(1)}s`, cx, cy);
      ctx.restore();
    }
    // Hovering fountain-pen nib light spears during 现实主义迷宫
    if (rb.recoletaSpears && rb.recoletaSpears.length > 0 && !rb.offField) {
      for (const sp of rb.recoletaSpears) {
        const opp = getNearestEnemyChar(sp.x, sp.y, rb.team) || getNearestEnemyUnit(sp.x, sp.y, rb.team);
        const aimAng = opp ? Math.atan2(opp.y - sp.y, opp.x - sp.x) : sp.angle;
        ctx.save();
        ctx.translate(sp.x, sp.y);
        ctx.rotate(aimAng);
        drawRecoletaNibSpear(ctx, C * 0.88, C * 0.22);
        ctx.restore();
      }
    }
  }

  // 19a-1. Narcissus: Water Pools (1.5-cell mirror pond), Expanding Ripples (2.0-cell), & Dive Emergence Glint
  for (const pl of (state.narcissusPools || [])) {
    const fade = Math.min(1, pl.life / 0.45);
    ctx.save();
    ctx.translate(pl.x, pl.y);
    ctx.globalAlpha = fade;
    const pg = ctx.createRadialGradient(0, 0, pl.radius * 0.1, 0, 0, pl.radius);
    pg.addColorStop(0, 'rgba(94, 234, 212, 0.34)');
    pg.addColorStop(0.62, 'rgba(20, 184, 166, 0.24)');
    pg.addColorStop(1, 'rgba(13, 148, 136, 0.04)');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.arc(0, 0, pl.radius, 0, Math.PI * 2); ctx.fill();

    // Gentle animated water shimmer rings inside pool
    const wave1 = ((now * 0.55) % 1) * pl.radius;
    ctx.strokeStyle = `rgba(204, 251, 241, ${(0.45 * (1 - wave1 / pl.radius)).toFixed(2)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, 0, wave1, 0, Math.PI * 2); ctx.stroke();

    // Outer water edge + subtle golden narcissus sparkle dots
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.68)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, pl.radius, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 4; k++) {
      const ka = now * 0.6 + k * (Math.PI / 2);
      const px = Math.cos(ka) * pl.radius * 0.58;
      const py = Math.sin(ka) * pl.radius * 0.58;
      ctx.fillStyle = 'rgba(254, 249, 195, 0.72)';
      ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  for (const rp of (state.narcissusRipples || [])) {
    const expDur = rp.expandDur || 0.5;
    const lingDur = rp.lingerDur || 0.25;
    const isLinger = rp.age >= expDur;
    const curR = isLinger ? rp.maxRadius : (rp.age / expDur) * rp.maxRadius;
    const alpha = isLinger ? Math.max(0, 1 - (rp.age - expDur) / lingDur) : 0.92;
    ctx.save();
    ctx.translate(rp.x, rp.y);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = isLinger ? 2.4 : 3.4;
    ctx.beginPath(); ctx.arc(0, 0, curR, 0, Math.PI * 2); ctx.stroke();
    if (curR > 10) {
      ctx.strokeStyle = 'rgba(204, 251, 241, 0.75)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, curR * 0.86, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  for (const nb of state.balls) {
    if (nb.id === 'narcissus' && nb.hp > 0 && (nb.narcissusWindup || 0) > 0) {
      const wp = Math.max(0, Math.min(1, 1 - nb.narcissusWindup / 0.5));
      ctx.save();
      ctx.translate(nb.x, nb.y);
      ctx.strokeStyle = `rgba(94, 234, 212, ${(0.35 + 0.55 * wp).toFixed(2)})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, nb.radius + (1 - wp) * C * 0.55, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    if (nb.id === 'narcissus' && nb.hp > 0 && nb.narcissusDiving) {
      const prog = Math.max(0, Math.min(1, 1 - (nb.narcissusDiveTimer || 0) / 1.0));
      ctx.save();
      ctx.translate(nb.narcissusEmergeX, nb.narcissusEmergeY);
      ctx.strokeStyle = `rgba(94, 234, 212, ${(0.3 + 0.55 * prog).toFixed(2)})`;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(0, 0, C * (0.65 - 0.35 * prog), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }

  // 19a-2. Silver Eagle: Small Black Holes (gravity vortex + 1.75-cell detonation ring)
  for (const bh of (state.blackHoles || [])) {
    const progress = Math.max(0, Math.min(1, 1 - bh.life / (bh.maxLife || 2.4)));
    const pulse = 0.5 + 0.5 * Math.sin(now * 14);
    const coreR = C * (0.28 + 0.08 * progress);
    ctx.save();
    ctx.translate(bh.x, bh.y);

    // 1.75-cell detonation radius indicator (brightens & tightens toward explosion)
    const ringGrad = ctx.createRadialGradient(0, 0, coreR, 0, 0, bh.explodeRadius);
    ringGrad.addColorStop(0, `rgba(16, 185, 129, ${(0.22 + 0.18 * progress).toFixed(2)})`);
    ringGrad.addColorStop(0.55, `rgba(139, 92, 246, ${(0.10 + 0.10 * progress).toFixed(2)})`);
    ringGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = ringGrad;
    ctx.beginPath();
    ctx.arc(0, 0, bh.explodeRadius, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.setLineDash([6, 5]);
    ctx.lineDashOffset = -now * 36;
    ctx.strokeStyle = `rgba(52, 211, 153, ${(0.38 + 0.45 * progress).toFixed(2)})`;
    ctx.lineWidth = 1.4 + progress * 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, bh.explodeRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Expanding/collapsing countdown ring inside blast radius
    ctx.strokeStyle = `rgba(167, 139, 250, ${(0.35 + 0.45 * progress).toFixed(2)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, bh.explodeRadius * (1 - progress * 0.82), 0, Math.PI * 2);
    ctx.stroke();

    // Swirling gravity spiral arms
    ctx.save();
    ctx.rotate(bh.spin || 0);
    for (let k = 0; k < 4; k++) {
      ctx.rotate(Math.PI / 2);
      ctx.strokeStyle = k % 2 === 0 ? 'rgba(110, 231, 183, 0.78)' : 'rgba(196, 181, 253, 0.72)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 1.45, 0.1, 1.35);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, coreR * 2.1, 0.35, 1.15);
      ctx.stroke();
    }
    ctx.restore();

    // Outer emerald-violet accretion halo
    const accGrad = ctx.createRadialGradient(0, 0, coreR * 0.65, 0, 0, coreR * 1.75);
    accGrad.addColorStop(0, 'rgba(5, 8, 17, 1)');
    accGrad.addColorStop(0.55, 'rgba(16, 185, 129, 0.92)');
    accGrad.addColorStop(0.82, 'rgba(139, 92, 246, 0.55)');
    accGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = accGrad;
    ctx.beginPath();
    ctx.arc(0, 0, coreR * 1.75, 0, Math.PI * 2);
    ctx.fill();

    // Obsidian singularity event horizon + photon ring
    ctx.fillStyle = '#050811';
    ctx.beginPath();
    ctx.arc(0, 0, coreR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = progress > 0.75 ? `rgba(254, 240, 138, ${0.7 + 0.3 * pulse})` : '#6ee7b7';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(0, 0, coreR, 0, Math.PI * 2);
    ctx.stroke();

    // Remaining time countdown arc
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, coreR + 4.5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - progress));
    ctx.stroke();

    ctx.restore();
  }

  // 19a-2a. Moldir: Off-field Escort Helicopters + Red Laser Sightlines
  for (const mb of state.balls) {
    if (mb.id !== 'moldir' || mb.hp <= 0 || mb.offField || !mb.moldirHelis) continue;
    const isBlue = mb.team === 'player';
    const rangePx = 2.7 * C;
    for (const h of mb.moldirHelis) {
      ctx.save();
      if (h.active) {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.22)';
        ctx.lineWidth = 1.1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(h.x, h.y, rangePx, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      const lx = h.x + Math.cos(h.aimAngle) * rangePx;
      const ly = h.y + Math.sin(h.aimAngle) * rangePx;
      const sightGrad = ctx.createLinearGradient(h.x, h.y, lx, ly);
      sightGrad.addColorStop(0, h.active ? 'rgba(239, 68, 68, 0.92)' : 'rgba(239, 68, 68, 0.58)');
      sightGrad.addColorStop(1, h.active ? 'rgba(239, 68, 68, 0.25)' : 'rgba(239, 68, 68, 0.10)');
      ctx.strokeStyle = sightGrad;
      ctx.lineWidth = h.active ? 1.8 : 1.25;
      ctx.beginPath();
      ctx.moveTo(h.x, h.y);
      ctx.lineTo(lx, ly);
      ctx.stroke();

      ctx.fillStyle = h.active ? 'rgba(248, 113, 113, 0.95)' : 'rgba(248, 113, 113, 0.55)';
      ctx.beginPath();
      ctx.arc(lx, ly, h.active ? 2.6 : 1.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.translate(h.x, h.y);
      ctx.rotate(h.aimAngle);
      const hs = C * 0.22;

      ctx.strokeStyle = isBlue ? '#1d4ed8' : '#b91c1c';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-hs * 0.4, 0);
      ctx.lineTo(-hs * 1.45, 0);
      ctx.stroke();
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-hs * 1.35, -hs * 0.45);
      ctx.lineTo(-hs * 1.35, hs * 0.45);
      ctx.stroke();

      ctx.fillStyle = isBlue ? '#1e3a8a' : '#7f1d1d';
      ctx.strokeStyle = isBlue ? '#60a5fa' : '#fca5a5';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(hs * 0.08, 0, hs * 0.85, hs * 0.46, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#bae6fd';
      ctx.beginPath();
      ctx.ellipse(hs * 0.48, 0, hs * 0.34, hs * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.rotate(h.rotorAngle || 0);
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-hs * 1.15, 0); ctx.lineTo(hs * 1.15, 0);
      ctx.moveTo(0, -hs * 1.15); ctx.lineTo(0, hs * 1.15);
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.arc(0, 0, 2.0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.restore();
    }
  }

  // 19a-2b. Igor: Queued Artillery Target Markers & Off-field Rockets
  for (const ib of state.balls) {
    if (ib.id !== 'igor' || ib.hp <= 0 || !ib.igorBarrageActive || !ib.igorBarrageQueue) continue;
    for (const mk of ib.igorBarrageQueue) {
      ctx.save();
      ctx.translate(mk.tx, mk.ty);
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.55)';
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(0, 0, C * 0.24, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-C * 0.34, 0); ctx.lineTo(C * 0.34, 0);
      ctx.moveTo(0, -C * 0.34); ctx.lineTo(0, C * 0.34);
      ctx.stroke();
      ctx.restore();
    }
  }
  for (const rk of (state.igorRockets || [])) {
    const progress = Math.max(0, Math.min(1, 1 - rk.timer / (rk.maxTimer || 0.7)));
    ctx.save();
    ctx.translate(rk.tx, rk.ty);
    const zg = ctx.createRadialGradient(0, 0, 2, 0, 0, rk.blastRadius);
    zg.addColorStop(0, `rgba(254, 215, 170, ${(0.12 + 0.22 * progress).toFixed(2)})`);
    zg.addColorStop(0.7, `rgba(249, 115, 22, ${(0.14 + 0.22 * progress).toFixed(2)})`);
    zg.addColorStop(1, 'rgba(220, 38, 38, 0)');
    ctx.fillStyle = zg;
    ctx.beginPath(); ctx.arc(0, 0, rk.blastRadius, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(251, 146, 60, ${(0.5 + 0.45 * progress).toFixed(2)})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, rk.blastRadius, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 0, rk.blastRadius * (1 - progress * 0.88), 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    const u1 = 1 - progress;
    const midX = rk.cx !== undefined ? rk.cx : (rk.sx + rk.tx) * 0.5;
    const midY = rk.cy !== undefined ? rk.cy : (rk.sy + rk.ty) * 0.5;
    const cx = u1 * u1 * rk.sx + 2 * u1 * progress * midX + progress * progress * rk.tx;
    const cy = u1 * u1 * rk.sy + 2 * u1 * progress * midY + progress * progress * rk.ty;
    const dtx = 2 * u1 * (midX - rk.sx) + 2 * progress * (rk.tx - midX);
    const dty = 2 * u1 * (midY - rk.sy) + 2 * progress * (rk.ty - midY);
    const ang = Math.atan2(dty, dtx);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    // Exhaust trail
    const trail = ctx.createLinearGradient(-C * 0.85, 0, 0, 0);
    trail.addColorStop(0, 'rgba(249, 115, 22, 0)');
    trail.addColorStop(1, 'rgba(254, 215, 170, 0.92)');
    ctx.strokeStyle = trail;
    ctx.lineWidth = 4.0;
    ctx.beginPath(); ctx.moveTo(-C * 0.85, 0); ctx.lineTo(-C * 0.12, 0); ctx.stroke();
    // Rocket body
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(C * 0.28, 0);
    ctx.lineTo(-C * 0.14, -C * 0.09);
    ctx.lineTo(-C * 0.18, 0);
    ctx.lineTo(-C * 0.14, C * 0.09);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(C * 0.28, 0);
    ctx.lineTo(C * 0.10, -C * 0.06);
    ctx.lineTo(C * 0.10, C * 0.06);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 19a-3. Nautika: Ascended Sky Spears (violet arcane impact zone + descending crystalline white light pillar)
  for (const sp of (state.nautikaSkySpears || [])) {
    const progress = Math.max(0, Math.min(1, 1 - sp.timer / (sp.maxTimer || 0.33)));
    ctx.save();
    ctx.translate(sp.tx, sp.ty);
    const zg = ctx.createRadialGradient(0, 0, 2, 0, 0, sp.blastRadius);
    zg.addColorStop(0, `rgba(233, 213, 255, ${(0.18 + 0.25 * progress).toFixed(2)})`);
    zg.addColorStop(0.65, `rgba(139, 92, 246, ${(0.20 + 0.22 * progress).toFixed(2)})`);
    zg.addColorStop(1, 'rgba(109, 40, 217, 0)');
    ctx.fillStyle = zg;
    ctx.beginPath(); ctx.arc(0, 0, sp.blastRadius, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(233, 213, 255, ${(0.55 + 0.4 * progress).toFixed(2)})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, sp.blastRadius, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 0, sp.blastRadius * (1 - progress * 0.85), 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    const cx = sp.sx + (sp.tx - sp.sx) * progress;
    const cy = sp.sy + (sp.ty - sp.sy) * progress;
    const ang = Math.atan2(sp.ty - sp.sy, sp.tx - sp.sx);
    const hl = C * 0.62;
    const hw = C * 0.13;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.shadowColor = '#c084fc';
    ctx.shadowBlur = 14;
    ctx.fillStyle = 'rgba(192, 132, 252, 0.45)';
    ctx.beginPath();
    ctx.moveTo(hl * 1.1, 0);
    ctx.lineTo(0, -hw * 1.5);
    ctx.lineTo(-hl * 1.05, 0);
    ctx.lineTo(0, hw * 1.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(hl, 0);
    ctx.lineTo(hl * 0.25, -hw * 0.7);
    ctx.lineTo(-hl * 0.15, -hw * 0.45);
    ctx.lineTo(-hl, 0);
    ctx.lineTo(-hl * 0.15, hw * 0.45);
    ctx.lineTo(hl * 0.25, hw * 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fef9c3';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-hl * 0.65, 0);
    ctx.lineTo(-hl * 0.3, -hw * 1.45);
    ctx.lineTo(0, hw * 1.35);
    ctx.lineTo(hl * 0.35, -hw * 1.2);
    ctx.lineTo(hl * 0.7, 0);
    ctx.stroke();
    ctx.restore();
  }

  // 19b. Recoleta 1/4-cell Manuscript Pages & Phantom Knights
  for (const pg of (state.recoletaPages || [])) {
    const bob = Math.sin(now * 5 + (pg.bobPhase || 0)) * 2.5;
    const sz = pg.size || 0.375 * C;
    ctx.save();
    ctx.translate(pg.x, pg.y + bob);
    ctx.fillStyle = 'rgba(163, 230, 53, 0.22)';
    ctx.beginPath();
    ctx.arc(0, 0, sz * 1.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.rotate(Math.sin(now * 2.8 + (pg.bobPhase || 0)) * 0.16);
    ctx.shadowColor = '#a3e635';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#fef9c3';
    ctx.strokeStyle = '#84cc16';
    ctx.lineWidth = 1.4;
    ctx.fillRect(-sz * 0.46, -sz * 0.56, sz * 0.92, sz * 1.12);
    ctx.strokeRect(-sz * 0.46, -sz * 0.56, sz * 0.92, sz * 1.12);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(92, 74, 48, 0.7)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-sz * 0.28, -sz * 0.24); ctx.lineTo(sz * 0.28, -sz * 0.24);
    ctx.moveTo(-sz * 0.28, 0); ctx.lineTo(sz * 0.22, 0);
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(sz * 0.18, sz * 0.3, Math.max(1.8, sz * 0.14), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const k of (state.phantomKnights || [])) {
    ctx.save();
    ctx.translate(k.x, k.y);
    ctx.rotate(k.angle);
    const r = k.radius;
    if (k.phase === 'dash') {
      const wave = Math.sin(now * 24 + k.uid);
      // 1. Billowing spectral ink-emerald cape & manuscript trail
      const capeG = ctx.createLinearGradient(-r * 3.1, 0, r * 0.4, 0);
      capeG.addColorStop(0, 'rgba(132, 204, 22, 0)');
      capeG.addColorStop(0.55, 'rgba(163, 230, 53, 0.32)');
      capeG.addColorStop(1, 'rgba(236, 252, 203, 0.72)');
      ctx.fillStyle = capeG;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.78);
      ctx.quadraticCurveTo(-r * 1.5, -r * (0.92 + 0.18 * wave), -r * 3.1, -r * (0.45 - 0.16 * wave));
      ctx.lineTo(-r * 2.45, 0);
      ctx.lineTo(-r * 3.1, r * (0.45 + 0.16 * wave));
      ctx.quadraticCurveTo(-r * 1.5, r * (0.92 - 0.18 * wave), 0, r * 0.78);
      ctx.closePath();
      ctx.fill();

      // 2. Forward kinetic wind-cut shock cone (shows knockback push front)
      ctx.strokeStyle = 'rgba(236, 252, 203, 0.85)';
      ctx.lineWidth = 2.4;
      ctx.shadowColor = '#84cc16';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(r * 0.55, -r * 1.15);
      ctx.quadraticCurveTo(r * 1.75, 0, r * 0.55, r * 1.15);
      ctx.stroke();

      // 3. Spectral armored pauldrons (shoulders)
      ctx.fillStyle = 'rgba(203, 213, 225, 0.9)';
      ctx.strokeStyle = '#a3e635';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(-r * 0.1, -r * 0.62, r * 0.5, r * 0.3, -0.35, 0, Math.PI * 2);
      ctx.ellipse(-r * 0.1, r * 0.62, r * 0.5, r * 0.3, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 4. Sculpted knight helm + glowing visor slit + trailing helmet plume
      ctx.fillStyle = 'rgba(241, 245, 249, 0.95)';
      ctx.strokeStyle = '#bef264';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(r * 0.78, 0);
      ctx.lineTo(r * 0.2, -r * 0.56);
      ctx.lineTo(-r * 0.55, -r * 0.44);
      ctx.lineTo(-r * 0.65, 0);
      ctx.lineTo(-r * 0.55, r * 0.44);
      ctx.lineTo(r * 0.2, r * 0.56);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glowing emerald visor slit
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(r * 0.16, -r * 0.26, r * 0.34, r * 0.52);
      ctx.fillStyle = '#bef264';
      ctx.fillRect(r * 0.26, -r * 0.18, r * 0.14, r * 0.36);

      // Feathered plume streaming behind helm
      ctx.strokeStyle = 'rgba(254, 249, 195, 0.85)';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-r * 0.55, 0);
      ctx.quadraticCurveTo(-r * 1.25, r * 0.25 * wave, -r * 1.9, -r * 0.18 * wave);
      ctx.stroke();

      // 5. Forward thrusting spectral greatsword / lance
      ctx.shadowColor = '#bef264';
      ctx.shadowBlur = 14;
      const bladeG = ctx.createLinearGradient(r * 0.35, 0, r * 2.15, 0);
      bladeG.addColorStop(0, '#a3e635');
      bladeG.addColorStop(0.55, '#fef9c3');
      bladeG.addColorStop(1, '#ffffff');
      ctx.fillStyle = bladeG;
      ctx.beginPath();
      ctx.moveTo(r * 2.15, 0);
      ctx.lineTo(r * 0.85, -r * 0.22);
      ctx.lineTo(r * 0.45, 0);
      ctx.lineTo(r * 0.85, r * 0.22);
      ctx.closePath();
      ctx.fill();

      // Fluttering parchment sparks in wake
      ctx.shadowBlur = 0;
      for (let s = 0; s < 3; s++) {
        const sx = -r * (0.9 + s * 0.7);
        const sy = Math.sin(now * 16 + s * 2.3 + k.uid) * r * 0.7;
        ctx.fillStyle = 'rgba(254, 249, 195, 0.85)';
        ctx.fillRect(sx - 2, sy - 2.5, 4, 5);
      }
    } else {
      // Forward crescent greatsword cleave along k.angle + dissolving knight afterimage
      const alpha = Math.max(0, Math.min(1, k.slashTimer / 0.24));
      const prog = 1 - alpha;
      ctx.globalAlpha = alpha;

      // Fading knight silhouette afterimage
      ctx.fillStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
      ctx.fill();

      // Wide forward crescent slash sweep (centered slightly ahead of knight)
      const sweepR = C * (1.05 + 0.18 * prog);
      ctx.shadowColor = '#84cc16';
      ctx.shadowBlur = 18;
      // Outer emerald-lime energy crescent
      ctx.strokeStyle = 'rgba(132, 204, 22, 0.88)';
      ctx.lineWidth = 14 * alpha + 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(C * 0.25, 0, sweepR, -Math.PI * 0.58, Math.PI * 0.58);
      ctx.stroke();

      // Mid bright lime-gold blade glow
      ctx.strokeStyle = '#d9f99d';
      ctx.lineWidth = 7 * alpha + 1.5;
      ctx.beginPath();
      ctx.arc(C * 0.28, 0, sweepR * 1.02, -Math.PI * 0.52, Math.PI * 0.52);
      ctx.stroke();

      // Razor white core arc
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.8 * alpha + 0.8;
      ctx.beginPath();
      ctx.arc(C * 0.3, 0, sweepR * 1.03, -Math.PI * 0.46, Math.PI * 0.46);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 19a. Marianna Dread Bullet Pickups & Full-Charge Sniper Beams
  if (state.mariannaPickups && state.mariannaPickups.length > 0) {
    for (const pk of state.mariannaPickups) {
      const pulse = 0.5 + 0.5 * Math.sin(pk.pulse || 0);
      ctx.save();
      ctx.translate(pk.x, pk.y);
      ctx.strokeStyle = `rgba(192, 132, 252, ${0.42 + pulse * 0.35})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, 0, C * 0.22 + pulse * 2.5, 0, Math.PI * 2); ctx.stroke();
      ctx.rotate(-Math.PI * 0.25);
      ctx.shadowColor = '#a855f7';
      ctx.shadowBlur = 9;
      ctx.fillStyle = '#e9d5ff';
      ctx.strokeStyle = '#9333ea';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 7.5, 3.4, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }
  if (state.mariannaBeams && state.mariannaBeams.length > 0) {
    for (const bm of state.mariannaBeams) {
      const alpha = Math.max(0, Math.min(1, bm.life / bm.maxLife));
      ctx.save();
      ctx.shadowColor = '#a855f7';
      ctx.shadowBlur = 16;
      ctx.strokeStyle = `rgba(168, 85, 247, ${0.85 * alpha})`;
      ctx.lineWidth = 10 * alpha + 2;
      ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(250, 245, 255, ${0.95 * alpha})`;
      ctx.lineWidth = 3.2 * alpha + 0.8;
      ctx.beginPath(); ctx.moveTo(bm.x1, bm.y1); ctx.lineTo(bm.x2, bm.y2); ctx.stroke();
      ctx.restore();
    }
  }

  // 19b. Enigma Chain Lightning Double-Braided Bolts
  if (state.enigmaBolts && state.enigmaBolts.length > 0) {
    for (const bolt of state.enigmaBolts) {
      const alpha = Math.max(0, Math.min(1, bolt.life / bolt.maxLife));
      const dx = bolt.x2 - bolt.x1, dy = bolt.y2 - bolt.y1;
      const d = Math.hypot(dx, dy) || 1;
      const nx = -dy / d, ny = dx / d;
      const segs = Math.max(5, Math.min(12, Math.floor(d / 18)));
      const strandCount = bolt.strands === 1 ? 1 : 2;
      ctx.save();
      for (let strand = 0; strand < strandCount; strand++) {
        const sign = strand === 0 ? 1 : -1;
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = strandCount === 1 ? 8 : 10;
        ctx.strokeStyle = `rgba(125, 211, 252, ${0.92 * alpha})`;
        ctx.lineWidth = strandCount === 1 ? 2.4 : (strand === 0 ? 2.8 : 2.0);
        ctx.beginPath();
        ctx.moveTo(bolt.x1, bolt.y1);
        for (let s = 1; s < segs; s++) {
          const t = s / segs;
          const amp = strandCount === 1 ? (4 + 5 * Math.sin(s * 2.5 + bolt.seed)) : (5 + 6 * Math.sin(s * 2.3 + bolt.seed));
          const zig = (s % 2 === 0 ? 1 : -1) * sign * amp;
          ctx.lineTo(bolt.x1 + dx * t + nx * zig, bolt.y1 + dy * t + ny * zig);
        }
        ctx.lineTo(bolt.x2, bolt.y2);
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = `rgba(240, 249, 255, ${0.95 * alpha})`;
        ctx.lineWidth = strandCount === 1 ? 0.95 : 1.0;
        ctx.stroke();
      }
      // Bright cyan discharge orbs at source & target centers (matching reference screenshot)
      const orbR1 = strandCount === 1 ? 5.0 : 6.5;
      const orbR2 = strandCount === 1 ? 4.2 : 5.5;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = strandCount === 1 ? 8 : 10;
      ctx.fillStyle = `rgba(56, 189, 248, ${0.9 * alpha})`;
      ctx.beginPath(); ctx.arc(bolt.x1, bolt.y1, orbR1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(bolt.x2, bolt.y2, orbR2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(224, 242, 254, ${0.95 * alpha})`;
      ctx.beginPath(); ctx.arc(bolt.x1, bolt.y1, orbR1 * 0.46, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(bolt.x2, bolt.y2, orbR2 * 0.46, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  // 20. Projectiles (Distinct custom silhouettes for every character)
  for (const p of state.projectiles) {
    ctx.save();
    if (p.style === 'potion' && p.targetX !== undefined && p.targetY !== undefined) {
      // Sotheby 1-cell landing preview ring
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(p.targetX, p.targetY, C, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.translate(p.x, p.y);
    const ang = p.angle !== undefined ? p.angle : Math.atan2(p.vy || 0, p.vx || 1);

    if (p.style === 'beryl_gem' || p.style === 'beryl_mini') {
      ctx.rotate(ang);
      const r = p.radius;
      const isMini = p.style === 'beryl_mini';
      ctx.shadowColor = p.color || '#c084fc';
      ctx.shadowBlur = isMini ? 6 : 12;
      ctx.fillStyle = p.color || '#c084fc';
      ctx.beginPath();
      ctx.moveTo(r * 1.25, 0);
      ctx.lineTo(0, -r * 0.85);
      ctx.lineTo(-r * 1.15, 0);
      ctx.lineTo(0, r * 0.85);
      ctx.closePath();
      ctx.fill();
      // Inner facet highlight
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.beginPath();
      ctx.moveTo(r * 0.65, 0);
      ctx.lineTo(0, -r * 0.42);
      ctx.lineTo(-r * 0.55, 0);
      ctx.lineTo(0, r * 0.42);
      ctx.closePath();
      ctx.fill();
      if (!isMini && (p.blueCount > 0 || p.greenCount > 0 || p.purpleCount > 0)) {
        ctx.strokeStyle = p.blueCount > 0 ? '#7dd3fc' : (p.greenCount > 0 ? '#6ee7b7' : '#e879f9');
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(r * 1.32, 0);
        ctx.lineTo(0, -r * 0.92);
        ctx.lineTo(-r * 1.22, 0);
        ctx.lineTo(0, r * 0.92);
        ctx.closePath();
        ctx.stroke();
      }
    } else if (p.style === 'recoleta_spear') {
      ctx.rotate(ang);
      drawRecoletaNibSpear(ctx, p.length || C * 1.05, p.width || C * 0.26);
    } else if (p.style === 'marsha_wave') {
      // Marsha 1.2-cell-wide radiant crescent lightwave (golden-amber outbound, luminous emerald-gold return)
      ctx.rotate(ang);
      const hw = (p.waveWidth || 1.2 * C) * 0.5;
      const bow = C * (p.returning ? 0.22 : 0.28);
      ctx.shadowColor = p.returning ? '#34d399' : '#f59e0b';
      ctx.shadowBlur = p.returning ? 12 : 15;
      ctx.lineCap = 'round';
      // Outer radiant arc
      ctx.strokeStyle = p.returning ? 'rgba(110, 231, 183, 0.92)' : 'rgba(251, 191, 36, 0.94)';
      ctx.lineWidth = p.returning ? 6.5 : 8.0;
      ctx.beginPath();
      ctx.moveTo(-bow * 0.65, -hw);
      ctx.quadraticCurveTo(bow, 0, -bow * 0.65, hw);
      ctx.stroke();
      // Inner hot-white core
      ctx.shadowBlur = 0;
      ctx.strokeStyle = p.returning ? '#fef9c3' : '#ffffff';
      ctx.lineWidth = p.returning ? 2.6 : 3.2;
      ctx.beginPath();
      ctx.moveTo(-bow * 0.55, -hw * 0.86);
      ctx.quadraticCurveTo(bow * 0.92, 0, -bow * 0.55, hw * 0.86);
      ctx.stroke();
    } else if (p.style === 'spear') {
      // Nautika Light Pillar Spear (arcane white crystalline lance wrapped in geometric light-filaments)
      ctx.rotate(ang);
      const hl = (p.length || C * 1.2) / 2;
      const hw = (p.width || C * 0.28) / 2;
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 16;
      const halo = ctx.createLinearGradient(-hl, 0, hl, 0);
      halo.addColorStop(0, 'rgba(168, 85, 247, 0.25)');
      halo.addColorStop(0.5, 'rgba(233, 213, 255, 0.72)');
      halo.addColorStop(1, 'rgba(255, 255, 255, 0.95)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.moveTo(hl * 1.08, 0);
      ctx.lineTo(hl * 0.2, -hw * 1.15);
      ctx.lineTo(-hl * 0.2, -hw * 0.85);
      ctx.lineTo(-hl * 1.04, 0);
      ctx.lineTo(-hl * 0.2, hw * 0.85);
      ctx.lineTo(hl * 0.2, hw * 1.15);
      ctx.closePath();
      ctx.fill();
      ctx.shadowColor = '#fef9c3';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(hl, 0);
      ctx.lineTo(hl * 0.28, -hw * 0.58);
      ctx.lineTo(-hl * 0.18, -hw * 0.36);
      ctx.lineTo(-hl, 0);
      ctx.lineTo(-hl * 0.18, hw * 0.36);
      ctx.lineTo(hl * 0.28, hw * 0.58);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fef9c3';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-hl * 0.78, 0);
      ctx.lineTo(-hl * 0.42, -hw * 1.25);
      ctx.lineTo(-hl * 0.12, hw * 1.18);
      ctx.lineTo(hl * 0.22, -hw * 1.12);
      ctx.lineTo(hl * 0.55, hw * 0.75);
      ctx.lineTo(hl * 0.88, 0);
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else if (p.style === 'fish_dragon') {
      // Lusijian 鱼龙变: Stage 1 paper-cut fish -> Stage 2 pause/transform -> Stage 3 sinuous paper-cut Chinese Dragon!
      const isDragon = p.fishStage === 3;
      const isPaused = p.fishStage === 2;
      if (isPaused) {
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.9)';
        ctx.lineWidth = 2.2;
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, p.fishPauseTimer));
        ctx.stroke();
      }
      const moveAng = Math.hypot(p.vx || 0, p.vy || 0) > 0.5 ? Math.atan2(p.vy, p.vx) : ang;
      ctx.rotate(moveAng);
      if (isDragon) {
        // Sinuous crimson-and-gold Chinese paper-cut dragon!
        const R = p.radius;
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 14;
        // Undulating segmented dragon body trailing behind head
        const segs = 6;
        for (let k = segs; k >= 1; k--) {
          const bx = -k * R * 0.56;
          const by = Math.sin(now * 20 - k * 0.95 + (p.uid || 0)) * (R * 0.36);
          const sr = R * (0.62 - k * 0.065);
          ctx.fillStyle = k % 2 === 0 ? '#dc2626' : '#ef4444';
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(bx + sr, by);
          ctx.lineTo(bx, by - sr * 0.95);
          ctx.lineTo(bx - sr * 1.1, by);
          ctx.lineTo(bx, by + sr * 0.95);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
        }
        // Dragon tail flame tuft
        const tx = -(segs + 1) * R * 0.56;
        const ty = Math.sin(now * 20 - (segs + 1) * 0.95 + (p.uid || 0)) * (R * 0.38);
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.moveTo(tx + 3, ty); ctx.lineTo(tx - R * 0.85, ty - R * 0.45);
        ctx.lineTo(tx - R * 0.45, ty); ctx.lineTo(tx - R * 0.85, ty + R * 0.45);
        ctx.closePath(); ctx.fill();
        // Horned paper-cut dragon head
        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(R * 1.45, 0);
        ctx.lineTo(R * 0.55, -R * 0.72);
        ctx.lineTo(-R * 0.25, -R * 0.55);
        ctx.lineTo(-R * 0.45, 0);
        ctx.lineTo(-R * 0.25, R * 0.55);
        ctx.lineTo(R * 0.55, R * 0.72);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Swept-back golden dragon antlers/horns
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, -R * 0.48); ctx.lineTo(-R * 0.85, -R * 1.05);
        ctx.moveTo(0, R * 0.48); ctx.lineTo(-R * 0.85, R * 1.05);
        ctx.stroke();
        // Flowing dragon whiskers
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(R * 1.15, -R * 0.18); ctx.quadraticCurveTo(R * 1.5, -R * 0.75, R * 0.85, -R * 1.05);
        ctx.moveTo(R * 1.15, R * 0.18); ctx.quadraticCurveTo(R * 1.5, R * 0.75, R * 0.85, R * 1.05);
        ctx.stroke();
        // Glowing dragon eye
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(R * 0.52, -R * 0.22, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(R * 0.52, R * 0.22, 2.2, 0, Math.PI * 2); ctx.fill();
      } else {
        // Stage 1 / 2: Paper-cut koi fish
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 9;
        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p.radius * 1.35, 0);
        ctx.lineTo(0, -p.radius * 0.72);
        ctx.lineTo(-p.radius * 0.75, 0);
        ctx.lineTo(-p.radius * 1.35, -p.radius * 0.65);
        ctx.lineTo(-p.radius * 1.05, 0);
        ctx.lineTo(-p.radius * 1.35, p.radius * 0.65);
        ctx.lineTo(-p.radius * 0.75, 0);
        ctx.lineTo(0, p.radius * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (p.style === 'evelyn_candy') {
      // Evelyn 怪味构想 swirled chartreuse-orange candy ball
      ctx.rotate(now * 14 + (p.uid || 0));
      ctx.shadowColor = '#a3e635';
      ctx.shadowBlur = 12;
      const g = ctx.createRadialGradient(-2, -2, 1, 0, 0, p.radius);
      g.addColorStop(0, '#fef08a');
      g.addColorStop(0.5, '#a3e635');
      g.addColorStop(1, '#ea580c');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, p.radius, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff7ed';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius * 0.55, 0, Math.PI * 1.35);
      ctx.stroke();
    } else if (p.style === 'potion') {
      // Sotheby spinning emerald alchemy flask with cork
      ctx.rotate(now * 9 + (p.uid || 0));
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 8;
      ctx.fillStyle = '#10b981';
      ctx.strokeStyle = '#a7f3d0';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 2, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d97706';
      ctx.fillRect(-2.5, -9, 5, 4);
      ctx.fillStyle = '#ecfdf5';
      ctx.beginPath(); ctx.arc(-2.5, 0.5, 2.2, 0, Math.PI * 2); ctx.fill();
    } else if (p.style === 'small_tri' || p.style === 'big_tri') {
      // 37 spinning geometric triangles (big_tri gets inverted sacred inner triangle + radial glow)
      const isBig = p.style === 'big_tri';
      const r = p.radius || (isBig ? C * 0.34 : C * 0.17);
      ctx.rotate(now * (isBig ? 4.5 : 8) + (p.uid || 0));
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = isBig ? 16 : 8;
      if (isBig) {
        const g = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 1.3);
        g.addColorStop(0, 'rgba(224, 242, 254, 0.95)');
        g.addColorStop(0.6, 'rgba(56, 189, 248, 0.72)');
        g.addColorStop(1, 'rgba(14, 165, 233, 0.15)');
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = '#7dd3fc';
      }
      ctx.beginPath();
      for (let k = 0; k < 3; k++) {
        const a = k * (Math.PI * 2 / 3) - Math.PI / 2;
        const tx = Math.cos(a) * r, ty = Math.sin(a) * r;
        k === 0 ? ctx.moveTo(tx, ty) : ctx.lineTo(tx, ty);
      }
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = isBig ? 2 : 1.3; ctx.stroke();
      if (isBig) {
        // Inverted inner sacred triangle
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const a = k * (Math.PI * 2 / 3) + Math.PI / 2;
          const tx = Math.cos(a) * r * 0.52, ty = Math.sin(a) * r * 0.52;
          k === 0 ? ctx.moveTo(tx, ty) : ctx.lineTo(tx, ty);
        }
        ctx.closePath();
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.3; ctx.stroke();
      }
    } else if (p.style === 'moldir_bullet') {
      ctx.rotate(p.angle || ang);
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 7;
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.ellipse(0, 0, C * 0.16, C * 0.055, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.ellipse(-C * 0.08, 0, C * 0.11, C * 0.038, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.style === 'medpocket_syringe') {
      // Medicine Pocket multi-effect syringe
      ctx.rotate(ang);
      const r = p.radius || C * 0.2;
      const len = r * 2.5;
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 10;
      // Needle tip
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(len * 0.45, 0);
      ctx.lineTo(len * 1.05, 0);
      ctx.stroke();
      // Glass barrel
      ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.fillRect(-len * 0.55, -r * 0.48, len * 1.0, r * 0.96);
      ctx.strokeRect(-len * 0.55, -r * 0.48, len * 1.0, r * 0.96);
      // Glowing dual-tone liquid inside barrel (violet/emerald)
      const lGrad = ctx.createLinearGradient(-len * 0.48, 0, len * 0.35, 0);
      lGrad.addColorStop(0, '#a855f7');
      lGrad.addColorStop(1, '#4ade80');
      ctx.fillStyle = lGrad;
      ctx.fillRect(-len * 0.48, -r * 0.34, len * 0.82, r * 0.68);
      // Plunger & handle
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-len * 0.55, 0);
      ctx.lineTo(-len * 0.92, 0);
      ctx.moveTo(-len * 0.92, -r * 0.45);
      ctx.lineTo(-len * 0.92, r * 0.45);
      ctx.stroke();
    } else if (p.style === 'bolt') {
      // Lucy / Ulrich jagged lightning bolt
      ctx.rotate(ang);
      const hl = (p.length || C * 0.6) / 2;
      ctx.shadowColor = p.color || '#38bdf8';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = p.color || '#38bdf8';
      ctx.lineWidth = 3.5;
      drawJaggedLightning(ctx, -hl, 0, hl, 0, 4, 5, now * 40 + (p.uid || 0));
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    } else if (p.style === 'fireball') {
      // Greyblue comet-tail fireball
      ctx.rotate(ang);
      const r = p.radius || C * 0.16;
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 12;
      // Flame tail
      const tGrad = ctx.createLinearGradient(-r * 3.2, 0, r, 0);
      tGrad.addColorStop(0, 'rgba(239, 68, 68, 0)');
      tGrad.addColorStop(0.6, 'rgba(249, 115, 22, 0.85)');
      tGrad.addColorStop(1, '#fef08a');
      ctx.fillStyle = tGrad;
      ctx.beginPath();
      ctx.moveTo(r, -r * 0.7);
      ctx.lineTo(-r * 3.2, 0);
      ctx.lineTo(r, r * 0.7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2); ctx.fill();
    } else if (p.style === 'electro_orb') {
      // Greyblue crackling electric-blue orb
      ctx.rotate(ang);
      const r = p.radius || C * 0.16;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 14;
      // Electric tail streak
      const eGrad = ctx.createLinearGradient(-r * 3.0, 0, r, 0);
      eGrad.addColorStop(0, 'rgba(37, 99, 235, 0)');
      eGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.82)');
      eGrad.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = eGrad;
      ctx.beginPath();
      ctx.moveTo(r, -r * 0.65);
      ctx.lineTo(-r * 3.0, 0);
      ctx.lineTo(r, r * 0.65);
      ctx.closePath();
      ctx.fill();
      // Outer electric ring & crackling sparks
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.96, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f0f9ff';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#bae6fd';
      ctx.lineWidth = 1.2;
      const sparkA = (now * 18 + (p.uid || 0)) % (Math.PI * 2);
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.22, sparkA, sparkA + 1.3);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.22, sparkA + Math.PI, sparkA + Math.PI + 1.1);
      ctx.stroke();
    } else if (p.style === 'dread_bullet') {
      // Marianna piercing violet-silver high-velocity bullet streak
      ctx.rotate(ang);
      const r = p.radius || C * 0.14;
      ctx.shadowColor = '#a855f7';
      ctx.shadowBlur = 14;
      const bGrad = ctx.createLinearGradient(-r * 4.5, 0, r * 1.6, 0);
      bGrad.addColorStop(0, 'rgba(168, 85, 247, 0)');
      bGrad.addColorStop(0.65, 'rgba(216, 180, 254, 0.9)');
      bGrad.addColorStop(1, '#ffffff');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.moveTo(r * 1.8, 0);
      ctx.lineTo(-r * 4.5, -r * 0.65);
      ctx.lineTo(-r * 3.2, 0);
      ctx.lineTo(-r * 4.5, r * 0.65);
      ctx.closePath();
      ctx.fill();
    } else if (p.style === 'lorenz_orb') {
      // Lorenz luminous violet-gold prism orb
      const r = p.radius || C * 0.16;
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 12;
      const g = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 1.25);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.5, '#d8b4fe');
      g.addColorStop(1, 'rgba(147, 51, 234, 0.25)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, r * 1.25, 0, Math.PI * 2); ctx.fill();
    } else if (p.style === 'bkorn_bullet') {
      const r = p.radius || C * 0.15;
      const isLock = !!p.guaranteedTargetUid;
      // World-space fading flight trail
      if (p.trail && p.trail.length >= 2) {
        ctx.save();
        ctx.lineCap = 'round';
        for (let tIdx = 1; tIdx < p.trail.length; tIdx++) {
          const frac = tIdx / (p.trail.length - 1);
          const p0 = p.trail[tIdx - 1];
          const p1 = p.trail[tIdx];
          ctx.strokeStyle = isLock
            ? `rgba(254, 240, 138, ${(frac * 0.78).toFixed(3)})`
            : `rgba(96, 165, 250, ${(frac * 0.72).toFixed(3)})`;
          ctx.lineWidth = (isLock ? 5.2 : 4.2) * frac;
          ctx.beginPath();
          ctx.moveTo(p0.x - p.x, p0.y - p.y);
          ctx.lineTo(p1.x - p.x, p1.y - p.y);
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.rotate(ang);
      ctx.shadowColor = isLock ? '#fef08a' : '#3b82f6';
      ctx.shadowBlur = isLock ? 13 : 9;
      ctx.fillStyle = isLock ? '#fef08a' : '#eff6ff';
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.15, r * 0.58, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else if (p.style === 'sonetto_commandment') {
      // Shortened golden commandment ribbon (~2/3 length) with non-readable abstract arcane vector glyphs
      ctx.rotate(ang);
      const r = p.radius || C * 0.20;
      const lineLen = r * 2.95;
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 9;
      // Translucent golden ribbon backing
      const bgGrad = ctx.createLinearGradient(-lineLen * 0.55, 0, lineLen * 0.55, 0);
      bgGrad.addColorStop(0, 'rgba(245, 158, 11, 0)');
      bgGrad.addColorStop(0.22, 'rgba(251, 191, 36, 0.28)');
      bgGrad.addColorStop(0.78, 'rgba(251, 191, 36, 0.34)');
      bgGrad.addColorStop(1, 'rgba(254, 243, 199, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(-lineLen * 0.55, -r * 0.52, lineLen * 1.1, r * 1.04);
      // Thin golden borders
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.72)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-lineLen * 0.46, -r * 0.46); ctx.lineTo(lineLen * 0.46, -r * 0.46);
      ctx.moveTo(-lineLen * 0.46, r * 0.46);  ctx.lineTo(lineLen * 0.46, r * 0.46);
      ctx.stroke();
      // 4 abstract non-readable arcane vector sigil glyphs along the line
      ctx.strokeStyle = '#fffbeb';
      ctx.lineWidth = 1.35;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const h = r * 0.30;
      const xs = [-lineLen * 0.30, -lineLen * 0.10, lineLen * 0.10, lineLen * 0.30];
      // Glyph 1: angled vertical staff with top hook & lower bar
      ctx.beginPath();
      ctx.moveTo(xs[0] - h * 0.4, -h); ctx.lineTo(xs[0] + h * 0.2, h);
      ctx.moveTo(xs[0] - h * 0.4, -h); ctx.lineTo(xs[0] + h * 0.5, -h * 0.35);
      ctx.moveTo(xs[0] - h * 0.45, h * 0.35); ctx.lineTo(xs[0] + h * 0.45, h * 0.15);
      ctx.stroke();
      // Glyph 2: open crescent + crossed diagonal needle
      ctx.beginPath();
      ctx.arc(xs[1], 0, h * 0.72, -Math.PI * 0.75, Math.PI * 0.55);
      ctx.moveTo(xs[1] - h * 0.6, h * 0.75); ctx.lineTo(xs[1] + h * 0.65, -h * 0.75);
      ctx.stroke();
      // Glyph 3: twin stepped sigil prongs with center dot
      ctx.beginPath();
      ctx.moveTo(xs[2] - h * 0.5, -h * 0.85); ctx.lineTo(xs[2] + h * 0.45, -h * 0.25);
      ctx.lineTo(xs[2] - h * 0.35, h * 0.3); ctx.lineTo(xs[2] + h * 0.5, h * 0.85);
      ctx.stroke();
      // Glyph 4: sharp diamond-eye with extending tail stroke
      ctx.beginPath();
      ctx.moveTo(xs[3] - h * 0.55, 0); ctx.lineTo(xs[3], -h * 0.65);
      ctx.lineTo(xs[3] + h * 0.6, 0); ctx.lineTo(xs[3], h * 0.65); ctx.closePath();
      ctx.moveTo(xs[3] + h * 0.15, -h * 0.9); ctx.lineTo(xs[3] - h * 0.2, h * 0.9);
      ctx.stroke();
    } else if (p.style === 'echosong_puppet') {
      // Cute cloth hand puppet with teal-aqua glow
      ctx.rotate(ang + Math.PI / 2);
      const r = p.radius || C * 0.22;
      ctx.shadowColor = '#2dd4bf';
      ctx.shadowBlur = 10;
      // White cloth body / dress
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#0f766e';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-r * 0.65, r * 0.85);
      ctx.lineTo(-r * 0.45, -r * 0.05);
      ctx.lineTo(r * 0.45, -r * 0.05);
      ctx.lineTo(r * 0.65, r * 0.85);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Teal vest accent
      ctx.fillStyle = '#14b8a6';
      ctx.fillRect(-r * 0.36, 0, r * 0.72, r * 0.42);
      // Brown puppet head
      ctx.fillStyle = '#a16207';
      ctx.beginPath(); ctx.arc(0, -r * 0.42, r * 0.48, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#713f12'; ctx.lineWidth = 1.2; ctx.stroke();
      // Button eyes
      ctx.fillStyle = '#1f2937';
      ctx.beginPath(); ctx.arc(-r * 0.16, -r * 0.42, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(r * 0.16, -r * 0.42, 1.5, 0, Math.PI * 2); ctx.fill();
    } else if (p.style === 'aisling_bolt') {
      // Aisling faceted crystal shard missile
      ctx.rotate(ang);
      const r = p.radius || C * 0.14;
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#bae6fd';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(r * 1.7, 0); ctx.lineTo(0, -r * 0.85); ctx.lineTo(-r * 1.5, 0); ctx.lineTo(0, r * 0.85);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = p.color || '#f3ead8';
      ctx.beginPath(); ctx.arc(0, 0, p.radius || 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2; ctx.stroke();
    }
    ctx.restore();
  }

  // 20b. Charlie Thunder Clouds (drifting 2.25-cell storm cloud + jagged lightning strikes)
  if (state.thunderClouds) {
    for (const tc of state.thunderClouds) {
      const alpha = tc.stopped ? Math.max(0, Math.min(1, tc.fadeTimer / 0.45)) : 1;
      const pulse = 0.5 + 0.5 * Math.sin(now * 6 + tc.uid);
      ctx.save();
      ctx.globalAlpha = alpha;

      const grad = ctx.createRadialGradient(tc.x, tc.y, tc.radius * 0.1, tc.x, tc.y, tc.radius);
      grad.addColorStop(0, `rgba(49, 46, 129, ${0.44 + pulse * 0.08})`);
      grad.addColorStop(0.62, 'rgba(67, 56, 202, 0.26)');
      grad.addColorStop(1, 'rgba(99, 102, 241, 0.04)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(tc.x, tc.y, tc.radius, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = 'rgba(165, 180, 252, 0.78)';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#818cf8';
      ctx.shadowBlur = 12;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -now * 26;
      ctx.beginPath(); ctx.arc(tc.x, tc.y, tc.radius, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.shadowBlur = 0;

      if (tc.stopped) {
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(tc.x, tc.y, tc.radius + 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, tc.fadeTimer));
        ctx.stroke();
      }

      const puffs = [
        [-tc.radius * 0.24, -tc.radius * 0.08, tc.radius * 0.30],
        [tc.radius * 0.22, -tc.radius * 0.10, tc.radius * 0.28],
        [0, -tc.radius * 0.22, tc.radius * 0.34],
        [-tc.radius * 0.12, tc.radius * 0.08, tc.radius * 0.26],
        [tc.radius * 0.14, tc.radius * 0.07, tc.radius * 0.25]
      ];
      for (let k = 0; k < puffs.length; k++) {
        const [ox, oy, prR] = puffs[k];
        const driftX = Math.sin(now * 2.2 + k * 1.4 + tc.uid) * 3;
        const driftY = Math.cos(now * 1.9 + k * 1.7 + tc.uid) * 2;
        const pGrad = ctx.createRadialGradient(tc.x + ox + driftX, tc.y + oy + driftY, 2, tc.x + ox + driftX, tc.y + oy + driftY, prR);
        pGrad.addColorStop(0, 'rgba(199, 210, 254, 0.38)');
        pGrad.addColorStop(0.55, 'rgba(67, 56, 202, 0.34)');
        pGrad.addColorStop(1, 'rgba(30, 27, 75, 0)');
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(tc.x + ox + driftX, tc.y + oy + driftY, prR, 0, Math.PI * 2);
        ctx.fill();
      }

      if (Math.sin(now * 14 + tc.uid) > 0.65) {
        ctx.strokeStyle = 'rgba(224, 231, 255, 0.72)';
        ctx.lineWidth = 1.6;
        drawJaggedLightning(ctx, tc.x - tc.radius * 0.28, tc.y - tc.radius * 0.08, tc.x + tc.radius * 0.28, tc.y - tc.radius * 0.04, 5, 7, now * 50);
        ctx.stroke();
      }

      for (const bt of tc.bolts) {
        const br = Math.max(0, bt.life / (bt.maxLife || 0.24));
        ctx.save();
        ctx.globalAlpha = br;
        ctx.shadowColor = '#a5b4fc';
        ctx.shadowBlur = 16;
        ctx.strokeStyle = '#818cf8';
        ctx.lineWidth = 5 * br + 1.5;
        ctx.lineCap = 'round';
        drawJaggedLightning(ctx, bt.x1, bt.y1, bt.x2, bt.y2, 6, 11, now * 60 + bt.x2);
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.2 * br + 0.8;
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    }
  }

  // 20c. Liangyue Blink Slash Trails & Unblockable Special Sword Waves
  if (state.liangyueSlashes) {
    for (const sl of state.liangyueSlashes) {
      const r = Math.max(0, sl.life / (sl.maxLife || 0.48));
      ctx.save();
      ctx.globalAlpha = r;
      // Afterimage ring at origin
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.75)';
      ctx.lineWidth = 2.2 * r + 0.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(sl.x1, sl.y1, 0.46 * C, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      // Glowing jade-gold slash line
      ctx.lineCap = 'round';
      ctx.shadowColor = '#14b8a6';
      ctx.shadowBlur = 16;
      ctx.strokeStyle = '#14b8a6';
      ctx.lineWidth = 10 * r + 2;
      ctx.beginPath();
      ctx.moveTo(sl.x1, sl.y1);
      ctx.lineTo(sl.x2, sl.y2);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fef9c3';
      ctx.lineWidth = 3.2 * r + 0.8;
      ctx.stroke();
      ctx.restore();
    }
  }
  if (state.swordWaves) {
    for (const sw of state.swordWaves) {
      ctx.save();
      ctx.translate(sw.x, sw.y);
      ctx.rotate(sw.angle);
      const halfW = sw.width * 0.5;
      const curveDepth = Math.min(28, sw.width * 0.26);
      // Outer jade aura crescent
      ctx.shadowColor = '#14b8a6';
      ctx.shadowBlur = 18;
      const wGrad = ctx.createLinearGradient(-curveDepth * 1.4, 0, curveDepth * 0.6, 0);
      wGrad.addColorStop(0, 'rgba(20, 184, 166, 0)');
      wGrad.addColorStop(0.55, 'rgba(45, 212, 191, 0.72)');
      wGrad.addColorStop(0.88, 'rgba(254, 240, 138, 0.92)');
      wGrad.addColorStop(1, 'rgba(255, 255, 255, 0.98)');
      ctx.fillStyle = wGrad;
      ctx.beginPath();
      ctx.moveTo(-curveDepth * 0.35, -halfW);
      ctx.quadraticCurveTo(curveDepth * 0.95, 0, -curveDepth * 0.35, halfW);
      ctx.quadraticCurveTo(curveDepth * 0.12, 0, -curveDepth * 0.35, -halfW);
      ctx.closePath();
      ctx.fill();
      // Razor-bright leading edge
      ctx.strokeStyle = '#fef9c3';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-curveDepth * 0.35, -halfW);
      ctx.quadraticCurveTo(curveDepth * 0.95, 0, -curveDepth * 0.35, halfW);
      ctx.stroke();
      // Trailing jade-teal wind ribbons
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.45)';
      ctx.lineWidth = 1.6;
      for (const frac of [-0.65, 0, 0.65]) {
        const yy = frac * halfW;
        ctx.beginPath();
        ctx.moveTo(-curveDepth * 0.2, yy);
        ctx.lineTo(-curveDepth * 1.35, yy);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // 20d. Lusijian Parabolic Paper Throws (观气运)
  if (state.paperThrows) {
    for (const pt of state.paperThrows) {
      const prog = Math.max(0, Math.min(1, 1 - pt.timer / (pt.dur || 0.7)));
      const px = pt.sx + (pt.tx - pt.sx) * prog;
      const py = pt.sy + (pt.ty - pt.sy) * prog - Math.sin(prog * Math.PI) * 32;
      ctx.save();
      // Landing ring preview
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.58)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(pt.tx, pt.ty, 0.36 * C * (0.6 + 0.4 * prog), 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Spinning origami diamond in flight
      ctx.translate(px, py);
      ctx.rotate(now * 10 + pt.uid);
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -8); ctx.lineTo(7, 0); ctx.lineTo(0, 8); ctx.lineTo(-7, 0);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }

  // 20e. Evelyn Candies (脉络：怪味糖球) & Truth Ceremony Blasts (真相循踪而至)
  if (state.evelynCandies) {
    for (const c of state.evelynCandies) {
      const bob = Math.sin(now * 5 + c.uid) * 2.2;
      const teamCol = c.team === 'player' ? 'rgba(56, 189, 248, 0.55)' : 'rgba(248, 113, 113, 0.55)';
      ctx.save();
      ctx.translate(c.x, c.y + bob);
      // Soft beacon ring
      ctx.strokeStyle = teamCol;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.arc(0, 0, 0.34 * C, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Swirled weird-flavor candy sphere
      ctx.shadowColor = '#a3e635';
      ctx.shadowBlur = 10;
      const cg = ctx.createRadialGradient(-2, -2, 1, 0, 0, 9);
      cg.addColorStop(0, '#fef9c3');
      cg.addColorStop(0.52, '#a3e635');
      cg.addColorStop(1, '#f97316');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, 0, 4.8, now * 3, now * 3 + Math.PI * 1.3); ctx.stroke();
      ctx.restore();
    }
  }
  if (state.evelynTruthBlasts) {
    for (const tb of state.evelynTruthBlasts) {
      const r = Math.max(0, tb.life / (tb.maxLife || 0.7));
      const poly = tb.poly || [];
      if (poly.length < 2) continue;
      ctx.save();
      ctx.globalAlpha = r;
      // Filled radiant closed evidence-chain polygon
      ctx.fillStyle = `rgba(249, 115, 22, ${0.42 * r})`;
      ctx.beginPath();
      ctx.moveTo(poly[0].x, poly[0].y);
      for (let pi = 1; pi < poly.length; pi++) ctx.lineTo(poly[pi].x, poly[pi].y);
      ctx.closePath();
      ctx.fill();
      // Glowing perimeter edges
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 18;
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 4.2 * r + 1.2;
      ctx.stroke();
      // Internal criss-cross detective web lines between all nodes
      ctx.shadowBlur = 8;
      ctx.strokeStyle = 'rgba(163, 230, 53, 0.85)';
      ctx.lineWidth = 2.0 * r + 0.6;
      for (let a = 0; a < poly.length; a++) {
        for (let b2 = a + 2; b2 < poly.length; b2++) {
          if (a === 0 && b2 === poly.length - 1) continue;
          ctx.beginPath(); ctx.moveTo(poly[a].x, poly[a].y); ctx.lineTo(poly[b2].x, poly[b2].y); ctx.stroke();
        }
      }
      // Glowing pins at each clue vertex
      for (const nd of poly) {
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath(); ctx.arc(nd.x, nd.y, 6 * r + 2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  // 20f. Jiuniangzi Parabolic Wine Jars
  if (state.wineJars) {
    for (const wj of state.wineJars) {
      const prog = Math.max(0, Math.min(1, 1 - wj.timer / (wj.dur || 0.5)));
      const px = wj.sx + (wj.tx - wj.sx) * prog;
      const py = wj.sy + (wj.ty - wj.sy) * prog - Math.sin(prog * Math.PI) * 38;
      ctx.save();
      // 1.8-cell splash zone preview ring
      ctx.strokeStyle = `rgba(217, 119, 6, ${0.35 + prog * 0.45})`;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.arc(wj.tx, wj.ty, 1.8 * C, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Ceramic wine jar in flight
      ctx.translate(px, py);
      ctx.rotate(now * 12 + wj.uid);
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#92400e';
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, 1, 7.5, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-4, -9, 8, 4);
      ctx.restore();
    }
  }

  // 21. Expanding Shockwaves
  if (state.shockwaves) {
    for (const sw of state.shockwaves) {
      const ratio = Math.max(0, sw.life / (sw.maxLife || 0.28));
      ctx.save();
      ctx.globalAlpha = ratio * 0.85;
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = (sw.lineWidth || 2.5) * ratio + 0.6;
      ctx.shadowColor = sw.color;
      ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }

  // 21c. Nameless Giant Moth Explosion: Spatial Tear / Dimensional Rift VFX
  if (state.spatialRifts && state.spatialRifts.length > 0) {
    for (const rf of state.spatialRifts) {
      const p = 1 - Math.max(0, Math.min(1, rf.life / (rf.maxLife || 0.65)));
      const alpha = p < 0.18 ? (p / 0.18) : Math.max(0, 1 - (p - 0.18) / 0.82);
      const R = rf.radius;
      ctx.save();
      ctx.translate(rf.x, rf.y);
      ctx.globalAlpha = alpha;

      // Outer void distortion halo (indigo -> cyan chromatic edge)
      const voidGrad = ctx.createRadialGradient(0, 0, R * 0.08, 0, 0, R * (0.85 + 0.25 * p));
      voidGrad.addColorStop(0, 'rgba(9, 6, 26, 0.88)');
      voidGrad.addColorStop(0.42, 'rgba(76, 29, 149, 0.55)');
      voidGrad.addColorStop(0.75, 'rgba(56, 189, 248, 0.24)');
      voidGrad.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = voidGrad;
      ctx.beginPath(); ctx.arc(0, 0, R * (0.85 + 0.25 * p), 0, Math.PI * 2); ctx.fill();

      // Central dimensional slit / spatial tear diamond
      ctx.save();
      ctx.rotate(rf.tilt || 0);
      const slitLen = R * (0.65 + 0.35 * Math.sin(Math.min(1, p * 2.2) * Math.PI * 0.5));
      const slitW = R * 0.22 * Math.max(0.08, 1 - p * 0.85);
      ctx.shadowColor = '#c084fc';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#05020f';
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-slitLen, 0);
      ctx.quadraticCurveTo(0, -slitW, slitLen, 0);
      ctx.quadraticCurveTo(0, slitW, -slitLen, 0);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Chromatic cyan offset rim
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-slitLen * 0.92, 2.5);
      ctx.quadraticCurveTo(0, -slitW * 0.75, slitLen * 0.92, 2.5);
      ctx.stroke();
      ctx.restore();

      // Jagged spatial fracture cracks radiating outward
      for (const cr of (rf.cracks || [])) {
        const reach = Math.min(1, p * 3.8 + 0.35);
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.92)';
        ctx.lineWidth = 2.4 * (1 - p * 0.5);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (const [sx, sy] of cr.segs) ctx.lineTo(sx * reach, sy * reach);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(240, 249, 255, 0.95)';
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (const [sx, sy] of cr.segs) ctx.lineTo(sx * reach * 0.88, sy * reach * 0.88);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // 21b. Training Mode: Dummy Respawn Ghost & Placement Preview
  if (isTrainingMode()) {
    const dummy = state.balls.find(b => b.isTrainingDummy);
    if (dummy && dummy.dummyDead && dummy.dummyRespawnTimer > 0) {
      const rx = state.training.dummySpawnX || S * 0.72;
      const ry = state.training.dummySpawnY || S * 0.5;
      ctx.save();
      ctx.strokeStyle = 'rgba(235, 208, 148, 0.78)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(rx, ry, C * 0.5, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(20, 16, 12, 0.72)';
      ctx.beginPath(); ctx.arc(rx, ry, C * 0.44, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 11px Inter, sans-serif';
      ctx.fillStyle = '#fde68a';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(`${dummy.dummyRespawnTimer.toFixed(1)}s`, rx, ry);
      ctx.restore();
    }
    for (const pb of state.balls) {
      if (pb.team === 'player' && pb.playerDead && pb.playerRespawnTimer > 0) {
        const px = pb.playerRespawnX || pb.x || C * 1.6;
        const py = pb.playerRespawnY || pb.y || S * 0.5;
        ctx.save();
        ctx.strokeStyle = 'rgba(103, 194, 228, 0.85)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(px, py, C * 0.5, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(14, 22, 30, 0.78)';
        ctx.beginPath(); ctx.arc(px, py, C * 0.44, 0, Math.PI * 2); ctx.fill();
        ctx.font = '800 11px Inter, sans-serif';
        ctx.fillStyle = '#7dd3fc';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`${pb.playerRespawnTimer.toFixed(1)}s`, px, py);
        ctx.restore();
      }
    }
    if (state.training.paused && state.phase === 'battle') {
      ctx.save();
      ctx.fillStyle = 'rgba(12, 10, 8, 0.42)';
      ctx.fillRect(0, 0, S, S);
      const bw = 148, bh = 42;
      const bx = (S - bw) / 2, by = (S - bh) / 2;
      ctx.fillStyle = 'rgba(22, 18, 14, 0.92)';
      ctx.strokeStyle = '#ebd094';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 10);
      ctx.fill();
      ctx.stroke();
      ctx.font = '800 15px "Georgia", "Noto Serif SC", serif';
      ctx.fillStyle = '#ebd094';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('⏸ 已暂停', S / 2, S / 2 + 1);
      ctx.restore();
    }
    if (state.phase === 'place_dummy' || state.training.repositioning) {
      const hp = state.training.hoverPoint || { x: S * 0.72, y: S * 0.5 };
      const r = C * 0.5;
      const px = Math.max(r, Math.min(S - r, hp.x));
      const py = Math.max(r, Math.min(S - r, hp.y));
      ctx.save();
      ctx.fillStyle = 'rgba(207, 169, 104, 0.08)';
      ctx.fillRect(0, 0, S, S);
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = '#ebd094';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.arc(px, py, r + 4, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      const dImg = IMAGE_CACHE['training_dummy'];
      ctx.save();
      ctx.beginPath(); ctx.arc(px, py, r - 2, 0, Math.PI * 2); ctx.clip();
      if (dImg && dImg.complete && dImg.naturalWidth > 0) {
        ctx.drawImage(dImg, px - r + 2, py - r + 2, (r - 2) * 2, (r - 2) * 2);
      } else {
        ctx.fillStyle = '#3b2e22'; ctx.fillRect(px - r, py - r, r * 2, r * 2);
      }
      ctx.restore();
      ctx.globalAlpha = 1;
      ctx.font = '800 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(15, 11, 8, 0.9)'; ctx.lineWidth = 3;
      ctx.strokeText('点击放置木桩', px, py - r - 10);
      ctx.fillStyle = '#fde68a';
      ctx.fillText('点击放置木桩', px, py - r - 10);
      ctx.restore();
    }
  }

  // 22. Aiming Reticle (aim phase)
  if (state.phase === 'aim') {
    for (const b of state.balls) {
      if (b.team === 'player') {
        const ang = is2v2Mode() ? (b.aimAngle !== undefined ? b.aimAngle : state.aimAngle) : state.aimAngle;
        const ex = b.x + Math.cos(ang) * C * 2.25;
        const ey = b.y + Math.sin(ang) * C * 2.25;
        ctx.save();
        ctx.strokeStyle = '#ebd094'; ctx.lineWidth = 2.5; ctx.setLineDash([7, 5]);
        ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.setLineDash([]);
        // Arrowhead
        ctx.translate(ex, ey);
        ctx.rotate(ang);
        ctx.fillStyle = '#ebd094';
        ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-5, -4.5); ctx.lineTo(-3, 0); ctx.lineTo(-5, 4.5); ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // 23. Particles & Floating Text
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.font = '800 12px Inter, sans-serif';
  ctx.textAlign = 'center';
  for (const f of state.floatTexts) {
    ctx.globalAlpha = Math.min(1, f.life / 0.35);
    ctx.strokeStyle = 'rgba(15, 11, 8, 0.88)'; ctx.lineWidth = 3.2;
    ctx.strokeText(f.text, f.x, f.y);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function drawUnitToken(ctx, u, isClone) {
  const r = u.radius;
  const img = IMAGE_CACHE[u.avatarId || u.id];
  const now = state.battleTime || 0;
  ctx.save();

  // Team border strictly INSIDE radius r so total visual radius remains exact (0.5 cells for characters)
  const borderW = 2.6;
  const innerR = Math.max(2, r - borderW);
  const teamCol = u.team === 'player' ? '#4ba3c3' : '#d65555';
  ctx.beginPath();
  ctx.arc(u.x, u.y, r, 0, Math.PI * 2);
  ctx.fillStyle = teamCol;
  ctx.fill();

  // Clipped circular avatar inset inside the team border
  ctx.save();
  ctx.beginPath(); ctx.arc(u.x, u.y, innerR, 0, Math.PI * 2); ctx.clip();
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, u.x - innerR, u.y - innerR, innerR * 2, innerR * 2);
  } else {
    ctx.fillStyle = '#2b221a'; ctx.fillRect(u.x - innerR, u.y - innerR, innerR * 2, innerR * 2);
  }
  // Hit flash overlay
  if (u.hitFlashTimer > 0) {
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.65, u.hitFlashTimer * 5.2)})`;
    ctx.fillRect(u.x - innerR, u.y - innerR, innerR * 2, innerR * 2);
  }
  ctx.restore();

  // Status overlays (shield, root vines, stun, silence, burn embers, poison aura)
  if (!isClone) {
    if ((u.shield || 0) + (u.tempShield || 0) > 0) {
      ctx.strokeStyle = '#ebd094'; ctx.lineWidth = 2.0;
      ctx.shadowColor = '#ebd094'; ctx.shadowBlur = 4;
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.0, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;
    }
    if (u.glyndwrBuffTimer > 0) {
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.88)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.0, 0, Math.PI * 2); ctx.stroke();
    }
    if (u.rootTimer > 0) {
      // Organic emerald vine tendrils hugging the inner rim (never inflates visual radius)
      ctx.save();
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.1, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([7, 4]);
      ctx.lineDashOffset = -now * 16;
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.1, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      for (let k = 0; k < 4; k++) {
        const la = now * 1.2 + k * (Math.PI / 2);
        const lx = u.x + Math.cos(la) * (r - 1.5);
        const ly = u.y + Math.sin(la) * (r - 1.5);
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(la + 0.7);
        ctx.fillStyle = '#4ade80';
        ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 1.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    if (u.stunTimer > 0) {
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.0; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // Orbiting stun stars inside upper rim
      for (let k = 0; k < 2; k++) {
        const sa = now * 6 + k * Math.PI;
        ctx.fillStyle = '#fef08a';
        drawStarPolygon(ctx, u.x + Math.cos(sa) * (r * 0.72), u.y - r * 0.65 + Math.sin(sa) * 3, 4, 3.8, 1.8, now * 5);
        ctx.fill();
      }
    } else if (u.silenceTimer > 0) {
      ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 1.8; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    if (u.jiuDotTimer > 0 || u.jiuSlowTimer > 0) {
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.88)'; ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    if (u.burnTimer > 0) {
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.85)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.0, 0, Math.PI * 2); ctx.stroke();
    }
    if (u.poisonTimer > 0 || u.sothebyPoisonLinger > 0) {
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.85)'; ctx.lineWidth = 1.6;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    } else if (u.sothebyHealLinger > 0) {
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.82)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.0, 0, Math.PI * 2); ctx.stroke();
    }

    // Compact HP badge at bottom of token
    const hpVal = Math.ceil(u.hp);
    const shVal = Math.ceil((u.shield || 0) + (u.tempShield || 0));
    const label = shVal > 0 ? `${hpVal}+${shVal}` : String(hpVal);
    ctx.font = '800 10px Inter, sans-serif';
    const tw = ctx.measureText(label).width + 8;
    ctx.fillStyle = 'rgba(15, 11, 8, 0.90)';
    ctx.fillRect(u.x - tw / 2, u.y + r - 9, tw, 13);
    ctx.strokeStyle = 'rgba(207, 169, 104, 0.45)';
    ctx.lineWidth = 0.8;
    ctx.strokeRect(u.x - tw / 2, u.y + r - 9, tw, 13);
    ctx.fillStyle = shVal > 0 ? '#fde68a' : '#f3ead8';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, u.x, u.y + r - 2.5);

    if ((u.rippleTimer || 0) > 0) {
      ctx.strokeStyle = u.inNarcissusPool ? 'rgba(204, 251, 241, 0.95)' : 'rgba(45, 212, 191, 0.88)';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.0, 0, Math.PI * 2); ctx.stroke();
    }
    if (isLowerHpTwin(u)) {
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.92)';
      ctx.lineWidth = 2.0;
      ctx.setLineDash([5, 3]);
      ctx.beginPath(); ctx.arc(u.x, u.y, r - 1.0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
    // Twins Left (⭐) / Right (⛰️) emblem badge at top-right of ball
    if (u.id === 'twins' && u.twinRole) {
      const sym = u.twinRole === 'left' ? '⭐' : '⛰️';
      const bx = u.x + r * 0.66;
      const by = u.y - r * 0.66;
      ctx.beginPath();
      ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 11, 8, 0.9)';
      ctx.fill();
      ctx.strokeStyle = u.twinRole === 'left' ? '#facc15' : '#ef4444';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(sym, bx, by + 0.5);
    }
  }
  ctx.restore();
}


