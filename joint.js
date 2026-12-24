// Appendix A.3 and C.4. One fixed scope, four acquisition identifiers.
// An identifier can occur in both masks. An unresolved report sets neither bit.
(function (root) {
  'use strict';
  const weight = Array.from({length:16}, (_, x) => x.toString(2).split('1').length - 1);
  const binomial = [1,4,6,4,1];
  function count(plus, minus) {
    const below = k => binomial.slice(1,k).reduce((s,x) => s+x,0);
    return 4 + below(plus) + below(minus);
  }

  // Canonical states keep only subthreshold identities for a single sign.
  function state(p,m,kp,km) {
    if (p && m) return 'conflict';
    if (p) return weight[p] >= kp ? '+T' : '+'+p;
    if (m) return weight[m] >= km ? '-T' : '-'+m;
    return 'empty';
  }
  function merge(a,b,kp,km) {
    if (a === 'empty') return b;
    if (b === 'empty') return a;
    if (a === 'conflict' || b === 'conflict' || a[0] !== b[0]) return 'conflict';
    if (a[1] === 'T' || b[1] === 'T') return a[0]+'T';
    const mask = Number(a.slice(1)) | Number(b.slice(1));
    return a[0] === '+' ? state(mask,0,kp,km) : state(0,mask,kp,km);
  }
  function decision(key) {
    return key === '+T' ? 'Continue' : key === '-T' ? 'Recover' : 'Hold';
  }
  function verify() {
    // Independently generate decision signatures from raw evidence. Compare
    // partitions in both directions and check every canonical merge.
    let evaluations = 0;
    const matrix = [];
    function record(map,key,value) {
      if (map.has(key) && map.get(key) !== value) throw Error('Partition mismatch at '+key);
      map.set(key,value);
    }
    for (let kp=1;kp<=4;kp++) {
      const row = [];
      for (let km=1;km<=4;km++) {
        const byState = new Map(), byVector = new Map();
        const states = Array.from({length:256},(_,i)=>state(i>>4,i&15,kp,km));
        for (let h=0;h<256;h++) {
          let vector = '';
          for (let v=0;v<256;v++) {
            const p=(h|v)>>4, m=(h|v)&15;
            const answer = !m && weight[p]>=kp ? 'Continue' : !p && weight[m]>=km ? 'Recover' : 'Hold';
            const joined = merge(states[h],states[v],kp,km);
            if (joined!==states[h|v] || decision(joined)!==answer) throw Error('Incorrect joint merge');
            vector += answer[0];
            evaluations++;
          }
          record(byState,states[h],vector);
          record(byVector,vector,states[h]);
        }
        if (byVector.size!==count(kp,km) || byState.size!==byVector.size) throw Error('Wrong minimum');
        row.push(byVector.size);
      }
      matrix.push(row);
    }
    return {evaluations,matrix};
  }
  const api = {weight,count,state,merge,decision,verify};
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
    if (require.main === module) console.log(JSON.stringify(verify(),null,2));
  } else root.JointEvidence = api;
})(typeof window === 'object' ? window : {});
