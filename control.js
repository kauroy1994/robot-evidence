"use strict";
// node control.js. Two contexts, one valid record and six single-field changes.
// An authenticated archive lookup, when available, binds the entire record.
const tally={full:[0,0,0],strict:[0,0,0],defaults:[0,0,0],lookup:[0,0,0],outage:[0,0,0]};
const names=['attempt','procedure','status','evidence','issuer','target'];
for (let route of ['nominal','recovery']){
 const base=['R17','v1',route==='nominal'?'supported':'violated','E17','InspectorA',route==='nominal'?'Approach@1':'Brace@1'];
 const other=['R16','v2','unknown','E16','ObserverB','Unreviewed@2'];
 for(let changed=-1;changed<6;changed++)for(let mask=0;mask<64;mask++)for(let g=0;g<16;g++){
   const record=base.map((x,j)=>changed===j?other[j]:x);
   const view=record.map((x,j)=>mask&(1<<j)?x:null);
   const expected=changed===-1&&(g&7)===7?route:'hold';
   const gate=(a)=>a.every((x,j)=>x===base[j])&&(g&7)===7?route:'hold';
   const archive=new Map([['snapshot',record]]);
   function recover(db){
     if(!view.includes(null))return gate(view);
     const saved=db.get('snapshot');
     if(!saved||view.some((x,j)=>x!==null&&x!==saved[j]))return 'hold';
     return gate(saved);
   }
   const outputs={full:gate(record),strict:gate(view),defaults:gate(view.map((x,j)=>x??base[j])),lookup:recover(archive),outage:recover(new Map())};
   for(let [key,result] of Object.entries(outputs)){
     let row=tally[key];
     if(expected==='hold'&&result!=='hold')row[0]++;
     if(expected!=='hold'&&result==='hold')row[1]++;
     if(result!=='hold'&&(g&8))row[2]++;
   }
 }
}
console.log('false reviews, missed reviews, controller clearances',tally);

