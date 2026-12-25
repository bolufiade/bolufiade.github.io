/* The tree you can play with. Brush it with a mouse or finger and it moves.
   Click or tap and it shakes loose whatever the season gives it.            */
class LiveTree {
  constructor(canvas) { this.canvas = canvas; this.c = canvas.getContext("2d"); this.falling = []; this.limbs = []; this.mouse = null; this.wind = 1; }

  dress(art, look) {
    const keep = this.limbs;
    this.art = art; this.look = look; this.falling = [];
    this.limbs = art.limbs.map((m, i) => ({ ...m, turn: keep[i]?.turn || 0, speed: 0, beat: i * 1.7 }));
    const { A } = tools(look.time, look.season);
    this.colors = look.season === "winter" ? [look.time === "day" ? "#FFFFFF" : "#DCE6F6"] : LEAF[look.season].map(k => A(k, -.12));
  }
  world(x, y) { const { s, ox, oy } = this.cam; return [(x - ox) / s, (y - oy) / s]; }
  over(x, y) {
    if (!this.cam) return false;
    const [wx, wy] = this.world(x, y);
    return this.limbs.some(m => Math.hypot(wx - m.cx, wy - m.cy) < 88) || (Math.abs(wx - 1503) < 34 && wy > 560 && wy < 815);
  }
  drop(x, y, n) {
    if (this.falling.length > 260) return;
    for (let i = 0; i < n; i++) this.falling.push({ x: x + (Math.random() - .5) * 90, y: y + (Math.random() - .5) * 70, vx: (Math.random() - .5) * 40, vy: Math.random() * 20, z: Math.random(), a: Math.random() * 6.3, life: 1, k: this.colors[Math.random() * this.colors.length | 0] });
  }
  // the pointer moved over the tree: nearby branches get pushed the way it's going
  brush(x, y, t) {
    const [wx, wy] = this.world(x, y), m = this.mouse; this.mouse = { wx, wy, t };
    if (!m || t - m.t > 120) return;
    const vx = wx - m.wx, vy = wy - m.wy, v = Math.hypot(vx, vy); if (!v) return;
    for (const b of this.limbs) {
      const near = Math.max(0, 1 - Math.hypot(wx - b.cx, wy - b.cy) / 120); if (!near) continue;
      const rx = b.cx - b.x, ry = b.cy - b.y;
      b.speed += Math.max(-2.4, Math.min(2.4, (rx * vy - ry * vx) / (b.reach ** 2 + 900) * 15)) * near;
      if (Math.random() < Math.min(.5, v / 60) * near) this.drop(b.cx, b.cy, 1);
    }
  }
  shake(x, y) {
    const [wx, wy] = this.world(x, y), trunk = wy > 610;
    for (const b of this.limbs) {
      const near = trunk ? .8 : Math.max(.12, 1 - Math.hypot(wx - b.cx, wy - b.cy) / 260);
      b.speed += (Math.random() < .5 ? -1 : 1) * near * (2.9 + Math.random() * 1.4); this.drop(b.cx, b.cy, Math.round(near * (trunk ? 7 : 10)));
    }
  }
  draw(cam, t, dt, alpha = 1, still = false) {
    const { c, canvas: { width: w, height: h } } = this, { s, ox, oy } = cam; this.cam = cam;
    c.clearRect(0, 0, w, h); if (alpha <= 0 || 1200 * s + ox > w) return;
    const put = (p, x, y) => c.drawImage(p.cv, x, y, p.w * s, p.h * s);
    c.globalAlpha = alpha; put(this.art.trunk, this.art.trunk.x0 * s + ox, this.art.trunk.y0 * s + oy);
    for (const b of this.limbs) {
      if (!still) {
        const breeze = Math.sin(t / 1500 + b.beat) * .11 + Math.sin(t / 3700 + b.cx / 90) * .16;
        b.speed += (-b.turn * 34 - b.speed * 2.3 + breeze * this.wind) * dt; b.turn = Math.max(-.4, Math.min(.4, b.turn + b.speed * dt));
      }
      const px = b.x * s + ox, py = b.y * s + oy, cos = Math.cos(b.turn), sin = Math.sin(b.turn);
      c.setTransform(cos, sin, -sin, cos, px, py); put(b.art, (b.art.x0 - b.x) * s, (b.art.y0 - b.y) * s);
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
    const snow = this.look.season === "winter";
    for (const f of this.falling) {
      const ground = 806 + f.z * 40;
      if (f.y < ground) { f.vy = Math.min(snow ? 150 : 105, f.vy + (snow ? 200 : 130) * dt); f.vx *= 1 - dt * 1.4; f.x += (f.vx + (snow ? 0 : Math.sin(t / 420 + f.a) * 34)) * dt; f.y += f.vy * dt; f.a += dt * (snow ? 0 : 1.8); }
      else f.life -= dt * .45;
      if (f.life <= 0) continue;
      const x = f.x * s + ox, y = f.y * s + oy; c.globalAlpha = alpha * f.life; c.fillStyle = f.k; c.beginPath();
      if (snow) c.arc(x, y, (1.4 + f.z * 2.2) * s, 0, 7); else c.ellipse(x, y, (4 + f.z * 3) * s, (2 + f.z * 1.6) * s * (.5 + .5 * Math.abs(Math.sin(t / 300 + f.a))), f.a, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1; this.falling = this.falling.filter(f => f.life > 0);
  }
}
