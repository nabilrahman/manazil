{
const $ = id => document.getElementById(id);
const store = { get(k, d) { try { const v = localStorage.getItem('manazil.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('manazil.' + k, JSON.stringify(v)); } catch (e) {} } };

const CITIES = [["Mecca",21.4225,39.8262],["Medina",24.4686,39.6142],["Jerusalem",31.7683,35.2137],["Cairo",30.0444,31.2357],["Istanbul",41.0082,28.9784],["Konya",37.8746,32.4932],["Damascus",33.5138,36.2765],["Baghdad",33.3152,44.3661],["Najaf",32.028,44.3419],["Karbala",32.6149,44.0249],["Tehran",35.6892,51.389],["Mashhad",36.2605,59.6168],["Qom",34.6416,50.8746],["Isfahan",32.6546,51.668],["Shiraz",29.5918,52.5837],["Kabul",34.5553,69.2075],["Herat",34.3529,62.204],["Mazar-i-Sharif",36.709,67.11],["Samarkand",39.6542,66.9597],["Bukhara",39.7681,64.4556],["Tashkent",41.2995,69.2401],["Almaty",43.2389,76.8897],["Baku",40.4093,49.8671],["Karachi",24.8607,67.0011],["Lahore",31.5204,74.3587],["Islamabad",33.6844,73.0479],["Peshawar",34.0151,71.5249],["Multan",30.1575,71.5249],["Delhi",28.6139,77.209],["Ajmer",26.4499,74.6399],["Mumbai",19.076,72.8777],["Hyderabad (India)",17.385,78.4867],["Lucknow",26.8467,80.9462],["Varanasi",25.3176,82.9739],["Kolkata",22.5726,88.3639],["Srinagar",34.0837,74.7973],["Chennai",13.0827,80.2707],["Bengaluru",12.9716,77.5946],["Thiruvananthapuram",8.5241,76.9366],["Dhaka",23.8103,90.4125],["Chittagong",22.3569,91.7832],["Sylhet",24.8949,91.8687],["Kushtia",23.9013,89.1204],["Kathmandu",27.7172,85.324],["Colombo",6.9271,79.8612],["Male",4.1755,73.5093],["Yangon",16.8409,96.1735],["Bangkok",13.7563,100.5018],["Kuala Lumpur",3.139,101.6869],["Singapore",1.3521,103.8198],["Jakarta",-6.2088,106.8456],["Yogyakarta",-7.7956,110.3695],["Surabaya",-7.2575,112.7521],["Banda Aceh",5.5483,95.3238],["Makassar",-5.1477,119.4327],["Manila",14.5995,120.9842],["Marawi",8.0034,124.2839],["Beijing",39.9042,116.4074],["Xi'an",34.3416,108.9398],["Kashgar",39.4677,75.9938],["Hong Kong",22.3193,114.1694],["Tokyo",35.6762,139.6503],["Seoul",37.5665,126.978],["Sydney",-33.8688,151.2093],["Melbourne",-37.8136,144.9631],["Auckland",-36.8485,174.7633],["Riyadh",24.7136,46.6753],["Jeddah",21.4858,39.1925],["Dubai",25.2048,55.2708],["Abu Dhabi",24.4539,54.3773],["Doha",25.2854,51.531],["Kuwait City",29.3759,47.9774],["Manama",26.2285,50.586],["Muscat",23.588,58.3829],["Sanaa",15.3694,44.191],["Tarim",16.0546,49.0024],["Amman",31.9454,35.9284],["Beirut",33.8938,35.5018],["Gaza",31.5017,34.4668],["Aleppo",36.2021,37.1343],["Mosul",36.34,43.13],["Erbil",36.1911,44.0092],["Ankara",39.9334,32.8597],["Sarajevo",43.8563,18.4131],["Tirana",41.3275,19.8187],["Pristina",42.6629,21.1655],["Tunis",36.8065,10.1815],["Kairouan",35.6781,10.0963],["Algiers",36.7538,3.0588],["Tlemcen",34.8828,-1.3167],["Fez",34.0181,-5.0078],["Marrakesh",31.6295,-7.9811],["Rabat",34.0209,-6.8416],["Casablanca",33.5731,-7.5898],["Tripoli",32.8872,13.1913],["Khartoum",15.5007,32.5599],["Omdurman",15.6445,32.4777],["Addis Ababa",9.03,38.74],["Harar",9.3126,42.1227],["Mogadishu",2.0469,45.3182],["Nairobi",-1.2921,36.8219],["Mombasa",-4.0435,39.6682],["Lamu",-2.2717,40.902],["Zanzibar",-6.1659,39.2026],["Dar es Salaam",-6.7924,39.2083],["Kampala",0.3476,32.5825],["Kano",12.0022,8.592],["Sokoto",13.0059,5.2476],["Lagos",6.5244,3.3792],["Abuja",9.0765,7.3986],["Timbuktu",16.7666,-3.0026],["Bamako",12.6392,-8.0029],["Dakar",14.7167,-17.4677],["Touba",14.85,-15.8833],["Nouakchott",18.0735,-15.9582],["Conakry",9.6412,-13.5784],["Accra",5.6037,-0.187],["Johannesburg",-26.2041,28.0473],["Cape Town",-33.9249,18.4241],["Durban",-29.8587,31.0218],["London",51.5074,-0.1278],["Birmingham",52.4862,-1.8904],["Manchester",53.4808,-2.2426],["Bradford",53.795,-1.7594],["Glasgow",55.8642,-4.2518],["Dublin",53.3498,-6.2603],["Paris",48.8566,2.3522],["Marseille",43.2965,5.3698],["Brussels",50.8503,4.3517],["Amsterdam",52.3676,4.9041],["Berlin",52.52,13.405],["Cologne",50.9375,6.9603],["Vienna",48.2082,16.3738],["Stockholm",59.3293,18.0686],["Oslo",59.9139,10.7522],["Copenhagen",55.6761,12.5683],["Madrid",40.4168,-3.7038],["Granada",37.1773,-3.5986],["Córdoba",37.8882,-4.7794],["Seville",37.3891,-5.9845],["Lisbon",38.7223,-9.1393],["Rome",41.9028,12.4964],["Moscow",55.7558,37.6173],["Kazan",55.7887,49.1221],["Grozny",43.3178,45.6949],["New York",40.7128,-74.006],["Atlanta",33.749,-84.388],["Lilburn",33.8901,-84.143],["Washington DC",38.9072,-77.0369],["Philadelphia",39.9526,-75.1652],["Boston",42.3601,-71.0589],["Chicago",41.8781,-87.6298],["Detroit",42.3314,-83.0458],["Dearborn",42.3223,-83.1763],["Houston",29.7604,-95.3698],["Dallas",32.7767,-96.797],["Los Angeles",34.0522,-118.2437],["San Francisco",37.7749,-122.4194],["Seattle",47.6062,-122.3321],["Miami",25.7617,-80.1918],["Minneapolis",44.9778,-93.265],["Toronto",43.6532,-79.3832],["Montreal",45.5017,-73.5673],["Vancouver",49.2827,-123.1207],["Mexico City",19.4326,-99.1332],["São Paulo",-23.5505,-46.6333],["Buenos Aires",-34.6037,-58.3816],["Georgetown",6.8013,-58.1551],["Port of Spain",10.6596,-61.5019],["Paramaribo",5.852,-55.2038],["Reykjavík",64.1466,-21.9426]];

let meta = null, texts = {}, month = null, override = null, curK = -1;
const S = { show: store.get('show', ['en']), eng: store.get('eng', 'en.sahih'), extra: store.get('extra', []), sys: store.get('sys', 'hosein'),
  size: store.get('size', 1), v: store.get('v', { moon: false, stars: false, glow: false, float: true, ref: true }), place: store.get('place', null) };
const save = () => { for (const k of ['show','eng','extra','sys','size','v','place']) store.set(k, S[k]); };
const MAIN = [["en","English",null],["ar","العربية","quran-uthmani"],["bn","বাংলা","bn.bengali"],["ur","اردو","ur.jalandhry"],["id","Indonesia","id.indonesian"],["tr","Türkçe","tr.diyanet"]];
const ENGS = [["en.sahih","Saheeh International"],["en.qarai","Ali Quli Qarai"],["en.pickthall","Pickthall"]];
const LANGN = {en:'English',ar:'Arabic',bn:'Bangla',ur:'Urdu',id:'Indonesian',tr:'Turkish',fa:'Persian',fr:'French',es:'Spanish',de:'German',ru:'Russian',ms:'Malay',hi:'Hindi',sw:'Swahili',ha:'Hausa',so:'Somali',zh:'Chinese',ta:'Tamil',ml:'Malayalam',bs:'Bosnian',sq:'Albanian',uz:'Uzbek'};
const mine = {};
let mineList = store.get('mineList', []);

function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]); }
async function load(id) {
  if (texts[id]) return texts[id];
  if (mine[id]) return mine[id];
  texts[id] = typeof REMOTE !== 'undefined' && REMOTE ? await loadRemote(id) : await (await fetch('data/' + id + '.json')).json();
  return texts[id];
}
// Embedded build: text comes from the Tanzil-based alquran.cloud API, cleaned the same way as the bundled files
async function loadRemote(id) {
  try { const c = await fetch('https://cdn.jsdelivr.net/gh/nabilrahman/manazil@main/data/' + id + '.json'); if (c.ok) { const v = await c.json(); if (Array.isArray(v) && v.length === 6236) return v; } } catch (e) {}
  const r = await fetch('https://api.alquran.cloud/v1/quran/' + id);
  if (!r.ok) throw new Error('text ' + r.status);
  const j = await r.json(), out = [];
  for (const su of j.data.surahs) for (const a of su.ayahs) {
    let t = String(a.text).replace(/^\uFEFF/, '').trim();
    if (id === 'quran-uthmani' && a.numberInSurah === 1 && su.number !== 1 && su.number !== 9) {
      const w = t.split(/\s+/);
      if (w[0].startsWith('ب') && w[0].includes('سْمِ')) t = w.slice(4).join(' ');
    }
    out.push(t);
  }
  return out;
}
function classFor(id) {
  if (id === 'quran-uthmani') return 'ar';
  const e = meta.editions.find(x => x.id === id), lang = e ? e.lang : (mineList.find(m => m.id === id) || {}).lang;
  if (lang === 'ar') return 'ar';
  if (lang === 'bn') return 'bn';
  if (lang === 'ur') return 'ur';
  if (e && e.rtl) return 'lat rtl';
  return 'lat';
}
function activeIds() {
  const ids = [];
  if (S.show.includes('ar')) ids.push('quran-uthmani');
  if (S.show.includes('en')) ids.push(S.eng);
  for (const [k, , id] of MAIN) if (k !== 'ar' && k !== 'en' && S.show.includes(k)) ids.push(id);
  for (const id of S.extra) if (!ids.includes(id)) ids.push(id);
  return ids.length ? ids : [S.eng];
}

function placeGuess() {
  if (S.place) return S.place;
  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  const t = TZ[tz];
  if (t) return { name: tz.split('/').pop().replace(/_/g, ' '), lat: t[0], lon: t[1], from: 'tz' };
  return { name: 'Mecca', lat: 21.4225, lon: 39.8262, from: 'default' };
}
let P = null;
function setPlace(p, persist) { P = p; month = null; if (persist) { S.place = p; save(); } paintPlace(); tick(true); }
function paintPlace() {
  $('place').textContent = P.name + '  ·  ' + P.lat.toFixed(2) + '°, ' + P.lon.toFixed(2) + '°';
  $('placeNote').textContent = P.from === 'tz' ? 'Guessed from your device\'s time zone. Choose your city for the exact sunset and crescent.' : P.from === 'default' ? 'Showing Mecca until you choose a place.' : 'Your sunset and crescent are calculated for this place.';
  $('lat').value = P.lat; $('lon').value = P.lon;
}

const now = () => override || Date.now();
async function tick(force) {
  if (!meta || !P) return;
  const t = now();
  if (!month || t >= month.dayEnd || t < month.dayStart) month = Astro.lunarMonth(t, P.lat, P.lon);
  month.frac = Math.max(0, Math.min(0.99999, (t - month.dayStart) / (month.dayEnd - month.dayStart)));
  const r = Clock.locate(S.sys, month.day, month.length, month.frac);
  paintFacts(r);
  drawSky();
  liveK = r.k;
  const k = browseK === null ? r.k : browseK;
  if (k === curK && !force) return;
  curK = k;
  await render(k === r.k ? r : Object.assign({}, r, { k }), browseK !== null || fast);
}
/* hidden browsing: left/right arrow keys or a sideways swipe step through the whole Qur'an, 1:1 to 114:6.
   Nothing is shown on screen; after two quiet minutes (or on reaching the live verse) it returns to the present. */
let browseK = null, liveK = -1, browseTimer = 0, fast = false, renderSeq = 0;
function step(d) {
  if (!meta || liveK < 0) return;
  const k = Math.max(0, Math.min(6235, (browseK === null ? liveK : browseK) + d));
  browseK = k === liveK ? null : k;
  clearTimeout(browseTimer);
  if (browseK !== null) browseTimer = setTimeout(() => { browseK = null; fast = false; tick(true); }, 120000);
  fast = true; tick(true).then(() => { fast = false; });
}
const busy = t => $('sheet').classList.contains('open') || $('about').classList.contains('open') || (t && t.closest && t.closest('input,select,textarea,[contenteditable]'));
document.addEventListener('keydown', e => {
  if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.altKey || e.metaKey || e.ctrlKey || busy(e.target)) return;
  e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1);
});
let sw = null;
document.addEventListener('touchstart', e => { sw = e.touches.length === 1 && !busy(e.target) ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() } : null; }, { passive: true });
document.addEventListener('touchend', e => {
  if (!sw) return; const t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y, dt = Date.now() - sw.t; sw = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > 1.6 * Math.abs(dy) && dt < 800) step(dx < 0 ? 1 : -1);
}, { passive: true });
async function render(r, quick) {
  const seq = ++renderSeq;
  const ids = activeIds(); let parts;
  try { parts = await Promise.all(ids.map(load)); } catch (e) { parts = []; }
  const v = $('verse'), { s, a } = Clock.ref(r.k), sur = meta.surahs[s - 1];
  let h = '';
  if (a === 1 && s !== 1 && s !== 9 && ids.includes('quran-uthmani')) h += '<p class="bism">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>';
  ids.forEach((id, i) => { const tx = parts[i] && parts[i][r.k]; if (tx) h += '<p class="ln ' + classFor(id) + '" lang="' + esc(id.split('.')[0].replace('quran-uthmani','ar')) + '">' + esc(tx) + '</p>'; });
  if (seq !== renderSeq) return;
  v.classList.toggle('quick', !!quick);
  v.classList.remove('show');
  await new Promise(res => setTimeout(res, document.hidden ? 0 : quick ? 260 : 900));
  if (seq !== renderSeq) return;
  v.innerHTML = h; v.classList.add('show');
  $('ref').textContent = sur[1] + ' · ' + s + ':' + a + '   ·   ' + sur[0];
  $('ref').classList.toggle('show', S.v.ref);
  $('intro').classList.add('gone');
}
const fmt = t => new Date(t).toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
function paintFacts(r) {
  const days = Clock.HOSEIN[Math.min(month.day, 30) - 1], c = month.startCrescent, il = Astro.illum(now());
  const portion = S.sys === 'juz' ? 'Juz ' + month.day + (month.length === 29 && month.day === 29 ? ' and 30' : '')
    : 'Al-Fātiḥa, then ' + meta.surahs[days[0] - 1][1] + (month.day === month.length && month.length < 30 ? ' to ' + meta.surahs[113][1] : days[1] > days[0] ? ' to ' + meta.surahs[days[1] - 1][1] : '');
  const rows = [['Lunar day', month.day + ' of ' + month.length + (override ? ' (another moment)' : '')], ['Today\'s portion', portion],
    ['Through today', Math.round(month.frac * 100) + '% (verse ' + (r.pos + 1) + ' of ' + r.count + ')'],
    ['Day began', fmt(month.dayStart) + ' (your sunset)'], ['Next sunset', fmt(month.dayEnd)],
    ['Month began', fmt(month.start) + ', crescent ' + (c.zone === 'A' ? 'visible to the eye' : 'not yet visible; 30-day rule') + ', ' + Math.round(c.age) + ' h old'],
    ['New moon', fmt(month.nextConj)], ['Next crescent', fmt(month.nextStart)],
    ...(Math.abs(P.lat) > Astro.POLAR ? [['Far north or south', 'Times use ' + Astro.POLAR + '° latitude']] : []),
    ['Moon now', Math.round(il.fraction * 100) + '% lit, ' + (il.waxing ? 'waxing' : 'waning')], ['Times shown in', 'your device\'s time zone']];
  $('facts').innerHTML = rows.map(([k, v]) => '<dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd>').join('');
}

