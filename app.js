const T = {
  ar: {
    logo: 'معتصم<span>.</span>', navWork: "أعمالي", navAbout: "نبذة", navContact: "تواصل",
    heroEyebrow: "مونتاج • موشن جرافيك • جرافيك ديزاين",
    heroTitle: "بحوّل فكرتك لصورة <em>بتعلق بالذاكرة</em>",
    heroLead: "معتصم النمراوي — صانع محتوى بصري من الأردن.",
    heroBtnWork: "شوف أعمالي", heroBtnTalk: "احكي معي",
    workTitle: "أعمالي", tabVideo: "مونتاج وموشن", tabGraphic: "جرافيك ديزاين",
    fAll: "الكل", fEdit: "مونتاج", fMotion: "موشن",
    behanceAll: "كل الأعمال على Behance ↗",
    aboutTitle: "نبذة",
    bio: "معتصم النمراوي — صانع محتوى بصري (تصوير، مونتاج، وموشن جرافيك). أصنع فيديوهات وتصاميم تجمع بين الدقة الفنية والهوية البصرية المؤثرة لتقديم رسالتك بأفضل صورة.",
    s1: "تصوير", s2: "مونتاج", s3: "موشن جرافيك", s4: "جرافيك ديزاين", s5: "هوية بصرية",
    contactTitle: "عندك مشروع؟ <em>خلينا نحكي.</em>",
    contactLead: "بردّ عليك بأسرع وقت — واتساب أو إيميل، اللي بريحك.",
    btnWa: "واتساب", btnMail: "إيميل", footName: "معتصم النمراوي",
    soon: "قريباً", mq: ["مونتاج", "موشن جرافيك", "جرافيك ديزاين", "هوية بصرية", "ريلز", "تصوير"], navTools: "المتجر", bHome: "الرئيسية", toolsTitle: "قوالب وأدوات جاهزة", toolsLead: "قوالب منيو عربية لأصحاب المطاعم والكافيهات، وأدوات صغيرة للمونتيرية.", toolsSoon: "أدوات دافنشي — قريباً", tplHow: "الدفع والتسليم بالترتيب على واتساب", perk1: "عربي من الأساس", perk2: "أسعار رمزية", perk3: "دعم بالعربي", pSoon: "قريباً", pNotify: "بلّغني لما تنزل", pBuy: "اشتري الآن", pOrder: "اشتري على واتساب", pNotifyMsg: "مرحبا معتصم، بدي تبلغني لما تنزل أداة", pOrderMsg: "مرحبا معتصم، بدي أشتري", slBadge: "الأبرز", slPlay: "شغّل الفيديو ▶", slView: "شوف التصميم ↗", slBrand: "شوف الهوية كاملة", brand: "هوية بصرية", stVid: "فيديو مونتاج وموشن", stGfx: "تصميم وهوية", stSeries: "سلسلة محتوى أصلية", scroll: "انزل", edit: "مونتاج", motion: "موشن",
    waMsg: "مرحبا معتصم، شفت موقعك وحابب أحكي معك عن مشروع",
    title: "معتصم النمراوي | Portfolio",
  },
  en: {
    logo: 'Moatasem<span>.</span>', navWork: "Work", navAbout: "About", navContact: "Contact",
    heroEyebrow: "Video Editing • Motion Graphics • Graphic Design",
    heroTitle: "Turning your idea into visuals <em>people remember</em>",
    heroLead: "Moatasem Al-Namrawi — Visual Content Creator based in Jordan.",
    heroBtnWork: "See my work", heroBtnTalk: "Let's talk",
    workTitle: "Selected Work", tabVideo: "Editing & Motion", tabGraphic: "Graphic Design",
    fAll: "All", fEdit: "Editing", fMotion: "Motion",
    behanceAll: "All projects on Behance ↗",
    aboutTitle: "About",
    bio: "Moatasem Al-Namrawi — Visual Content Creator (Videography, Video Editing & Motion Graphics). Crafting videos and designs that blend technical precision with compelling visual storytelling.",
    s1: "Videography", s2: "Video Editing", s3: "Motion Graphics", s4: "Graphic Design", s5: "Visual Identity",
    contactTitle: "Got a project? <em>Let's talk.</em>",
    contactLead: "I reply fast — WhatsApp or email, whichever suits you.",
    btnWa: "WhatsApp", btnMail: "Email", footName: "Moatasem Al-Namrawi",
    soon: "Coming soon", mq: ["Video Editing", "Motion Graphics", "Graphic Design", "Visual Identity", "Reels", "Videography"], navTools: "Shop", bHome: "Home", toolsTitle: "Ready templates and tools", toolsLead: "Arabic menu templates for restaurants and cafés, plus small tools for editors.", toolsSoon: "DaVinci tools — coming soon", tplHow: "Payment and delivery arranged on WhatsApp", perk1: "Made for Arabic", perk2: "Fair prices", perk3: "Support in Arabic", pSoon: "Coming soon", pNotify: "Notify me", pBuy: "Buy now", pOrder: "Buy on WhatsApp", pNotifyMsg: "Hi Moatasem, let me know when this tool is out:", pOrderMsg: "Hi Moatasem, I want to buy", slBadge: "Featured", slPlay: "Play video ▶", slView: "View design ↗", slBrand: "View full identity", brand: "Brand Identity", stVid: "edited & motion videos", stGfx: "designs & identities", stSeries: "original content series", scroll: "Scroll", edit: "Editing", motion: "Motion",
    waMsg: "Hi Moatasem, I saw your portfolio and I'd like to talk about a project",
    title: "Moatasem Al-Namrawi | Portfolio",
  },
};

