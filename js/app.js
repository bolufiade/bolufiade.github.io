/* Puts the page together and runs the scroll story. Words live in story.js and content.js. */
{
const $ = (s, el = document) => el.querySelector(s);
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const PREVIEW = !!window.PREVIEW;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- Page content (from Supabase, see db.js) ---------- */
let content = Data.start(), T = {}, blocks = [], projects = [];
const link = (href, text, cls) => {
  const a = make("a", cls, text); a.href = href;
  if (/^http|\.pdf$/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
  else if (/\.xlsx$/.test(href)) a.download = "";
  return a;
};
const picture = (src, alt, focus) => { const i = make("img"); i.src = src; i.alt = alt || ""; i.loading = "lazy"; i.decoding = "async"; if (focus) i.style.objectPosition = focus; return i; };
const button = (text, cls, go) => { const b = make("button", cls, text); b.type = "button"; b.addEventListener("click", go); return b; };
const paragraphs = text => String(text || "").split(/\n+/).map(t => t.trim()).filter(Boolean);
const fill = (id, ...kids) => { const el = $(id); el.replaceChildren(...kids); return el; };
const lines = $("#lines"), portrait = $("#portrait"), dialog = $("#viewer"), reader = $("#reader");

const openPhoto = (src, title, story) => {
  $("img", dialog).src = src; $("img", dialog).alt = title;
  $("h3", dialog).textContent = title; $("p", dialog).textContent = story || ""; dialog.showModal();
};
dialog.addEventListener("click", e => { if (e.target === dialog || e.target.closest("button")) dialog.close(); });
window.openPhoto = openPhoto;

/* The long version of a project, told one part at a time */
function openStory(p) {
  const n = projects[(projects.indexOf(p) + 1) % projects.length], body = make("article");
  body.append(make("h2", "", p.title), make("p", "lede", p.highlight || p.short_text));
  (p.project_chapters || []).forEach((c, i) => {
    const part = make("section", c.image ? "part with-image" : "part"), words = make("div");
    words.append(make("h3", "", c.heading)); paragraphs(c.body).forEach(t => words.append(make("p", "", t))); part.append(words);
    if (c.image) part.append(button("", "shot", () => openPhoto(c.image, p.title, p.image === c.image ? p.image_alt : "")));
    if (c.image) { const s = $(".shot", part); s.setAttribute("aria-label", "See this picture larger"); s.append(picture(c.image, p.image === c.image ? p.image_alt : "")); }
    body.append(part);
  });
  const end = make("div", "actions story-end");
  if (p.link) end.append(link(p.link, p.link_text, "button"));
  end.append(button("Next: " + n.title, "plain", () => openStory(n))); body.append(end);
  $("#reader-body").replaceChildren(body); if (!reader.open) reader.showModal();
  reader.scrollTop = 0; document.documentElement.classList.add("reading"); window.onStory?.(body);
}
$("#reader-close").addEventListener("click", () => reader.close());
reader.addEventListener("click", e => e.target === reader && reader.close());
reader.addEventListener("close", () => document.documentElement.classList.remove("reading"));

function render(d) {
  content = d; T = Object.fromEntries(d.site_text.map(r => [r.key, r.value])); projects = d.portfolio_projects;
  document.querySelectorAll("[data-text]").forEach(e => e.textContent = T[e.dataset.text] ?? "");
  document.querySelectorAll("[data-href]").forEach(e => { const k = e.dataset.href; e.href = k === "email" ? "mailto:" + T.email : T[k]; });

  blocks = d.story_lines.map((s, i) => {
    const b = make("div", String(s.small_line).length > 170 ? "line long" : "line"); b.append(make(i ? "h2" : "h1", "", s.big_line));
    paragraphs(s.small_line).forEach(t => b.append(make("p", "", t))); return b;
  });
  lines.replaceChildren(...blocks); portrait.src = T.portrait; portrait.alt = T.name;

  fill("#frames", ...d.photos.filter(p => p.image).map(p => {
    const b = button("", "photo " + p.shape, () => openPhoto(p.image, p.title, p.story)), f = make("span", "frame");
    f.append(picture(p.image, "", p.focus));
    b.append(f, make("span", "caption", p.title)); return b;
  }));

  const card = p => {
    const a = make("article", p.size), t = make("div");
    if (p.image) { const s = button("", "shot", () => openStory(p)); s.setAttribute("aria-label", "Read the story of " + p.title); s.append(picture(p.image, p.image_alt, p.focus)); a.append(s); }
    else if (window.PREVIEW) a.append(make("div", "waiting", "Your app screenshot goes here"));
    t.append(make("h3", "", p.title)); if (p.highlight) t.append(make("p", "highlight", p.highlight)); t.append(make("p", "", p.short_text));
    const r = make("div", "actions"); r.append(button("Read the whole story", "button", () => openStory(p))); if (p.link) r.append(link(p.link, p.link_text, "text-link"));
    t.append(r); a.append(t); return a;
  };
  fill("#main-project", ...projects.filter(p => p.size === "featured").map(card));
  fill("#new-projects", ...projects.filter(p => p.size === "large").map(card));
  fill("#more-projects", ...projects.filter(p => p.size === "small").map(p => {
    const b = button("", "row", () => openStory(p)); b.append(picture(p.image, "", p.focus), make("b", "", p.title), make("span", "", p.short_text), make("i", "", "Read the story")); return b;
  }));

  fill("#work-list", ...d.work_history.map(w => { const li = make("li"), h = make("div"); h.append(make("h3", "", w.title), make("span", "", w.place)); li.append(make("span", "dates", w.dates), h, make("p", "", w.description)); return li; }));
  fill("#skill-list", ...d.skill_groups.flatMap(g => [make("dt", "", g.name), make("dd", "", g.items)]));
  fill("#school-list", ...d.schools.map(s => { const e = make("div"); e.append(make("h3", "", s.name), make("p", "", s.description)); return e; }));
  {
    const [f, ...rest] = d.papers, r = make("div", "actions"), more = make("details", "more papers"), ul = make("ul");
    if (f) {
      r.append(link(f.file, "Read the paper", "button")); more.append(make("summary", "", "See the other " + rest.length), ul);
      rest.forEach(p => { const li = make("li"); li.append(link(p.file, p.title, ""), make("span", "", p.semester)); ul.append(li); });
      fill("#paper", make("h3", "", f.title), make("p", "", f.description), r, more);
    }
  }
  fill("#award-list", ...d.honors.map(a => make("li", "", a.title)));
  $("#story").style.height = `calc(${(blocks.length - 1) * 105}vh + 100lvh)`;
}
render(content);

// phone menu
const menu = $("#menu"), nav = $("#nav-links");
const setMenu = o => { menu.setAttribute("aria-expanded", o); nav.classList.toggle("open", o); menu.textContent = o ? "Close" : "Menu"; };
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", e => e.target.closest("a") && setMenu(false));
addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

/* ---------- The scene ---------- */
const story = $("#story"), stage = $("#stage"), world = $("#world"), air = $("#air"), endCanvas = $("#end-scene");
const tree1 = new LiveTree($("#tree")), tree2 = new LiveTree($("#end-tree"));
const wc = world.getContext("2d"), ac = air.getContext("2d");
let W, H, D, narrow, unit, cams, art = {}, look = Sky.look(), bits = [], pos = 0, drawn = -1, dirty = true, cam, last = 0, finalBox, sharpness = 2, drop = 0;

// where the top window sits on screen, and how close we are, at each stop
function buildCams() {
  const F = { x: 1015, y: 521 };
  // on phones and tablets, keep the whole house below the hello
  const hello = blocks[0].offsetTop + blocks[0].offsetHeight, room0 = H - safeBottom() - 88 - hello - 34;
  const wide = narrow
    ? { s: Math.min(W / 732, Math.max(room0, 90) / 484), at: s => [W / 2 + (F.x - 1165) * s, H - safeBottom() - 88 + (F.y - 900) * s] }
    : { s: Math.min(Math.max(W / 1600, H / 900), H / 760), at: s => [W / 2 + (F.x - 800) * s, H + (F.y - 900) * s] };
  const [x0, y0] = wide.at(wide.s), S = wide.s;
  const b = blocks[blocks.length - 1], textEnd = b.offsetTop + b.offsetHeight;
  let h, cx, cy;
  if (narrow) { const room = H - safeBottom() - 24 - textEnd - 22; h = clamp(Math.min(room / 1.28, W * 1.02), 150, 620); cx = W / 2; cy = textEnd + 22 + (room - h * 1.28) / 2 + h * .59; }
  else { h = Math.min(H * .62, W * .42); cx = W * .755; cy = H * .5; }
  const zs = narrow
    ? [[S, x0, y0], [S * 2.1, W * .5, H * .62], [S * 3, W * .5, H * .64], [S * 4.4, W * .5, H * .66]]
    : [[S, x0, y0], [S * 1.45, W * .74, H * .46], [S * 2.3, W * .74, H * .42], [S * 3.4, W * .785, H * .47]];
  zs.push([h / 36, cx, cy]);
  unit = S; drop = Math.max(0, ((narrow ? blocks[0].offsetTop + blocks[0].offsetHeight + 52 : 128) - (y0 - 371 * S)) / S); finalBox = { w: h * 24 / 36, h };
  portrait.style.width = finalBox.w + "px"; portrait.style.height = h + "px";
  // spread the stops over however many lines there are
  const n = blocks.length, stops = [];
  for (let i = 0; i < n; i++) {
    if (i === n - 1) { stops.push(zs[4]); break; }
    const t = n > 2 ? i / (n - 2) * (n === 3 ? 1.75 : 3) : 0, k = Math.min(2, t | 0), f = t - k, a = zs[k], c = zs[k + 1];
    const z = a[0] * Math.pow(c[0] / a[0], f), top = blocks[i].offsetTop + blocks[i].offsetHeight;
    // on phones, keep the roof below the words
    stops.push([z, lerp(a[1], c[1], f), narrow && i ? Math.max(lerp(a[2], c[2], f), top + 26 + 86 * z) : lerp(a[2], c[2], f)]);
  }
  cams = stops;
}
const safeBottom = () => Math.max(0, H - innerHeight);

function camera(p) {
  const i = Math.min(cams.length - 2, Math.floor(p)), f = smooth(.1, .9, p - i), a = cams[i], b = cams[i + 1] || a;
  const s = a[0] * Math.pow(b[0] / a[0], f);
  // move the window across the screen in step with the zoom, so it feels like one push forward
  const k = Math.abs(b[0] / a[0] - 1) > .01 ? lerp(f, (s - a[0]) / (b[0] - a[0]), .35) : f;
  const x = lerp(a[1], b[1], k), y = lerp(a[2], b[2], k);
  return { s: s * D, ox: (x - 1015 * s) * D, oy: (y - 521 * s) * D, unit: unit * D, narrow, drop, disc: narrow ? 1.15 : 1 };
}

function paintArt() {
  const k = clamp(unit * D * (narrow ? 2.4 : 1.7), 1, 3);
  const quiet = narrow ? [[0, .02, 1, .46]] : [[.04, .2, .5, .72], [.04, 0, .96, .1]];
  art = { tree: paintTree(look.season, look.time, k), grass: paintGrass(look.season, look.time, Math.min(k, 2)), stars: paintStars(world.width, world.height, look.time, Math.max(W / 1600, H / 1400) * 1.25 * D, quiet) };
  tree1.dress(art.tree, look); tree2.dress(art.tree, look); tree1.wind = tree2.wind = look.season === "summer" ? .8 : 1.15;
}

function resize() {
  const r = stage.getBoundingClientRect();
  W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, sharpness); narrow = (W < 820 || W / H < 1) && !(innerHeight < 520 && W / H > 1.3); // a phone on its side gets the wide layout
  stage.classList.toggle("narrow", narrow);
  for (const c of [world, air, tree1.canvas]) { c.width = W * D; c.height = H * D; }
  buildCams(); paintArt(); makeBits(); drawEnd(); dirty = true; tick(performance.now(), true);
}

function drawEnd() {
  const r = endCanvas.getBoundingClientRect(), w = r.width, h = r.height; if (!w) return;
  for (const c of [endCanvas, tree2.canvas]) { c.width = w * D; c.height = h * D; }
  const n = w < 820, s = n ? Math.min(w / 732, h * .5 / 484) : Math.min(Math.max(w / 1600, h / 900), h / 760);
  const c = { s: s * D, ox: (w / 2 - (n ? 1165 : 800) * s) * D, oy: (h - 900 * s) * D, unit: s * D, narrow: n, disc: 1, drop: n ? 0 : Math.max(0, (150 - (h - 750 * s)) / s) };
  tree2.cam = c;
  const ec = endCanvas.getContext("2d");
  drawScene(ec, w * D, h * D, { ...look, cam: c, art: { ...art, stars: paintStars(endCanvas.width, endCanvas.height, look.time, Math.max(w / 1600, h / 1400) * 1.25 * D, n ? [[0, .1, 1, .5]] : [[.04, .1, .5, .6]]) } });
}

/* ---------- Snow, petals, leaves, fireflies, chimney smoke ---------- */
function makeBits() {
  const { season, time } = look, area = clamp(W * H / 1.3e6, .35, 1.6), r = Math.random;
  const n = { winter: 130, spring: 34, fall: 32, summer: time === "night" ? 34 : 0 }[season] * area | 0;
  const col = season === "spring" ? LEAF.spring : LEAF.fall, { A } = tools(time, season);
  bits = Array.from({ length: n }, () => ({ x: r(), y: r(), z: r(), a: r() * 6.3, c: season === "winter" || season === "summer" ? 0 : A(col[r() * 3 | 0], -.15) }));
}
function drawAir(t, dt) {
  const w = air.width, h = air.height, { season, time } = look; ac.clearRect(0, 0, w, h);
  const close = smooth(blocks.length - 1.6, blocks.length - 1.1, pos), fade = 1 - close; if (fade <= 0) return;
  const u = D * (narrow ? .8 : 1), zoom = Math.pow(cam.s / cam.unit, .35);
  const hush = (x, y) => narrow ? (y < h * .46 ? .25 : 1) : (x < w * .5 && y > h * .2 && y < h * .74 ? .22 : 1);
  if (season === "winter" || (season === "fall" && time !== "day")) for (let i = 0; i < 12; i++) {
    const q = ((t / 9000 + i / 12) % 1), wx = 1109 + Math.sin(q * 5 + t / 4000) * 9 * q + q * 60, wy = 416 - q * 135, rr = (8 + q * 40) * cam.s;
    glower(ac)(wx * cam.s + cam.ox, wy * cam.s + cam.oy, rr, time === "day" ? "#FFFFFF" : "#B9C6DA", (time === "day" ? .6 : .17) * Math.sin(Math.PI * Math.min(1, q * 1.15 + .06)) * fade);
  }
  for (const b of bits) {
    if (season === "winter") {
      b.y += dt * (.025 + b.z * .05); b.x += Math.sin(t / 2600 + b.a) * dt * .012 + dt * .004; if (b.y > 1.02) { b.y = -.02; b.x = Math.random(); } if (b.x > 1.02) b.x = -.02;
      const x = b.x * w, y = b.y * h; ac.fillStyle = `rgba(${time === "day" ? "255,255,255" : "237,241,248"},${(.35 + b.z * .55) * hush(x, y) * fade})`;
      ac.beginPath(); ac.arc(x, y, (1 + b.z * 2.1) * u * zoom, 0, 7); ac.fill();
    } else if (season === "summer") {
      const wx = 500 + b.x * 1050 + Math.sin(t / 3100 + b.a) * 26, wy = 660 + b.y * 180 + Math.sin(t / 2300 + b.a * 2) * 16, x = wx * cam.s + cam.ox, y = wy * cam.s + cam.oy;
      const a = Math.pow(Math.max(0, Math.sin(t / 1300 + b.a * 3)), 2) * fade; if (a < .03 || x < 0 || x > w || y > h) continue;
      glower(ac)(x, y, 13 * u, "#F2D48C", .6 * a); ac.fillStyle = `rgba(251,233,184,${a})`; ac.beginPath(); ac.arc(x, y, 1.8 * u, 0, 7); ac.fill();
    } else {
      b.y += dt * (.035 + b.z * .04); b.x -= dt * (.018 + b.z * .02) - Math.sin(t / 1700 + b.a) * dt * .02; if (b.y > 1.03) { b.y = .25 + Math.random() * .2; b.x = .55 + Math.random() * .5; }
      const x = b.x * w, y = b.y * h; ac.globalAlpha = .9 * hush(x, y) * fade; ac.fillStyle = b.c; ac.beginPath();
      ac.ellipse(x, y, (4 + b.z * 4) * u, (2 + b.z * 2) * u * (.45 + .55 * Math.abs(Math.sin(t / 900 + b.a))), b.a + t / 2400, 0, 7); ac.fill(); ac.globalAlpha = 1;
    }
  }
}

/* ---------- Scroll ---------- */
const target = () => clamp(-story.getBoundingClientRect().top / (story.offsetHeight - H)) * (blocks.length - 1);
function place(p) {
  cam = camera(p);
  const n = blocks.length, near = smooth(n - 1.72, n - 1.3, p);
  if (dirty || Math.abs(p - drawn) > .0004) { drawScene(wc, world.width, world.height, { ...look, cam, siding: near, art }); drawn = p; dirty = false; }
  blocks.forEach((b, i) => {
    const d = p - i, o = i === n - 1 && d > 0 ? 1 : 1 - smooth(.2, .44, Math.abs(d));
    b.style.opacity = o; b.style.visibility = o < .01 ? "hidden" : ""; b.style.transform = `translate3d(0,${(-d * 46).toFixed(1)}px,0)`;
  });
  // the photo is pinned to the top window's glass the whole way in
  const s = cam.s / D, k = 24 * s / finalBox.w, o = smooth(n - 1.6, n - 1.2, p);
  portrait.style.opacity = o; portrait.style.visibility = o < .01 ? "hidden" : "visible";
  portrait.style.transform = `translate3d(${cam.ox / D + 1003 * s}px,${cam.oy / D + 503 * s}px,0) scale(${k})`;
  $("#sky-switch").classList.toggle("away", p > .5);
}
// if a computer struggles to keep up, draw a little less sharply so scrolling stays smooth
let running = false, slow = 0;
function keepSmooth(ms, moving) {
  if (!moving || ms > 200) return;
  slow = ms > 26 ? slow + 1 : Math.max(0, slow - .5);
  if (slow > 14 && D > .75) { sharpness = Math.max(.75, D * .7); slow = 0; resize(); }
}
function tick(now, once) {
  if (!once) keepSmooth(now - last, Math.abs(target() - pos) > .004);
  const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
  const to = calm.matches ? Math.round(target()) : target();
  pos = calm.matches || once ? to : Math.abs(to - pos) < .0003 ? to : pos + (to - pos) * (1 - Math.exp(-dt * 8));
  place(pos); drawAir(calm.matches ? 4000 : now, calm.matches ? 0 : dt);
  tree1.draw(cam, now, dt, 1 - smooth(blocks.length - 1.9, blocks.length - 1.5, pos), calm.matches);
  if (!once && running) requestAnimationFrame(tick);
}
new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was) requestAnimationFrame(tick); }, { rootMargin: "10%" }).observe(stage);
const topBar = () => $("#top").classList.toggle("solid", story.getBoundingClientRect().bottom < H - 24);
addEventListener("scroll", topBar, { passive: true });

