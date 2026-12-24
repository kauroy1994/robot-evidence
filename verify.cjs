'use strict';
// Run with node verify.cjs. No network access or dependencies.
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const run = name => execFileSync(process.execPath,[name],{cwd:__dirname,encoding:'utf8'}).trim().split(/\r?\n/);
const numbers = line => (line.match(/\d+/g)||[]).map(Number);
const sum = (n, f) => Array.from({length:n},(_,i)=>f(i)).reduce((a,b)=>a+b,0);
function C(n,i) { return i === 0 ? 1 : n<i ? 0 : C(n-1,i-1)*n/i; }
const copies = (b,i,t) => i === 0 ? Number(t>=0) : sum(b,j=>copies(b,i-1,t-1-j));

// Appendix B, Study 1. Each altered field is invisible in half the masks.
const context = run('control.js').join(' ');
const eligible = 2*64*2, hidden = 6*32*2*2;
for (const [name,expected] of Object.entries({
  full:[0,0,eligible/2], strict:[0,eligible-4,2], defaults:[hidden,0,(hidden+eligible)/2],
  lookup:[0,0,eligible/2], outage:[0,eligible-4,2]
})) {
  const match = context.match(new RegExp(name+':\\s*\\[([^\\]]+)\\]'));
  assert(match,name); assert.deepEqual(numbers(match[1]),expected,name);
}

// Study 2. Independently check labels, direct errors and mixed-class sums.
const evidence=run('enumeration.js');
const positive=(3*5+1)*8;
const fps={full:0,attempt:320,version:320,source:320,origin:3*10**2,conflict:3*8,pooled:1152,status:2400,closed:0};
for (const [name,fp] of Object.entries(fps)) {
  const miss=name==='closed'?positive:0;
  assert.deepEqual(numbers(evidence.find(l=>l.startsWith(name+' '))),[positive-miss,miss,fp,7**3*64-positive-fp],name);
}
for(const name of ['full','attempt','version','source','origin','pooled']){
  const bound=name==='full'?0:name==='origin'?3*10:positive;
  assert.deepEqual(numbers(evidence.find(l=>l.startsWith(name+' mixed'))).slice(-2),[bound,bound],name);
}

// Appendix D.3 and D.4. Compare independent formulas with all enumerated cells.
const lines=run('sensitivity.js');
const data=lines.filter(l=>l.startsWith('b k ')).map(numbers);
const pairs=lines.filter(l=>l.startsWith('k eligible ')).map(numbers);
assert.equal(data.length,16); assert.equal(pairs.length,3);
for(let b=1;b<=4;b++) for(let k=1;k<=4;k++) {
  const count=f=>sum(5,i=>i<k?0:C(4,i)*(1+4*b)**(4-i)*f(i));
  const row=data.find(([B,K])=>B===b&&K===k);
  assert(row);
  const retained=count(i=>b**i), forced=count(i=>copies(b,i,b*(k-1)));
  assert.deepEqual([row[2],row[3],row[5]],[(1+6*b)**4,retained,forced]);
}
for(let k=2;k<=4;k++){
  const A=(n,x=1)=>sum(k,i=>C(n,i)*x**i), F=A(6,3);
  assert.deepEqual(pairs.find(r=>r[0]===k),[k,4096-F,F-A(12),A(6)**2-F,0]);
}

// Appendix A.3. An answer vector over all future additions identifies an
// equivalence class. Support already present (or newly added) always blocks.
const pop=x=>x.toString(2).split('1').length-1;
for(let k=1;k<=6;k++) {
  const state=(x,s)=>s?'C':pop(x)>=k?'T':x;
  const join=(a,b)=>[a,b].includes('C')?'C':[a,b].includes('T')?'T':state(a|b,false);
  const byState=new Map(), byAnswers=new Map();
  for(let h=0;h<128;h++){
    const a=state(h&63,h&64);
    let answers='';
    for(let z=0;z<128;z++){
      const direct=state((h|z)&63,(h|z)&64);
      assert.equal(join(a,state(z&63,z&64)),direct);
      answers+=Number(direct==='T');
    }
    if(byState.has(a))assert.equal(byState.get(a),answers);
    if(byAnswers.has(answers))assert.equal(byAnswers.get(answers),a);
    byState.set(a,answers); byAnswers.set(answers,a);
  }
  assert.equal(byAnswers.size,2+sum(k,i=>C(6,i)));
}

// Corollary, Appendix C.4. Check both branches including same-ID conflict.
const joint = require('./joint.js');
const results = joint.verify();
assert.equal(results.evaluations,1048576);
assert.deepEqual(results.matrix,[[4,8,14,18],[8,12,18,22],[14,18,24,28],[18,22,28,32]]);
assert.equal(joint.state(1,1,1,1),'conflict');
assert.equal(joint.decision(joint.merge('-1','-1',2,2)),'Hold');
assert.equal(joint.decision(joint.merge('-1','-2',2,2)),'Recover');
assert.equal(joint.decision(joint.merge('+1','+2',2,2)),'Continue');

// Appendix E. Public aggregate regression checks, not a MuJoCo rerun.
const {cells,rules,outcomes} = require('./pilot.js');
assert.equal(Object.keys(cells).length,16);
let trajectories = 0, decisions = 0;
for(const [id,cell] of Object.entries(cells)) {
  const [shift,load,align,brace]=numbers(id);
  assert.equal(cell.n, shift ? 60 : 30);
  assert.equal(cell.success, (!shift||align)&&(!load||brace) ? cell.n : 0);
  if (!brace) assert.equal(cell.brace_Ns,0);
  if (load && brace) assert(cell.brace_Ns>0);
  trajectories += cell.n;
}
assert.equal(trajectories,720);
for(const [name,row] of Object.entries(rules)) {
  for(const [cond,v] of Object.entries(row)) {
    const stale = cond==='replay', copy = cond==='duplicate', conflict = cond==='contradiction';
    const premature = stale && name==='ignore_attempt' || copy && name==='count_reports' || conflict && name==='majority';
    const hold = cond==='veto'||cond==='approval_revoked'||(conflict&&!premature)||((stale||copy)&&name==='hold_incomplete');
    assert.equal(v.held,hold?180:0);
    assert.equal(v.premature,premature?180:0);
    assert.equal(v.refresh,(stale||copy)&&!hold&&!premature?180:0);
    assert.equal(v.success,hold?0:stale&&premature?30:180);
    const score = outcomes(v);
    assert.equal(score.failed,stale&&premature?150:0);
    assert.equal(score.successRate===null,hold);
    decisions += v.held+score.selected;
  }
}
assert.equal(decisions,6480);
console.log('PASS | Studies 1–3, recovery-only states, 1,048,576 joint checks, 16 motion cells and 36 replay cells.');