let lang = localStorage.getItem("lang");
if (lang !== "ar" && lang !== "en") lang = "ar";
const esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const okId = (x) => /^[\w-]{6,20}$/.test(x || "");
let filter = "all";
let statsDone = false;

const $ = (s) => document.querySelector(s);
const PLAY = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></svg>';

function renderVideos() {
  const t = T[lang];
  const list = VIDEOS.filter((v) => filter === "all" || v.type === filter);
  $("#videos").innerHTML = list.map((v) => {
    const tall = v.shape === "tall" ? " tall" : "";
    const role = lang === "ar" ? v.roleAr : v.roleEn;
    const meta = `<div class="meta"><div><h3>${esc(v[lang])}</h3>${role ? `<p class="role">${esc(role)}</p>` : ""}</div><span class="tag">${t[v.type]}</span></div>`;
    if (!okId(v.id)) return `<article class="card soon${tall}"><div class="thumb">${t.soon}</div>${meta}</article>`;
    return `<article class="card${tall}">
      <button class="thumb" data-id="${esc(v.id)}" data-shape="${v.shape}" aria-label="${esc(v[lang])}">
        <img src="${v.thumb ? `assets/video/${esc(v.thumb)}.webp` : `https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg`}" alt="" loading="lazy">
        <span class="play">${PLAY}</span>
      </button>${meta}</article>`;
  }).join("");
}

