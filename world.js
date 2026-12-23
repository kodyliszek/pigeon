{
/* The voyage: page scroll moves the hero along x; everything is drawn on one canvas.
   World units: the view is always 900 units tall, y grows downwards. */
const $ = id => document.getElementById(id), R = RESUME;
const START = 520, END = 20350, SEA = 770, GROUND = 740, FLOOR = 1600, LAND = 8250;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- cards ----------
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const list = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const job = id => { const j = R.jobs.find(j => j.id === id);
  return `<h2>${esc(j.org)}</h2><p><b>${esc(j.role)}</b></p><p class="when">${esc(j.dates)}</p>` +
    (j.text ? `<p class="body">${esc(j.text)}</p>` : '') +
    (j.tech.length ? `<ul class="tags">${j.tech.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''); };
const edu = (id, h) => { const e = R.education.find(e => e.id === id);
  return `<section><${h}>${esc(e.org)}</${h}><p><b>${esc(e.what)}</b></p><p class="when">${esc(e.dates)}</p></section>`; };
const contacts = `<div class="go"><a href="mailto:${esc(R.email)}"><b>Email</b>${esc(R.email)}</a>` +
  R.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener"><b>${esc(l.label)}</b>${esc(l.text)}</a>`).join('') + '</div>';

// x = centre of the card in the world; ch = menu chapter that opens on it
const CARDS = [
  { x: 'start', cls: 'title', html: `<h1>${esc(R.name)}</h1><p>${esc(R.title)}</p>` },
  { x: 2010, ch: 'sea', html: job('sea') },
  { x: 2790, html: edu('msc', 'h3') + edu('bsc', 'h3') + `<section><h3>Research projects</h3>${list(R.research)}</section>` },
  { x: 4330, html: `<h2>Three mermaids</h2><p class="body">${esc(R.profile)}</p>` },
  { x: 5090, html: `<h2>Skill reef</h2><p class="body">The more coral in the tube, the stronger the skill.</p>` },
  { x: 8960, ch: 'land', html: edu('coderslab', 'h2') },
  { x: 9890, html: job('samsung') },
  { x: 10880, html: job('blue') },
  { x: 11930, ch: 'port', html: job('hapag') },
  { x: 12960, html: job('infoshare') },
  { x: 14250, ch: 'sky', html: job('idego') },
  { x: 16200, ch: 'helm', html: job('datacapt') },
  { x: 17850, ch: 'camp', html: `<section><h2>Awards</h2>${list(R.awards)}</section><section><h2>Languages</h2>${list(R.languages)}</section>` },
  { x: 18620, html: `<h2>Conferences and meetups</h2>${list(R.conferences)}` },
  { x: 19370, html: `<section><h2>Interests</h2>${list(R.interests)}</section><section><h2>Memberships</h2>${list(R.memberships)}</section>` },
  { x: 'end', cls: 'contact', html: `<h2>Send a pigeon my way</h2><p>${esc(R.city)}</p>${contacts}` },
];
for (const c of CARDS) {
  c.el = document.createElement('article');
  c.el.className = 'card ' + (c.cls || ''); c.el.innerHTML = c.html;
  $('cards').append(c.el);
}
const CHAPTERS = [['home', 'Start', START], ['sea', 'Sea', 1720], ['reef', 'Skills', 5300], ['land', 'First code', 8650],
  ['port', 'Port', 11650], ['sky', 'Architect', 14000], ['helm', 'Tech lead', 15950], ['camp', 'Beyond work', 17600], ['contact', 'Contact', END]];
$('chapters').innerHTML = CHAPTERS.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('');

// ---------- text version ----------
$('text').innerHTML = `<div><div class="top"><div><h1>${esc(R.name)}</h1><p><b>${esc(R.title)}</b>, ${esc(R.city)}</p></div><button id="close-text" type="button">Back to the voyage</button></div>
<p style="margin-top:14px">${esc(R.profile)}</p>
<p style="margin-top:10px"><a href="mailto:${esc(R.email)}">${esc(R.email)}</a><br>${R.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.text)}</a>`).join('<br>')}</p>
<h2>Work experience</h2>${R.jobs.map(j => `<h3>${esc(j.role)}, ${esc(j.org)}</h3><p class="when">${esc(j.dates)}</p><p>${esc(j.text)}</p>${j.tech.length ? `<p><b>${esc(j.tech.join(', '))}</b></p>` : ''}`).join('')}
<h2>Skills</h2><div class="cols">${R.skills.map(g => `<div><h3>${esc(g.group)}</h3><div class="lv">${g.items.map(([n, v]) => `<span>${esc(n)}</span><i role="img" aria-label="${v} out of 100" style="--v:${v}%"></i>`).join('')}</div></div>`).join('')}</div>
<h2>Education</h2>${R.education.map(e => `<h3>${esc(e.what)}, ${esc(e.org)}</h3><p class="when">${esc(e.dates)}</p>`).join('')}
<h2>More</h2><div class="cols">${[['Languages', R.languages], ['Awards and distinctions', R.awards], ['Research projects', R.research], ['Conferences and meetups', R.conferences], ['Interests', R.interests], ['Memberships', R.memberships]].map(([h, a]) => `<div><h3>${h}</h3>${list(a)}</div>`).join('')}</div></div>`;
const showText = on => {
  $('text').hidden = !on; $('stage').inert = on; document.querySelector('header').inert = on;
  document.documentElement.style.overflow = on ? 'hidden' : '';
  $(on ? 'close-text' : 'open-text').focus();
};
$('open-text').onclick = () => showText(true);
$('close-text').onclick = () => showText(false);

// ---------- maths ----------
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = t => t * t * (3 - 2 * t), hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const { sin, cos, PI, abs, floor } = Math;
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t)).toString(16).padStart(2, '0')).join('');
const track = (keys, x) => { // smooth interpolation through [x, v1, v2...]
  let i = 0; while (i < keys.length - 2 && x > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1], t = clamp((x - a[0]) / (b[0] - a[0]), 0, 1);
  return a.slice(1).map((v, k) => typeof v === 'string' ? mix(v, b[k + 1], t) : lerp(v, b[k + 1], ease(t)));
};
// hero feet y, camera y
const PATH = [[0, 700, 0], [3200, 700, 0], [3420, 860, 90], [4000, 1210, 800], [7550, 1130, 800], [LAND, 740, 0],
  [13480, 740, 0], [14000, 130, -560], [14700, 130, -560], [15400, 700, 0], [16850, 700, 0], [17200, 740, 0], [END, 740, 0]];
// sky top, sky bottom, far hills, near scenery, ground, ground shade, night 0..1
const SKY = [
  [0, '#4db6dc', '#ffe3b8', '#86bccb', '#4f94a8', '#f0d08e', '#d9b06c', 0],
  [7800, '#3fb0e0', '#d9f3f2', '#9ccfd6', '#6fb0bd', '#f3d796', '#dcb56f', 0],
  [9300, '#47aee2', '#e4f4ea', '#9fcfcf', '#6ea9b5', '#8cc66a', '#5f9a4d', 0],
  [11200, '#54b0da', '#f4efd8', '#9cc3c9', '#6895a5', '#a9b0ad', '#7d8788', 0],
  [12500, '#58b1dd', '#fae9cc', '#a5c4c0', '#729ba0', '#8fc069', '#61944b', 0],
  [14300, '#3d8fd0', '#cfeaf5', '#a5c4c0', '#729ba0', '#8fc069', '#61944b', 0],
  [15800, '#5a5aa6', '#ffa37c', '#8a6b9b', '#5d4a80', '#6f7c5c', '#4c5846', .1],
  [17500, '#151f4a', '#41518c', '#2b3a70', '#1c2a55', '#2f5450', '#1f3b3e', 1],
  [19400, '#151f4a', '#4a5594', '#2b3a70', '#1c2a55', '#2f5450', '#1f3b3e', 1],
  [END, '#4a4f9a', '#ffb58f', '#7f6596', '#54456f', '#8b8078', '#675d5c', .25],
];
const JUMPS = [[3200, 3480, 150], [8420, 8700, 120], [9210, 9490, 130], [10170, 10450, 130], [11180, 11500, 170], [11560, 11880, 170], [12230, 12510, 130], [13040, 13320, 130], [16850, 17200, 110], [17330, 17610, 130], [18130, 18410, 120], [18880, 19160, 130], [19620, 19900, 130]];
const jump = x => { for (const [a, b, h] of JUMPS) if (x > a && x < b) { const t = (x - a) / (b - a); return h * 4 * t * (1 - t); } return 0; };
const ground = x => x < 7650 ? FLOOR + 14 * sin(x / 170) : x < LAND ? lerp(FLOOR, GROUND, ease((x - 7650) / (LAND - 7650))) : x > 15330 && x < 17130 ? 1000 : GROUND;

// ---------- drawing kit ----------
const cv = $('world'), g = cv.getContext('2d');
let W = 1440, S = 1, off = 430, cam = 0, camY = 0, T = 0, vw = 0, vh = 0;
const poly = (c, ...p) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
const box = (c, x, y, w, h, r = 0) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const disc = (c, x, y, r, ry = r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, 7); g.fill(); };
const line = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
const path = (c, d) => { g.fillStyle = c; g.fill(P[d] ||= new Path2D(d)); }, P = {};
const text = (s, x, y, size, c, font = '"Lilita One"', al = 'center') => { g.fillStyle = c; g.font = `${font === 'body' ? '700 ' : ''}${size}px ${font === 'body' ? 'Figtree' : font},sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const at = (x, y, f, r = 0, sx = 1) => { g.save(); g.translate(x, y); if (r) g.rotate(r); if (sx !== 1) g.scale(sx, abs(sx)); f(); g.restore(); };
const sign = (s, x, y, w, c = '#fffdf6', ink = '#0f2c40', size = 26) => { box(c, x - w / 2, y - 24, w, 48, 8); text(s, x, y + 2, size, ink); };
const limb = (c, w, x, y, a, l1, b, l2) => { const kx = x + sin(a) * l1, ky = y + cos(a) * l1, ex = kx + sin(b) * l2, ey = ky + cos(b) * l2; line(c, w, x, y, kx, ky, ex, ey); return [ex, ey]; };

