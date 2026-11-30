const A=require("./astro.js"),C=require("./clock.js");const fs=require("fs");
const meta=JSON.parse(fs.readFileSync("site/data/meta.json"));C.init(meta);
const places=[["Mecca",21.42,39.83],["Atlanta",33.75,-84.39],["London",51.5,-0.12],["Reykjavik",64.15,-21.94],["Tromso",69.65,18.96],["Longyearbyen",78.22,15.65],["Ushuaia",-54.8,-68.3],["Sydney",-33.87,151.2],["Jakarta",-6.2,106.8],["Auckland",-36.85,174.76],["Honolulu",21.3,-157.86],["Kiritimati",1.87,-157.4],["McMurdo",-77.85,166.67],["Quito",-0.18,-78.47]];
let errs=0,checks=0;const lens={},dayHist={};
for(const [n,la,lo] of places){
  let prevK=null,prevDay=null;
  for(let t=Date.parse("2026-01-01T00:00Z");t<Date.parse("2027-01-01T00:00Z");t+=5*3600000+17*60000){
    checks++;
    try{
      const m=A.lunarMonth(t,la,lo);
      if(!(m.day>=1&&m.day<=m.length&&(m.length>=28&&m.length<=30))){errs++;if(errs<10)console.log("BAD day",n,new Date(t).toISOString(),m.day,m.length);}
      if(!(m.dayStart<=t&&t<m.dayEnd)){errs++;if(errs<20)console.log("BAD window",n,new Date(t).toISOString(),new Date(m.dayStart).toISOString(),new Date(m.dayEnd).toISOString());}
      const h=(m.dayEnd-m.dayStart)/3600000; if(h<12||h>50){errs++;if(errs<30)console.log("BAD daylen",n,new Date(t).toISOString(),h.toFixed(1));}
      lens[n+m.length]=(lens[n+m.length]||0)+1;
      for(const sys of ["hosein","juz"]){const r=C.locate(sys,m.day,m.length,(t-m.dayStart)/(m.dayEnd-m.dayStart)); if(!(r.k>=0&&r.k<6236)){errs++;console.log("BAD k",n,r.k);}}
    }catch(e){errs++;if(errs<40)console.log("EXC",n,new Date(t).toISOString(),e.message);}
  }
}
console.log("checks",checks,"errors",errs);console.log(lens);
// coverage: every ayah reachable in a 30-day and 29-day month
for(const sys of ["hosein","juz"]) for(const L of [28,29,30]){const seen=new Set();for(let d=1;d<=L;d++)for(const k of C.dayAyahs(sys,d,L))seen.add(k);console.log(sys,L,"covered",seen.size);}