let slideIdx = 0;
function renderSlider() {
  const t = T[lang];
  const items = FEATURED.map((x) => {
    if (x.kind === "video") {
      const v = VIDEOS.find((v) => v.id === x.ref && okId(v.id)); if (!v) return null;
      const img = v.thumb ? `assets/video/${esc(v.thumb)}.webp` : `https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg`;
      const title = x[lang] || v[lang];
      return { img, shape: v.shape, title, kicker: t[v.type], role: lang === "ar" ? v.roleAr : v.roleEn,
        media: `<button class="thumb" data-id="${esc(v.id)}" data-shape="${esc(v.shape)}" aria-label="${esc(title)}"><img src="${img}" alt=""><span class="play">${PLAY}</span></button>`,
        cta: `<button class="btn primary thumb-cta" data-id="${esc(v.id)}" data-shape="${esc(v.shape)}">${t.slPlay}</button>` };
    }
    if (x.kind === "brand") {
      const gal = (x.gallery || []).filter((id) => GRAPHIC.some((g) => g.id === id)); if (!gal.length) return null;
      const img = `assets/graphic/${esc(x.cover || gal[0])}.webp`;
      const title = x[lang] || "";
      const stack = gal.slice(1, 3).map((id, k) => `<img class="st st${k + 1}" src="assets/graphic/${esc(id)}.webp" alt="">`).join("");
      return { img, shape: "brand", title, kicker: t.brand, role: lang === "ar" ? x.roleAr : x.roleEn,
        media: `<button class="brand-stack" data-gal="${esc(gal.join(","))}" aria-label="${esc(title)}">${stack}<img class="st st0" src="${img}" alt=""></button>`,
        cta: `<button class="btn primary gal-cta" data-gal="${esc(gal.join(","))}">${t.slBrand}</button>` };
    }
    const g = GRAPHIC.find((g) => g.id === x.ref); if (!g) return null;
    const url = `https://www.behance.net/gallery/${esc(g.id)}/${encodeURIComponent(g.slug)}`;
    const img = `assets/graphic/${esc(g.id)}.webp`;
    const title = x[lang] || g[lang];
    return { img, shape: "wide", title, kicker: t.tabGraphic, role: "",
      media: `<a href="${url}" target="_blank" rel="noopener" aria-label="${esc(title)}"><img src="${img}" alt="${esc(title)}"></a>`,
      cta: `<a class="btn primary" href="${url}" target="_blank" rel="noopener">${t.slView}</a>` };
  }).filter(Boolean);
  $("#slides").innerHTML = items.map((it, i) => `
    <article class="slide${i === slideIdx ? " on" : ""}" aria-roledescription="slide" aria-label="${i + 1} / ${items.length}"${i === slideIdx ? "" : " inert"}>
      <img class="s-bg" src="${it.img}" alt="">
      <span class="s-num" aria-hidden="true">0${i + 1}<small>/0${items.length}</small></span>
      <div class="s-info">
        <span class="s-kicker">${t.slBadge} • ${esc(it.kicker)}</span>
        <h2>${esc(it.title)}</h2>
        ${it.role ? `<p class="role">${esc(it.role)}</p>` : ""}
        <div class="cta">${it.cta}</div>
      </div>
      <div class="s-media ${it.shape === "tall" ? "tall" : it.shape === "brand" ? "brand" : "wide"}">${it.media}</div>
    </article>`).join("");
  $("#sthumbs").innerHTML = items.map((it, i) => `
    <button role="tab" aria-selected="${i === slideIdx}" class="${i === slideIdx ? "on" : ""}" data-i="${i}" aria-label="${esc(it.title)}">
      <img src="${it.img}" alt=""><span class="bar"></span>
    </button>`).join("");
}
function goSlide(i) {
  const n = $("#slides").children.length; if (!n) return;
  slideIdx = (i + n) % n;
  [...$("#slides").children].forEach((el, k) => { el.classList.toggle("on", k === slideIdx); el.inert = k !== slideIdx; });
  [...$("#sthumbs").children].forEach((el, k) => { el.classList.toggle("on", k === slideIdx); el.setAttribute("aria-selected", k === slideIdx); });
}

