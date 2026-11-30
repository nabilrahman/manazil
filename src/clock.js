// Manazil reading clock: maps a lunar day + fraction to an ayah.
const Clock = (() => {
  // Hosein, The Qur'an and the Moon (2020), ch.4: whole-surah daily portions.
  const HOSEIN = [[2,2],[3,3],[4,4],[5,5],[6,6],[7,7],[8,9],[10,11],[12,13],[14,15],[16,16],[17,18],[19,20],[21,22],[23,24],
    [25,26],[27,29],[30,33],[34,37],[38,40],[41,44],[45,49],[50,54],[55,58],[59,68],[69,74],[75,79],[80,88],[89,97],[98,114]];
  let M = null, first = [];
  function init(meta) { M = meta; first = []; let i = 0; for (const s of M.surahs) { first.push(i); i += s[3]; } }
  const idx = (s, a) => first[s - 1] + a - 1;
  function portionAyahs(system, p) { // p = 1..30, returns array of global ayah indexes
    const out = [];
    if (system === 'juz') {
      const a = idx(...M.juz[p - 1]), b = p < 30 ? idx(...M.juz[p]) : 6236;
      for (let k = a; k < b; k++) out.push(k);
      return out;
    }
    if (true) { for (let k = 0; k < 7; k++) out.push(k); } // al-Fatiha opens every day
    const [s1, s2] = HOSEIN[p - 1];
    for (let s = s1; s <= s2; s++) for (let a = 1; a <= M.surahs[s - 1][3]; a++) out.push(idx(s, a));
    return out;
  }
  function dayAyahs(system, day, length) { // the last day of a short month gathers the remaining portions
    let out = portionAyahs(system, Math.min(day, 30));
    if (day === length) for (let p = day + 1; p <= 30; p++) out = out.concat(portionAyahs(system, p).filter(k => system === 'juz' || k > 6));
    return out;
  }
  function locate(system, day, length, frac) {
    const list = dayAyahs(system, day, length);
    const total = list.reduce((t, k) => t + M.words[k], 0);
    const target = frac * total; let acc = 0, pos = 0;
    for (; pos < list.length; pos++) { acc += M.words[list[pos]]; if (acc > target) break; }
    pos = Math.min(pos, list.length - 1);
    return { k: list[pos], pos, count: list.length, list };
  }
  function ref(k) { let s = 0; while (s < 113 && first[s + 1] <= k) s++; return { s: s + 1, a: k - first[s] + 1 }; }
  return { init, locate, ref, dayAyahs, HOSEIN, idx };
})();
if (typeof module !== 'undefined') module.exports = Clock;