/* ---------- "Scroll to See More" ---------- */
// fades in after 3 seconds of no scrolling at the top, and leaves as soon as you scroll
let waiting;
function waitForScroll() {
  clearTimeout(waiting); $("#scroll-more").classList.remove("show");
  if (target() < .3) waiting = setTimeout(() => $("#scroll-more").classList.add("show"), 3000);
}
addEventListener("scroll", waitForScroll, { passive: true });

/* ---------- Playing with the tree ---------- */
let endRunning = false, endLast = 0;
function endTick(now) { tree2.draw(tree2.cam, now, Math.min(.05, (now - endLast) / 1000), 1, calm.matches); endLast = now; if (endRunning) requestAnimationFrame(endTick); }
new IntersectionObserver(([e]) => { const was = endRunning; endRunning = e.isIntersecting; if (endRunning && !was) { endLast = performance.now(); requestAnimationFrame(endTick); } }).observe($("#contact"));
for (const [area, tree] of [[stage, tree1], [$("#contact"), tree2]]) {
  const at = e => { const r = area.getBoundingClientRect(); return [(e.clientX - r.left) * D, (e.clientY - r.top) * D]; };
  const free = e => !e.target.closest("a,button") && !calm.matches && !(tree === tree1 && pos > blocks.length - 2);
  area.addEventListener("pointermove", e => { const p = at(e), on = free(e) && tree.over(...p); area.style.cursor = on ? "grab" : ""; if (on) tree.brush(...p, e.timeStamp); else tree.mouse = null; }, { passive: true });
  area.addEventListener("click", e => { const p = at(e); if (free(e) && tree.over(...p)) tree.shake(...p); });
}

/* ---------- Season and time ---------- */
const sw = $("#sky-switch button");
function refresh(force) {
  const n = Sky.look(); $("#clock").textContent = Sky.clock() + " in Houston"; sw.setAttribute("aria-checked", Sky.synced);
  if (!force && n.season === look.season && n.time === look.time) return;
  look = n; document.documentElement.dataset.time = look.time; document.documentElement.dataset.season = look.season;
  paintArt(); makeBits(); drawEnd(); dirty = true; tick(performance.now(), true);
}
sw.addEventListener("click", () => { Sky.synced = !Sky.synced; refresh(); });
window.refreshSky = refresh; window.refreshLayout = resize;
setInterval(refresh, 15000); document.addEventListener("visibilitychange", () => document.hidden || refresh());

let rt, lastW = 0;
addEventListener("resize", () => { if (innerWidth === lastW && narrow) return; lastW = innerWidth; clearTimeout(rt); rt = setTimeout(resize, 80); });
lastW = innerWidth; document.documentElement.dataset.season = look.season; resize(); refresh(); waitForScroll(); document.fonts.ready.then(resize);
Data.update(content, d => { render(d); resize(); });
}