// ---------- hero ----------
// where the hero changes clothes: [from x, outfit]
const WARDROBE = [[0, 'sailor'], [3340, 'diver'], [8330, 'dev'], [13400, 'super'], [15400, 'dev'], [17270, 'explorer'], [19300, 'paladin']];
const SWORD = 19300, BOOTH = 13400; // the sword turns the explorer into a paladin
const LOOK = { // shirt, back sleeve, trousers, back leg, shoes, hands
  sailor: ['#fffdf6', '#ddd6c2', '#f7f3e6', '#ddd6c2', '#0f2c40', '#f2bd97'],
  dev: ['#23262e', '#15171d', '#33557c', '#284567', '#ff5a4e', '#f2bd97'],
  diver: ['#d9c08c', '#b89c66', '#d9c08c', '#b89c66', '#6b4a2c', '#8a5a35'],
  super: ['#1f6fb5', '#17558c', '#1f6fb5', '#17558c', '#ff5a4e', '#ff5a4e'],
  paladin: ['#c3cedb', '#8c9bb0', '#c3cedb', '#8c9bb0', '#a3b1c4', '#e3e9f3'],
  explorer: ['#7a4a2b', '#5c351d', '#c9ad7c', '#a98e60', '#4a2c1d', '#f2bd97'],
};
const outfitAt = x => WARDROBE.reduce((o, [from, n]) => x >= from ? n : o, 'sailor');
function face() {
  g.strokeStyle = '#1b1413'; g.lineWidth = 4;
  for (const x of [5, 25]) { g.fillStyle = '#ffffffaa'; g.beginPath(); g.arc(x, -128, 9.5, 0, 7); g.fill(); g.stroke(); }
  const blink = T % 4 > 3.87 ? .5 : 3.4; disc('#1b1413', 7, -128, 2.8, blink); disc('#1b1413', 26, -128, 2.8, blink);
  path('#8c2f2a', 'M-1-115Q9-111 20-115Q18-103 9-103Q1-103-1-115Z'); path('#ffffff', 'M1-114Q9-111 18-114L17-110Q9-107 2-110Z');
}
function sword() { disc('#ffe9a033', 0, -56, 20, 56); line('#e3e9f3', 9, 0, -14, 0, -98); line('#ffffff', 3, -2, -16, -2, -96); line('#ffc845', 8, -18, -13, 18, -13); line('#5c351d', 8, 0, -8, 0, 12); disc('#ffc845', 0, 16, 6); }
function hero(mode, ph, outfit, armed) {
  const skin = '#f2bd97', skin2 = '#dc9d78', hair = '#4a2c1d', [shirt, sleeve2, legs, legs2, shoe, hand] = LOOK[outfit];
  const is = o => outfit === o, run = mode === 'walk', s = run ? sin(ph) : 0, air = mode === 'jump', swim = mode === 'swim', fly = mode === 'fly';
  const leg = (k, back) => {
    let a, b;
    if (run) { a = s * k * .7; b = a - .25 - Math.max(0, -cos(ph) * k) * .9; }
    else if (air) { a = k > 0 ? .9 : -.4; b = k > 0 ? -.3 : -1; }
    else if (swim) { a = sin(ph * 1.6) * k * .45; b = a - .2; }
    else if (fly) { a = k > 0 ? -.05 : -.2; b = k > 0 ? -.1 : -.7; }
    else { a = k * .1; b = a * .3; }
    const [x, y] = limb(back ? legs2 : legs, is('diver') ? 21 : 17, k * 4, -48, a, 22, b, 20);
    at(x, y, () => { box(shoe, -8, -5, 24, 12, 6); if (is('diver')) box('#c9853f', -9, 3, 27, 6, 2); if (is('super') || is('explorer')) box(shoe, -9, -14, 17, 14, 4); }, swim || fly ? 1.1 : -b * .4);
  };
  const arm = (k, back) => {
    let a, b;
    if (armed && k > 0) { a = air ? 1.5 : .5 - s * .2; b = air ? 2.2 : 1.6; if (mode === 'stand') { a = 1.15; b = 1.65; } }
    else if (run) { a = -s * k * .8; b = a + .7; } else if (air) { a = k > 0 ? 2.3 : -2; b = a; }
    else if (swim) { a = 2 + sin(ph * .8 + (k > 0 ? 0 : 2.4)) * 1.1; b = a + .3; } else if (fly) { a = k > 0 ? 2 : -.5; b = k > 0 ? 2.6 : .7; }
    else if (mode === 'helm') { a = 1.1; b = 1.7 + k * .15; } else { a = k * .25; b = a + .2; }
    const [x, y] = limb(back ? sleeve2 : shirt, is('diver') ? 18 : 14, 0, -84, a, fly && k > 0 ? 30 : 19, b, fly && k > 0 ? 34 : 17);
    if (armed && k > 0) at(x, y, sword, .5);
    disc(back && hand === skin ? skin2 : hand, x, y, 8);
  };
  g.translate(0, run ? -abs(cos(ph)) * 5 : 0);
  if (is('super')) { // the cape hangs from the shoulders and flaps behind
    const f = i => sin(T * 7 - i) * (fly ? 9 : 4), l = fly ? 1 : .55; g.fillStyle = '#ff5a4e'; g.beginPath(); g.moveTo(12, -98); g.bezierCurveTo(-40, -100, -50 * l + f(0), -60, -72 * l + f(1), fly ? 24 : -14);
    g.quadraticCurveTo(-46 * l + f(2), fly ? 14 : -20, -30 * l + f(2), fly ? 34 : -8); g.quadraticCurveTo(-14, fly ? 6 : -20, -4, -60); g.closePath(); g.fill();
    line('#d9443a', 4, -14, -88, -38 * l + f(1) * .6, -40, -46 * l + f(2), fly ? 8 : -22);
  }
  if (is('paladin')) { // blue cloak
    const f = i => sin(T * 3 - i) * 4 + (run ? 6 : 0); path('#2b5fc0', 'M10-98C-26-100-34-60-34-40L-10-40Z'); g.fillStyle = '#2b5fc0'; g.beginPath(); g.moveTo(8, -98); g.bezierCurveTo(-30, -98, -36, -60, -46 - f(1), -10); g.quadraticCurveTo(-28 - f(2), -2, -6, -10); g.closePath(); g.fill(); line('#1f4796', 4, -16, -84, -30 - f(1), -14);
  }
  arm(-1, true); leg(-1, true); leg(1, false);
  box(shirt, -20, -97, 40, 54, 15);
  if (is('sailor')) for (let i = 0; i < 4; i++) box('#1f5f8b', -20, -84 + i * 10, 40, 4);
  if (is('dev')) { box('#383c48', -20, -90, 7, 40, 4); line('#5b6170', 2, 6, -94, 7, -50); }
  if (is('diver')) { box(shirt, -23, -97, 46, 56, 14); box('#6b4a2c', -23, -56, 46, 9, 3); box('#c9853f', 2, -58, 13, 13, 3); box('#8d98a3', -4, -84, 22, 19, 4); }
  if (is('super')) { box('#ffc845', -20, -56, 40, 8, 3); disc('#ffc845', 6, -76, 13); text('D', 6, -75, 19, '#d9443a'); }
  if (is('explorer')) { path('#f4ead2', 'M0-97L18-95L17-50L8-50Z'); line('#d8c393', 2, 11, -88, 13, -54); box('#3b2314', -20, -53, 40, 7, 2); box('#ffc845', 7, -54, 9, 9, 2); line('#3b2314', 5, -14, -94, 16, -56);
    g.strokeStyle = '#3b2314'; g.lineWidth = 4; for (const q of [9, 5]) { g.beginPath(); g.arc(-14, -40, q, 0, 7); g.stroke(); } }
  if (is('paladin')) { // breastplate, tabard with a golden sun
    box('#e3e9f3', -20, -97, 40, 30, 14); path('#fffdf6', 'M-9-92L19-92L21-30Q6-22-10-30Z'); box('#ffc845', -20, -56, 41, 7, 3);
    for (let i = 0; i < 8; i++) { const a = i * PI / 4; line('#ffc845', 3, 9, -71, 9 + cos(a) * 10, -71 + sin(a) * 10); } disc('#ffc845', 9, -71, 5.5);
  }
  if (is('diver')) { // copper helmet
    box('#a8642c', -27, -106, 54, 15, 7); for (let i = 0; i < 4; i++) disc('#f0c27a', -18 + i * 12, -98, 2.6);
    disc('#c9853f', 0, -136, 39); g.save(); g.beginPath(); g.arc(0, -136, 39, 0, 7); g.clip(); disc('#a8642c', -22, -112, 40, 30); disc('#e5ab63', 4, -168, 22, 9); g.restore();
    box('#a8642c', -9, -182, 18, 12, 4); disc('#8a4f22', -24, -136, 11); disc('#2d6f86', -24, -136, 7);
    disc('#8a4f22', 13, -130, 29); disc('#f0c27a', 13, -130, 26); g.save(); g.beginPath(); g.arc(13, -130, 22, 0, 7); g.clip(); disc(skin, 13, -130, 24); at(1, -2, () => { box(hair, -20, -158, 60, 16); face(); }); disc('#bdeaf433', 13, -130, 24); poly('#ffffff59', -6, -118, 12, -156, 20, -156, 2, -116); g.restore();
    for (let i = 0; i < 6; i++) disc('#8a4f22', 13 + cos(i * PI / 3) * 25.5, -130 + sin(i * PI / 3) * 25.5, 2.4);
  } else {
    box(skin2, -8, -108, 16, 16, 6); disc(skin2, -25, -126, 7); box(skin, -29, -160, 58, 58, 26);
    if (!is('paladin')) path(hair, 'M-31-128C-40-160-20-180 4-176C26-178 36-160 30-146C18-142 6-146-6-152C-10-142-18-140-19-128Z');
    line('#1b1413', 3, -5, -129, -22, -131); face();
    if (is('sailor')) { box('#0f2c40', -31, -162, 60, 12, 5); path('#fffdf6', 'M-36-164C-40-190 38-190 34-164Z'); box('#0f2c40', 14, -156, 26, 6, 3); disc('#ffc845', 10, -170, 6); }
    if (is('explorer')) { path('#6b4327', 'M-30-154C-32-192-16-200 0-191C14-202 32-190 30-154Z'); path('#2e1a0e', 'M-31-164L31-164L31-153L-31-153Z'); path('#7d5131', 'M-52-150C-34-162 34-162 54-148C40-143 28-150 0-150C-26-150-40-142-52-150Z'); }
    if (is('paladin')) { // open helmet, so that the smile stays visible
      path('#2b5fc0', 'M-4-184C-20-214-58-206-62-164C-50-176-38-176-28-166Z'); path('#c3cedb', 'M-35-104C-42-196 40-204 35-150L-8-146L-10-104Z'); path('#e3e9f3', 'M-14-180C4-192 30-182 33-156L-6-152Z');
      path('#ffc845', 'M-12-153L37-157L37-148L-4-144L-6-104L-14-104Z'); path('#fffdf6', 'M-20-146C-34-164-52-168-60-162C-52-158-52-152-56-148C-48-146-46-140-48-134C-38-134-28-134-20-138Z'); disc('#ffc845', -20, -142, 6); }
  }
  arm(1, false);
  if (is('paladin')) { disc('#8c9bb0', -9, -86, 12, 11); disc('#e3e9f3', -9, -89, 11, 9); line('#ffc845', 3, -18, -82, 0, -82); }
}
// a burst of smoke hides each costume change
function poof(x, y) { for (const [cx] of WARDROBE) { const d = abs(hx - cx); if (!cx || cx === BOOTH || d > 75) continue; const k = 1 - d / 75; g.globalAlpha = Math.min(1, k * 1.8);
  for (let i = 0; i < 9; i++) { const a = i * 2.4 + cx; disc(i % 2 ? '#fffdf6' : '#dbe9ee', x + cos(a) * (18 + (1 - k) * 75), y - 85 + sin(a) * (45 + (1 - k) * 60), 22 + k * 28); } g.globalAlpha = 1; } }