/* sky: stars, moon, glow */
const cv = $('sky'), cx = cv.getContext('2d'); let stars = [];
function sizeSky() { const d = Math.min(2, window.devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0);
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; stars = Array.from({ length: Math.round(innerWidth * innerHeight / 5200) }, () => [rnd() * innerWidth, rnd() * innerHeight, rnd() * 1.1 + .2, rnd()]); drawSky(); }
function drawSky() {
  const on = S.v.moon || S.v.stars; cv.classList.toggle('on', on); cx.clearRect(0, 0, innerWidth, innerHeight);
  if (S.v.stars) for (const [x, y, r, a] of stars) { cx.globalAlpha = .25 + a * .5; cx.fillStyle = '#dfe6ec'; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); }
  cx.globalAlpha = 1;
  if (S.v.moon && P) {
    const t = now(), il = Astro.illum(t), R = Math.max(16, Math.min(34, innerWidth * .045)), x = innerWidth - R - 30, y = R + 34;
    cx.fillStyle = '#14171a'; cx.beginPath(); cx.arc(x, y, R, 0, 7); cx.fill();
    const k = 1 - 2 * il.fraction; cx.fillStyle = '#e9e3cf'; cx.beginPath();
    const right = il.waxing === (P.lat >= 0);
    cx.arc(x, y, R, -Math.PI / 2, Math.PI / 2, !right);
    cx.ellipse(x, y, Math.abs(k) * R, R, 0, Math.PI / 2, -Math.PI / 2, (k > 0) === right);
    cx.fill();
  }
  const g = $('glow'); g.classList.toggle('on', S.v.glow);
  if (S.v.glow && P) { const alt = Astro.sunAt(now(), P.lat, P.lon).alt; const a = Math.max(0, Math.min(1, (alt + 18) / 24));
    g.style.background = 'radial-gradient(120% 70% at 50% 120%, rgba(' + Math.round(40 + 120 * a) + ',' + Math.round(50 + 70 * a) + ',' + Math.round(90 + 40 * a) + ',' + (.18 + .25 * a) + '), transparent 70%)'; }
}

