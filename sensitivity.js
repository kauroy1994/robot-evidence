"use strict";
// node sensitivity.js   No packages required.
// Fix local checks to true. A slot is absent or has one of six
// verdict/scope classes and multiplicity 1..b. Class 1 violates;
// class 2 supports; classes 3..6 are excluded or indeterminate.
for (let b=1;b<=4;b++){
 const base=1+6*b;
 for(let k=1;k<=4;k++){
  let groups=new Map(),eligible=0,fp=0,forced=0;
  for(let h=0;h<base**4;h++){
   let t=h,counts=Array(6).fill(0),distinct=0;
   for(let j=0;j<4;j++){
    const d=t%base;t=Math.floor(t/base);
    if(!d)continue;
    let cls=Math.floor((d-1)/b);
    counts[cls]+=1+(d-1)%b;
    if(cls===0)distinct++;
   }
   const ok=distinct>=k&&!counts[1];
   if(ok)eligible++;
   if(!ok&&counts[0]>=k&&!counts[1])fp++;
   const key=counts.join(',');
   if(!groups.has(key))groups.set(key,[0,0]);
   groups.get(key)[+ok]++;
   if(ok&&counts[0]<=b*(k-1))forced++;
  }
  let w=0;
  for(const [neg,pos] of groups.values())if(neg)w+=pos;
  if(w!==forced)throw Error('bound mismatch');
  console.log('b k inputs eligible fp W',b,k,base**4,eligible,fp,w);
 }
}
const size=x=>x.toString(2).split('1').length-1;
for(let k=2;k<=4;k++){
 let eligible=0,addFP=0,maxFN=0,wrong=0;
 const S=x=>size(x)>=k?'T':x;
 const join=(x,y)=>x==='T'||y==='T'?'T':S(x|y);
 for(let a=0;a<64;a++)for(let b=0;b<64;b++){
  let ok=size(a|b)>=k;
  eligible+=+ok;
  if(!ok&&size(a)+size(b)>=k)addFP++;
  if(ok&&Math.max(size(a),size(b))<k)maxFN++;
  if((join(S(a),S(b))==='T')!==ok)wrong++;
 }
 console.log('k eligible sumFP maxFN summaryErrors',k,eligible,addFP,maxFN,wrong);
}