function booth() { const x = BOOTH, y = GROUND, c = '#cf2f2b', d = '#9d1f1f', shake = abs(hx - x) < 55 ? sin(T * 40) * 2 : 0; at(x + shake, y, () => {
  box(d, -72, -12, 144, 14, 3); box(c, -65, -232, 130, 222, 6); path(c, 'M-70-228C-60-262 60-262 70-228Z'); box(d, 45, -228, 20, 216, 3);
  box('#fffdf6', -52, -226, 94, 24, 3); text('TELEFON', -5, -213, 19, '#23262e');
  box('#dff1f2', -52, -192, 94, 170, 3); poly('#ffffff', -52, -60, 20, -192, 42, -192, -52, -22); for (let i = 1; i < 3; i++) box(c, -52 + i * 31.3 - 3, -192, 6, 170); for (let i = 1; i < 5; i++) box(c, -52, -192 + i * 34 - 2, 94, 5); disc('#ffc845', 36, -105, 5); }); }
function pigeon(x, y, d) { at(x, y, () => {
  const f = sin(T * 12) * .7; at(2, -4, () => path('#7d8ba0', 'M-14 0C-10-40 10-46 26-44C20-26 16-6 12 2Z'), f - .3);
  path('#95a3b8', 'M-44 2L-22-6C-6-16 16-16 24-20C34-30 46-22 44-12C44 6 16 18-8 12C-22 12-34 10-44 2Z');
  path('#5fa58f', 'M24-20C20-10 26-2 38 0C44-6 44-10 44-14C42-24 32-26 24-20Z'); poly('#e9a13b', 43, -16, 54, -11, 43, -9); disc('#1b1413', 37, -16, 2.6);
  at(2, -2, () => path('#b9c4d4', 'M-14 0C-22-36-6-46 12-46C14-28 14-6 10 4Z'), f);
  box('#fffdf6', 40, -8, 30, 20, 2); line('#0f2c40', 2, 41, -7, 55, 4, 69, -7); disc('#ff5a4e', 55, 5, 4);
}, 0, d * .8); }