/* settings UI */
function chips() {
  $('langs').innerHTML = MAIN.map(([k, n]) => '<button class="chip" type="button" data-l="' + k + '" aria-pressed="' + S.show.includes(k) + '">' + esc(n) + '</button>').join('');
  $('engs').innerHTML = ENGS.map(([id, n]) => '<button class="chip" type="button" data-e="' + id + '" aria-pressed="' + (S.eng === id) + '">' + esc(n) + '</button>').join('');
  $('extra').innerHTML = S.extra.filter(id => meta.editions.some(e => e.id === id)).map(id => { const e = meta.editions.find(x => x.id === id); return '<button class="chip" type="button" data-x="' + id + '" aria-pressed="true">' + esc((LANGN[e.lang] || e.lang) + ' · ' + e.name) + '  ×</button>'; }).join('');
  $('mine').innerHTML = mineList.map(m => '<button class="chip" type="button" data-m="' + esc(m.id) + '" aria-pressed="' + S.extra.includes(m.id) + '">' + esc(m.name) + '</button>').join('');
  for (const b of $('sys').children) b.setAttribute('aria-pressed', b.dataset.sys === S.sys);
}
function moreOptions() {
  const used = new Set(['quran-uthmani', ...ENGS.map(e => e[0]), ...MAIN.map(m => m[2])]);
  const eds = meta.editions.filter(e => !used.has(e.id)).sort((a, b) => (LANGN[a.lang] || a.lang).localeCompare(LANGN[b.lang] || b.lang) || a.name.localeCompare(b.name));
  $('more').innerHTML = eds.map(e => '<option value="' + e.id + '">' + esc((LANGN[e.lang] || e.lang) + ' · ' + e.name) + '</option>').join('');
}
const redraw = () => { save(); chips(); curK = -1; tick(true); };
$('langs').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; const k = b.dataset.l;
  S.show = S.show.includes(k) ? S.show.filter(x => x !== k) : [...S.show, k]; if (!S.show.length && !S.extra.length) S.show = [k]; redraw(); });
