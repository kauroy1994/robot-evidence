"use strict";
// node enumeration.js   (no dependencies)
// slots 0..2: absent, current violation, current support, old violation,
// unauthorized violation, wrong-version violation, indeterminate.
const modes=['full','attempt','version','source','origin','conflict','pooled','status','closed'];
const groups=modes.map(()=>new Map());
const counts=modes.map(()=>[0,0,0,0]);
for(let n=0;n<343;n++)for(let mask=0;mask<8;mask++)for(let gates=0;gates<8;gates++){
  const x=[n%7,Math.floor(n/7)%7,Math.floor(n/49)];
  const oracle=gates===7 && x.filter(k=>k===1).length>=2 && !x.includes(2);
  let records=[];
  x.forEach((k,i)=>{
    if(!k)return;
    let r={root:i,attempt:k===3?16:17,version:k===5?2:1,authorized:k!==4,sign:k===6?0:k===2?-1:1};
    records.push(r);
    if(mask&(1<<i))records.push({...r});
  });
  modes.forEach((m,j)=>{
    let valid=records.filter(r=>(m==='attempt'||r.attempt===17)&&(m==='version'||r.version===1)&&(m==='source'||r.authorized));
    let positives=valid.filter(r=>r.sign===1);
    let size=m==='origin'?positives.length:new Set(positives.map(r=>r.root)).size;
    let pass=gates===7 && size>=2 && (m==='conflict'||!valid.some(r=>r.sign===-1));
    if(m==='pooled')pass=gates===7 && new Set(records.filter(r=>r.sign===1).map(r=>r.root)).size>=2 && !records.some(r=>r.sign===-1);
    if(m==='status')pass=gates===7 && records.some(r=>r.sign===1);
    if(m==='closed')pass=false;
    const key=JSON.stringify([gates,records.map(r=>[
      m==='origin'?null:r.root,
      m==='attempt'||m==='pooled'?null:r.attempt,
      m==='version'||m==='pooled'?null:r.version,
      m==='source'||m==='pooled'?null:r.authorized,r.sign
    ].join('/')).sort()]);
    if(!groups[j].has(key))groups[j].set(key,[0,0]);
    groups[j].get(key)[Number(oracle)]++;
    counts[j][oracle?(pass?0:1):(pass?2:3)]++;
  });
}
console.log("rule TP FN FP TN");
modes.forEach((m,j)=>console.log(m,...counts[j]));
for (let j of [0,1,2,3,4,6]){
 const mixed=[...groups[j].values()].filter(([a,b])=>a*b);
 console.log(modes[j], 'mixed classes, minimum errors, holds under zero FP:',mixed.length,mixed.reduce((s,[a,b])=>s+Math.min(a,b),0),mixed.reduce((s,[a,b])=>s+b,0));
}