// ---------- scenery ----------
function boat(x, sail, medical) { at(x, 700 + sin(T * 1.4) * 4, () => {
  line('#7a4a2b', 10, 60, 5, 60, -345); line('#0f2c4066', 2, 60, -340, 235, -20); line('#0f2c4066', 2, 60, -340, -215, -20);
  path(sail, 'M72-325C150-240 190-140 205-45L72-45Z'); path('#0f2c4018', 'M72-120C130-110 170-90 196-90L205-45L72-45Z');
  path('#fffdf6', 'M48-335C-70-250-130-160-150-60L48-60Z'); path('#0f2c4014', 'M48-140C-40-130-100-110-136-105L-150-60L48-60Z');
  if (medical) { box('#ff5a4e', -30, -190, 24, 78, 4); box('#ff5a4e', -57, -163, 78, 24, 4); }
  poly('#ff5a4e', 60, -350, 115, -338 + sin(T * 4) * 5, 60, -322);
  path('#8a4f2d', 'M-235-22L250-22C235 40 200 90 160 120L-170 120C-210 90-230 40-235-22Z');
  path('#6b3a20', 'M-222 40L228 40C210 80 185 105 160 120L-170 120C-200 100-215 70-222 40Z');
  box('#f2c879', -240, -30, 496, 13, 6); for (const i of [-130, -60, 130]) { disc('#f2c879', i, 14, 13); disc('#1c4a66', i, 14, 8); }
}); }
const wheel = x => at(x, 640 + sin(T * 1.4) * 4, () => { for (let i = 0; i < 4; i++) { const a = i * PI / 4; line('#6b3a20', 6, -cos(a) * 36, -sin(a) * 36, cos(a) * 36, sin(a) * 36); } g.strokeStyle = '#a8653a'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 25, 0, 7); g.stroke(); disc('#ffc845', 0, 0, 7); }, hx / 160);
const waves = (x0, x1, y, amp, c, sp) => { g.fillStyle = c; g.beginPath(); g.moveTo(x0, y + 1000); for (let x = x0; x <= x1; x += 14) g.lineTo(x, y + sin(x / 48 + T * sp) * amp + sin(x / 23 - T) * amp * .3); g.lineTo(x1, y + 1000); g.fill(); };
const mermaid = (x, y, hair, tail, label, k) => at(x, y + sin(T * 1.3 + k) * 14, () => {
  const w = sin(T * 2 + k) * 10;
  g.fillStyle = tail; g.beginPath(); g.moveTo(-24, -5); g.bezierCurveTo(-42, 60, -10, 110, 40 + w, 128); g.bezierCurveTo(60 + w, 100, 24, 60, 24, -5); g.fill();
  at(46 + w, 122, () => path(tail, 'M-14-8C10-40 44-40 62-26C44-14 36 0 42 26C22 26-2 18-14-8Z'), .15 + w / 60);
  for (let i = 0; i < 4; i++) disc('#ffffff33', -8 + i * 6, 14 + i * 22, 11, 5);
  path(hair, 'M-34-70C-48-150 44-150 38-74C46-40 40-8 26 8C4-8-10-8-30 14C-46-8-42-40-34-70Z');
  box(tail, -23, -52, 46, 54, 16); box('#e8ab86', -7, -64, 14, 18, 6); box('#f6c7a4', -25, -115, 50, 54, 24);
  path(hair, 'M-28-88C-34-134 34-134 28-88C18-104 2-108-10-106C-18-102-24-98-28-88Z');
  disc('#1b1413', -9, -86, 3.4, 4.4); disc('#1b1413', 11, -86, 3.4, 4.4); disc('#ff8f8055', -16, -77, 6, 4); disc('#ff8f8055', 18, -77, 6, 4); line('#a5533f', 3, -4, -75, 1, -72, 6, -75);
  disc('#ff5a4e', 20, -112, 8); disc('#ffc845', 20, -112, 3);
  line('#f6c7a4', 11, -20, -40, -40, -14, -34, 12); line('#f6c7a4', 11, 20, -40, 42, -14, 36, 12);
  box('#fffdf6', -66, 6, 132, 44, 12); text(label, 0, 29, 26, '#0f2c40');
});
const fish = (x, y, c, s, d) => at(x, y, () => { const w = sin(T * 7 + x) * 5; poly(c, -22, 0, -44, -15 + w, -44, 15 + w); disc(c, 0, 0, 28, 17); path('#ffffff55', 'M-18 8C-4 18 14 14 22 6C10 10-6 10-18 8Z'); disc('#fff', 14, -4, 6); disc('#1b1413', 16, -4, 3); }, 0, s * d);
const REEF = []; { let x = 5400; const C = ['#ff6b5e', '#ffb43d', '#ff8fb0', '#a98bf0'];
  R.skills.forEach((s, k) => { REEF.push({ x, head: s.group }); x += 105; s.items.forEach(([n, v]) => { REEF.push({ x, n, v, c: C[k % 4] }); x += 108; }); x += 15; }); }