$('engs').addEventListener('click', e => { const b = e.target.closest('[data-e]'); if (!b) return; S.eng = b.dataset.e; if (!S.show.includes('en')) S.show.push('en'); redraw(); });
$('extra').addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (!b) return; S.extra = S.extra.filter(x => x !== b.dataset.x); redraw(); });
$('mine').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; const id = b.dataset.m; S.extra = S.extra.includes(id) ? S.extra.filter(x => x !== id) : [...S.extra, id]; redraw(); });
$('bAdd').addEventListener('click', () => { const id = $('more').value; if (id && !S.extra.includes(id)) { S.extra.push(id); redraw(); } });
$('sys').addEventListener('click', e => { const b = e.target.closest('[data-sys]'); if (!b) return; S.sys = b.dataset.sys; redraw(); });
$('size').addEventListener('input', e => { S.size = +e.target.value; document.documentElement.style.setProperty('--size', S.size); save(); });
for (const [id, key] of [['vMoon','moon'],['vStars','stars'],['vGlow','glow'],['vFloat','float'],['vRef','ref']])
  $(id).addEventListener('change', e => { S.v[key] = e.target.checked; save(); applyV(); });
function applyV() { $('verse').classList.toggle('float', S.v.float); $('ref').classList.toggle('show', S.v.ref && curK >= 0); drawSky();
  $('vMoon').checked = S.v.moon; $('vStars').checked = S.v.stars; $('vGlow').checked = S.v.glow; $('vFloat').checked = S.v.float; $('vRef').checked = S.v.ref; }
