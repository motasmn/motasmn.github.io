"use strict";
const A = "assets/";
const T = {
  ar: {
    title: "معتصم النمراوي | Portfolio", name: "معتصم", word: "معتصم", enter: "لفّ العجلة", navWork: "أعمالي", navShop: "المتجر", navAbout: "نبذة", navContact: "تواصل", lang: "EN",
    say: "بحوّل فكرتك لصورة بتعلق بالذاكرة", talk: "احكي معي", play: "شغّل الفيديو", see: "شوف الهوية",
    strip: ["مونتاج", "موشن جرافيك", "جرافيك ديزاين", "هوية بصرية", "ريلز", "تصوير"],
    vids: "مونتاج وموشن", ids: "هويات كاملة", design: "جرافيك ديزاين", more: "كل التصاميم", moreV: "كل الفيديوهات", less: "أقل", stVid: "فيديو مونتاج وموشن", stGfx: "تصميم وهوية", one: "جرافيك ديزاين، إعلان منتج", view: "شوف التصميم",
    about: "نبذة", bio: "معتصم النمراوي، صانع محتوى بصري من الأردن (تصوير، مونتاج، وموشن جرافيك). أصنع فيديوهات وتصاميم تجمع بين الدقة الفنية والهوية البصرية المؤثرة لتقديم رسالتك بأفضل صورة.",
    skills: ["تصوير", "مونتاج", "موشن جرافيك", "جرافيك ديزاين", "هوية بصرية"],
    shop: "قوالب منيو جاهزة للمطاعم والكافيهات", how: "عربي من الأساس، دفع بالبطاقة والتحميل فوري، ودعم بالعربي", peek: "صور القالب", next: "التالي", prev: "السابق", buy: "شراء", soon: "قريباً",
    ask: "عندك مشروع؟ خلينا نحكي", lead: "بردّ عليك بأسرع وقت، واتساب أو إيميل، اللي بريحك", wa: "واتساب", mail: "إيميل", waMsg: "مرحبا معتصم، شفت موقعك وحابب أحكي معك عن مشروع",
    again: "ارجع لفوق", still: "وقّف الحركة", go: "شغّل الحركة", full: "معتصم النمراوي", close: "إغلاق", snd: "أصوات الموقع",
  },
  en: {
    title: "Moatasem Al-Namrawi | Portfolio", name: "Moatasem", word: "Moatasem", enter: "Spin the wheel", navWork: "Work", navShop: "Shop", navAbout: "About", navContact: "Contact", lang: "عربي",
    say: "Turning your idea into visuals people remember", talk: "Let's talk", play: "Play video", see: "See identity",
    strip: ["Video editing", "Motion graphics", "Graphic design", "Visual identity", "Reels", "Videography"],
    vids: "Editing and motion", ids: "Full identities", design: "Graphic design", more: "All designs", moreV: "All videos", less: "Fewer", stVid: "edited and motion videos", stGfx: "designs and identities", one: "Graphic design, product ad", view: "View design",
    about: "About", bio: "Moatasem Al-Namrawi, a visual content creator based in Jordan (videography, video editing and motion graphics). I craft videos and designs that blend technical precision with compelling visual storytelling.",
    skills: ["Videography", "Video editing", "Motion graphics", "Graphic design", "Visual identity"],
    shop: "Ready menu templates for restaurants and cafés", how: "Made for Arabic, pay by card and download instantly, support in Arabic", peek: "Preview", next: "Next", prev: "Previous", buy: "Buy", soon: "Coming soon",
    ask: "Got a project? Let's talk", lead: "I reply fast, WhatsApp or email, whichever suits you", wa: "WhatsApp", mail: "Email", waMsg: "Hi Moatasem, I saw your portfolio and I'd like to talk about a project",
    again: "Back to top", still: "Pause motion", go: "Play motion", full: "Moatasem Al-Namrawi", close: "Close", snd: "Site sounds",
  },
};
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/* أرقام غربية وفواصل عربية بكل الموقع */
const tidy = (s) => esc(String(s ?? "").replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/ [•—] /g, lang === "ar" ? "، " : ", "));
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* خاص */ } } };
let lang = store.get("lang") === "en" ? "en" : "ar";
let still = store.get("still") === "1";

const vid = (thumb) => VIDEOS.find((v) => v.thumb === thumb);
const brands = FEATURED.filter((f) => f.kind === "brand");
const brand = (key) => brands.find((b) => b.gallery.includes(key));