function coral({ x, head, n, v, c }) {
  const y = ground(x);
  if (head) { box('#7a4a2b', x - 6, y - 200, 12, 210, 4); at(x, y - 205, () => sign(head, 0, 0, 128, '#f2c879', '#4a2c1d', 28), -.05); return; }
  const H = 350, h = H * v / 100, b = y - 46;
  box('#ffffff26', x - 24, b - H, 48, H, 24);
  g.save(); g.beginPath(); g.roundRect(x - 24, b - H, 48, H, 24); g.clip();
  box(c, x - 24, b - h, 48, h + 5, 14); box('#ffffff40', x - 17, b - h + 8, 8, h, 4); box('#00000018', x + 10, b - h, 14, h + 5);
  for (let i = 0; i < h - 20; i += 38) disc('#ffffff66', x + (i / 38 % 2 ? 8 : -3), b - 16 - i, 5);
  g.restore();
  for (const k of [-1, 0, 1]) line(c, 9, x + k * 9, b - h + 6, x + k * 17 + sin(T * 1.6 + x + k) * 4, b - h - 20);
  box('#fffdf6', x - 52, b - 4, 104, 34, 9); text(n, x, b + 14, 18, '#0f2c40', 'body');
}
const windows = (x, y, nx, ny, dx, dy, w, h, c) => { for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) box(c, x + i * dx, y + j * dy, w, h, 3); };
const crate = (x, c = '#c98a4b') => { box(c, x - 36, 670, 72, 72, 5); box('#0000001f', x + 16, 670, 20, 72, 5); line('#7a4a2b', 6, x - 28, 678, x + 28, 734); line('#7a4a2b', 6, x + 28, 678, x - 28, 734); };
const container = (x, y, c, s) => { box(c, x - 105, y - 88, 210, 88, 4); for (let i = 0; i < 12; i++) box('#00000022', x - 98 + i * 17, y - 80, 6, 72); if (s) text(s, x, y - 44, 28, '#fff'); };
const lamp = x => { box('#1b2440', x - 4, 560, 8, 182, 3); box('#ffd879', x - 14, 535, 28, 32, 8); disc('#ffd87933', x, 550, 60); };
const tree = (x, y, h, c) => { box('#4b3426', x - 7, y - h * .3, 14, h * .32); for (let i = 0; i < 3; i++) poly(c, x, y - h + i * h * .2, x - h * (.17 + i * .055), y - h * (.52 - i * .17), x + h * (.17 + i * .055), y - h * (.52 - i * .17)); };
const house = (x, w, h, c, k) => { const y = GROUND - h; box(c, x, y, w, h);
  if (k % 3 === 0) poly(c, x, y + 1, x + w * .5, y - 90, x + w, y + 1); else if (k % 3 === 1) { box(c, x + w * .18, y - 38, w * .64, 40); poly(c, x + w * .28, y - 36, x + w / 2, y - 82, x + w * .72, y - 36); disc('#fffdf6', x + w / 2, y - 26, 10); } else { g.fillStyle = c; g.beginPath(); g.arc(x + w / 2, y + 1, w / 2, PI, 0); g.fill(); }
  box('#0000001c', x + w * .78, y, w * .22, h); box('#fffdf6', x, y - 3, w, 7); windows(x + 18, y + 26, 3, floor((h - 120) / 62), (w - 26) / 3, 62, 22, 36, '#ffe6a6'); box('#5b3322', x + w / 2 - 17, GROUND - 62, 34, 62, 14); };