function findCity(q) { q = q.trim().toLowerCase(); if (!q) return null;
  let c = CITIES.find(x => x[0].toLowerCase() === q) || CITIES.find(x => x[0].toLowerCase().startsWith(q));
  if (c) return { name: c[0], lat: c[1], lon: c[2], from: 'city' };
  const z = Object.keys(TZ).find(k => k.split('/').pop().replace(/_/g, ' ').toLowerCase().startsWith(q));
  return z ? { name: z.split('/').pop().replace(/_/g, ' '), lat: TZ[z][0], lon: TZ[z][1], from: 'city' } : null; }
$('bCity').addEventListener('click', () => { const p = findCity($('city').value); if (p) { setPlace(p, true); $('city').value = ''; } else $('placeNote').textContent = 'That place is not in the list yet. Try a nearby city, or enter latitude and longitude under Advanced settings.'; });
$('city').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('bCity').click(); } });
$('bLL').addEventListener('click', () => { const la = parseFloat($('lat').value), lo = parseFloat($('lon').value);
  if (Math.abs(la) <= 90 && Math.abs(lo) <= 180) setPlace({ name: 'Your coordinates', lat: la, lon: lo, from: 'll' }, true); });
$('bWhen').addEventListener('click', () => { const t = Date.parse($('when').value); if (!isNaN(t)) { override = t; month = null; tick(true); } });
$('bNow').addEventListener('click', () => { override = null; month = null; $('when').value = ''; tick(true); });

