{
const D = window.DETAILS;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const txt = (id, s) => { const e = $(id); if (e) e.textContent = s; };

/* ---------------- drawings (inline SVG) ---------------- */
const GOLD = `<defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dfa6"/><stop offset=".45" stop-color="#c39a4b"/><stop offset=".7" stop-color="#e8cf8f"/><stop offset="1" stop-color="#9c7432"/></linearGradient></defs>`;
const GANESH = `<svg viewBox="0 0 200 240" aria-hidden="true">${GOLD}
<g fill="url(#gg)">
  <path d="M104 20 c8 0 10 9 4 12 c-4 2 -8 -1 -6 -4 c1 2 4 2 4 0 c0 -3 -5 -4 -7 -1 c-3 4 1 10 7 9 l-2 4 c-9 0 -12 -12 0 -20z"/>
  <path d="M92 44 Q106 35 120 44 Q106 40 92 49Z"/><path d="M88 53 Q106 42 124 53 Q106 48 88 59Z"/><path d="M84 63 Q106 51 128 63 Q106 58 84 69Z"/>
  <path d="M88 70 C44 54 28 104 52 122 C63 130 80 124 79 110 C75 117 66 117 61 109 C51 93 61 76 86 80 Z"/>
  <circle cx="58" cy="138" r="5"/><path d="M58 128 c-12 0 -14 18 -2 20 c-8 -4 -6 -16 2 -14z"/>
  <path d="M120 70 C136 86 138 107 127 125 C130 104 127 87 114 73Z"/>
  <path d="M98 96 C105 88 116 88 121 96 C114 102 105 102 98 96Z"/>
  <path d="M104 104 C110 140 94 160 90 182 C86 207 114 217 126 201 C134 189 124 176 112 184 C122 181 127 191 119 198 C108 207 96 197 98 182 C102 162 119 142 115 104Z"/>
  <path d="M124 128 C135 131 138 141 131 149 C133 140 130 135 122 133Z"/>
  <path d="M140 120 C163 109 174 143 152 151 C172 155 171 186 144 188 C162 180 162 159 143 157 L145 147 C161 141 157 121 142 127Z"/>
  <circle cx="160" cy="111" r="4.5"/><path d="M150 103 q10 -9 20 0 q-10 -5 -20 0z"/>
  <path d="M66 214 C100 226 142 218 164 198 C144 211 104 218 66 214Z"/>
</g></svg>`;

function flower(cx, cy, r, c1, c2, rings = 3){
  let s = "";
  for (let ring = rings; ring >= 1; ring--){
    const rr = r * ring / rings, n = 5 + ring * 2;
    for (let i = 0; i < n; i++){
      const a = (i / n) * 360 + ring * 21;
      s += `<ellipse cx="${cx}" cy="${cy - rr * .55}" rx="${rr * .42}" ry="${rr * .55}" fill="${ring % 2 ? c1 : c2}" fill-opacity=".92" transform="rotate(${a} ${cx} ${cy})"/>`;
    }
  }
  return s + `<circle cx="${cx}" cy="${cy}" r="${r * .14}" fill="#e8cf8f"/>`;
}
const leaf = (x,y,a,l=34,c="#a3b391") => `<path d="M0 0 C${l*.3} -${l*.3} ${l*.75} -${l*.24} ${l} 0 C${l*.75} ${l*.24} ${l*.3} ${l*.3} 0 0Z" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/>`;
const CORNER = `<svg viewBox="0 0 200 200" aria-hidden="true">
  ${leaf(40,80,-25,56)}${leaf(80,40,-75,56,"#b9c6a8")}${leaf(100,100,25,44)}${leaf(26,128,8,40,"#b9c6a8")}${leaf(130,70,-10,36)}
  ${flower(60,62,42,"#f3d3d0","#e9b7b9")}${flower(128,52,24,"#e4daf0","#cbbbe2")}${flower(48,134,24,"#fbf3ec","#f1dcd2")}
  ${[[150,104],[160,88],[96,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#d9cfe9"/>`).join("")}</svg>`;
const MANDALA = `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#e3cd9c" stroke-width="1">
  ${Array.from({length:12},(_,i)=>`<ellipse cx="50" cy="26" rx="7" ry="22" transform="rotate(${i*30} 50 50)"/>`).join("")}
  <circle cx="50" cy="50" r="10"/><circle cx="50" cy="50" r="46" stroke-dasharray="2 4"/></g></svg>`;

const SCENES = {
  ganesh: GANESH,
  kalash: `<svg viewBox="0 0 120 140"><g fill="#a3b391">${[-60,-35,-12,12,35,60].map(a=>`<ellipse cx="60" cy="40" rx="7" ry="22" transform="rotate(${a} 60 58)"/>`).join("")}</g><ellipse cx="60" cy="34" rx="15" ry="19" fill="#c9a77e"/><path d="M45 36 q15 10 30 0 v6 q-15 10 -30 0z" fill="#e2a3a8"/><rect x="38" y="56" width="44" height="8" rx="4" fill="#c39a4b"/><path d="M42 63 C18 80 22 122 60 128 C98 122 102 80 78 63Z" fill="url(#gg)"/><path d="M30 94 h60" stroke="#fffdf9" stroke-width="2"/><path d="M60 102v16M52 110h16" stroke="#c46a72" stroke-width="2.5" stroke-linecap="round"/>${GOLD}</svg>`,
  haldi: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="52" rx="34" ry="10" fill="#f1d36f"/><path d="M16 52 C18 78 82 78 84 52Z" fill="#d6b779"/><path d="M16 52 C18 60 82 60 84 52" fill="none" stroke="#a88a50" stroke-width="1.5"/>${flower(26,36,10,"#f6dc8c","#efc65c",2)}${flower(75,38,9,"#fbe9b0","#f1d36f",2)}</svg>`,
  mehendi: `<svg viewBox="0 0 100 100"><path d="M50 16 C76 16 86 48 70 68 C55 88 24 78 30 54 C34 40 52 44 50 56" fill="none" stroke="#7d9466" stroke-width="4.5" stroke-linecap="round"/><circle cx="50" cy="56" r="3" fill="#7d9466"/>${[0,1,2,3,4].map(i=>`<circle cx="${30+i*8}" cy="${86-i*2}" r="2.2" fill="#7d9466"/>`).join("")}<path d="M76 8 l10 4 -22 40 -4 -2z" fill="#b89b7a"/></svg>`,
  sangeet: `<svg viewBox="0 0 100 100"><path d="M18 34 C30 28 70 28 82 34 L82 66 C70 72 30 72 18 66Z" fill="#b99bd0"/><ellipse cx="18" cy="50" rx="7" ry="16" fill="#f3e6c8"/><ellipse cx="82" cy="50" rx="7" ry="16" fill="#f3e6c8"/><path d="M22 36 L36 64 L50 36 L64 64 L78 36" fill="none" stroke="#e8cf8f" stroke-width="2.2"/>${[0,1,2].map(i=>`<path d="M${28+i*20} ${22-i%2*6} l2 -6 2 6 6 2 -6 2 -2 6 -2 -6 -6 -2z" fill="#c39a4b"/>`).join("")}</svg>`,
  baraat: `<svg viewBox="0 0 100 100"><path d="M20 62 C18 30 82 30 80 62Z" fill="#efb28c"/><path d="M22 52 C40 40 60 40 78 52 M21 58 C40 46 60 46 79 58" stroke="#f6e3c0" stroke-width="2.5" fill="none"/><rect x="20" y="60" width="60" height="8" rx="4" fill="#d9938a"/><circle cx="50" cy="40" r="6" fill="#e8cf8f" stroke="#c39a4b" stroke-width="1.5"/><path d="M50 34 C46 20 56 12 62 8 C58 18 56 26 50 34Z" fill="#fffdf9" stroke="#e3cd9c"/><path d="M80 64 C92 70 92 84 84 92" stroke="#efb28c" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`,
  pheras: `<svg viewBox="0 0 100 100"><path d="M50 18 C64 36 66 46 58 58 C56 48 52 44 50 40 C48 46 42 50 42 58 C34 48 38 34 50 18Z" fill="#f0b46a"/><path d="M50 36 C56 46 56 52 52 58 C50 54 48 52 50 46 C46 52 46 56 48 58 C42 54 44 44 50 36Z" fill="#f8dc9a"/><path d="M22 60 h56 l-8 24 h-40z" fill="#e2a3a8"/><path d="M22 60 h56" stroke="#c39a4b" stroke-width="4"/><path d="M30 72 h40" stroke="#fffdf9" stroke-width="1.5" stroke-dasharray="4 3"/></svg>`,
};
const TOUCH = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="9" fill="rgba(169,147,201,.85)"/><circle cx="20" cy="20" r="16" fill="none" stroke="rgba(169,147,201,.45)" stroke-width="2"/></svg>`;

/* ---------------- fill content ---------------- */
$("m1").textContent = D.monogram[0]; $("m2").textContent = D.monogram[1];
$("ganesh").innerHTML = GANESH; $("ganesh2").innerHTML = GANESH; $("sealG").innerHTML = GANESH;
document.querySelectorAll(".corner").forEach(c => c.innerHTML = CORNER);
$("hand").innerHTML = TOUCH;
txt("inviteLine", D.invitationLine);
txt("heroDate", `${D.wedding.dayLabel}, ${D.wedding.dateLabel}`);
const [dd, ...mm] = D.wedding.dateLabel.split(" ");
txt("sDay", D.wedding.dayLabel); txt("sNum", dd); txt("sMonth", mm.join(" "));
txt("sTime", D.wedding.timeLabel);
txt("recDate", `${D.reception.date} · ${D.reception.time}`);
txt("recSub", D.reception.title || ""); txt("recPlace", D.reception.place);
if (D.reception.dress) txt("recDress", "Dress code: " + D.reception.dress); else $("recDress").hidden = true;
txt("venueName", D.venue.name); txt("venueAddr", D.venue.address);
$("mapCard").href = $("dirBtn").href = D.venue.mapsUrl;
txt("closeHi", D.closing.hindi); txt("closeLine", D.closing.line); txt("families", D.closing.families);
if (!D.closing.families) $("families").hidden = true;
txt("monoEnd", D.monogram.join(" & "));
document.querySelectorAll(".bloom").forEach(b => b.innerHTML = MANDALA);
const rec = document.querySelector(".reception");
for (let i = 0; i < 14; i++){ const s = document.createElement("i"); s.className = "sparkle";
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*2.4}s`; rec.appendChild(s); }

