// Manazil astronomy engine: sun, moon, sunset, conjunction, Odeh crescent visibility.
// Low-precision Meeus algorithms (moon ~0.05 deg, sun ~0.01 deg): ample for a reading clock.
const Astro = (() => {
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const sin = x => Math.sin(x * D2R), cos = x => Math.cos(x * D2R), tan = x => Math.tan(x * D2R);
  const asin = x => Math.asin(x) * R2D, atan2 = (y, x) => Math.atan2(y, x) * R2D, acos = x => Math.acos(Math.max(-1, Math.min(1, x))) * R2D;
  const norm = a => ((a % 360) + 360) % 360;
  const jd = ms => ms / 86400000 + 2440587.5;
  const msFromJd = j => (j - 2440587.5) * 86400000;

  function sunEcl(ms) {
    const T = (jd(ms) - 2451545) / 36525;
    const L0 = norm(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
    const M = norm(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
    const om = 125.04 - 1934.136 * T;
    const lon = norm(L0 + C - 0.00569 - 0.00478 * sin(om));
    const e = 0.016708634 - 0.000042037 * T;
    const v = M + C;
    const R = 1.000001018 * (1 - e * e) / (1 + e * cos(v));
    return { lon, lat: 0, dist: R * 149597870.7, T };
  }

  // Meeus ch.47, main periodic terms
  const LR = [ // D, M, M', F, sigmaL (1e-6 deg), sigmaR (1e-3 km)
    [0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],
    [0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],
    [2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],
    [0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],
    [4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],
    [2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],
    [2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],
    [2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884]];
  const B = [ // D, M, M', F, sigmaB
    [0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],
    [2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],
    [2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870]];

  function moonEcl(ms) {
    const T = (jd(ms) - 2451545) / 36525;
    const Lp = norm(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
    const D = norm(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
    const M = norm(357.5291092 + 35999.0502909 * T);
    const Mp = norm(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
    const F = norm(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T);
    const E = 1 - 0.002516 * T;
    let sl = 0, sr = 0, sb = 0;
    for (const [d, m, mp, f, l, r] of LR) {
      const arg = d * D + m * M + mp * Mp + f * F, ef = Math.abs(m) === 1 ? E : Math.abs(m) === 2 ? E * E : 1;
      sl += l * ef * sin(arg); sr += r * ef * cos(arg);
    }
    for (const [d, m, mp, f, b] of B) {
      const ef = Math.abs(m) === 1 ? E : Math.abs(m) === 2 ? E * E : 1;
      sb += b * ef * sin(d * D + m * M + mp * Mp + f * F);
    }
    const A1 = 119.75 + 131.849 * T, A2 = 53.09 + 479264.29 * T, A3 = 313.45 + 481266.484 * T;
    sl += 3958 * sin(A1) + 1962 * sin(Lp - F) + 318 * sin(A2);
    sb += -2235 * sin(Lp) + 382 * sin(A3) + 175 * sin(A1 - F) + 175 * sin(A1 + F) + 127 * sin(Lp - Mp) - 115 * sin(Lp + Mp);
    const om = 125.04452 - 1934.136261 * T;
    return { lon: norm(Lp + sl / 1e6 - 0.00478 * sin(om)), lat: sb / 1e6, dist: 385000.56 + sr / 1000, T };
  }

  function eqFromEcl(lon, lat, T) {
    const eps = 23.439291 - 0.0130042 * T;
    const ra = norm(atan2(sin(lon) * cos(eps) - tan(lat) * sin(eps), cos(lon)));
    const dec = asin(sin(lat) * cos(eps) + cos(lat) * sin(eps) * sin(lon));
    return { ra, dec };
  }
  function gmst(ms) { const d = jd(ms) - 2451545, T = d / 36525; return norm(280.46061837 + 360.98564736629 * d + 0.000387933 * T * T); }
  function horiz(ms, lat, lon, ra, dec) {
    const H = norm(gmst(ms) + lon - ra);
    const alt = asin(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(H));
    const az = norm(atan2(-sin(H) * cos(dec), cos(lat) * sin(dec) - sin(lat) * cos(dec) * cos(H)));
    return { alt, az };
  }
  function sunAt(ms, lat, lon) { const s = sunEcl(ms), q = eqFromEcl(s.lon, s.lat, s.T); return { ...s, ...q, ...horiz(ms, lat, lon, q.ra, q.dec) }; }
  function moonAt(ms, lat, lon) {
    const m = moonEcl(ms), q = eqFromEcl(m.lon, m.lat, m.T), h = horiz(ms, lat, lon, q.ra, q.dec);
    const hp = asin(6378.14 / m.dist);
    return { ...m, ...q, ...h, hp, altTopo: h.alt - hp * cos(h.alt), sd: 0.27245 * hp * 60 }; // sd in arcmin (topocentric approx)
  }
  // elongation (moon - sun) in ecliptic longitude, 0..360: 0 = new, 180 = full
  function phaseAngle(ms) { return norm(moonEcl(ms).lon - sunEcl(ms).lon); }
  function illum(ms) {
    const s = sunEcl(ms), m = moonEcl(ms);
    const el = acos(cos(m.lat) * cos(m.lon - s.lon));
    return { fraction: (1 - cos(el)) / 2, waxing: phaseAngle(ms) < 180, elong: el };
  }

  // conjunction nearest to a guess, refined by Newton on longitude difference
  function conjunctionNear(ms) {
    let t = ms;
    for (let i = 0; i < 12; i++) {
      let d = phaseAngle(t); if (d > 180) d -= 360;
      t -= d / 12.190749 * 86400000; // mean synodic rate deg/day
      if (Math.abs(d) < 1e-5) break;
    }
    return t;
  }
  function prevConjunction(ms) {
    let d = phaseAngle(ms); // degrees since last new moon
    let t = conjunctionNear(ms - d / 12.190749 * 86400000);
    if (t > ms) t = conjunctionNear(t - 29.530589 * 86400000);
    return t;
  }

  // Sunset: first downward crossing of -0.833 deg after t0. Polar fallback clamps latitude.
  function crossing(t0, lat, lon, h0, down, maxH = 30) {
    const step = 600000; let t = t0, a = sunAt(t, lat, lon).alt - h0;
    for (let i = 0; i < maxH * 6; i++) {
      const t2 = t + step, b = sunAt(t2, lat, lon).alt - h0;
      if (down ? (a > 0 && b <= 0) : (a < 0 && b >= 0)) {
        let lo = t, hi = t2;
        for (let k = 0; k < 20; k++) { const mid = (lo + hi) / 2, c = sunAt(mid, lat, lon).alt - h0; if ((c > 0) === down) lo = mid; else hi = mid; }
        return (lo + hi) / 2;
      }
      t = t2; a = b;
    }
    return null;
  }
  const POLAR = 65;
  function effLat(lat) { return Math.max(-58, Math.min(58, lat)); }
  function sunsetAfter(t0, lat, lon) {
    const r = crossing(t0, lat, lon, -0.833, true);
    if (r !== null) return r;
    return crossing(t0, effLat(lat), lon, -0.833, true, 40);
  }
  function sunsetBefore(t0, lat, lon) {
    let r = sunsetAfter(t0 - 30 * 3600000, lat, lon);
    if (r > t0) r = sunsetAfter(t0 - 54 * 3600000, lat, lon);
    while (true) { const n = sunsetAfter(r + 3600000, lat, lon); if (n > t0) return r; r = n; }
  }
  function moonsetAfter(t0, lat, lon) {
    const step = 120000; let t = t0;
    for (let i = 0; i < 360; i++) { t += step; if (moonAt(t, lat, lon).altTopo < -0.27) return t; }
    return null;
  }

  // Odeh (2004) crescent visibility at the evening of a given sunset
  function crescent(sunset, conj, lat, lon) {
    const out = { sunset, age: (sunset - conj) / 3600000, V: -99, zone: 'D', lag: 0 };
    if (sunset <= conj) return out;
    const L = lat === effLat(lat) ? lat : effLat(lat);
    const ms = moonsetAfter(sunset, L, lon);
    if (!ms) return out;
    out.lag = (ms - sunset) / 60000;
    const tb = sunset + (ms - sunset) * 4 / 9;
    const s = sunAt(tb, L, lon), m = moonAt(tb, L, lon);
    const arcv = m.altTopo - s.alt;
    const arcl = acos(sin(s.dec) * sin(m.dec) + cos(s.dec) * cos(m.dec) * cos(s.ra - m.ra));
    const W = m.sd * (1 - cos(arcl));
    out.V = arcv - (-0.1018 * W ** 3 + 0.7319 * W ** 2 - 6.3226 * W + 7.1651);
    out.zone = out.V >= 5.65 ? 'A' : out.V >= 2 ? 'B' : out.V >= -0.96 ? 'C' : 'D';
    out.arcl = arcl; out.arcv = arcv; out.W = W;
    return out;
  }
  // First evening after conjunction where the crescent is naked-eye visible (Odeh zone A); max third evening.
  function monthStartAfterConj(conj, lat, lon) {
    let ss = sunsetAfter(conj - 6 * 3600000, lat, lon);
    if (ss < conj) ss = sunsetAfter(conj, lat, lon);
    const tried = [];
    for (let i = 0; i < 3; i++) {
      const c = crescent(ss, conj, lat, lon); tried.push(c);
      if (c.zone === 'A') return { start: ss, crescent: c, tried };
      ss = sunsetAfter(ss + 3600000, lat, lon);
    }
    return { start: tried[2].sunset, crescent: tried[2], tried };
  }

  // The lunar month containing `now` for a place
  function lunarMonth(now, lat, lon) {
    lat = Math.max(-POLAR, Math.min(POLAR, lat)); // above 65 deg the nearest workable latitude is used
    let c0 = prevConjunction(now);
    let m = monthStartAfterConj(c0, lat, lon);
    if (m.start > now) { c0 = prevConjunction(c0 - 86400000); m = monthStartAfterConj(c0, lat, lon); }
    const c1 = conjunctionNear(c0 + 29.530589 * 86400000);
    const n = monthStartAfterConj(c1, lat, lon);
    // days = number of sunsets from start to next start
    const sunsets = [m.start]; let t = m.start;
    while (true) { t = sunsetAfter(t + 3600000, lat, lon); if (t >= n.start - 3600000) break; sunsets.push(t); if (sunsets.length > 31) break; }
    // Normally 29 or 30 days. Near the poles a gap can reach 28 or 31: the reading still ends with the month.
    const length = Math.max(28, Math.min(30, sunsets.length));
    if (sunsets.length > 30) sunsets.length = 30;
    let day = 0; for (let i = 0; i < sunsets.length; i++) if (sunsets[i] <= now) day = i;
    const dayStart = sunsets[day], dayEnd = sunsets[day + 1] || n.start;
    return { conj: c0, nextConj: c1, start: m.start, nextStart: n.start, startCrescent: m.crescent, nextCrescent: n.crescent,
             length, day: day + 1, dayStart, dayEnd, frac: Math.max(0, Math.min(1, (now - dayStart) / (dayEnd - dayStart))) };
  }

  return { POLAR, sunAt, moonAt, sunEcl, moonEcl, phaseAngle, illum, conjunctionNear, prevConjunction, sunsetAfter, sunsetBefore, crescent, monthStartAfterConj, lunarMonth, jd, msFromJd };
})();
if (typeof module !== 'undefined') module.exports = Astro;