$('upFile').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return; const raw = await f.text(); let arr = null;
  try { const j = JSON.parse(raw); if (Array.isArray(j)) arr = j.map(String); } catch (err) {}
  if (!arr) { const lines = raw.split(/\r?\n/).filter(l => l.trim() && !l.startsWith('#'));
    if (lines.length && lines.every(l => /^\d+\|\d+\|/.test(l))) { arr = new Array(6236).fill(''); for (const l of lines) { const [s, a, ...t] = l.split('|'); const k = Clock.idx(+s, +a); if (k >= 0 && k < 6236) arr[k] = t.join('|'); } }
    else arr = lines; }
  const name = $('upName').value.trim() || f.name.replace(/\.[^.]+$/, '');
  if (!arr || arr.length < 6000) { $('upName').value = ''; alertNote('That file has ' + (arr ? arr.length : 0) + ' verses; 6,236 are needed.'); return; }
  const id = 'mine.' + Date.now(); mine[id] = arr; mineList.push({ id, name, lang: /[ٹڈڑںے]/.test(arr.slice(0, 50).join(' ')) ? 'ur' : /[؀-ۿ]/.test(arr[0]) ? 'ar' : /[ঀ-৿]/.test(arr[0]) ? 'bn' : 'x' });
  try { localStorage.setItem('manazil.mine.' + id, JSON.stringify(arr)); } catch (err) {}
  store.set('mineList', mineList); S.extra.push(id); $('upName').value = ''; e.target.value = ''; redraw();
});
function alertNote(t) { const n = document.createElement('p'); n.className = 'note'; n.textContent = t; $('mine').before(n); setTimeout(() => n.remove(), 6000); }