// [x, half width, draw] – drawn only when on screen
const THINGS = [
  [1180, 200, () => { path('#7b8f8c', 'M980 800C1010 720 1090 690 1180 700C1290 690 1340 740 1370 800Z'); poly('#fffdf6', 1130, 705, 1148, 420, 1212, 420, 1230, 705); poly('#ff5a4e', 1136, 610, 1142, 520, 1218, 520, 1224, 610); poly('#00000018', 1195, 420, 1212, 420, 1230, 705, 1200, 705); box('#0f2c40', 1136, 408, 88, 14, 4); box('#ffe08a', 1155, 362, 50, 48, 4); poly('#ff5a4e', 1146, 364, 1180, 325, 1214, 364); poly('#fff3bf55', 1205, 385, 1560, 320, 1560, 450); }],
  [2140, 150, () => { at(2140, 768 + sin(T * 1.7) * 6, () => { poly('#ff5a4e', -34, 20, -18, -80, 18, -80, 34, 20); box('#fffdf6', -27, -44, 54, 20); line('#0f2c40', 5, 0, -80, 0, -118); disc('#ffc845', 0, -124, 9); }, sin(T * 1.7) * .08); }],
  [2960, 200, () => at(2960, 772, () => { path('#0f4a68', 'M-120 30C-90-50 40-70 90 0C110 0 128-20 130-44C146-30 170-34 180-48C184-10 150 30 100 36Z'); disc('#fff', -72, -4, 5); line('#dff5fa', 6, -40, -48, -46, -80, -66, -92); line('#dff5fa', 6, -40, -48, -34, -80, -14, -92); })],
  [3980, 120, () => mermaid(3900, 1300, '#c8452f', '#2fb59b', R.topSkills[0], 0)],
  [4330, 120, () => mermaid(4300, 1360, '#f1b941', '#7c6fe0', R.topSkills[1], 2)],
  [4700, 120, () => mermaid(4700, 1300, '#3a2b50', '#ff7d92', R.topSkills[2], 4)],
  [5080, 200, () => { const y = 1600; path('#8a5a35', `M4950 ${y + 10}L4950 ${y - 50}L5120 ${y - 50}L5120 ${y + 10}Z`); path('#a8703f', `M4944 ${y - 48}C4944 ${y - 110} 5126 ${y - 110} 5126 ${y - 48}Z`); box('#ffc845', 5020, y - 62, 30, 32, 4); for (let i = 0; i < 5; i++) disc('#ffd76a', 5140 + i * 16, y + 4 - i % 2 * 8, 10, 7); }],
  [8560, 40, () => { line('#a5713f', 30, 8515, 728, 8605, 724); line('#8a5a35', 10, 8570, 720, 8590, 690); disc('#d9a566', 8515, 728, 12, 14); }],
  [8330, 130, () => { line('#8a5a35', 18, 8330, 745, 8345, 640, 8375, 530); for (const a of [-2.7, -2, -1.2, -.4, .3]) at(8375, 530, () => path('#3f9d5a', 'M0 0C30-34 90-30 120 12C84-4 40-2 0 8Z'), a); }],
  [8800, 330, () => { poly('#ff5a4e', 8720, 742, 8830, 540, 8940, 742); poly('#d9443a', 8830, 540, 8940, 742, 8985, 742); poly('#5b1f1a', 8800, 742, 8830, 610, 8862, 742); poly('#ffc845', 8830, 540, 8830, 500, 8872, 516); }],
  [9350, 40, () => crate(9350)],
  [9650, 260, () => { for (const [x, h, c] of [[9560, 330, '#22408f'], [9720, 420, '#122a66'], [10130, 270, '#22408f']]) { box('#0c1530', x - 75, 742 - h, 150, h, 22); box(c, x - 66, 752 - h, 132, h - 22, 15); box('#0c1530', x - 18, 760 - h, 36, 9, 5); windows(x - 46, 790 - h, 3, floor((h - 100) / 48), 36, 48, 24, 24, '#ffffff38'); } sign('Samsung', 9720, 660, 130, '#fffdf6', '#122a66', 24); }],
  [10310, 40, () => { crate(10310, '#d99a57'); }],
  [10650, 260, () => { box('#e9f1f5', 10480, 520, 300, 222); poly('#fffdf6', 10455, 520, 10630, 420, 10805, 520); poly('#0000000f', 10630, 420, 10805, 520, 10630, 520); disc('#2f7fc4', 10630, 485, 20); for (let i = 0; i < 5; i++) { box('#c7d8e1', 10500 + i * 56, 575, 34, 150); box('#fff', 10500 + i * 56, 575, 13, 150); } box('#2f7fc4', 10480, 520, 300, 48); text('Blue Services', 10630, 546, 30, '#fff'); box('#cfdde4', 10465, 722, 330, 20, 3); }],
  [11340, 110, () => container(11340, 742, '#ef7a1a')],
  [11720, 110, () => container(11720, 742, '#1f5f8b')],
  [11640, 420, () => { const c = '#d8443a'; line(c, 16, 11440, 742, 11470, 250); line(c, 16, 11600, 742, 11570, 250); line(c, 10, 11452, 560, 11588, 560); line(c, 10, 11455, 560, 11575, 300); box(c, 11380, 235, 620, 24, 4); line(c, 7, 11520, 240, 11520, 130, 11980, 240); line(c, 7, 11520, 130, 11390, 240); box('#fffdf6', 11490, 262, 60, 46, 6); const s = sin(T * .9) * 10; line('#33414c', 4, 11880, 258, 11850 + s, 415); line('#33414c', 4, 11880, 258, 11930 + s, 415); container(11890 + s, 500, '#ef7a1a', 'Hapag-Lloyd'); }],
  [12180, 160, () => { container(12200, 742, '#2c8f7b'); container(12200, 654, '#d8443a'); }],
  [12370, 50, () => { [['#ff5a4e', 0], ['#2f7fc4', 1], ['#ffc845', 2]].forEach(([c, i]) => { box(c, 12326 + i * 6, 716 - i * 24, 88 - i * 8, 24, 4); box('#fffdf6', 12334 + i * 6, 721 - i * 24, 80 - i * 8, 5); }); }],
  [12650, 260, () => { box('#f7c873', 12480, 520, 330, 222, 4); box('#00000014', 12730, 520, 80, 222); poly('#c74f3a', 12455, 524, 12520, 440, 12770, 440, 12835, 524); box('#f7c873', 12605, 400, 80, 60); poly('#c74f3a', 12595, 402, 12645, 355, 12695, 402); disc('#fffdf6', 12645, 430, 17); line('#0f2c40', 3, 12645, 420, 12645, 430, 12653, 434); sign('infoShare Academy', 12645, 556, 250, '#fffdf6', '#0f2c40', 25); windows(12505, 605, 2, 1, 62, 0, 42, 62, '#cdeaf2'); windows(12690, 605, 2, 1, 62, 0, 42, 62, '#cdeaf2'); box('#7a4a2b', 12618, 640, 54, 102, 5); }],
  [13180, 50, () => { box('#2f5f4a', 13135, 660, 90, 60, 4); text('aha!', 13180, 691, 28, '#fff'); line('#7a4a2b', 6, 13148, 720, 13140, 742); line('#7a4a2b', 6, 13212, 720, 13220, 742); }],
  ...[[13700, 330, 1.1], [14050, 230, .9], [14500, 270, 1.3], [14950, 240, 1], [13950, -450, .8], [14650, -440, .9]].map(([x, y, s]) => [x, 260, () => puff(x + sin(T * .3 + x) * 12, y, s, '#fffdf6', '#cfe6f1')]),
  [16660, 300, () => { path('#6b5a78', 'M16400 800C16430 730 16880 730 16920 800Z'); box('#fff6ec', 16500, 470, 300, 280, 6); box('#e5cfd2', 16720, 470, 80, 280, 6); box('#ff5a4e', 16640, 412, 20, 66, 3); box('#ff5a4e', 16617, 435, 66, 20, 3); sign('Datacapt', 16650, 510, 170, '#0f2c40', '#fff', 28); windows(16530, 555, 5, 3, 52, 58, 32, 36, '#ffcf86'); }],
  [17470, 40, () => { line('#5b3d2b', 34, 17425, 726, 17515, 726); disc('#b98a5c', 17425, 726, 14, 17); }],
  [17630, 60, () => { box('#6e7fa8', 17580, 690, 100, 52, 4); box('#8394bd', 17600, 650, 60, 42, 4); path('#ffc845', 'M17608 575L17652 575C17652 610 17645 625 17634 628L17634 640L17646 650L17614 650L17626 640L17626 628C17615 625 17608 610 17608 575Z'); g.strokeStyle = '#ffc845'; g.lineWidth = 6; for (const x of [17606, 17654]) { g.beginPath(); g.arc(x, 594, 11, 0, 7); g.stroke(); } }],
  [18270, 40, () => crate(18270, '#8b6a52')], [18060, 60, () => lamp(18060)], [18860, 60, () => lamp(18860)],
  [19020, 50, () => { at(19000, 700, () => { box('#fffdf6', -34, -34, 68, 68, 12); for (const [a, b] of [[-17, -17], [17, 17], [0, 0], [17, -17], [-17, 17]]) disc('#0f2c40', a, b, 6); }, -.2); at(19050, 712, () => { box('#ff5a4e', -27, -27, 54, 54, 10); disc('#fff', -11, -11, 5); disc('#fff', 11, 11, 5); }, .25); }],
  [19280, 160, () => { box('#5b3d2b', 19100, 690, 130, 14, 4); box('#5b3d2b', 19115, 700, 12, 42); box('#5b3d2b', 19203, 700, 12, 42); box('#fffdf6', 19138, 600, 54, 44, 2); for (let i = 0; i < 3; i++) box('#8a97a8', 19144, 608 + i * 10, 40 - i * 9, 4); path('#26314f', 'M19118 692L19128 640L19202 640L19212 692Z'); for (let i = 0; i < 12; i++) disc('#dfe6f5', 19134 + i % 6 * 12.5, 662 + floor(i / 6) * 14, 4);
    if (hx < SWORD) at(SWORD, 642, sword, PI); path('#6e7fa8', 'M19262 744C19268 712 19334 712 19340 744Z'); }],
  [19500, 130, () => { line('#5b3d2b', 16, 19455, 738, 19545, 724); line('#74503a', 16, 19455, 724, 19545, 738); const f = sin(T * 9) * 8; disc('#ff9d4d26', 19500, 690, 130); path('#ff7a3d', 'M19462 728C19455 680 19490 670 19496 610C19530 650 19550 690 19536 728Z'); g.fillStyle = '#ffd05a'; g.beginPath(); g.moveTo(19480, 728); g.quadraticCurveTo(19478, 690, 19502 + f, 655); g.quadraticCurveTo(19528, 700, 19520, 728); g.fill(); }],
  [19760, 40, () => crate(19760, '#8b6a52')],
  [20900, 1050, () => { const C = ['#d9705a', '#f0b765', '#6f9fa8', '#e9d6b0', '#b7577a', '#7fa37c', '#cf8a4e'];
    for (let i = 0; i < 9; i++) house(20520 + i * 142, 138, 300 + floor(hash(i + 3) * 4) * 32, C[i % 7], i);
    // the medieval port crane of Gdańsk
    box('#9a4f3a', 20130, 420, 90, 322, 5); box('#9a4f3a', 20350, 420, 90, 322, 5); box('#7e3e2e', 20195, 420, 25, 322); box('#7e3e2e', 20415, 420, 25, 322); windows(20155, 460, 1, 4, 0, 64, 26, 36, '#ffe6a6'); windows(20375, 460, 1, 4, 0, 64, 26, 36, '#ffe6a6');
    path('#4d2f26', 'M20205 742L20205 330L20160 250L20160 170L20285 90L20370 200L20370 742Z'); path('#3b231d', 'M20310 742L20310 125L20370 200L20370 742Z'); poly('#2c1a17', 20140, 180, 20285, 72, 20395, 215, 20370, 215, 20285, 108, 20160, 194); for (let i = 0; i < 6; i++) line('#3b231d', 3, 20212, 340 + i * 60, 20304, 340 + i * 60); line('#1b1413', 4, 20172, 250, 20172, 480); disc('#1b1413', 20172, 488, 9); }],
];
function puff(x, y, s, c, sh) { at(x, y, () => { disc(sh, 0, 14, 130, 34); disc(sh, 60, -6, 60, 44); disc(c, -70, 0, 60, 34); disc(c, -20, -26, 62, 54); disc(c, 42, -14, 56, 44); disc(c, 92, 4, 44, 26); disc(c, 10, 6, 120, 24); }, 0, s); }