// wisteria strands
const LAV = ["#cbbbe2", "#b9a5d6", "#dccff0", "#a993c9", "#e6dcf3"];
function wisteria(el, count, maxLen){
  el.innerHTML = Array.from({length: count}, (_, i) => {
    const n = Math.round(maxLen * (.45 + ((i * 37) % 11) / 20));
    const beads = Array.from({length: n}, (_, k) => {
      const sz = 13 - (k / n) * 8;
      return `<i style="width:${sz}px;height:${sz}px;--c:${LAV[(i + k) % LAV.length]};margin-left:${k % 2 ? 4 : -4}px"></i>`;
    }).join("");
    return `<div class="strand" style="animation-delay:${-i * .41}s">${beads}<b></b></div>`;
  }).join("");
}
const nStr = Math.max(8, Math.round(innerWidth / 30));
wisteria(document.querySelector(".top-w"), nStr, 16);
wisteria(document.querySelector(".fixed-w"), nStr, 10);

// RSVP
if (D.rsvpWhatsApp){
  const msg = encodeURIComponent(`Namaste! We will be attending the wedding of ${D.groom.name} & ${D.bride.name}.`);
  $("rsvpBtn").href = `https://wa.me/${D.rsvpWhatsApp}?text=${msg}`;
} else $("rsvpBtn").hidden = true;

