/* JOSH Beauty Parlour — page builder.
   You normally don't need to edit this file. Your content lives in content.js. */
{
const S = window.SITE, B = S.business;

/* Words used on the website, in Bangla (bn) and English (en). */
const T = {
  home: {bn:"হোম", en:"Home"}, services: {bn:"সেবাসমূহ", en:"Services"}, gallery: {bn:"গ্যালারি", en:"Gallery"},
  offers: {bn:"অফার", en:"Offers"}, contact: {bn:"যোগাযোগ", en:"Contact"},
  langBtn: {bn:"English", en:"বাংলা"},
  price: {bn:"দামের জন্য যোগাযোগ করুন", en:"Contact us for price"},
  ask: {bn:"WhatsApp-এ জিজ্ঞেস করুন →", en:"Ask on WhatsApp →"},
  call: {bn:"কল করুন", en:"Call us"}, book: {bn:"WhatsApp-এ বুক করুন", en:"Book on WhatsApp"},
  enquire: {bn:"অনুসন্ধান পাঠান", en:"Send an enquiry"}, fbMsg: {bn:"Facebook-এ মেসেজ", en:"Message on Facebook"},
  directions: {bn:"দিকনির্দেশনা দেখুন", en:"Get directions"},
  sample: {bn:"নমুনা ছবি। এখানে দিন:", en:"Sample image. Replace with:"},
  sampleNote: {bn:"“নমুনা ছবি” চিহ্নিত ছবিগুলো নমুনা মাত্র, পার্লারের আসল ছবি নয়।", en:"Images marked “Sample image” are placeholders, not photos of the parlour."},
  heroSub: {bn:"বাগেরহাটের মহিলাদের বিউটি পার্লার", en:"A beauty parlour for women in Bagerhat"},
  kHours: {bn:"সময়", en:"Hours"}, kAddr: {bn:"ঠিকানা", en:"Address"}, kPhone: {bn:"ফোন ও WhatsApp", en:"Phone & WhatsApp"}, kFb: {bn:"Facebook", en:"Facebook"},
  svcHead: {bn:"আমাদের সেবাসমূহ", en:"Our services"},
  svcLead: {bn:"দাম ও খালি সময় জানতে কল বা WhatsApp করুন।", en:"Call or WhatsApp us for prices and available times."},
  allSvc: {bn:"সব সেবা দেখুন", en:"See all services"},
  galHead: {bn:"গ্যালারি", en:"Gallery"}, allGal: {bn:"পুরো গ্যালারি", en:"Full gallery"},
  glance: {bn:"এক নজরে", en:"At a glance"},
  g1: {bn:"শুধু মহিলাদের জন্য", en:"Women only"}, g1t: {bn:"সম্পূর্ণ মহিলাদের জন্য পার্লার।", en:"A parlour for women only."},
  g2: {bn:"প্রতিদিন খোলা", en:"Open every day"},
  g3: {bn:"সহজ বুকিং", en:"Easy booking"}, g3t: {bn:"কল, WhatsApp বা Facebook-এ যোগাযোগ করুন।", en:"Reach us by call, WhatsApp or Facebook."},
  howHead: {bn:"কীভাবে বুক করবেন", en:"How to book"},
  howLead: {bn:"আপনার সুবিধামতো যেকোনো একটি উপায় বেছে নিন।", en:"Choose whichever way is easiest for you."},
  h1t: {bn:"সরাসরি কথা বলুন", en:"Speak to us directly"},
  h2t: {bn:"তৈরি বার্তা খুলবে, শুধু Send চাপুন", en:"Opens a ready message, just press Send"},
  h3t: {bn:"আমাদের Facebook পেজে মেসেজ দিন", en:"Message our Facebook page"},
  h4t: {bn:"ফর্ম পূরণ করে WhatsApp-এ পাঠান", en:"Fill the form and send it by WhatsApp"},
  visit: {bn:"আমাদের ঠিকানা", en:"Visit us"},
  mapNote: {bn:"ম্যাপ না দেখালে “দিকনির্দেশনা দেখুন” চাপুন।", en:"If the map does not show, tap “Get directions”."},
  contactHead: {bn:"যোগাযোগ ও অনুসন্ধান", en:"Contact and enquiry"},
  fName: {bn:"আপনার নাম", en:"Your name"}, fPhone: {bn:"ফোন নম্বর", en:"Phone number"},
  fSvc: {bn:"কোন সেবা", en:"Which service"}, fAny: {bn:"এখনো ঠিক করিনি", en:"Not sure yet"},
  fDay: {bn:"পছন্দের দিন", en:"Preferred day"}, fTime: {bn:"পছন্দের সময়", en:"Preferred time"},
  fMsg: {bn:"বার্তা (ঐচ্ছিক)", en:"Message (optional)"},
  fGo: {bn:"WhatsApp বার্তা তৈরি করুন", en:"Prepare WhatsApp message"},
  fHint: {bn:"এই ফর্ম কোনো তথ্য সংরক্ষণ করে না এবং নিজে থেকে বুকিং করে না। এটি একটি WhatsApp বার্তা তৈরি করে, যা আপনি নিজে পাঠাবেন। পার্লার উত্তর দিলে তবেই সময় নিশ্চিত হবে।",
          en:"This form does not store anything and does not book automatically. It prepares a WhatsApp message that you send yourself. Your time is confirmed only when the parlour replies."},
  ready: {bn:"আপনার বার্তা তৈরি। নিচের বোতাম চাপুন, তারপর WhatsApp-এ Send চাপুন।", en:"Your message is ready. Tap the button below, then press Send in WhatsApp."},
  openWa: {bn:"WhatsApp-এ খুলুন", en:"Open in WhatsApp"},
  orCall: {bn:"WhatsApp না খুললে এই নম্বরে বার্তা দিন:", en:"If WhatsApp does not open, message this number:"},
  need: {bn:"অনুগ্রহ করে নাম ও ফোন নম্বর লিখুন।", en:"Please enter your name and phone number."},
  offHead: {bn:"চলতি অফার", en:"Current offers"}, offSee: {bn:"বিস্তারিত", en:"Details"},
  noOff: {bn:"এই মুহূর্তে কোনো অফার নেই।", en:"There are no offers right now."},
  waHello: {bn:"হ্যালো JOSH Beauty Parlour, আমি একটি অ্যাপয়েন্টমেন্ট নিতে চাই।", en:"Hello JOSH Beauty Parlour, I would like to book an appointment."},
  waSvc: {bn:"হ্যালো JOSH Beauty Parlour, আমি “{s}” সম্পর্কে জানতে চাই। দাম ও খালি সময় জানাবেন?", en:"Hello JOSH Beauty Parlour, I would like to know about “{s}”. Could you tell me the price and available times?"},
  waOffer: {bn:"হ্যালো JOSH Beauty Parlour, আমি এই অফার সম্পর্কে জানতে চাই: {s}", en:"Hello JOSH Beauty Parlour, I would like to know about this offer: {s}"},
  prev: {bn:"আগের ছবি", en:"Previous photo"}, next: {bn:"পরের ছবি", en:"Next photo"},
  zoom: {bn:"বড় করে দেখুন", en:"View larger"}, close: {bn:"বন্ধ করুন", en:"Close"},
  waForm: {bn:"হ্যালো JOSH Beauty Parlour, ওয়েবসাইট থেকে অনুসন্ধান:", en:"Hello JOSH Beauty Parlour, enquiry from the website:"}
};

let lang = "bn";
try { lang = localStorage.getItem("josh-lang") || "bn"; } catch (e) {}

const t = k => (T[k] || B[k] || {})[lang] ?? "";
const L = o => (o && typeof o === "object") ? (o[lang] || o.en || "") : (o || "");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const wa = msg => "https://wa.me/" + B.whatsapp + "?text=" + encodeURIComponent(msg);
const tel = "tel:" + B.phone;
const dir = "https://www.google.com/maps/dir/?api=1&destination=" + B.map.lat + "," + B.map.lng;
const mapSrc = "https://maps.google.com/maps?q=" + B.map.lat + "," + B.map.lng + "&z=17&output=embed";
const anySample = () => Object.values(S.photos).some(p => p.sample);

function photo(key, cls = "") {
  const p = S.photos[key]; if (!p) return "";
  const label = p.sample ? `<div class="lbl"><b>${t("sample")}</b> ${esc(L(p.replaceWith))}</div>` : "";
  const alt = p.sample ? t("sample") + " " + L(p.replaceWith) : L(B.name);
  return `<figure class="ph ${cls}" style="margin:0"><img src="${esc(p.file)}" alt="${esc(alt)}" loading="lazy">${label}</figure>`;
}

const btnCall = () => `<a class="btn call" href="${tel}">${t("call")}</a>`;
const btnWa = () => `<a class="btn wa" href="${wa(t("waHello"))}" target="_blank" rel="noopener">${t("book")}</a>`;
const btnEnq = (c = "line") => `<a class="btn ${c}" href="#contact">${t("enquire")}</a>`;

function slider(keys, group) {
  const n = keys.length;
  return `<div class="cs" data-group="${esc(group)}">
    <div class="track">${keys.map((k, i) => `<button type="button" class="slide" data-k="${esc(k)}" data-i="${i}" aria-label="${t("zoom")}">${photo(k)}</button>`).join("")}</div>
    ${n > 1 ? `<button type="button" class="arw prev" aria-label="${t("prev")}">‹</button><button type="button" class="arw next" aria-label="${t("next")}">›</button>
    <div class="dots">${keys.map((k, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</div><span class="count">${n} ${lang === "bn" ? "ছবি" : "photos"}</span>` : ""}
  </div>`;
}

function serviceCards(list) {
  return list.map((s, i) => {
    const name = L(s.name), note = L(s.note);
    const keys = s.photos || (s.photo ? [s.photo] : []);
    return `<article class="card rv" style="--d:${(i % 4) * 90}ms">${slider(keys, name)}<div class="body">
      <h3><span class="hl">${esc(name)}</span></h3>
      <p class="price">${s.price ? esc(s.price) : t("price")}</p>
      ${note ? `<p class="note">${esc(note)}</p>` : ""}
      <a class="ask" href="${wa(t("waSvc").replace("{s}", name))}" target="_blank" rel="noopener">${t("ask")}</a>
    </div></article>`;
  }).join("");
}

function marquee() {
  const items = S.services.map(s => `<span>${esc(L(s.name))}</span><b>✦</b>`).join("");
  return `<div class="marquee" aria-hidden="true"><div class="mq">${items}${items}</div></div>`;
}

function hero() {
  const slides = (S.heroSlides || ["hero"]).filter(k => S.photos[k]);
  return `<section class="hero">
    <div class="hs">${slides.map((k, i) => {
      const p = S.photos[k];
      return `<div class="hslide${i ? "" : " on"}"><img src="${esc(p.file)}" alt="">${p.sample ? `<div class="lbl"><b>${t("sample")}</b> ${esc(L(p.replaceWith))}</div>` : ""}</div>`;
    }).join("")}</div>
    <div class="spark" aria-hidden="true">${"<i></i>".repeat(14)}</div>
    <div class="wrap hin">
      <span class="tag up" style="--d:100ms">${t("womenOnly")}</span>
      <h1 class="up" style="--d:250ms">${esc(L(B.name))}<span>${t("heroSub")}</span></h1>
      <ul class="facts up" style="--d:450ms">
        <li><b>${t("kHours")}:</b> ${t("hours")}</li>
        <li><b>${t("kAddr")}:</b> ${t("address")}</li>
      </ul>
      <div class="btns up" style="--d:650ms">${btnWa()}${btnCall()}${btnEnq()}</div>
      <div class="hdots">${slides.map((k, i) => `<button type="button" aria-label="${i + 1}"${i ? "" : ' class="on"'}></button>`).join("")}</div>
    </div>
  </section>`;
}

function howToBook() {
  return `<section class="sec blush"><div class="wrap">
    <h2 class="rv"><span class="hl">${t("howHead")}</span></h2><p class="lead">${t("howLead")}</p>
    <div class="steps rvs">
      <a href="${tel}"><strong>${t("call")}</strong><span>${t("h1t")}<br>${B.phoneDisplay}</span></a>
      <a href="${wa(t("waHello"))}" target="_blank" rel="noopener"><strong>WhatsApp</strong><span>${t("h2t")}</span></a>
      <a href="${esc(B.facebook)}" target="_blank" rel="noopener"><strong>${t("fbMsg")}</strong><span>${t("h3t")}</span></a>
      <a href="#contact"><strong>${t("enquire")}</strong><span>${t("h4t")}</span></a>
    </div>
  </div></section>`;
}

function visit() {
  return `<section class="sec"><div class="wrap visit">
    <div>
      <h2 class="rv"><span class="hl">${t("visit")}</span></h2>
      <ul class="info rvs">
        <li><span class="k">${t("kAddr")}</span><span>${t("address")}</span></li>
        <li><span class="k">${t("kHours")}</span><span>${t("hours")}</span></li>
        <li><span class="k">${t("kPhone")}</span><a href="${tel}">${B.phoneDisplay}</a></li>
        <li><span class="k">${t("kFb")}</span><a href="${esc(B.facebook)}" target="_blank" rel="noopener">${esc(L(B.name))}</a></li>
      </ul>
      <div class="btns"><a class="btn berry" href="${dir}" target="_blank" rel="noopener">${t("directions")}</a>${btnCall()}</div>
      <p class="small" style="margin-top:14px">${t("mapNote")}</p>
    </div>
    <div class="map rv"><a class="mapfb" href="${dir}" target="_blank" rel="noopener">${t("directions")}<br><span class="small">${B.map.lat}, ${B.map.lng}</span></a><iframe src="${mapSrc}" loading="lazy" title="Map" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div></section>`;
}

const views = {
  home() {
    return hero() + marquee() + `
    <section class="sec"><div class="wrap">
      <div class="head rv"><h2><span class="hl">${t("svcHead")}</span></h2><a href="#services">${t("allSvc")} →</a></div>
      <p class="lead">${t("svcLead")}</p>
      <div class="svc">${serviceCards(S.services)}</div>
    </div></section>
    <section class="sec berry"><div class="wrap">
      <h2 class="rv"><span class="hl">${t("glance")}</span></h2>
      <div class="why rvs">
        <div><b>${t("g1")}</b>${t("g1t")}</div>
        <div><b>${t("g2")}</b>${t("hours")}</div>
        <div><b>${t("g3")}</b>${t("g3t")}</div>
      </div>
    </div></section>
    <section class="sec"><div class="wrap">
      <div class="head rv"><h2><span class="hl">${t("galHead")}</span></h2><a href="#gallery">${t("allGal")} →</a></div>
      ${anySample() ? `<p class="lead small">${t("sampleNote")}</p>` : ""}
      <div class="strip rvs" data-group="gallery">${S.gallery.slice(0, 6).map((k, i) => `<button type="button" class="slide" data-k="${esc(k)}" data-i="${i}" aria-label="${t("zoom")}">${photo(k)}</button>`).join("")}</div>
    </div></section>` + howToBook() + visit();
  },
  services() {
    return `<section class="sec blush"><div class="wrap">
      <h1 class="rv"><span class="hl">${t("svcHead")}</span></h1><p class="lead">${t("svcLead")}</p>
      <div class="btns" style="margin-bottom:28px">${btnWa()}${btnCall()}</div>
      <div class="svc">${serviceCards(S.services)}</div>
    </div></section>` + howToBook();
  },
  gallery() {
    return `<section class="sec"><div class="wrap">
      <h1 class="rv"><span class="hl">${t("galHead")}</span></h1>
      ${anySample() ? `<p class="lead">${t("sampleNote")}</p>` : ""}
      <div class="gal rvs" data-group="gallery">${S.gallery.map((k, i) => `<button type="button" class="slide" data-k="${esc(k)}" data-i="${i}" aria-label="${t("zoom")}">${photo(k)}</button>`).join("")}</div>
    </div></section>`;
  },
  offers() {
    const o = S.offers;
    return `<section class="sec blush"><div class="wrap">
      <h1 class="rv"><span class="hl">${t("offHead")}</span></h1>
      ${o.length ? `<div class="svc">${o.map(x => `<article class="offer">
        <h3>${esc(L(x.title))}</h3><p>${esc(L(x.details))}</p>
        ${x.validUntil ? `<p class="price">${esc(L(x.validUntil))}</p>` : ""}
        <a class="btn wa" href="${wa(t("waOffer").replace("{s}", L(x.title)))}" target="_blank" rel="noopener">${t("book")}</a>
      </article>`).join("")}</div>` : `<p class="lead">${t("noOff")}</p>`}
    </div></section>`;
  },
  contact() {
    const opts = S.services.map(s => `<option>${esc(L(s.name))}</option>`).join("");
    return `<section class="sec blush"><div class="wrap visit">
      <div>
        <h1 class="rv"><span class="hl">${t("contactHead")}</span></h1>
        <div class="btns" style="margin:12px 0 24px">${btnWa()}${btnCall()}<a class="btn line" style="color:var(--berry)" href="${esc(B.facebook)}" target="_blank" rel="noopener">${t("fbMsg")}</a></div>
        <ul class="info rvs">
          <li><span class="k">${t("kPhone")}</span><a href="${tel}">${B.phoneDisplay}</a></li>
          <li><span class="k">${t("kHours")}</span><span>${t("hours")}</span></li>
          <li><span class="k">${t("kAddr")}</span><span>${t("address")}</span></li>
        </ul>
      </div>
      <form id="enq" class="form rv" novalidate>
        <h2 style="margin:0">${t("enquire")}</h2>
        <label>${t("fName")}<input id="e-name" autocomplete="name"></label>
        <label>${t("fPhone")}<input id="e-phone" type="tel" autocomplete="tel" inputmode="tel"></label>
        <label>${t("fSvc")}<select id="e-svc"><option>${t("fAny")}</option>${opts}</select></label>
        <div class="row">
          <label>${t("fDay")}<input id="e-day" type="date"></label>
          <label>${t("fTime")}<input id="e-time" type="time"></label>
        </div>
        <label>${t("fMsg")}<textarea id="e-msg" rows="3"></textarea></label>
        <p id="e-err" class="hint" style="color:#b3123e" hidden>${t("need")}</p>
        <button class="btn wa" type="submit">${t("fGo")}</button>
        <p class="hint">${t("fHint")}</p>
        <div id="e-ready" class="ready" hidden></div>
      </form>
    </div></section>` + visit();
  }
};

function routes() { return ["home", "services", "gallery"].concat(S.offers.length ? ["offers"] : [], ["contact"]); }

function render() {
  document.documentElement.lang = lang;
  let r = (location.hash || "#home").slice(1);
  if (!views[r] || (r === "offers" && !S.offers.length)) r = "home";
  document.getElementById("nav").innerHTML = routes().map(k =>
    `<a href="#${k}"${k === r ? ' aria-current="page"' : ""}>${t(k)}</a>`).join("");
  document.getElementById("lang").textContent = t("langBtn");
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  const sn = document.querySelector('.foot [data-t="sampleNote"]'); if (sn) sn.hidden = !anySample();

  const bar = document.getElementById("offer-bar");
  if (S.offers.length) {
    const o = S.offers[0];
    bar.innerHTML = `${esc(L(o.title))}${o.validUntil ? " · " + esc(L(o.validUntil)) : ""}<a href="#offers">${t("offSee")} →</a>`;
    bar.hidden = false;
  } else bar.hidden = true;

  const fp = document.getElementById("f-phone"); fp.href = tel; fp.textContent = B.phoneDisplay;
  document.getElementById("f-fb").href = B.facebook;
  document.getElementById("float-wa").href = wa(t("waHello"));

  document.getElementById("main").innerHTML = views[r]();
  document.title = (r === "home" ? "" : t(r) + " · ") + L(B.name) + ", " + L(B.town);
  bindForm();
  animate();
}

function bindForm() {
  const f = document.getElementById("enq"); if (!f) return;
  f.addEventListener("submit", ev => {
    ev.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const err = document.getElementById("e-err"), box = document.getElementById("e-ready");
    if (!v("e-name") || !v("e-phone")) { err.hidden = false; box.hidden = true; return; }
    err.hidden = true;
    const lines = [t("waForm"),
      t("fName") + ": " + v("e-name"),
      t("fPhone") + ": " + v("e-phone"),
      t("fSvc") + ": " + v("e-svc"),
      v("e-day") ? t("fDay") + ": " + v("e-day") : "",
      v("e-time") ? t("fTime") + ": " + v("e-time") : "",
      v("e-msg") ? v("e-msg") : ""].filter(Boolean);
    const msg = lines.join("\n");
    box.innerHTML = `<p style="margin:0"><b>${t("ready")}</b></p><pre>${esc(msg)}</pre>
      <a class="btn wa" href="${wa(msg)}" target="_blank" rel="noopener">${t("openWa")}</a>
      <p class="hint" style="margin-top:10px">${t("orCall")} ${B.phoneDisplay}</p>`;
    box.hidden = false;
    box.scrollIntoView({block: "nearest"});
  });
}

/* ---------- Animations ---------- */
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let heroTimer;
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { const el = e.target; el.classList.add("in"); io.unobserve(el); setTimeout(() => el.classList.add("done"), 1400); }
}), {threshold: .12, rootMargin: "0px 0px -40px 0px"}) : null;

function animate() {
  // reveal on scroll
  document.querySelectorAll(".rvs").forEach(g => [...g.children].forEach((c, i) => { c.classList.add("rv"); c.style.setProperty("--d", (i % 6) * 90 + "ms"); }));
  document.querySelectorAll(".rv").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  // hero slideshow
  clearInterval(heroTimer);
  const hs = [...document.querySelectorAll(".hslide")], hd = [...document.querySelectorAll(".hdots button")];
  let h = 0;
  const show = i => { h = (i + hs.length) % hs.length; hs.forEach((s, j) => s.classList.toggle("on", j === h)); hd.forEach((d, j) => d.classList.toggle("on", j === h)); };
  hd.forEach((d, i) => d.addEventListener("click", () => { show(i); }));
  if (hs.length > 1 && !still) heroTimer = setInterval(() => show(h + 1), 5000);

  // service photo sliders
  document.querySelectorAll(".cs").forEach(cs => {
    const tr = cs.querySelector(".track"), n = tr.children.length, dots = [...cs.querySelectorAll(".dots i")];
    const idx = () => Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
    const go = i => tr.scrollTo({left: ((i + n) % n) * tr.clientWidth, behavior: still ? "auto" : "smooth"});
    cs.querySelector(".prev")?.addEventListener("click", e => { e.stopPropagation(); go(idx() - 1); });
    cs.querySelector(".next")?.addEventListener("click", e => { e.stopPropagation(); go(idx() + 1); });
    tr.addEventListener("scroll", () => { const i = idx(); dots.forEach((d, j) => d.classList.toggle("on", j === i)); }, {passive: true});
    let timer;
    const card = cs.closest(".card") || cs;
    if (n > 1 && !still) {
      card.addEventListener("mouseenter", () => { timer = setInterval(() => go(idx() + 1), 1500); });
      card.addEventListener("mouseleave", () => clearInterval(timer));
    }
  });

  // open any photo full screen
  document.querySelectorAll("[data-group]").forEach(g => {
    const keys = [...g.querySelectorAll(".slide")].map(b => b.dataset.k);
    g.querySelectorAll(".slide").forEach(b => b.addEventListener("click", () => openBox(keys, +b.dataset.i)));
  });

  // spotlight that follows the cursor on cards
  document.querySelectorAll(".card,.steps a,.why div,.offer").forEach(c => c.addEventListener("pointermove", e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
  }));
}