/* الحلقة: العمل + لون الشاشة معه */
const INK = "#101114", CREAM = "#EDE8DF", AMBER = "#F2A541", CORAL = "#E8836B", BRICK = "#A63F2B", ICE = "#9DB0E0", SAND = "#F6D08F";
const RING = [
  { v: "v8", bg: AMBER, fg: INK }, { b: "darza-cover", bg: CREAM, fg: INK }, { v: "v12", bg: CORAL, fg: INK },
  { b: "glass-6", bg: INK, fg: AMBER }, { v: "v11", bg: ICE, fg: INK }, { b: "shahiq-cover", bg: SAND, fg: INK },
].map((r) => ({ ...r, w: r.v ? vid(r.v) : r.b ? brand(r.b) : GRAPHIC.find((g) => g.id === r.g), img: r.v ? `${A}video/${r.v}.webp` : `${A}graphic/${r.b || r.g}.webp` })).filter((r) => r.w);
const N = RING.length, STEP = 2 * Math.PI / N;
const BANDS = { "shahiq-1": ["#F2B441", "#1D1C1A"], "glass-1": ["#1F46F5", "#FFFFFF"], "darza-1": ["#B8975C", "#1B1612"], "madda-1": ["#4A0B1F", "#F1E6DA"], "rc-1": ["#F6EFE6", "#2A1A10"], "nabd-1": ["#0B192C", "#F8FAFC"] };
/* لقطات قصيرة موجودة بمجلد clips */
const CLIPS = ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8", "v9", "v10", "v11", "v12"];
const LOOSE = GRAPHIC.filter((g) => !g.gallery && !brand(g.id)), DESIGNS = [...LOOSE.filter((g) => !g.video), ...LOOSE.filter((g) => g.video)];

/* ---------- العارض ---------- */
const dlg = $("#dlg"), view = $("#view");
function open(html, label) { view.innerHTML = html; dlg.setAttribute("aria-label", label); dlg.showModal(); history.pushState({ dlg: 1 }, ""); }
const shut = () => { if (history.state?.dlg) history.back(); else dlg.close(); };
addEventListener("popstate", () => dlg.open && dlg.close());
dlg.addEventListener("cancel", (e) => { e.preventDefault(); shut(); });
dlg.addEventListener("close", () => { view.replaceChildren(); window.sfx?.("close"); kick(); });
dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target === view) shut(); });
$("#close").onclick = shut;
const openVideo = (v) => /^[\w-]{11}$/.test(v.id) && (track("video"), open(`<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="${tidy(v[lang])}"></iframe>`, v[lang]));
const step = (d, t) => `<button class="step" type="button" data-d="${d}" aria-label="${t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>`;
const openImages = (ids, name, join) => open(`<div class="reel${join ? ` join ${join}` : ""}" tabindex="0">${ids.map((g) => `<img src="${A}graphic/${g}.webp" alt="${tidy(name)}">`).join("")}</div>${ids.length > 1 ? step(-1, T[lang].prev) + step(1, T[lang].next) : ""}`, name);
view.addEventListener("click", (e) => { const b = e.target.closest(".step"); if (!b) return; const r = $(".reel"); r.scrollBy({ left: b.dataset.d * innerWidth * .6 * (getComputedStyle(r).direction === "rtl" ? -1 : 1), behavior: "smooth" }); });
const openWork = (w) => w.gallery ? openImages(w.gallery, w[lang], w.join) : w.thumb ? openVideo(w) : openImages([w.id], w[lang]);