// copy address
$("copyBtn").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(`${D.venue.name}, ${D.venue.address}`); $("copyBtn").textContent = "Copied ✓"; }
  catch { $("copyBtn").textContent = D.venue.address; }
  setTimeout(() => $("copyBtn").textContent = "Copy address", 2500);
});

// calendar (Google Calendar link)
const gdate = s => s.replace(/[-:]/g, "") + "00";
$("calBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(`Wedding of ${D.groom.name} & ${D.bride.name}`)}` +
  `&dates=${gdate(D.wedding.start)}/${gdate(D.wedding.end)}&ctz=Asia/Kolkata` +
  `&location=${encodeURIComponent(D.venue.name + ", " + D.venue.address)}` +
  `&details=${encodeURIComponent(D.wedding.timeLabel)}`;

// countdown (wedding time is India time, +05:30)
const target = new Date(D.wedding.start + ":00+05:30").getTime();
function tick(){
  let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const parts = [["Days", Math.floor(s / 86400)], ["Hours", Math.floor(s % 86400 / 3600)], ["Min", Math.floor(s % 3600 / 60)], ["Sec", s % 60]];
  $("count").innerHTML = parts.map(([l, v]) => `<div><b>${String(v).padStart(2, "0")}</b><span>${l}</span></div>`).join("");
}
tick(); setInterval(tick, 1000);

/* ---------------- carousels ---------------- */
function carousel(id, dotsId, items){
  const car = $(id), dots = $(dotsId);
  car.innerHTML = items.join("");
  dots.innerHTML = items.map(() => "<i></i>").join("");
  const cards = [...car.children], ds = [...dots.children];
  let cur = 0;
  function update(){
    const mid = car.scrollLeft + car.clientWidth / 2;
    cards.forEach((c, i) => {
      const center = c.offsetLeft + c.offsetWidth / 2;
      const d = Math.max(-1.4, Math.min(1.4, (center - mid) / c.offsetWidth));
      const ad = Math.abs(d);
      c.style.transform = `rotateY(${-d * 28}deg) scale(${1 - ad * .14})`;
      c.style.opacity = 1 - ad * .45;
      c.style.filter = ad > .5 ? "blur(1.5px)" : "none";
      if (ad < .5) cur = i;
    });
    ds.forEach((d, i) => d.classList.toggle("on", i === cur));
  }
  car.addEventListener("scroll", () => requestAnimationFrame(update), {passive: true});
  addEventListener("resize", update);
  car.go = dir => { const n = (cur + dir + cards.length) % cards.length; car.scrollTo({left: cards[n].offsetLeft - (car.clientWidth - cards[n].offsetWidth) / 2, behavior: "smooth"}); };
  ds.forEach((d, i) => d.addEventListener("click", () => car.go(i - cur)));
  car.tabIndex = 0;
  car.addEventListener("keydown", e => { if (e.key === "ArrowRight") car.go(1); if (e.key === "ArrowLeft") car.go(-1); });
  update();
  return update;
}
const fnCards = D.functions.map(f => `<article class="card"><div class="card-in">
  <div class="scene" style="background:linear-gradient(160deg,${esc(f.colour)}33,${esc(f.colour)}aa)">${SCENES[f.scene] || SCENES.ganesh}</div>
  <h3>${esc(f.name)}</h3><p class="meta">${esc(f.date)} · ${esc(f.time)}</p><p class="meta">${esc(f.place)}</p>
  <div class="dresscode"><span class="sw" style="background:${esc(f.colour)}"></span><div><small>Dress code</small><span>${esc(f.dress)}</span></div></div>
</div></article>`);
const ups = [carousel("fnCar", "fnDots", fnCards)];
document.querySelectorAll(".nav-b").forEach(b => b.addEventListener("click", () => $(b.dataset.car).go(+b.dataset.d)));

/* ---------------- reveal on scroll ---------------- */
const revealObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("on"); revealObs.unobserve(e.target); } }), {threshold: .15});
document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

