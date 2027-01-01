// Rescata tu Zapato — mundo "En las nubes" (cielo): decoración animada, obstáculos,
// tormenta final, meta dorada y fuegos artificiales. Todo se dibuja en canvas.
const SkyArt = {
  star(ctx, x, y, r, color, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.7); ctx.quadraticCurveTo(r * 0.3, -r * 0.3, r * 1.7, 0);
    ctx.quadraticCurveTo(r * 0.3, r * 0.3, 0, r * 1.7); ctx.quadraticCurveTo(-r * 0.3, r * 0.3, -r * 1.7, 0);
    ctx.quadraticCurveTo(-r * 0.3, -r * 0.3, 0, -r * 1.7); ctx.closePath(); ctx.fill();
    ctx.restore();
  },
  // Nube esponjosa: varios círculos con base plana
  cloud(ctx, x, y, s, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y + s * 0.5, s * 2.1, s * 0.55, 0, 0, Math.PI * 2);
    ctx.arc(x - s * 0.9, y + s * 0.15, s * 0.72, 0, Math.PI * 2);
    ctx.arc(x, y - s * 0.15, s * 0.95, 0, Math.PI * 2);
    ctx.arc(x + s * 0.95, y + s * 0.12, s * 0.74, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  },
  balloon(ctx, x, y, s, i) {
    const cols = [['#fb7185', '#fecdd3'], ['#38bdf8', '#e0f2fe'], ['#facc15', '#fef9c3']];
    const [c1, c2] = cols[i % cols.length];
    ctx.save(); ctx.translate(x, y);
    // globo
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = Math.max(1.4, 2.2 * s / 0.6);
    ctx.fillStyle = c1;
    ctx.beginPath(); ctx.ellipse(0, 0, 26 * s, 32 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = c2;
    ctx.beginPath(); ctx.ellipse(0, 0, 13 * s, 30 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath(); ctx.ellipse(-11 * s, -12 * s, 6 * s, 10 * s, -0.4, 0, Math.PI * 2); ctx.fill();
    // cuerdas y cesta
    ctx.strokeStyle = '#475569'; ctx.lineWidth = Math.max(1, 1.4 * s);
    ctx.beginPath(); ctx.moveTo(-12 * s, 30 * s); ctx.lineTo(-6 * s, 44 * s); ctx.moveTo(12 * s, 30 * s); ctx.lineTo(6 * s, 44 * s); ctx.stroke();
    ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#1e293b';
    ctx.beginPath(); ctx.rect(-8 * s, 44 * s, 16 * s, 10 * s); ctx.fill(); ctx.stroke();
    ctx.restore();
  },
  farIsland(ctx, x, y, s, now, i) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // isla con cascada
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath(); ctx.ellipse(0, 60, 96, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7c5b46'; ctx.strokeStyle = 'rgba(30,41,59,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-56, 0); ctx.quadraticCurveTo(-40, 44, 0, 62); ctx.quadraticCurveTo(36, 42, 54, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4ade80';
    ctx.beginPath(); ctx.ellipse(0, 0, 58, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // torre del castillo
    ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = 'rgba(30,41,59,0.6)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.rect(-14, -46, 28, 46); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f87171';
    ctx.beginPath(); ctx.moveTo(-20, -46); ctx.lineTo(0, -74); ctx.lineTo(20, -46); ctx.closePath(); ctx.fill(); ctx.stroke();
    // cascada hacia el mar de nubes
    const wig = Math.sin(now / 500 + i) * 3;
    const wg = ctx.createLinearGradient(0, 8, 0, 92);
    wg.addColorStop(0, 'rgba(224,242,254,0.95)'); wg.addColorStop(1, 'rgba(125,211,252,0.2)');
    ctx.fillStyle = wg;
    ctx.beginPath(); ctx.moveTo(36, 8); ctx.lineTo(48, 8); ctx.quadraticCurveTo(46 + wig, 56, 54, 96); ctx.lineTo(38 + wig, 96); ctx.quadraticCurveTo(38, 50, 36, 8); ctx.fill();
    ctx.restore();
  },
  rainbow(ctx, cx, cy, r, alpha = 0.55, lw = 9) {
    const cols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#6366f1', '#a855f7'];
    ctx.save();
    ctx.lineCap = 'round';
    ctx.globalAlpha *= alpha;
    cols.forEach((c, i) => {
      ctx.strokeStyle = c; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.arc(cx, cy, r - i * lw, Math.PI, Math.PI * 2); ctx.stroke();
    });
    ctx.restore();
  },

  /* ----- Fondo animado (encima de la imagen del cielo) ----- */
  background(ctx, o) {
    const { W, halfH, y0, groundY, camX, k, now } = o;
    const worldW = W / k;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, y0, W, halfH); ctx.clip();
    // Nubes que se deslizan despacio (capa media)
    for (let i = 0; i < 7; i++) {
      const span = worldW + 900;
      const wx = ((i * 613 + (now / 1000) * (8 + (i % 3) * 4) - camX * 0.45) % span + span) % span - 300;
      this.cloud(ctx, wx * k, y0 + halfH * (0.14 + (i % 4) * 0.14), (0.75 + (i % 3) * 0.3) * k, 'rgba(255,255,255,0.85)');
    }
    // Globos aerostáticos balanceándose
    for (let i = 0; i < 3; i++) {
      const span = worldW + 1200;
      const bx = ((i * 997 + (now / 1000) * (5 + i * 2) - camX * 0.55) % span + span) % span - 300;
      const sway = Math.sin(now / 1500 + i * 2.1) * 14 * k;
      this.balloon(ctx, bx * k + sway, y0 + halfH * (0.2 + i * 0.12) + Math.sin(now / 1100 + i) * 8 * k, (0.55 + i * 0.16) * k, i);
    }
    // Islas flotantes lejanas con cascada
    for (let i = 0; i < 2; i++) {
      const span = worldW + 1600;
      const ix = ((i * 1250 + 420 - camX * 0.33) % span + span) % span - 400;
      this.farIsland(ctx, ix * k, y0 + halfH * (0.42 + i * 0.13), (0.85 - i * 0.22) * k, now, i);
    }
    // Arcoíris de fondo que asoma entre las nubes
    {
      const span = worldW + 1400;
      const rx = ((700 - camX * 0.3) % span + span) % span - 250;
      this.rainbow(ctx, rx * k, y0 + halfH * 0.74, 115 * k, 0.4, 6 * k);
    }
    // Destellos y estrellas mágicas
    for (let i = 0; i < 26; i++) {
      const px = ((i * 271.3 - camX * 0.18) % (W + 30) + (W + 30)) % (W + 30) - 15;
      const py = y0 + ((i * 157.9) % (halfH * 0.6));
      const tw = 0.3 + 0.7 * Math.abs(Math.sin(now / 700 + i * 1.7));
      ctx.globalAlpha = tw * 0.9;
      this.star(ctx, px, py, (2.4 + (i % 3) * 1.5) * Math.max(0.8, k), i % 4 === 0 ? '#fff7c2' : '#ffffff', now / 900 + i);
    }
    ctx.restore();
  },

  /* ----- Suelo: borde de nube, copos y nubes bajo la isla ----- */
  ground(ctx, o) {
    const { W, groundY, bottom, camX, k, now } = o;
    const worldW = W / k;
    ctx.save();
    // ondas de nube en la superficie
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < Math.ceil(worldW / 56) + 3; i++) {
      const wx = (Math.floor(camX / 56) + i) * 56;
      const px = ((wx - camX) * k);
      const r = (16 + 5 * Math.sin(wx * 0.05)) * k;
      ctx.beginPath(); ctx.arc(px, groundY - 3 * k, r, Math.PI, Math.PI * 2); ctx.fill();
    }
    // copos esponjosos colgando bajo la isla
    for (let i = 0; i < Math.ceil(worldW / 130) + 3; i++) {
      const wx = (Math.floor(camX / 130) + i) * 130;
      const rnd = Math.abs(Math.sin(wx * 9.31 + 0.7) * 4373.17) % 1;
      const px = ((wx + rnd * 60 - camX) * k);
      const py = bottom - (4 + rnd * 16) * k;
      const r = (26 + rnd * 20) * k;
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(191,219,254,0.8)';
      ctx.beginPath(); ctx.arc(px + r * 0.55, py + r * 0.18, r * 0.62, 0, Math.PI * 2); ctx.fill();
    }
    // destellos en el borde
    for (let i = 0; i < Math.ceil(worldW / 150) + 3; i++) {
      const wx = (Math.floor(camX / 150) + i) * 150;
      const rnd = Math.abs(Math.sin(wx * 5.71 + 1.3) * 4373.17) % 1;
      if (rnd > 0.45) {
        const tw = 0.5 + 0.5 * Math.sin(now / 350 + wx);
        ctx.globalAlpha = 0.45 + 0.45 * tw;
        this.star(ctx, ((wx + rnd * 80 - camX) * k), groundY - (14 + rnd * 8) * k, (3 + rnd * 2.5) * k, '#fff7c2', now / 800 + wx);
      }
    }
    ctx.restore();
  },

  /* ----- Obstáculos del cielo ----- */
  obstacle(ctx, o, c) {
    const { k, groundY, now, dyn } = c;
    const cx1 = (o.x - c.camX) * k, cx2 = (o.x2 - c.camX) * k;
    // c.ctx? se usa el ctx capturado
    const g = c.ctx;
    const cx = (cx1 + cx2) / 2;
    if (o.kind === 'stormcloud') {
      g.save(); g.translate(cx, groundY); g.scale(k, k);
      const bob = Math.sin(now / 260 + o.variant) * 4;
      const flick = (now % 900) < 140 ? 1 : 0.25;
      // nube oscura
      g.lineJoin = 'round';
      g.fillStyle = '#3b3f5c'; g.strokeStyle = '#141626'; g.lineWidth = 4;
      g.beginPath();
      g.ellipse(0, -40 + bob, 42, 24, 0, Math.PI, Math.PI * 2);
      g.arc(-24, -40 + bob, 20, Math.PI * 0.9, Math.PI * 2.1);
      g.arc(2, -54 + bob, 26, Math.PI, Math.PI * 2);
      g.arc(26, -40 + bob, 18, Math.PI, Math.PI * 2.1);
      g.closePath(); g.fill(); g.stroke();
      // relámpago interno
      g.strokeStyle = `rgba(253,224,71,${0.5 + 0.5 * flick})`; g.lineWidth = 4.5;
      g.beginPath(); g.moveTo(-8, -44 + bob); g.lineTo(4, -28 + bob); g.lineTo(-4, -28 + bob); g.lineTo(8, -8); g.stroke();
      // chispas
      for (let i = 0; i < 4; i++) {
        const a = now / 200 + i * 1.7;
        g.fillStyle = i % 2 ? '#fde68a' : '#93c5fd';
        g.beginPath(); g.arc(Math.cos(a) * 40, -36 + Math.sin(a * 1.3) * 22 + bob, 3, 0, Math.PI * 2); g.fill();
      }
      // aviso en el suelo
      g.strokeStyle = `rgba(253,224,71,${0.35 + 0.45 * flick})`; g.lineWidth = 4; g.setLineDash([10, 9]);
      g.beginPath(); g.ellipse(0, 2, 44, 10, 0, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
      g.restore();
    } else if (o.kind === 'cloudfall') {
      const fa = dyn.fall[o.id];
      const hWorld = fa == null ? 340 : 35 + (1 - Math.pow(Math.min(1, Math.max(0, (now - fa) / 380)), 2)) * 420;
      const tremble = fa == null ? Math.sin(now / 90 + o.variant) * 1.5 : Math.sin(now / 30) * 2.5;
      g.save(); g.translate(cx + tremble, groundY - hWorld * k); g.scale(k, k);
      g.lineJoin = 'round';
      g.fillStyle = '#f8fafc'; g.strokeStyle = '#64748b'; g.lineWidth = 4;
      g.beginPath();
      g.arc(-22, 0, 20, Math.PI * 0.85, Math.PI * 2.05);
      g.arc(2, -14, 24, Math.PI, Math.PI * 2);
      g.arc(26, 0, 18, Math.PI, Math.PI * 2.1);
      g.ellipse(2, 10, 42, 14, 0, 0, Math.PI * 2);
      g.closePath(); g.fill(); g.stroke();
      g.fillStyle = 'rgba(147,197,253,0.65)';
      g.beginPath(); g.ellipse(4, 12, 30, 8, 0, 0, Math.PI * 2); g.fill();
      // ojitos nerviosos
      g.fillStyle = '#1e293b';
      g.beginPath(); g.arc(-6, -4, 3, 0, Math.PI * 2); g.arc(10, -4, 3, 0, Math.PI * 2); g.fill();
      g.restore();
      if (fa != null) {
        const pr = Math.min(1, Math.max(0, (now - fa) / 380));
        g.fillStyle = 'rgba(0,0,0,' + (0.18 + 0.22 * pr) + ')';
        g.beginPath(); g.ellipse(cx, groundY - 2 * k, (26 + 22 * pr) * k, 8 * k, 0, 0, Math.PI * 2); g.fill();
        if (pr < 1) {
          g.fillStyle = '#ffe066'; g.strokeStyle = '#7a3f0d'; g.lineWidth = 3 * k;
          g.beginPath(); g.arc(cx, groundY - 196 * k, 18 * k, 0, Math.PI * 2); g.fill(); g.stroke();
          g.fillStyle = '#7a3f0d'; g.font = '900 ' + Math.round(24 * k) + 'px Segoe UI, sans-serif';
          g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', cx, groundY - 194 * k);
        }
      }
    } else if (o.kind === 'balloon') {
      // Globo gigante que bloquea el paso: deslizarse por debajo
      const sway = Math.sin(now / 420 + o.variant * 1.9) * 10 * k;
      g.save(); g.translate(cx + sway, groundY); g.scale(k, k);
      g.strokeStyle = '#475569'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(0, -330); g.lineTo(0, -212); g.stroke();
      g.fillStyle = 'rgba(0,0,0,0.18)';
      g.beginPath(); g.ellipse(0, 3, 50, 10, 0, 0, Math.PI * 2); g.fill();
      g.lineJoin = 'round'; g.strokeStyle = '#1e293b'; g.lineWidth = 4.5;
      const cols = [['#fb7185', '#fecdd3'], ['#38bdf8', '#e0f2fe'], ['#facc15', '#fef9c3']];
      const [c1, c2] = cols[o.variant % 3];
      g.fillStyle = c1;
      g.beginPath(); g.ellipse(0, -152, 56, 62, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = c2;
      g.beginPath(); g.ellipse(0, -152, 26, 58, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.55)';
      g.beginPath(); g.ellipse(-24, -178, 12, 20, -0.4, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#475569'; g.lineWidth = 3.5;
      g.beginPath(); g.moveTo(-22, -94); g.lineTo(-12, -76); g.moveTo(22, -94); g.lineTo(12, -76); g.stroke();
      g.fillStyle = '#b45309'; g.strokeStyle = '#1e293b'; g.lineWidth = 4;
      roundRect(g, -16, -78, 32, 20, 6); g.fill(); g.stroke();
      g.restore();
      // zona de peligro (hay que deslizarse)
      g.save();
      g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 3 * k; g.setLineDash([9 * k, 8 * k]);
      const py = groundY - 64 * k;
      g.beginPath(); g.moveTo(cx - 40 * k, py); g.lineTo(cx + 40 * k, py); g.stroke();
      g.setLineDash([]);
      g.restore();
    }
  },

  /* ----- Mini tornado ----- */
  tornado(ctx, hx, groundY, k, now, h) {
    ctx.save();
    ctx.translate(hx + Math.sin(now / 300 + h.id) * 8 * k, groundY);
    const layers = 12;
    for (let i = 0; i < layers; i++) {
      const p = i / (layers - 1);               // 0 = base, 1 = arriba
      const y = -p * 250 * k;
      const w = (64 - p * 40) * k;
      const rot = now / (120 + i * 6) + i * 0.9;
      const ox = Math.sin(rot) * (14 - p * 8) * k;
      ctx.fillStyle = i % 2 ? 'rgba(186,230,253,0.75)' : 'rgba(226,232,240,0.82)';
      ctx.strokeStyle = 'rgba(71,85,105,0.55)'; ctx.lineWidth = 2.2 * k;
      ctx.beginPath(); ctx.ellipse(ox, y, w, 11 * k, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // hojas y polvo girando
    for (let i = 0; i < 5; i++) {
      const a = now / 160 + i * 1.3;
      const rr = (28 + i * 7) * k;
      ctx.fillStyle = i % 2 ? '#a5b4fc' : '#fde68a';
      ctx.beginPath(); ctx.arc(Math.cos(a) * rr, -40 * k - i * 30 * k, 4 * k, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    // flecha de aviso
    ctx.save(); ctx.translate(hx, groundY - 285 * k);
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#7a3f0d'; ctx.lineWidth = 3 * k; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-14 * k, -10 * k); ctx.lineTo(0, 0); ctx.lineTo(14 * k, -10 * k); ctx.stroke();
    ctx.restore();
  },

  /* ----- Ráfagas de viento: líneas en la zona y remolinos alrededor del personaje ----- */
  wind(ctx, o) {
    const { track, camX, k, groundY, now, W } = o;
    const winds = track.winds || [];
    ctx.save();
    ctx.lineCap = 'round';
    for (const w of winds) {
      const x1 = (w.x - camX) * k, x2 = (w.x2 - camX) * k;
      if (x2 < -60 || x1 > W + 60) continue;
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 2.6 * k;
      for (let i = 0; i < 5; i++) {
        const yy = groundY - (20 + i * 26) * k + Math.sin(now / 300 + i) * 6 * k;
        ctx.beginPath();
        for (let j = 0; j <= 8; j++) {
          const px = x1 + j * ((x2 - x1) / 8);
          const py = yy + Math.sin(now / 180 + i * 1.4 + j * 0.9) * 7 * k;
          if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    }
    // remolinos alrededor del personaje cuando está dentro de una ráfaga
    if (o.inWind && o.px != null) {
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 3 * k;
      for (let i = 0; i < 3; i++) {
        const a = now / 170 + i * 2.1;
        const rx = (46 + i * 12) * k;
        ctx.beginPath();
        ctx.ellipse(o.px - 20 * k, groundY - (70 + i * 34) * k, rx, 10 * k, 0, a, a + 2.1);
        ctx.stroke();
      }
      // líneas de velocidad hacia atrás
      ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2.4 * k;
      for (let i = 0; i < 4; i++) {
        const yy = groundY - (40 + i * 36) * k;
        const off = ((now / 30 + i * 23) % 60) * k;
        ctx.beginPath(); ctx.moveTo(o.px - (56 + off) * k, yy); ctx.lineTo(o.px - (104 + off) * k, yy); ctx.stroke();
      }
    }
    ctx.restore();
  },

  /* ----- Tormenta final: cielo oscuro, lluvia y relámpagos ----- */
  stormLevel(o) {
    // 0 fuera de la tormenta, sube hasta 1 dentro
    const L = o.raceLen || 19000;
    const a = L - 3600, b = L - 900;
    const x = o.camX;
    if (x < a - 500 || x > b + 700) return 0;
    if (x >= a && x <= b) return 1;
    return x < a ? Math.max(0, 1 - (a - x) / 500) : Math.max(0, 1 - (x - b) / 700);
  },
  weather(ctx, o) {
    const { W, y0, halfH, groundY, k, now } = o;
    const st = this.stormLevel(o);
    // pequeño relámpago ocasional fuera de la tormenta y fuerte dentro
    const ph = (now % 2400) / 2400;
    const flash = (ph > 0.94 ? Math.sin((ph - 0.94) / 0.06 * Math.PI) : 0) * st;
    if (st > 0.02) {
      ctx.save();
      ctx.beginPath(); ctx.rect(0, y0, W, halfH); ctx.clip();
      // cielo oscuro
      const g = ctx.createLinearGradient(0, y0, 0, y0 + halfH);
      g.addColorStop(0, 'rgba(30,27,75,' + 0.5 * st + ')');
      g.addColorStop(1, 'rgba(49,46,129,' + 0.28 * st + ')');
      ctx.fillStyle = g; ctx.fillRect(0, y0, W, halfH);
      // nubes de tormenta arriba
      for (let i = 0; i < 6; i++) {
        const px = ((i * 230 + (now / 1000) * 22 - o.camX * k * 0.3) % (W + 260) + (W + 260)) % (W + 260) - 130;
        this.cloud(ctx, px, y0 + halfH * 0.12 + Math.sin(now / 900 + i) * 6, (0.9 + (i % 2) * 0.4) * k, 'rgba(51,54,96,' + 0.72 * st + ')');
      }
      // lluvia inclinada
      ctx.strokeStyle = 'rgba(224,242,254,' + 0.5 * st + ')';
      ctx.lineWidth = 2 * k; ctx.lineCap = 'round';
      for (let i = 0; i < 34; i++) {
        const rx = ((i * 137.7 + (now / 1000) * 620) % (W + 80)) - 40;
        const ry = y0 + ((i * 71.3 + (now / 1000) * 900) % halfH);
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 12 * k, ry + 22 * k); ctx.stroke();
      }
      // relámpago que ilumina el escenario
      if (flash > 0.02) {
        ctx.fillStyle = 'rgba(255,255,255,' + (0.42 * flash) + ')';
        ctx.fillRect(0, y0, W, halfH);
        const lx = W * (0.25 + 0.5 * ((Math.floor(now / 2400) * 0.37) % 1));
        ctx.strokeStyle = 'rgba(254,249,195,' + (0.9 * flash) + ')'; ctx.lineWidth = 5 * k; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(lx, y0);
        let cx2 = lx, cy2 = y0;
        for (let i = 0; i < 5; i++) { cx2 += (i % 2 ? 26 : -22) * k; cy2 += halfH * 0.11; ctx.lineTo(cx2, cy2); }
        ctx.stroke();
      }
      ctx.restore();
    }
  },

  /* ----- Meta: isla de nubes doradas, pedestal luminoso, arcoíris y estrellas ----- */
  goal(ctx, o) {
    const { gx, groundY, k, now } = o;
    // arcoíris detrás del pedestal
    this.rainbow(ctx, gx, groundY - 6 * k, 250 * k, 0.55, 13 * k);
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.25 * Math.sin(now / 600);
    this.rainbow(ctx, gx, groundY - 6 * k, 250 * k, 0.5, 5 * k);
    ctx.restore();
    // nubes doradas en la base
    for (let i = -3; i <= 3; i++) {
      const px = gx + i * 46 * k, py = groundY - 8 * k + Math.sin(now / 500 + i) * 3 * k;
      const r = (26 - Math.abs(i) * 2.5) * k;
      ctx.fillStyle = i % 2 ? '#fde68a' : '#fcd34d';
      ctx.strokeStyle = 'rgba(180,120,20,0.6)'; ctx.lineWidth = 3 * k;
      ctx.beginPath(); ctx.arc(px, py, r, Math.PI, Math.PI * 2); ctx.arc(px + r * 0.45, py, r * 0.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // estrellas y destellos alrededor del zapato
    for (let i = 0; i < 6; i++) {
      const a = now / 900 + i * 1.05;
      const rr = (120 + (i % 2) * 46) * k;
      const tw = 0.5 + 0.5 * Math.sin(now / 300 + i * 2);
      ctx.globalAlpha = 0.5 + 0.5 * tw;
      this.star(ctx, gx + Math.cos(a) * rr, groundY - 140 * k + Math.sin(a) * rr * 0.55, (7 + i % 3 * 3) * k, i % 2 ? '#fff7c2' : '#fde68a', now / 500 + i);
    }
    ctx.restore();
  },

  /* ----- Fuegos artificiales al ganar en el cielo ----- */
  fireworks(ctx, o) {
    const { W, y0, halfH, now, raceLen, groundY, k } = o;
    const t = now / 1000;
    const bursts = [
      [0.22, 0.26, '#f472b6', 0.0], [0.55, 0.2, '#fde047', 0.9], [0.78, 0.3, '#38bdf8', 1.7],
      [0.38, 0.42, '#a78bfa', 2.3], [0.68, 0.44, '#4ade80', 3.1], [0.12, 0.38, '#fb7185', 3.8],
    ];
    ctx.save();
    ctx.beginPath(); ctx.rect(0, y0, W, halfH); ctx.clip();
    for (const [fx, fy, col, off] of bursts) {
      const ph = ((t + off) % 4.2) / 4.2;
      if (ph > 0.42) continue;
      const p = ph / 0.42;
      const cx = fx * W, cy = y0 + fy * halfH + Math.sin(t * 2 + off) * 6 * k;
      const r = 10 * k + p * 88 * k;
      const a = 1 - p;
      // explosión de partículas
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2 + off;
        const px = cx + Math.cos(ang) * r, py = cy + Math.sin(ang) * r + p * p * 26 * k;
        ctx.globalAlpha = a;
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(px, py, (4.4 - p * 2.6) * k, 0, Math.PI * 2); ctx.fill();
        if (i % 4 === 0) this.star(ctx, px, py, 1.3 * r * 0.3, '#fff7c2', ang + p * 3);
      }
      ctx.globalAlpha = a * 0.75;
      ctx.strokeStyle = col; ctx.lineWidth = 3 * k;
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.8, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  },

  /* ----- Nube que se comprime al aterrizar y suelta copitos blancos ----- */
  land(race, slot, ps) {
    if (!race._skyY) race._skyY = [0, 0];
    const prev = race._skyY[slot] || 0;
    if (prev > 30 && ps.y <= 0.001 && (ps.pitMs || 0) <= 0) {
      spawnParts(slot, ps.x - 10, 8, 10, ['#ffffff', '#e0f2fe', '#fde68a']);
      if (slot === mySlot && typeof sfx !== 'undefined' && sfx.puff) sfx.puff();
    }
    race._skyY[slot] = ps.y;
  },
};