/* ---------- المحتوى ---------- */
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l12-7.5z"/></svg>';
const ICONS = [
  '<rect x="6" y="14" width="36" height="24" rx="4"/><path d="M17 14l3-5h8l3 5"/><circle class="k-lens" cx="24" cy="26" r="7"/><circle class="f k-flash" cx="36" cy="20" r="2"/>',
  '<rect class="k-a" x="6" y="18" width="17" height="14" rx="3"/><rect class="k-b" x="25" y="18" width="17" height="14" rx="3"/><path class="k-head" d="M24 10v30"/>',
  '<path id="ease" d="M7 38C24 38 22 10 41 10"/><path d="M7 38h12M41 10H29" stroke-opacity=".5"/><circle class="f" r="3.5"><animateMotion dur="2.8s" repeatCount="indefinite" calcMode="spline" keyPoints="0;1;1;0;0" keyTimes="0;.4;.5;.9;1" keySplines=".5 0 .2 1;0 0 1 1;.5 0 .2 1;0 0 1 1" path="M7 38C24 38 22 10 41 10"/></circle>',
  '<path d="M8 34C14 16 34 16 40 34"/><rect x="5" y="31" width="6" height="6"/><rect x="37" y="31" width="6" height="6"/><g class="k-pen"><path d="M10 20.5h28"/><circle class="f" cx="10" cy="20.5" r="2.5"/><circle class="f" cx="38" cy="20.5" r="2.5"/></g>',
  '<circle cx="24" cy="24" r="17"/><rect class="k-sq" x="15" y="15" width="18" height="18"/><circle class="f" cx="24" cy="24" r="3.5"/>',
];
let all = false, allV = false;
function render() {
  const t = T[lang], h = document.documentElement;
  h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr"; document.title = t.title;
  $$("[data-t]").forEach((e) => { e.textContent = t[e.dataset.t]; });
  /* الاسم بالعربي نصّين وبينهم كشيدة بتنشدّ مع العجلة */
  word.setAttribute("aria-label", t.word);
  if (lang === "ar") word.innerHTML = '<span aria-hidden="true"><b>معتـ</b><i>ـ</i><b>ـصم</b></span>';
  $("#lang").textContent = t.lang; $("#lang").lang = lang === "ar" ? "en" : "ar"; $("#snd").setAttribute("aria-label", t.snd);
  $$(".wa").forEach((a) => { a.href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t.waMsg)}`; });
  $("#mail").href = `mailto:${CONTACT.email}`; $("#behance").href = BEHANCE;

  $("#vids").innerHTML = VIDEOS.map((v, i) => `<button class="vid tip" type="button" data-i="${i}"><span class="shot"><img src="${A}video/${v.thumb}.webp" alt="" loading="lazy">${CLIPS.includes(v.thumb) ? `<video src="clips/${v.thumb}.mp4" muted loop playsinline preload="none"></video>` : ""}${PLAY}</span><b>${tidy(v[lang])}</b><small>${tidy(lang === "ar" ? v.roleAr : v.roleEn)}</small></button>`).join("");
  $("#bands").innerHTML = Object.keys(BANDS).map((k) => { const b = brand(k); return b ? `<article class="band" data-k="${k}"><div class="txt"><h3>${tidy(b[lang])}</h3><p>${tidy(lang === "ar" ? b.roleAr : b.roleEn)}</p><button class="btn" type="button">${t.see}</button></div><div class="fan${b.join ? ` join ${b.join}` : ""}">${b.gallery.filter((g) => !/logo|cover/.test(g)).slice(0, 3).map((g) => `<img src="${A}graphic/${g}.webp" alt="" loading="lazy">`).join("")}</div></article>` : ""; }).join("");
  $$(".band").forEach((el) => { const [b, f] = BANDS[el.dataset.k]; el.style.setProperty("--b", b); el.style.setProperty("--f", f); });
  $("#stats").innerHTML = [[VIDEOS.length, t.stVid], [GRAPHIC.length, t.stGfx]].map(([n, l]) => `<li><b>${n}</b> ${l}</li>`).join("");
  $("#year").textContent = `© ${new Date().getFullYear()} ${t.full}`;
  $("#skills").innerHTML = t.skills.map((s, i) => `<li><svg viewBox="0 0 48 48" aria-hidden="true">${ICONS[i]}</svg>${s}</li>`).join("");
  $("#items").innerHTML = TEMPLATES.map((p) => `<div class="item"><button class="peek" type="button" data-id="${esc(p.id)}" aria-label="${t.peek}: ${tidy(p[lang])}"><img src="${A}graphic/${esc(p.id)}.webp" alt="" loading="lazy"></button><div><b>${tidy(p[lang].split(" — ")[0])} <bdi dir="ltr">$${esc(p.price)}</bdi></b><span>${tidy(lang === "ar" ? p.descAr : p.descEn)}</span></div>${/^https:\/\//.test(p.buy) ? `<a class="btn solid" href="${esc(p.buy)}" target="_blank" rel="noopener">${t.buy}</a>` : `<span>${t.soon}</span>`}</div>`).join("");
  /* نفس الكلمات مكررة كفاية لأعرض شاشة */
  const row = t.strip.map((s) => `<span dir="auto">${s}</span>`), words = (lang === "ar" ? row.reverse() : row).join("");
  $("#strip div").innerHTML = words.repeat(6);
  tiles(); vids(); label(true); motion(); watch(); measure();
}
function tiles() {
  $("#tiles").innerHTML = DESIGNS.slice(0, all ? DESIGNS.length : 8).map((g, i) => `<button class="tile" type="button" data-i="${i}"><img src="${A}graphic/${g.id}.webp" alt="" loading="lazy"><b>${tidy(g[lang])}</b></button>`).join("");
  $("#more").textContent = T[lang][all ? "less" : "more"]; $("#more").setAttribute("aria-expanded", all);
}
/* التلفون بيعرض 6 فيديوهات أول، واللابتوب كلهم */
function vids() { $("#vids").classList.toggle("few", !allV); $("#moreV").textContent = T[lang][allV ? "less" : "moreV"]; $("#moreV").setAttribute("aria-expanded", allV); }
$("#moreV").onclick = () => { allV = !allV; vids(); };
$("#items").onclick = (e) => { const b = e.target.closest(".peek"); if (b) openWork(GRAPHIC.find((g) => g.id === b.dataset.id)); };
$("#more").onclick = () => { all = !all; tiles(); measure(); };
$("#lang").onclick = () => { lang = lang === "ar" ? "en" : "ar"; store.set("lang", lang); render(); };
$("#vids").onclick = (e) => { const b = e.target.closest(".vid"); if (b) openVideo(VIDEOS[b.dataset.i]); };
$("#tiles").onclick = (e) => { const b = e.target.closest(".tile"); if (b) openImages([DESIGNS[b.dataset.i].id], DESIGNS[b.dataset.i][lang]); };
$("#bands").onclick = (e) => { const b = e.target.closest(".btn, .fan"); if (b) openWork(brand(b.closest(".band").dataset.k)); };

/* ---------- الحلقة ثلاثية الأبعاد ---------- */
const word = $(".word"), ring = $("#ring"), hero = $("#top"), bar = $("#bar");
const cards = RING.map((r, i) => {
  const d = document.createElement("div"), im = new Image();
  im.src = r.img; im.alt = ""; im.draggable = false; d.append(im);
  d.style.setProperty("--back", [AMBER, CORAL, SAND, BRICK][i % 4]); ring.append(d);
  return d;
});
let pos = -1.5, target = 0, front = -1, R = 300, tilt = 40, cy = 400, lastStep = performance.now(), held = null, mine = false, was = pos, pull = 0, room = 0;
const mod = (n) => ((n % N) + N) % N;
function label(force) {
  const f = mod(Math.round(pos)); if (f === front && !force) return;
  /* أوضح لما الزائر يلفّها بإيده، وهمس لما تلف لحالها */
  if (!force && scrollY < H * .6) window.sfx?.("ring", f, mine ? .09 : .03);
  front = f; const r = RING[f], t = T[lang];
  for (const el of [hero, bar]) { el.style.setProperty("--fg", r.fg); }
  hero.style.setProperty("--field", r.bg);
  document.querySelector('meta[name="theme-color"]').content = bar.classList.contains("past") ? INK : r.bg;
  $("#nowT").innerHTML = tidy(r.w[lang]); $("#nowR").innerHTML = tidy((lang === "ar" ? r.w.roleAr : r.w.roleEn) || t.one);
  $("#nowGo").textContent = r.w.gallery ? t.see : r.w.thumb ? t.play : t.view;
  const c = $(".now"); c.classList.remove("swap"); void c.offsetWidth; c.classList.add("swap");
}
$("#nowGo").onclick = () => openWork(RING[front].w);
/* التلفون ما بيسمح بالصوت قبل أول كبسة، والسحب ما بينحسب. فأول كبسة هي اللي بتلف العجلة، ومعها الصوت من البداية */
const first = $("#enter"); let wait = matchMedia("(pointer: coarse)").matches && store.get("quiet") !== "1";
if (wait) { pos = was = 0; first.hidden = false; hero.classList.add("wait"); }
addEventListener("click", () => {
  if (!wait) return;
  wait = false; first.hidden = true; hero.classList.remove("wait");
  mine = true; target += lang === "ar" ? -2 : 2; lastStep = performance.now();
});
ring.addEventListener("pointerdown", (e) => { if (e.button) return; mine = true; held = { x: e.clientX, x0: e.clientX, v: 0 }; ring.classList.add("held"); });
addEventListener("pointermove", (e) => {
  if (!held) return;
  const d = (e.clientX - held.x) / R / STEP; held.x = e.clientX; held.v = held.v * .6 + d * .4; pos -= d; target = pos;
});
function drop(e) {
  if (!held) return;
  const moved = Math.abs(held.x - held.x0) > 6;
  if (e.type === "pointerup" && !moved) {
    const i = cards.indexOf(document.elementsFromPoint(e.clientX, e.clientY).find((x) => cards.includes(x)));
    if (i >= 0) { let d = mod(i - Math.round(pos)); if (d > N / 2) d -= N; target = Math.round(pos) + d; if (!d) openWork(RING[i].w); }
  } else target = Math.round(pos - held.v * 6);
  held = null; ring.classList.remove("held"); lastStep = performance.now();
}
addEventListener("pointerup", drop); addEventListener("pointercancel", drop);

function drawRing(now, k) {
  if (!held) {
    if (!still && !wait && now - lastStep > 4200) { target += lang === "ar" ? -1 : 1; lastStep = now; mine = false; }
    pos += (target - pos) * (1 - Math.pow(.92, k));
  }
  label(); window.wheel?.(pos, k, 1 - scrollY / (H * .6));
  pull += ((still ? 0 : Math.min(1, Math.abs(pos - was) / k * 14)) - pull) * (1 - Math.pow(.9, k)); was = pos;
  word.style.setProperty("--k", (room * (.25 + .75 * pull)).toFixed(3));
  const p = pos + (still || held ? 0 : Math.sin(now / 1500) * .06);
  for (let i = 0; i < N; i++) {
    const a = (i - p) * STEP, c = Math.cos(a), s = Math.sin(a), el = cards[i];
    /* الوجه يختفي لما البطاقة تلف؛ المنظور بيبدّل عند ميل بسيط قبل الربع */
    el.style.transform = `translate(-50%,-50%) perspective(1100px) translate3d(${(s * R).toFixed(1)}px,${(c * tilt).toFixed(1)}px,${((c - 1) * R).toFixed(1)}px) rotateY(${a.toFixed(4)}rad)`;
    el.style.zIndex = c > 0 ? 400 + Math.round(c * 99) : 100 + Math.round((c + 1) * 99);
    el.classList.toggle("back", c - R / (1100 + R) < 0);
  }
}

/* ---------- الطريق والنقطة ---------- */
const main = $("#main"), path = $("#road path"), dot = $("#dot"), strip = $("#strip div");
let road = [], roadY = 0, half = 1, stripX = 0, bandEls = [], W = innerWidth, H = innerHeight, barH = 56;
function measure() {
  W = document.documentElement.clientWidth; H = hero.clientHeight; barH = bar.offsetHeight;
  const wide = W >= 900, w = Math.min(H * (wide ? .26 : .22), W * .52);
  R = wide ? Math.min(W * .34, 600) : W * .6; tilt = H * (wide ? .06 : .04); cy = H * (wide ? .55 : .505);
  /* قد إيش بتقدر الكشيدة تنشدّ (em) قبل ما يوصل الاسم لحافة الشاشة؛ 4.19 = عرض النصّين */
  room = Math.max(0, Math.min(2.4, (W - 40) / parseFloat(getComputedStyle(word).fontSize) - 4.19));
  cards.forEach((c, i) => { c.style.width = w + "px"; c.style.height = w * (RING[i].v ? 16 / 9 : 5 / 4) + "px"; c.style.top = cy + "px"; });
  half = strip.scrollWidth / 6;
  bandEls = $$(".band").map((b) => ({ b, imgs: [...b.querySelectorAll(".fan.join, .fan:not(.join) img")] }));
  const m = wide ? 32 : 10, rtl = lang === "ar", tall = main.offsetHeight, g = wide ? 64 : 40;
  let side = rtl; const x = () => (side ? W - m : m);
  let d = `M${x()} 0`;
  $$(".stop").slice(1).forEach((s) => { const y = s.offsetTop, a = x(); side = !side; d += `L${a} ${y - g}C${a} ${y + g * .4} ${x()} ${y - g * .4} ${x()} ${y + g}`; });
  path.setAttribute("d", d + `L${x()} ${tall}`);
  /* جدول نقاط جاهز بدل قراءة المسار كل فريم */
  const L = path.getTotalLength(), n = Math.ceil(L / 12);
  road = Array.from({ length: n + 1 }, (_, i) => { const q = path.getPointAtLength(L * i / n); return [q.x, q.y]; });
}
let idx = 0;
function drawRoad(k) {
  const y = scrollY + innerHeight * .5 - main.offsetTop;
  let lo = 0, hi = road.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (road[m][1] < y) lo = m + 1; else hi = m; }
  idx += (lo - idx) * (1 - Math.pow(.86, k));
  const q = road[Math.min(road.length - 1, Math.round(idx))]; if (q) dot.style.transform = `translate(${q[0]}px,${q[1]}px)`;
}
function drawBands() {
  const flip = lang === "ar" ? 1 : -1;
  for (const { b, imgs } of bandEls) {
    const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue;
    const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    const mid = imgs.length >> 1;
    imgs.forEach((im, i) => { im.style.transform = `perspective(1000px) translate3d(0,${((i - mid) * p * 60).toFixed(1)}px,0) rotateY(${(flip * (p * 46 + (i - mid) * 8)).toFixed(2)}deg)`; });
  }
}