// ---------- frame ----------
let pos = START, dir = 1, last = 0, hx = START, chapter = '';
const layer = (px, py) => { g.setTransform(S * dpr, 0, 0, S * dpr, -cam * px * S * dpr, -camY * py * S * dpr); return cam * px; };
let dpr = 1;
function draw() {
  let [y, cy] = track(PATH, hx); camY = cy; cam = hx - off;
  const [top, bot, far, near, soil, shade, night] = track(SKY, cam + W / 2);
  const under = y > 850, X1 = cam + W;
  layer(0, 0); let gr = g.createLinearGradient(0, 0, 0, 780); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, W, 900);
  if (camY < 769) {
    if (night > .05) { g.globalAlpha = night; for (let i = 0; i < 90; i++) disc('#fff', hash(i) * W, hash(i + 200) * 560, 1 + hash(i + 400) * 1.8); g.globalAlpha = clamp(night * 2 - 1, 0, 1); disc('#fdf3cf', W * .78, 150, 46); disc(top, W * .78 + 20, 138, 40); g.globalAlpha = 1; }
    if (night < .5) { g.globalAlpha = 1 - night * 2; const sy = 220 + clamp((hx - 14500) / 2000, 0, 1) * 330 * (hx < 18500 ? 1 : .8); disc('#fff6d033', W * .9, sy, 110); disc('#fff1bd', W * .9, sy, 62); g.globalAlpha = 1; }
    let l = layer(.15, .3); for (let i = floor(l / 420) - 1; i * 420 < l + W + 300; i++) puff(i * 420 + hash(i) * 200 + 40 * sin(T * .05 + i), 130 + hash(i + 9) * 230, .55 + hash(i + 5) * .4, mix(bot, '#ffffff', night > .5 ? .06 : .6), mix(bot, top, .25));
    // far hills, near hills
    for (const [p, base, c, a, f] of [[.3, 610, far, 70, 260], [.5, 700, near, 42, 170]]) { l = layer(p, .75); g.fillStyle = c; g.beginPath(); g.moveTo(l, 1500); for (let x = floor(l / 20) * 20 - 20; x < l + W + 40; x += 20) g.lineTo(x, base + sin(x / f) * a + sin(x / f * 2.3 + 1) * a * .4); g.lineTo(l + W + 40, 1500); g.fill(); }
    // skyline and forest
    l = layer(.65, .9); for (let i = floor(l / 95) - 2; i * 95 < l + W + 100; i++) { const x = i * 95, wx = x / .65 + W * .3, h = hash(i);
      if (wx > 9500 && wx < 13400) { const H = 130 + h * 210; box(mix(near, '#0f2c40', .12), x, 742 - H, 84, H + 60, 4); windows(x + 13, 760 - H, 3, floor(H / 40), 22, 38, 12, 18, '#ffffff33'); }
      else if (wx > 17300 && wx < 20000) tree(x + h * 40, 750, 230 + h * 170, mix(near, '#0b1530', .35)); }
  }
  // the seas
  layer(1, 1);
  if (cam < LAND + 50) { const e = Math.min(X1 + 20, LAND); waves(cam - 20, e, SEA - 14, 7, '#7fd0de', .8); gr = g.createLinearGradient(0, SEA, 0, 1700); gr.addColorStop(0, '#2aa3bf'); gr.addColorStop(.45, '#15759c'); gr.addColorStop(1, '#0c4570'); waves(cam - 20, e, SEA, 7, gr, 1.1); if (camY > 700) box('#0c4570', cam - 20, 1690, W + 40, 200);
    if (camY > 10) { for (let i = 0; i < 6; i++) { const x = floor(cam / 1200) * 1200 + i * 420; g.globalAlpha = .09; poly('#fff', x, 775, x + 90, 775, x - 160, 1650, x - 400, 1650); } g.globalAlpha = 1;
      g.fillStyle = '#0f5a83'; g.beginPath(); g.moveTo(cam - 20, 1800); for (let x = cam - 20; x < Math.min(X1 + 40, 7900); x += 24) g.lineTo(x, 1480 + sin((x - cam * .4) / 130) * 50 + sin((x - cam * .4) / 47) * 16); g.lineTo(Math.min(X1 + 40, 7900), 1800); g.fill();
      const F = ['#ffc845', '#ff8a5c', '#8fe0d0', '#f7a6c1']; for (let i = 0; i < 26; i++) { const d = i % 2 ? 1 : -1, x = 3300 + ((hash(i) * 4400 + T * d * (22 + i)) % 4400 + 4400) % 4400; if (x > cam - 50 && x < X1 + 50 && x < 7500) fish(x, 860 + hash(i + 50) * 420, F[i % 4], .5 + hash(i + 80) * .4, d); }
      for (let i = 0; i < 24; i++) { const x = cam + hash(i + 7) * W, t = (T * (30 + i) + hash(i) * 800) % 800; if (x < 7700) { g.strokeStyle = '#ffffff66'; g.lineWidth = 2; g.beginPath(); g.arc(x, 1590 - t, 3 + i % 5, 0, 7); g.stroke(); } } } }
  // things standing in or on land
  const front = X1 > 15330 && cam < 17130;
  for (const [x, w, f] of THINGS) if (x + w > cam && x - w < X1) f();
  if (cam < 3700) boat(Math.min(hx, 3200) + 10, '#ff5a4e');
  if (front) { const b = clamp(hx, 15400, 16850) + 10; boat(b, '#7fd0de', true); wheel(b + 48); }
  // soil
  g.fillStyle = soil; g.beginPath(); const a0 = floor(cam / 20) * 20 - 20; g.moveTo(a0, 1950); for (let x = a0; x < X1 + 40; x += 20) g.lineTo(x, x < 7900 && camY < 60 ? 1600 : ground(x)); g.lineTo(X1 + 40, 1950); g.fill();
  g.fillStyle = shade; g.beginPath(); g.moveTo(a0, 1950); for (let x = a0; x < X1 + 40; x += 20) g.lineTo(x, ground(x) + 34 + sin(x / 60) * 9); g.lineTo(X1 + 40, 1950); g.fill();
  if (camY > 200) for (const c of REEF) if (c.x > cam - 90 && c.x < X1 + 90) coral(c);
  // grass and pebbles
  for (let i = floor(cam / 70); i * 70 < X1; i++) { const x = i * 70 + hash(i) * 50; if (x < LAND + 40 || (x > 15300 && x < 17160)) continue; if (x > 9100 && x < 11000 || x > 12400 && x < 19800) { line(shade, 4, x, 741, x - 6, 728); line(shade, 4, x + 4, 741, x + 5, 724); line(shade, 4, x + 8, 741, x + 15, 730); } else disc(shade, x, 758, 7, 4); }
  // hero
  y -= jump(hx);
  const sailing = hx <= 3200 || hx >= 15400 && hx <= 16850, inAir = jump(hx) > 0, moving = abs(target() - pos) > 1.5;
  const mode = sailing ? (hx > 10000 ? 'helm' : 'stand') : y > 830 && hx < LAND ? 'swim' : hx > 13480 && hx < 15400 ? 'fly' : inAir ? 'jump' : moving ? 'walk' : 'stand';
  if (sailing) y += sin(T * 1.4) * 4 - 26;
  if (mode === 'swim') y += sin(T * 2) * 10;
  if (hx > LAND - 60 && !sailing && mode !== 'swim' && y > 500) disc('#00000026', hx, GROUND + 4, 34 - jump(hx) * .1, 6);
  // swimming/flying tilts around the belly
  const tilt = mode === 'swim' ? 1.15 : mode === 'fly' ? .95 * clamp((hx - 13480) / 200, 0, 1) * clamp((15400 - hx) / 150, 0, 1) : 0;
  const outfit = outfitAt(hx);
  if (outfit === 'diver' && y > 860) { const bx = hx + 55 * dir, by = y - 120, sway = sin(T * 1.2) * 25; g.strokeStyle = '#e9d9ae'; g.lineWidth = 6; g.beginPath(); g.moveTo(bx, by); g.bezierCurveTo(bx - 40 * dir, by - 110, hx - 190 * dir + sway, by - 60, hx - 170 * dir, SEA + 10); g.stroke(); }
  at(hx, y, () => { if (tilt) { g.translate(0, -70); g.rotate(tilt); g.translate(0, 70); } hero(mode, mode === 'swim' ? T * 5 : hx / 26, outfit, hx >= SWORD); }, 0, dir);
  poof(hx, y); if (cam < BOOTH + 90 && X1 > BOOTH - 90) booth();
  pigeon(hx - 115 * dir + sin(T) * 14, Math.min(y - 235 + cos(T * 1.3) * 12, 640), dir);
  // front water
  if (cam < LAND && camY < 760) { g.globalAlpha = .82; const e = Math.min(X1 + 20, 8190); g.save(); g.beginPath(); g.rect(cam - 20, 0, e - cam + 20, 900); g.clip(); const f = g.createLinearGradient(0, SEA + 30, 0, 895); f.addColorStop(0, '#1d8fb0'); f.addColorStop(1, '#1d8fb000'); if (hx < 3700) waves(cam - 20, e, SEA + 22, 8, f, 1.5); g.restore(); g.globalAlpha = 1; }
  if (front) { const a = Math.max(cam - 20, 15320), e = Math.min(X1 + 20, 17140); waves(a, e, SEA, 9, '#3a4c93', 1.1); waves(a, e, SEA + 34, 8, '#2a3873', 1.6);
    const code = ['def', '{ }', 'async', '( )', 'class', '=>', 'await', '[ ]', 'import', '//', 'yield', '==']; for (let i = floor(a / 105); i * 105 < e; i++) if (i * 105 > a + 20 && i * 105 < e - 60) for (const r of [0, 1]) text(code[(i * 5 + r * 3) % 12], i * 105 + r * 50, SEA + 62 + r * 40 + sin(i + T * 1.5) * 7, 23, r ? '#8fa2ea' : '#ffc3a5', 'body'); }

  // DOM cards ride along in screen pixels
  for (const c of CARDS) {
    const wide = vw > 760, x = c.x === 'start' ? START - off + W * (W > 1700 ? .57 : wide ? .66 : .5) : c.x === 'end' ? END - off + W * (wide ? .64 : .5) : c.x;
    c.at = clamp(x - (wide ? W * .25 : 0), START, END);
    c.el.style.transform = `translate3d(${((x - cam) * S - c.el.w / 2).toFixed(1)}px,0,0)`;
  }
  let now = CHAPTERS[0][0]; for (const [id, , x] of CHAPTERS) if (hx >= x - 300) now = id;
  if (now !== chapter) { chapter = now; for (const a of $('chapters').children) { const on = a.hash === '#' + now; on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (on) $('chapters').scrollTo({ left: a.offsetLeft - $('chapters').offsetLeft - $('chapters').clientWidth / 2 + a.clientWidth / 2 }); } }
  $('hint').classList.toggle('gone', hx > START + 80);
}