/* full screen, with a quiet mode where the browser refuses */
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
function setFullLabel() { const on = !!fsEl() || document.body.classList.contains('quiet'); $('bFull').textContent = on ? 'Exit full screen' : 'Full screen'; $('bFull').setAttribute('aria-pressed', on); }
async function toggleFull() {
  if (fsEl()) { try { await (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} return setFullLabel(); }
  if (document.body.classList.contains('quiet')) { document.body.classList.remove('quiet'); return setFullLabel(); }
  const el = document.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen;
  let ok = false; if (req) { try { await req.call(el); ok = true; } catch (e) {} }
  document.body.classList.add('quiet'); // in the browser's full screen, or a quiet view where it is refused
  openSheet(false); setFullLabel();
}
$('bFull').addEventListener('click', toggleFull);
document.addEventListener('fullscreenchange', () => { if (!fsEl()) document.body.classList.remove('quiet'); setFullLabel(); });
document.addEventListener('webkitfullscreenchange', () => { if (!fsEl()) document.body.classList.remove('quiet'); setFullLabel(); });
let peekT = 0;
function peek(e) { if (!document.body.classList.contains('quiet') || (e && (e.key === 'ArrowLeft' || e.key === 'ArrowRight'))) return; document.body.classList.add('peek'); clearTimeout(peekT); peekT = setTimeout(() => document.body.classList.remove('peek'), 3200); }
for (const ev of ['pointermove', 'pointerdown', 'touchstart', 'keydown']) document.addEventListener(ev, peek, { passive: true });
document.addEventListener('keydown', e => { if ((e.key === 'f' || e.key === 'F') && !e.target.closest('input,select,textarea')) toggleFull(); });

/* sheet + about */
function openSheet(o) { $('sheet').classList.toggle('open', o); $('bSet').setAttribute('aria-expanded', o); if (o) $('bClose').focus(); }
$('bSet').addEventListener('click', () => openSheet(!$('sheet').classList.contains('open')));
$('bClose').addEventListener('click', () => openSheet(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { openSheet(false); if (document.body.classList.contains('quiet') && !fsEl()) { document.body.classList.remove('quiet'); setFullLabel(); } if (H === '#about') go(''); } });
const IN_DOC = location.protocol === 'about:';
let H = location.hash; if (IN_DOC) { try { H = parent.location.hash || ''; } catch (e) {} }
function go(h) { H = h ? (h[0] === '#' ? h : '#' + h) : ''; if (!IN_DOC && location.hash !== H) { location.hash = H; if (H === '') route(); return; } route(); }
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); go(a.getAttribute('href')); });
function route() { const a = H === '#about' || H.startsWith('#a-'); $('about').classList.toggle('open', a);
  if (a) { openSheet(false); const el = H.length > 6 && document.getElementById(H.slice(1)); if (el) el.scrollIntoView(); else $('about').scrollTop = 0; } }
