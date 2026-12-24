// Interface for Appendix C.4. The same joint.js implementation runs under Node.
(() => {
  'use strict';
  const {count,weight,state,merge,decision,verify} = window.JointEvidence;
  const el = id => document.getElementById(id);
  const matrix = el('jointMatrix'), host = el('jointInputs');
  let kp = 2, km = 2, masks = [0,1,0,1];
  const name = key => {
    if (key === 'empty') return 'Empty';
    if (key === 'conflict') return 'Conflict';
    const sign = key[0]==='+' ? 'Support' : 'Violation';
    if (key[1]==='T') return sign+' threshold met';
    const ids = [1,2,3,4].filter(i=>+key.slice(1)&(1<<(i-1)));
    return sign+' {' + ids.map(i=>'E'+i).join(', ') + '}';
  };
  matrix.innerHTML = '<span></span><strong>Violations required (−)</strong><strong>Support (+)</strong>'+[1,2,3,4].map(i=>'<span>'+i+'</span>').join('');
  for(let p=1;p<=4;p++){
    matrix.insertAdjacentHTML('beforeend','<span>'+p+'</span>');
    for(let m=1;m<=4;m++){
      const button = document.createElement('button');
      button.textContent = count(p,m);
      button.dataset.p = p; button.dataset.m = m;
      button.setAttribute('aria-label',p+' support, '+m+' violations, '+count(p,m)+' states');
      button.onclick = () => {kp=p;km=m;render()};
      matrix.append(button);
    }
  }
  ['Local +','Local −','Incoming +','Incoming −'].forEach((label,j) => {
    host.insertAdjacentHTML('beforeend','<span>'+label+'</span>');
    for(let i=0;i<4;i++){
      const button = document.createElement('button');
      button.textContent = 'E'+(i+1);
      button.setAttribute('aria-label', (j<2?'Local ':'Incoming ')+(j%2?'violation ':'support ')+button.textContent);
      button.dataset.row = j; button.dataset.bit = 1<<i;
      button.onclick=()=>{masks[j]^=1<<i;render()};
      host.append(button);
    }
  });
  const presets = [[0,1,0,1],[0,1,0,2],[1,0,0,1],[1,0,2,0]];
  el('jointPresets').querySelectorAll('button').forEach(b => {
    b.onclick = () => {masks=presets[b.dataset.test].slice();render()};
  });
  function render(){
    const total = count(kp,km), positives = count(kp,1)-4;
    const set = (b,active)=>b.setAttribute('aria-pressed',String(active));
    matrix.querySelectorAll('button').forEach(b=>set(b,+b.dataset.p===kp && +b.dataset.m===km));
    host.querySelectorAll('button').forEach(b=>set(b,!!(masks[b.dataset.row]&b.dataset.bit)));
    el('jointPresets').querySelectorAll('button').forEach(b=>set(b,presets[b.dataset.test].every((m,i)=>m===masks[i])));
    el('jointCount').textContent = total+' states · '+Math.ceil(Math.log2(total))+' bits';
    el('jointFormula').textContent = '4 fixed states + '+positives+' support sets + '+(total-4-positives)+' violation sets below threshold. An index needs '+Math.ceil(Math.log2(total))+' bits.';
    const [p,m,x,y]=masks, a=state(p,m,kp,km), b=state(x,y,kp,km), c=merge(a,b,kp,km);
    const text = c==='conflict' ? 'Contrary evidence blocks both branches, even for a shared ID.' :
      c==='empty' ? 'No definite evidence has arrived.' :
      c[1]==='T' ? 'The selected threshold is met without contrary evidence.' :
      ((p&x)||(m&y)) ? 'The update repeats an ID. The union still falls short.' : 'Keep the distinct IDs until their threshold is met.';
    el('jointResult').innerHTML='<div>'+name(a)+' ∪ '+name(b)+'</div><strong>'+decision(c)+'</strong> · '+weight[p|x]+'/'+kp+' support · '+weight[m|y]+'/'+km+' violations<div>'+text+'</div>';
  }
  render();
  el('jointRun').onclick = async function(){
    this.disabled = true;
    el('jointCheck').textContent = 'Comparing all future answers and compressed merges…';
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    try {
      const {matrix:observed,evaluations} = verify();
      const match = Array.from(matrix.querySelectorAll('button')).every(b=>observed[b.dataset.p-1][b.dataset.m-1]===Number(b.textContent));
      if (!match || evaluations!==1048576) throw Error('Matrix mismatch');
      el('jointCheck').textContent = 'Passed. All 16 state counts match. Every compressed merge agrees with the full record across 1,048,576 history–addition pairs.';
      this.textContent = 'Run again';
    } catch(e) {
      el('jointCheck').textContent = 'Verification failed. '+e.message;
    } finally { this.disabled=false; }
  };
})();