// ---------- input ----------
// on narrow screens a chapter opens with its card centred
const stop = ([id, , x]) => { const c = W < 700 && CARDS.find(c => c.ch === id); return c ? c.x - W / 2 + off : x; };
const target = () => clamp(START + scrollY, START, END);
const goto = (x, smooth = !calm.matches) => scrollTo({ top: x - START, behavior: smooth ? 'smooth' : 'instant' });
let held = 0;
addEventListener('keydown', e => {
  if (!$('text').hidden) { if (e.key === 'Escape') showText(false); return; }
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { held = d; e.preventDefault(); }
});
addEventListener('keyup', e => { if (e.key.startsWith('Arrow')) held = 0; });
addEventListener('blur', () => held = 0);
addEventListener('wheel', e => { if ($('text').hidden && abs(e.deltaX) > abs(e.deltaY)) { e.preventDefault(); scrollBy(0, e.deltaX); } }, { passive: false });
let tx = null;
addEventListener('touchstart', e => tx = e.target.closest('header,#text') ? null : e.touches[0].clientX, { passive: true });
addEventListener('touchmove', e => { if (tx === null) return; const x = e.touches[0].clientX; if (abs(tx - x) > 1) scrollBy(0, (tx - x) * 2.2); tx = x; }, { passive: true });
$('chapters').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); history.replaceState(null, '', a.hash); goto(stop(CHAPTERS.find(c => '#' + c[0] === a.hash))); };
// keyboard focus on an off-screen link brings its scene into view
$('cards').addEventListener('focusin', e => { const c = CARDS.find(c => c.el.contains(e.target)), r = c.el.getBoundingClientRect(); if (r.left < 0 || r.right > vw) goto(c.at); });

function size() {
  const keep = pos; vw = innerWidth; vh = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2); S = vh / 900; W = vw / S; off = W * (W < 700 ? .36 : .3);
  cv.width = vw * dpr; cv.height = vh * dpr; for (const c of CARDS) c.el.w = c.el.offsetWidth;
  document.body.style.height = END - START + vh + 'px'; if (abs(target() - keep) > 2 && last) goto(keep, false);
}
function tick(t) {
  requestAnimationFrame(tick);
  const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
  if (!$('text').hidden) return;
  if (held) scrollBy({ top: held * 620 * dt, behavior: 'instant' });
  if (!calm.matches) T += dt;
  const go = target(), d = go - pos;
  if (abs(d) > 1.5) dir = d > 0 ? 1 : -1;
  pos = calm.matches || abs(d) < .3 ? go : pos + d * (1 - Math.exp(-dt * 9)); hx = pos;
  draw();
}
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
size(); addEventListener('resize', size);
const jumpToHash = () => { const c = CHAPTERS.find(c => '#' + c[0] === location.hash) || /^#x\d+$/.test(location.hash) && [0, 0, +location.hash.slice(2)]; if (c) { goto(stop(c), false); pos = target(); } };
jumpToHash(); addEventListener('hashchange', jumpToHash);
document.fonts?.ready.then(size);
requestAnimationFrame(tick);
}