$('bAbout').addEventListener('click', () => go('#about'));
$('bAbClose').addEventListener('click', () => go(''));
$('lAbout').addEventListener('click', () => openSheet(false));
$('lContact').addEventListener('click', () => openSheet(false));
addEventListener('hashchange', () => { if (!IN_DOC) { H = location.hash; route(); } });

function portionTable() {
  const n = (a, b) => meta.surahs[a - 1][1] + (b > a ? ' – ' + meta.surahs[b - 1][1] : '');
  const rows = []; for (let i = 0; i < 15; i++) { const a = Clock.HOSEIN[i], b = Clock.HOSEIN[i + 15]; rows.push('<tr><td>' + (i + 1) + '</td><td>' + esc(n(...a)) + '</td><td>' + (i + 16) + '</td><td>' + esc(n(...b)) + '</td></tr>'); }
  $('ptable').innerHTML = rows.join('');
}

async function start() {
  try { meta = typeof META !== 'undefined' ? META : await (await fetch('data/meta.json')).json(); } catch (e) { $('intro').textContent = 'The text could not load. Please reload the page.'; return; }
  Clock.init(meta);
  for (const m of mineList) { try { const v = localStorage.getItem('manazil.mine.' + m.id); if (v) mine[m.id] = JSON.parse(v); } catch (e) {} }
  S.extra = S.extra.filter(id => !id.startsWith('mine.') || mine[id]);
  $('cities').innerHTML = CITIES.map(c => '<option value="' + esc(c[0]) + '">').join('');
  document.documentElement.style.setProperty('--size', S.size); $('size').value = S.size;
  chips(); moreOptions(); portionTable(); applyV(); sizeSky(); route();
  setPlace(placeGuess(), false);
  try { if (!S.place && navigator.geolocation) navigator.geolocation.getCurrentPosition(p => setPlace({ name: 'Your location', lat: p.coords.latitude, lon: p.coords.longitude, from: 'geo' }, false), () => {}, { timeout: 6000, maximumAge: 3600000 }); } catch (e) {}
  setInterval(() => tick(false), 20000);
  addEventListener('resize', sizeSky);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(false); });
}
start();
}

// Contact form → EmailJS (same service/template as nabilrahman.com forms)
(function () {
  const f = document.getElementById('cform'); if (!f) return;
  const EMJ = { service: 'service_qvg68ny', template: 'template_hegeqky', key: 'Hxr_kijgUGU3YuF4o' };
  const TO = ['nabilrahman', 'rubab', 'gmail', 'com'];
  const to = () => TO[0] + '.' + TO[1] + '@' + TO[2] + '.' + TO[3];
  const msg = document.getElementById('cfMsg'), btn = document.getElementById('cfSend');
  const say = (t, err) => { msg.textContent = t; msg.classList.toggle('err', !!err); };
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    if (d.website) return; // bot trap
    const name = (d.name || '').trim(), email = (d.email || '').trim(), text = (d.message || '').trim();
    if (!name || !text) return say('Please add your name and a message.', true);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say('Please check your email address.', true);
    btn.disabled = true; say('Sending…');
    const subject = 'Manāzil: ' + d.topic + ' (' + name + ')';
    const message = ['Name: ' + name, 'Email: ' + email, 'About: ' + d.topic, 'Page: ' + (location.protocol === 'about:' ? 'https://nabilrahman.com/quran' : location.href.split('#')[0]), '', text].join('\n');
    try {
      const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id: EMJ.service, template_id: EMJ.template, user_id: EMJ.key,
          template_params: { to_email: to(), to_name: 'Nabil Rahman', subject, message, reply_to: email, from_name: name, from_email: email } })
      });
      if (!r.ok) throw new Error(await r.text());
      f.reset(); say('Thank you. Your message reached me, and I will write back to ' + email + '.');
    } catch (err) {
      say('It did not send from here. You can email me directly at ' + to() + '.', true);
    } finally { btn.disabled = false; }
  });
})();