/* ---------------- typed names ---------------- */
function typeName(id, name, delay){
  $(id).innerHTML = [...name].map((c, i) => `<span class="ch" style="animation-delay:${delay + i * .09}s">${esc(c)}</span>`).join("");
}

/* ---------------- petals + confetti (canvas) ---------------- */
const cv = $("petals"), cx = cv.getContext("2d");
const DPR = Math.min(devicePixelRatio || 1, 2);
let W = 0, H = 0;
function size(){ W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0); }
size(); addEventListener("resize", size);
const COLORS = ["#f3d3d0", "#e9b7b9", "#dccff0", "#cbbbe2", "#fffaf2", "#e8cf8f"];
const sprites = COLORS.map(col => {               // render each petal once
  const c = document.createElement("canvas"); c.width = 28; c.height = 40; const g = c.getContext("2d");
  const gr = g.createLinearGradient(0, 0, 28, 40); gr.addColorStop(0, col); gr.addColorStop(1, "rgba(0,0,0,.25)");
  g.fillStyle = col; g.beginPath(); g.ellipse(14, 20, 11, 18, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = gr; g.globalAlpha = .35; g.fill(); return c;
});
const petals = [], bits = [];
function addPetal(top){
  petals.push({x: Math.random() * W, y: top ? -30 - Math.random() * H : Math.random() * H, s: .3 + Math.random() * .35,
    vy: .35 + Math.random() * .5, ph: Math.random() * 6.28, r: Math.random() * 6.28, vr: (Math.random() - .5) * .04,
    img: sprites[Math.floor(Math.random() * sprites.length)]});
}
function burst(x, y, n = 70){
  for (let i = 0; i < n; i++){
    const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 4;
    bits.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, life: 1, c: COLORS[i % COLORS.length], w: 4 + Math.random() * 5, r: Math.random() * 6});
  }
}
let running = false, last = 0;
function frame(t){
  if (!running) return;
  const dt = Math.min(2, (t - last) / 16.7 || 1); last = t;
  cx.clearRect(0, 0, W, H);
  for (const p of petals){
    p.y += p.vy * dt; p.ph += .02 * dt; p.x += Math.sin(p.ph) * .6 * dt; p.r += p.vr * dt;
    if (p.y > H + 30){ p.y = -30; p.x = Math.random() * W; }
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(p.s, p.s * (.6 + .4 * Math.abs(Math.sin(p.ph))));
    cx.drawImage(p.img, -14, -20); cx.restore();
  }
  for (let i = bits.length - 1; i >= 0; i--){
    const b = bits[i]; b.vy += .18 * dt; b.vx *= .985; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= .012 * dt; b.r += .1;
    if (b.life <= 0){ bits.splice(i, 1); continue; }
    cx.globalAlpha = b.life; cx.fillStyle = b.c; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2); cx.restore(); cx.globalAlpha = 1;
  }
  requestAnimationFrame(frame);
}
function startPetals(){ if (running) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
document.addEventListener("visibilitychange", () => { if (document.hidden) running = false; else if (opened) startPetals(); });

/* ---------------- music ---------------- */
const audio = $("song"), mbtn = $("music");
let wantMusic = !!D.song;
if (D.song){ audio.src = D.song; audio.addEventListener("error", () => { mbtn.hidden = true; wantMusic = false; }); }
function playMusic(){
  if (!wantMusic) return;
  audio.volume = 0;
  audio.play().then(() => {
    mbtn.hidden = false; mbtn.classList.add("playing");
    let v = 0; const f = setInterval(() => { v = Math.min(.7, v + .05); audio.volume = v; if (v >= .7) clearInterval(f); }, 150);
  }).catch(() => { if (wantMusic && !audio.error) mbtn.hidden = false; });
}
mbtn.addEventListener("click", () => {
  if (audio.paused){ audio.play().then(() => mbtn.classList.add("playing")).catch(() => {}); }
  else { audio.pause(); mbtn.classList.remove("playing"); }
});

/* ---------------- opening ---------------- */
let opened = false;
function openInvite(){
  if (opened) return; opened = true;
  const gate = $("gate");
  gate.classList.add("open");
  playMusic();
  for (let i = 0; i < 9; i++) addPetal(true);
  startPetals();
  burst(W / 2, H / 2, 28);
  setTimeout(() => {
    document.body.classList.remove("locked"); document.body.classList.add("in");
    gate.classList.add("fade", "gone");
    typeName("groomName", D.groom.name, .4);
    typeName("brideName", D.bride.name, .4 + D.groom.name.length * .09 + .6);
    ups.forEach(u => u());
  }, 1300);
  setTimeout(() => gate.remove(), 3200);
}
$("openBtn").addEventListener("click", openInvite);
$("gate").addEventListener("click", e => { if (e.target.closest(".doors")) openInvite(); });

/* ---------------- pull scroll ---------------- */
const paper = $("paper"), scroll = $("scroll"), tassel = $("tassel");
const FULL = 292;
let startY = null, h0 = 0, isOpen = false;
function setOpen(){
  if (isOpen) return; isOpen = true;
  paper.classList.remove("drag"); paper.style.height = FULL + "px"; scroll.classList.add("opened");
  setTimeout(() => { const r = paper.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 40); }, 450);
}
tassel.addEventListener("pointerdown", e => { startY = e.clientY; h0 = paper.offsetHeight; paper.classList.add("drag"); tassel.setPointerCapture(e.pointerId); });
tassel.addEventListener("pointermove", e => {
  if (startY === null) return;
  const h = Math.max(0, Math.min(FULL, h0 + (e.clientY - startY) * 1.3));
  paper.style.height = h + "px";
});
const end = e => {
  if (startY === null) return;
  const moved = Math.abs(e.clientY - startY); startY = null;
  if (moved < 6 || paper.offsetHeight > FULL * .3) setOpen();   // a tap also opens
  else { paper.classList.remove("drag"); paper.style.height = "0px"; }
};
tassel.addEventListener("pointerup", end); tassel.addEventListener("pointercancel", end);
tassel.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); setOpen(); } });

/* ---------------- loader ---------------- */
const ready = Promise.race([
  Promise.all([document.fonts ? document.fonts.ready : 0, new Promise(r => addEventListener("load", r))]),
  new Promise(r => setTimeout(r, 2500)),
]);
ready.then(() => $("loader").classList.add("done"));
}