const ICONS = {
  wave: '<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10M21 12h0"/>',
  beat: '<path d="M4 18V6M9 18v-5M14 18V9M19 18v-8"/><circle cx="4" cy="5" r="1.5"/><circle cx="14" cy="8" r="1.5"/>',
  box: '<path d="M3 8h18v11H3zM8 8V5h8v3M3 13h18"/>',
  frame: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M9 7h6M9 17h3"/>',
  subs: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 15h4M13 15h4M7 11h10"/>',
  guide: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
};
const buyOf = (p) => /^https:\/\//.test(p.buy || "")
  ? { href: p.buy, label: T[lang].pBuy }
  : { href: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`${T[lang].pOrderMsg} ${p[lang]} ($${p.price})`)}`, label: T[lang].pOrder };
const galleryOf = (id) => GRAPHIC.find((g) => g.id === id)?.gallery || [];
function renderTemplates() {
  $("#templates").innerHTML = TEMPLATES.map((p) => {
    const b = buyOf(p);
    return `<article class="product tpl">
      <button class="tpl-shot" data-gal="${esc(galleryOf(p.id).join(","))}" aria-label="${esc(p[lang])}"><img src="assets/graphic/${esc(p.id)}-c1.webp" alt="${esc(p[lang])}" width="296" height="415" loading="lazy"></button>
      <div class="tpl-body">
        <h3>${esc(p[lang])}</h3>
        <p class="p-desc">${esc(lang === "ar" ? p.descAr : p.descEn)}</p>
        <div class="swatches">${p.colors.map((c, i) => `<button class="${i ? "" : "on"}" data-src="assets/graphic/${esc(p.id)}-c${i + 1}.webp" aria-label="${lang === "ar" ? "لون" : "Colour"} ${i + 1}" aria-pressed="${!i}"></button>`).join("")}</div>
        <ul class="p-pts">${(lang === "ar" ? p.ptsAr : p.ptsEn).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="p-foot"><span class="p-price"><small>$</small>${Number(p.price)}</span>
          <a class="btn primary" href="${esc(b.href)}" target="_blank" rel="noopener">${b.label}</a></div>
        ${b.href === p.buy ? "" : `<p class="tpl-how">${T[lang].tplHow}</p>`}
      </div>
    </article>`;
  }).join("");
  [...$("#templates").children].forEach((el, k) => {
    el.style.setProperty("--tpl", TEMPLATES[k].colors[0]);
    el.querySelectorAll(".swatches button").forEach((s, i) => { s.style.background = TEMPLATES[k].colors[i]; });
  });
}

function renderProducts() {
  renderTemplates();
  const t = T[lang];
  $("#products").innerHTML = PRODUCTS.map((p) => {
    const name = p[lang], desc = lang === "ar" ? p.descAr : p.descEn, pts = (lang === "ar" ? p.ptsAr : p.ptsEn) || [];
    const badge = lang === "ar" ? p.badgeAr : p.badgeEn;
    const soon = p.status !== "available";
    let href, label;
    if (soon) { href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t.pNotifyMsg + " " + name)}`; label = t.pNotify; }
    else if (/^https:\/\//.test(p.buy || "")) { href = p.buy; label = t.pBuy; }
    else { href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t.pOrderMsg + " " + name)}`; label = t.pOrder; }
    return `<article class="product${badge ? " hot" : ""}">
      ${badge ? `<span class="p-badge">${esc(badge)}</span>` : ""}
      <div class="p-top"><span class="p-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[p.icon] || ICONS.box}</svg></span>
        ${soon ? `<span class="p-status">${t.pSoon}</span>` : ""}</div>
      <h3>${esc(name)}</h3>
      <p class="p-desc">${esc(desc)}</p>
      <ul class="p-pts">${pts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="p-foot"><span class="p-price"><small>$</small>${Number(p.price) || ""}</span>
        <a class="btn ${soon ? "ghost" : "primary"}" href="${esc(href)}" target="_blank" rel="noopener">${label}</a></div>
    </article>`;
  }).join("");
}

const galOf = (id) => GRAPHIC.find((x) => x.id === id || (x.gallery || []).includes(id));
const LOCAL_GAL = GRAPHIC.filter((g) => !g.gallery && !okId(g.video) && !/^\d+$/.test(g.id)).map((g) => g.id);
function renderGraphic() {
  $("#graphic").innerHTML = GRAPHIC.map((g) => {
    const tall = g.shape === "tall" ? " tall" : g.shape === "post" ? " post" : "";
    const inner = `<img src="assets/graphic/${esc(g.id)}.webp" alt="${esc(g[lang])}" loading="lazy" width="600" height="${g.shape === "tall" ? 1066 : g.shape === "post" ? 750 : 469}">
      <figcaption>${esc(g[lang])}</figcaption>${TEMPLATES.filter((p) => p.id === g.id).map((p) => `<span class="g-price">$${Number(p.price)}</span>`).join("")}`;
    if (okId(g.video)) return `<button class="g-card g-video${tall}" data-id="${esc(g.video)}" data-shape="tall" aria-label="${esc(g[lang])}">${inner}<span class="play">${PLAY}</span></button>`;
    if (/^\d+$/.test(g.id)) return `<a class="g-card${tall}" href="https://www.behance.net/gallery/${esc(g.id)}/${encodeURIComponent(g.slug)}" target="_blank" rel="noopener">${inner}</a>`;
    return `<button class="g-card g-img${tall}" data-gal="${esc((g.gallery || LOCAL_GAL).join(","))}" data-start="${esc(g.gallery ? g.gallery[0] : g.id)}" aria-label="${esc(g[lang])}">${inner}</button>`;
  }).join("");
  [...$("#graphic").children].forEach((el, i) => { if (/^#[0-9a-f]{3,8}$/i.test(GRAPHIC[i].bg || "")) el.style.background = GRAPHIC[i].bg; });
}

function applyLang() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t.title;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = t[el.dataset.i18n]; });
  $("#lang").textContent = lang === "ar" ? "EN" : "عربي";
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t.waMsg)}`;
  document.querySelectorAll(".wa-link").forEach((a) => (a.href = wa));
  document.querySelectorAll(".mail-link").forEach((a) => (a.href = `mailto:${CONTACT.email}`));
  document.querySelectorAll(".behance-link").forEach((a) => (a.href = BEHANCE));
  renderVideos();
  renderGraphic();
  renderSlider();
  renderProducts();
  const row = t.mq.map((x) => `<span>${esc(x)}</span><i>✦</i>`).join("");
  $("#mq").innerHTML = row + row + row + row;
  $("#stats").innerHTML = [[VIDEOS.filter((v) => okId(v.id)).length, t.stVid], [GRAPHIC.length, t.stGfx]]
    .map(([n, l]) => `<div class="stat"><b data-n="${n}">${statsDone ? n : 0}</b><span>+</span><p>${esc(l)}</p></div>`).join("");
}