/* ---------- حلقة رسم وحدة لكل الحركة ---------- */
let last = 0, raf = 0;
function frame(now) {
  raf = 0; if (document.hidden || dlg.open) return;
  raf = requestAnimationFrame(frame); /* أول شي، عشان أي خطأ تحت ما يوقّف الحركة */
  const dt = Math.min(50, now - last || 16), k = dt / 16.7; last = now;
  const past = scrollY > H - barH;
  if (past !== bar.classList.contains("past")) { bar.classList.toggle("past", past); label(true); }
  if (scrollY < H) drawRing(now, k); else lastStep = now;
  if (!still) { stripX = (stripX + dt * .055) % half; strip.style.transform = `translate3d(${lang === "ar" ? stripX - half : -stripX}px,0,0)`; }
  drawRoad(k); drawBands();
}
/* الآيفون أحياناً بيرمي الفريم المحجوز لما الصفحة تروح للخلفية، فبنحجز من جديد دايماً */
function kick() { cancelAnimationFrame(raf); last = 0; lastStep = performance.now(); raf = requestAnimationFrame(frame); }
document.addEventListener("visibilitychange", kick); addEventListener("pageshow", kick);
/* إذا وقفت الرسمة لأي سبب، أول لمسة أو سحبة بترجّعها، ومعها اللقطات اللي الآيفون منع تشغيلها */
for (const e of ["touchend", "pointerdown", "scroll"]) addEventListener(e, () => { if (performance.now() - last > 1000) kick(); }, { passive: true });
addEventListener("click", () => { if (!still) $$(".shot video").forEach((v) => v.dataset.seen && v.paused && v.play().catch(() => {})); });

