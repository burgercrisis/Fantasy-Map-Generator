const fs = require("fs");
function load(f){let s=fs.readFileSync("src/data/namebases/"+f,"utf8"); s=s.replace(/^import.*$/m,""); s=s.replace(/export const \w+: NameBase\[\] = /,""); s=s.replace(/;?\s*$/,""); return eval(s);}
const files=["africa.ts","asia.ts","europe.ts","northAmerica.ts","oceania.ts","southAmerica.ts","fantasy.ts"];
// Collect all entries
let all=[];
for(const f of files){const a=load(f); for(const e of a) all.push({...e,_f:f});}
// Find copy-paste groups of size > 5
const bmap=new Map();
for(const e of all){const key=e.b.trim(); if(!bmap.has(key)) bmap.set(key,[]); bmap.get(key).push(e);}
const bigCopyPaste=new Set();
for(const [key,group] of bmap){if(group.length>5) for(const e of group) bigCopyPaste.add(e.i+"|"+e._f);}
// Identify suspicious entries
const suspicious=all.filter(e=>{
  const items=e.b.split(",").map(x=>x.trim()).filter(Boolean);
  if(items.length<5) return true;
  if(items.length!==new Set(items).size) return true;
  if(bigCopyPaste.has(e.i+"|"+e._f)) return true;
  return false;
});
// Group by file
const byFile={};
for(const e of suspicious){if(!byFile[e._f]) byFile[e._f]=[]; byFile[e._f].push(e);}
let totalMarked=0;
for(const f of files){
  if(!byFile[f]) continue;
  const path="src/data/namebases/"+f;
  let t=fs.readFileSync(path,"utf8");
  for(const e of byFile[f]){
    const im=t.indexOf("i: "+e.i+",");
    if(im<0){console.log("NOT FOUND",f,e.i,e.name);continue;}
    const start=im;
    const si=t.indexOf("status: ",start);
    const be=t.indexOf(String.fromCharCode(125),start);
    if(si<0||si>be){console.log("STATUS NOT FOUND",f,e.i);continue;}
    const qs=si+9;
    const qe=t.indexOf(String.fromCharCode(34),qs);
    t=t.slice(0,qs)+"WAITING"+t.slice(qe);
    totalMarked++;
  }
  fs.writeFileSync(path,t,"utf8");
  console.log("Updated",f,byFile[f].length,"entries");
}
console.log("Total marked WAITING:",totalMarked);