$("#lang").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  localStorage.setItem("lang", lang);
  applyLang();
});

/* tabs */
document.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
  document.querySelectorAll(".panel").forEach((p) => {
    const on = p.id === "panel-" + b.dataset.tab;
    p.hidden = !on; p.classList.toggle("active", on);
  });
}));

/* filters */
$("#filters").addEventListener("click", (e) => {
  const c = e.target.closest(".chip"); if (!c) return;
  filter = c.dataset.filter;
  document.querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x === c));
  renderVideos();
});

/* video modal */
const modal = $("#modal"), frame = $("#frame"), box = $(".modal-box");
let lastFocus;
let curVid = -1;
function playVid(i) {
  const list = VIDEOS.filter((v) => okId(v.id)); if (!list.length) return;
  curVid = (i + list.length) % list.length; const v = list[curVid]; box.classList.remove("img");
  box.classList.toggle("tall", v.shape === "tall");
  frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="video"></iframe>`;
}
const openVideo = (e) => {
  if (openGal(e)) return;
  const b = e.target.closest("button.thumb, button.thumb-cta, button.g-video"); if (!b || !okId(b.dataset.id)) return;
  lastFocus = b; box.classList.remove("img");
  box.classList.toggle("tall", b.dataset.shape === "tall");
  frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="video"></iframe>`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  curVid = VIDEOS.filter((v) => okId(v.id)).findIndex((v) => v.id === b.dataset.id);
  $("#close").focus();
};
/* image lightbox (brand galleries + local designs) */
let gal = [], galIdx = 0;
function showImg(i) {
  if (!gal.length) return;
  galIdx = (i + gal.length) % gal.length;
  const g = galOf(gal[galIdx]);
  frame.innerHTML = `<figure class="lb"><img src="assets/graphic/${esc(gal[galIdx])}.webp" alt="${esc(g ? g[lang] : "")}"><figcaption>${esc(g ? g[lang] : "")}<span>${galIdx + 1} / ${gal.length}</span></figcaption></figure>`;
  const p = TEMPLATES.find((x) => galleryOf(x.id).includes(gal[galIdx]));
  if (p) { const b = buyOf(p); frame.querySelector(".lb").insertAdjacentHTML("beforeend", `<a class="btn primary lb-buy" href="${esc(b.href)}" target="_blank" rel="noopener">${b.label} — $${Number(p.price)}</a>`); }
  if (g && /^#[0-9a-f]{3,8}$/i.test(g.bg || "")) frame.querySelector(".lb img").style.background = g.bg;
}
const openGal = (e) => {
  const b = e.target.closest("[data-gal]"); if (!b) return false;
  gal = b.dataset.gal.split(",").filter(galOf); if (!gal.length) return false;
  lastFocus = b; box.classList.remove("tall"); box.classList.add("img");
  showImg(Math.max(0, gal.indexOf(b.dataset.start || gal[0])));
  modal.hidden = false; document.body.style.overflow = "hidden"; $("#close").focus();
  return true;
};
const step = (d) => box.classList.contains("img") ? showImg(galIdx + d) : playVid(curVid + d);
$("#mprev").addEventListener("click", () => step(lang === "ar" ? 1 : -1));
$("#mnext").addEventListener("click", () => step(lang === "ar" ? -1 : 1));
document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "ArrowLeft") $("#mprev").click();
  if (e.key === "ArrowRight") $("#mnext").click();
});
$("#videos").addEventListener("click", openVideo);
$("#slides").addEventListener("click", openVideo);
$("#graphic").addEventListener("click", openVideo);
$("#templates").addEventListener("click", (e) => {
  const s = e.target.closest(".swatches button");
  if (!s) return openGal(e);
  const card = s.closest(".tpl");
  card.querySelector(".tpl-shot img").src = s.dataset.src;
  card.style.setProperty("--tpl", s.style.backgroundColor);
  card.querySelectorAll(".swatches button").forEach((x) => { x.classList.toggle("on", x === s); x.setAttribute("aria-pressed", x === s); });
});

