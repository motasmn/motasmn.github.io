"use strict";
/* أصوات الموقع: نغمات خشبية ناعمة بتتولّد بالمتصفح، بدون ملفات. بتبدأ بعد أول لمسة لأن المتصفح بيمنع قبلها */
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16], hz = (i) => 330 * 2 ** (SCALE[((i % 8) + 8) % 8] / 12);
function synth(ac) {
  const out = ac.createGain(), soft = ac.createBiquadFilter(), room = ac.createConvolver(), wet = ac.createGain(), n = ac.sampleRate;
  const hall = ac.createBuffer(2, n * 1.1, n), hiss = ac.createBuffer(1, n * .5, n);
  for (const c of [0, 1]) {
    const d = hall.getChannelData(c); let s = 0;
    for (let i = 0; i < d.length; i++) { s += (Math.random() * 2 - 1 - s) * .3; d[i] = s * (1 - i / d.length) ** 3; }
  }
  const h = hiss.getChannelData(0); for (let i = 0; i < h.length; i++) h[i] = Math.random() * 2 - 1;
  room.buffer = hall; wet.gain.value = .3; out.gain.value = matchMedia("(pointer: coarse)").matches ? 1.3 : .7; /* سماعة التلفون أضعف */
  /* فلتر بيشيل الحدّة العالية اللي بتزعج، خصوصاً من سماعة التلفون */
  soft.type = "lowpass"; soft.frequency.value = 1500; soft.Q.value = .5; out.connect(soft); soft.connect(ac.destination); soft.connect(room).connect(wet).connect(ac.destination);
  const env = (t, v, up, down) => {
    const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + up);
    g.gain.exponentialRampToValueAtTime(.0001, t + up + down); g.connect(out); return g;
  };
  const sine = (f, t, v, down) => { const o = ac.createOscillator(); o.frequency.value = f; o.connect(env(t, v, .014, down)); o.start(t); o.stop(t + down + .02); };
  const air = (t, v, up, down, from, to) => {
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(); s.buffer = hiss; b.type = "bandpass"; b.Q.value = 1.2;
    b.frequency.setValueAtTime(from, t); b.frequency.exponentialRampToValueAtTime(to, t + up + down);
    s.connect(b).connect(env(t, v, up, down)); s.start(t); s.stop(t + up + down + .02);
  };
  /* نغمة خشب: الأساس + رنة عالية قصيرة + لمسة */
  const note = (i, v, late = 0) => { const t = ac.currentTime + .005 + late, f = hz(i); sine(f, t, v, .5); sine(f * 2, t, v * .1, .12); air(t, v * .12, .002, .02, 2400, 1600); };
  /* العجلة: هواء مستمر بيعلى مع سرعتها ومن جهة لفّتها، وبيسكت لحاله إذا وقفت الرسمة */
  const wind = ac.createBufferSource(), band = ac.createBiquadFilter(), gust = ac.createGain(), side = ac.createStereoPanner();
  wind.buffer = hiss; wind.loop = true; band.type = "bandpass"; band.Q.value = .8; band.frequency.value = 300; gust.gain.value = 0;
  wind.connect(band).connect(gust).connect(side).connect(out); wind.start();
  return {
    spin: (speed, dir, near) => {
      const t = ac.currentTime, s = Math.min(1, speed / 5), g = gust.gain;
      g.cancelScheduledValues(t); g.setTargetAtTime(s * .05 * near, t, .05); g.setTargetAtTime(0, t + .12, .08);
      band.frequency.setTargetAtTime(300 + s * 900, t, .06); side.pan.setTargetAtTime(dir * s * .5, t, .1);
    },
    /* سنّة خشب: كل ما كانت العجلة أسرع بتكون أحدّ شوي */
    tooth: (speed, near) => { const t = ac.currentTime, s = Math.min(1, speed / 5); sine(620 + s * 260, t, (.012 + s * .016) * near, .035); air(t, .014 * near, .001, .014, 2600, 1500); },
    ring: note, tap: () => note(3, .09), hover: (i) => note(i, .025), stop: (i) => note(i, .045),
    open: () => { note(0, .09); note(3, .09, .07); note(5, .1, .14); air(ac.currentTime, .05, .16, .26, 500, 2200); },
    close: () => { note(5, .07); note(0, .08, .08); air(ac.currentTime, .035, .05, .26, 1800, 450); },
  };
}

let ac = null, voice = null, quiet = store.get("quiet") === "1", touched = 0;
const heard = [0, 0, 0];
/* أقل من 70ms بين صوت والثاني = بينترك، عشان ما يتكدسوا. الهمسات (مرور، قسم جديد) إلها عدّاد لحال عشان ما تاكل صوت النقر */
function sfx(name, i, v) {
  const now = performance.now(), lane = +(name === "hover" || name === "stop");
  if (quiet || !ac || now - heard[lane] < 70 || (ac.state !== "running" && now - touched > 300)) return;
  heard[lane] = now; voice[name](i, v);
}
/* بتنادى كل فريم من رسمة الحلقة، 3 سنّات بين كل بطاقتين */
let at = null, teeth = 0;
function wheel(pos, k, near) {
  const d = at === null ? 0 : pos - at, speed = Math.abs(d) / k * 60, step = Math.floor(pos * 3), now = performance.now(); at = pos;
  if (quiet || ac?.state !== "running" || near <= 0 || speed < .05) { teeth = step; return; }
  if (!mine) near *= .4; /* همس لما تلف لحالها */
  voice.spin(speed, -Math.sign(d), near);
  if (step !== teeth && now - heard[2] > 38) { heard[2] = now; voice.tooth(speed, near); }
  teeth = step;
}
function wake() {
  touched = performance.now(); if (quiet) return;
  if (!ac) {
    const C = window.AudioContext; if (!C) return;
    if (navigator.audioSession) navigator.audioSession.type = "playback"; /* الآيفون: بدونها زر الصامت بيكتم الموقع */
    const c = new C(); voice = synth(c); ac = c;
  }
  if (ac.state !== "running") ac.resume().catch(() => {});
}
/* touchend: الآيفون ما بيعتبر pointerup لمسة بتسمح بالصوت */
for (const e of ["pointerup", "touchend", "click", "keydown"]) addEventListener(e, wake, true);
/* بعد الخلفية الآيفون بيترك الصوت «شغّال» بس أخرس، فبنسكّره وأول لمسة بتعمل واحد جديد */
document.addEventListener("visibilitychange", () => { if (document.hidden && ac) { ac.close().catch(() => {}); ac = voice = null; } });

const snd = $("#snd"), paint = () => snd.setAttribute("aria-pressed", !quiet);
snd.onclick = () => { quiet = !quiet; store.set("quiet", quiet ? "1" : "0"); paint(); if (!quiet) { wake(); sfx("open"); } };
paint();

document.addEventListener("click", (e) => { if (e.target.closest("a, button:not(#close, #snd)")) sfx("tap"); });
/* المرور بالماوس: كل بطاقة بنغمة حسب ترتيبها */
const HOT = ".vid, .tile, .btn, .peek";
document.addEventListener("pointerover", (e) => {
  const el = e.pointerType === "mouse" && e.target.closest(HOT);
  if (el && el !== e.relatedTarget?.closest?.(HOT)) sfx("hover", [...el.parentElement.children].indexOf(el));
});
/* النقطة لما توصل قسم جديد */
const stops = $$(".stop"), pass = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && sfx("stop", stops.indexOf(e.target))), { rootMargin: "-50% 0px" });
stops.forEach((s) => pass.observe(s));