/* Full-screen photo viewer */
const box = document.createElement("div");
box.className = "box"; box.hidden = true;
box.innerHTML = `<div class="btrack"></div><button type="button" class="bx close">×</button><button type="button" class="bx bprev">‹</button><button type="button" class="bx bnext">›</button><div class="bcount"></div>`;
document.body.appendChild(box);
const bt = box.querySelector(".btrack");
const bIdx = () => Math.round(bt.scrollLeft / Math.max(1, bt.clientWidth));
const bGo = i => { const n = bt.children.length; bt.scrollTo({left: ((i + n) % n) * bt.clientWidth, behavior: still ? "auto" : "smooth"}); };
const bCount = () => { box.querySelector(".bcount").textContent = (bIdx() + 1) + " / " + bt.children.length; };
function openBox(keys, i) {
  bt.innerHTML = keys.map(k => `<div class="bs">${photo(k)}</div>`).join("");
  box.querySelector(".close").setAttribute("aria-label", t("close"));
  box.querySelector(".bprev").hidden = box.querySelector(".bnext").hidden = keys.length < 2;
  box.hidden = false; document.body.style.overflow = "hidden";
  requestAnimationFrame(() => { bt.scrollLeft = i * bt.clientWidth; bCount(); box.classList.add("open"); });
  box.querySelector(".close").focus();
}
function closeBox() { box.classList.remove("open"); box.hidden = true; document.body.style.overflow = ""; }
box.querySelector(".close").addEventListener("click", closeBox);
box.querySelector(".bprev").addEventListener("click", () => bGo(bIdx() - 1));
box.querySelector(".bnext").addEventListener("click", () => bGo(bIdx() + 1));
bt.addEventListener("scroll", bCount, {passive: true});
box.addEventListener("click", e => { if (e.target === box || e.target.classList.contains("bs")) closeBox(); });
document.addEventListener("keydown", e => {
  if (box.hidden) return;
  if (e.key === "Escape") closeBox();
  if (e.key === "ArrowLeft") bGo(bIdx() - 1);
  if (e.key === "ArrowRight") bGo(bIdx() + 1);
});

/* Thin progress bar at the top while scrolling */
const prog = document.createElement("div"); prog.className = "prog"; document.body.appendChild(prog);
addEventListener("scroll", () => {
  const h = document.documentElement; prog.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`;
  document.querySelector(".top").classList.toggle("scrolled", h.scrollTop > 10);
}, {passive: true});

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "bn" ? "en" : "bn";
  try { localStorage.setItem("josh-lang", lang); } catch (e) {}
  render();
});
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
render();
}