/* slider controls: thumbs, progress-driven autoplay, pause on hover/focus/hidden, swipe, arrows */
const slider = $("#slider");
$("#sthumbs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) goSlide(+b.dataset.i); });
$("#sthumbs").addEventListener("animationend", () => goSlide(slideIdx + 1));
const pause = (on) => slider.classList.toggle("paused", on);
slider.addEventListener("mouseenter", () => pause(true));
slider.addEventListener("mouseleave", () => pause(false));
slider.addEventListener("focusin", () => pause(true));
slider.addEventListener("focusout", () => pause(false));
document.addEventListener("visibilitychange", () => pause(document.hidden));
let sx = null;
slider.addEventListener("pointerdown", (e) => { sx = e.clientX; });
slider.addEventListener("pointerup", (e) => {
  if (sx === null) return; const dx = e.clientX - sx; sx = null;
  if (Math.abs(dx) > 45) goSlide(slideIdx + ((dx < 0) === (lang === "ar") ? -1 : 1));
});
slider.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") goSlide(slideIdx + (lang === "ar" ? 1 : -1));
  if (e.key === "ArrowRight") goSlide(slideIdx + (lang === "ar" ? -1 : 1));
});
function closeModal() {
  modal.hidden = true; frame.innerHTML = ""; box.classList.remove("img"); document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
$("#close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* reveal on scroll */
const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

$("#year").textContent = new Date().getFullYear();
applyLang();

/* ripple on click */
document.addEventListener("pointerdown", (e) => {
  const el = e.target.closest(".btn, .tab, .chip, .lang");
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = el.getBoundingClientRect(), s = document.createElement("span");
  s.className = "ripple";
  s.style.left = e.clientX - r.left + "px";
  s.style.top = e.clientY - r.top + "px";
  s.style.setProperty("--rs", (Math.max(r.width, r.height) / 10) * 2.4);
  el.appendChild(s);
  s.addEventListener("animationend", () => s.remove());
});

/* header: solid on scroll + active section in navs */
const hdr = document.querySelector(".top");
addEventListener("scroll", () => hdr.classList.toggle("scrolled", scrollY > 30), { passive: true });
const navLinks = [...document.querySelectorAll(".nav a, .bnav a")];
const secIO = new IntersectionObserver((es) => es.forEach((x) => {
  if (!x.isIntersecting) return;
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + x.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => secIO.observe(s));

/* image shimmer until loaded */
const markLoaded = (img) => img.closest(".thumb, .g-card")?.classList.add("loaded");
document.addEventListener("load", (e) => { if (e.target.tagName === "IMG") markLoaded(e.target); }, true);
setInterval(() => document.querySelectorAll(".thumb img, .g-card img").forEach((i) => i.complete && i.naturalWidth && markLoaded(i)), 1500);

/* card spotlight: soft light follows the pointer (desktop) */
document.addEventListener("pointermove", (e) => {
  const c = e.target.closest(".product, .card, .g-card"); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--mx", e.clientX - r.left + "px");
  c.style.setProperty("--my", e.clientY - r.top + "px");
}, { passive: true });

/* visit counter (hits.sh, no account): page view + key actions, live site only */
const track = (k) => {
  if (location.hostname !== "motasmn.github.io") return;
  const i = new Image(); i.referrerPolicy = "no-referrer";
  i.src = "https://hits.sh/motasmn.github.io" + (k ? "/" + k : "") + ".svg";
};
track("");
document.addEventListener("click", (e) => {
  const a = e.target.closest("a, button"); if (!a) return;
  if (a.matches(".wa-link") || (a.href || "").includes("wa.me/") && !a.closest(".product")) track("whatsapp");
  else if (a.closest(".product")) track(a.classList.contains("primary") ? "buy" : "notify");
  else if (a.matches(".mail-link")) track("email");
  else if (a.matches("button.thumb, button.thumb-cta, .g-video")) track("video");
  else if (a.matches(".g-card, .behance-link")) track("behance");
});


/* ================= premium motion layer ================= */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* scroll progress bar */
const prog = document.createElement("div"); prog.className = "progress"; prog.setAttribute("aria-hidden", "true");
document.body.appendChild(prog);
const setProg = () => { const h = document.documentElement.scrollHeight - innerHeight; prog.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
addEventListener("scroll", setProg, { passive: true }); setProg();

/* count-up stats */
const statIO = new IntersectionObserver((es) => es.forEach((x) => {
  if (!x.isIntersecting) return; statIO.disconnect(); statsDone = true;
  document.querySelectorAll(".stat b").forEach((b) => {
    const n = +b.dataset.n; if (calm) { b.textContent = n; return; }
    const t0 = performance.now(), d = 1400;
    const tick = (now) => { const p = Math.min(1, (now - t0) / d); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
}), { threshold: .6 });
statIO.observe($("#stats"));

/* staggered reveal for grid items (re-runs after filter / language change) */
const gridIO = new IntersectionObserver((es) => es.forEach((x) => {
  if (!x.isIntersecting) return; x.target.classList.add("in"); gridIO.unobserve(x.target);
}), { threshold: .12 });
const watchGrids = () => document.querySelectorAll("#videos > *, #graphic > *, #products > *").forEach((el, i) => {
  if (el.classList.contains("rise")) return;
  el.classList.add("rise"); el.style.transitionDelay = (i % 4) * 70 + "ms"; gridIO.observe(el);
});
new MutationObserver(watchGrids).observe($("main"), { childList: true, subtree: true });
watchGrids();

if (fine && !calm) {
  /* 3D tilt on featured media */
  $("#slides").addEventListener("pointermove", (e) => {
    const m = e.target.closest(".slide.on .s-media > *"); if (!m) return;
    const r = m.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    m.style.setProperty("--rx", (-py * 9).toFixed(2) + "deg"); m.style.setProperty("--ry", (px * 11).toFixed(2) + "deg");
    m.style.setProperty("--gx", (px + .5) * 100 + "%"); m.style.setProperty("--gy", (py + .5) * 100 + "%");
    m.classList.add("tilt");
  });
  $("#slides").addEventListener("pointerleave", () => document.querySelectorAll(".s-media > .tilt").forEach((m) => {
    m.classList.remove("tilt"); m.style.setProperty("--rx", "0deg"); m.style.setProperty("--ry", "0deg");
  }));

  /* magnetic primary buttons */
  document.addEventListener("pointermove", (e) => {
    const b = e.target.closest(".btn.primary, .wa-float");
    document.querySelectorAll(".mag").forEach((x) => { if (x !== b) { x.classList.remove("mag"); x.style.translate = ""; } });
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.classList.add("mag"); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .22}px ${(e.clientY - r.top - r.height / 2) * .3}px`;
  }, { passive: true });

  /* soft light that follows the cursor across the hero */
  const hero = $(".hero");
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--hx", e.clientX - r.left + "px"); hero.style.setProperty("--hy", e.clientY - r.top + "px");
    hero.classList.add("lit");
  }, { passive: true });
  hero.addEventListener("pointerleave", () => hero.classList.remove("lit"));
}