function motion() {
  document.body.classList.toggle("still", still);
  $("#still").textContent = T[lang][still ? "go" : "still"]; $("#still").setAttribute("aria-pressed", still);
  $$(".skills svg").forEach((s) => (still ? s.pauseAnimations() : s.unpauseAnimations()));
  $$(".shot video").forEach((v) => (still ? v.pause() : v.dataset.seen && v.play().catch(() => {})));
}
$("#still").onclick = () => { still = !still; store.set("still", still ? "1" : "0"); motion(); };

/* دخول البطاقات، وتشغيل اللقطات وهي ظاهرة بس */
const enter = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); enter.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
const clips = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: on }) => {
  if (on) { v.dataset.seen = "1"; if (!still) v.play().catch(() => {}); } else { delete v.dataset.seen; v.pause(); }
}), { threshold: .4 });
function watch() {
  enter.disconnect(); clips.disconnect();
  $$(".tip").forEach((e) => enter.observe(e));
  $$(".shot video").forEach((v) => { v.muted = true; v.addEventListener("playing", () => v.classList.add("on"), { once: true }); clips.observe(v); });
}

render();
new ResizeObserver(measure).observe(main);
addEventListener("resize", measure);
document.fonts.ready.then(measure);
kick();

/* عدّاد الزيارات (hits.sh بدون حساب): على الموقع المنشور بس */
function track(k) {
  if (location.hostname !== "motasmn.github.io") return;
  const i = new Image(); i.referrerPolicy = "no-referrer";
  i.src = "https://hits.sh/motasmn.github.io" + (k ? "/" + k : "") + ".svg";
}
track("");
document.addEventListener("click", (e) => {
  const a = e.target.closest("a"); if (!a) return;
  if (a.matches(".wa")) track("whatsapp");
  else if (a.closest("#items")) track("buy");
  else if (a.id === "mail") track("email");
  else if (a.id === "behance") track("behance");
});
