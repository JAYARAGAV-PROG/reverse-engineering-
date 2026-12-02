(function(){
const U = window.UNITS.sort((a,b)=>a.no-b.no), M = window.META;
const $ = s=>document.querySelector(s), app=$('#app'), nav=$('#nav');
const store = {
  get(k,d){try{const v=localStorage.getItem('re3dp:'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem('re3dp:'+k,JSON.stringify(v))}catch(e){}}
};
const fmt = t => t.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
const esc = t => String(t).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const PL = {1:['Must-do first','p1'],2:['Important','p2'],3:['If time permits','p3']};
const tag = s => `<span class="tag ${s.priority?PL[s.priority][1]:'p3'}">${PL[s.priority][0]}</span>`;
const yrs = a => (a||[]).map(x=>`<span class="tag yr">${esc(x)}</span>`).join('');
const score = s => (s.priority===1?100:s.priority===2?50:0) + (s.asked||[]).length*10;
const sorted = u => u.sections.slice().sort((a,b)=>score(b)-score(a));
let done = store.get('done',{}), answers = store.get('ans',{});

function unitProgress(u){
  const n=u.sections.length, d=u.sections.filter(s=>done[s.id]).length;
  const m=u.mcqs.length, a=u.mcqs.filter((_,i)=>answers[u.id+':'+i]!==undefined).length;
  return {sec:d/n, mcq:a/m, pct:Math.round((d+a)/(n+m)*100)};
}
function renderNav(route){
  nav.innerHTML = `<a href="#/" class="${route[0]===''?'on':''}">🏠 Start here</a>
  <a href="#/plan" class="${route[0]==='plan'?'on':''}">🗺️ Priority roadmap</a>
  <a href="#/pyq" class="${route[0]==='pyq'?'on':''}">📊 PYQ analysis</a>
  <a href="#/mock" class="${route[0]==='mock'?'on':''}">⏱️ Mock Part A</a>
  <div class="lbl">Units</div>` +
  U.map(u=>{const p=unitProgress(u);return `<a href="#/${u.id}" class="${route[0]===u.id?'on':''}">Unit ${u.no} · ${u.short}<div class="bar"><i style="width:${p.pct}%"></i></div></a>`}).join('');
}
function secHTML(s,u){
  const t = s.table ? `<div class="tw"><table><thead><tr>${s.table.head.map(h=>`<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(r=>`<tr>${r.map(c=>`<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
  return `<article class="card sec" id="${s.id}"><header><div><h3>${esc(s.title)}</h3>${tag(s)}${yrs(s.asked)}${s.supplement?'<span class="tag sup">supplemented – not in slides</span>':''}</div>
  <label class="done"><input type="checkbox" data-done="${s.id}" ${done[s.id]?'checked':''}> Done</label></header>
  <div class="why"><strong>Why:</strong> ${esc(s.why)}</div><ul>${s.points.map(p=>`<li>${fmt(p)}</li>`).join('')}</ul>${t}</article>`;
}
function findSec(id){for(const u of U){const s=u.sections.find(x=>x.id===id);if(s)return {u,s}}}
function qHTML(q,u){
  return `<article class="card"><div class="q"><span class="m">${q.marks}m</span><div><strong>${esc(q.q)}</strong>
  <div class="small" style="margin-top:6px">${yrs(q.asked)}<span class="tag ${q.prob.startsWith('Cert')||q.prob.startsWith('Very')?'p1':q.prob.startsWith('High')?'p2':'p3'}">${esc(q.prob)}</span></div>
  <details><summary>Answer outline</summary><ol>${q.outline.map(o=>`<li>${fmt(o)}</li>`).join('')}</ol>
  <div class="small muted">Read: ${q.refs.map(r=>{const f=findSec(r);return f?`<a href="#/${f.u.id}/notes/${r}">${esc(f.s.title)}</a>`:''}).join(' · ')}</div></details></div></div></article>`;
}
function mcqHTML(m,key,idx){
  const ans=answers[key];
  return `<article class="card" data-k="${key}"><div class="small muted">Q${idx+1} · <span class="tag yr">${esc(m.tag)}</span></div><p><strong>${fmt(m.q)}</strong></p>
  ${m.o.map((o,i)=>{let c='';if(ans!==undefined){if(i===m.a)c='ok';else if(i===ans)c='no'}return `<button class="opt ${c}" data-k="${key}" data-i="${i}" ${ans!==undefined?'disabled':''}>${String.fromCharCode(65+i)}. ${fmt(o)}</button>`}).join('')}
  ${ans!==undefined?`<div class="exp">${ans===m.a?'✅ Correct. ':'❌ Answer: <strong>'+String.fromCharCode(65+m.a)+'</strong>. '}${fmt(m.e)}</div>`:''}</article>`;
}
function bindMcq(list){
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    answers[b.dataset.k]=+b.dataset.i; store.set('ans',answers);
    const card=b.closest('.card'), m=list[b.dataset.k]; card.outerHTML = mcqHTML(m,b.dataset.k, +card.querySelector('.small').textContent.match(/Q(\d+)/)[1]-1);
    bindMcq(list); updScore(); renderNav(location.hash.slice(2).split('/'));
  });
}
function updScore(){const el=$('#sc'); if(!el) return; const ks=Object.keys(cur); const a=ks.filter(k=>answers[k]!==undefined); const c=a.filter(k=>answers[k]===cur[k].a).length; el.innerHTML=`<b>${c}</b> / ${a.length} correct · ${ks.length-a.length} left`;}
let cur={};

const views = {
home(){
  const total=U.reduce((n,u)=>n+u.mcqs.length,0);
  app.innerHTML=`<section class="hero"><h1>Ace 21MEO102T – Reverse Engineering &amp; 3D Printing</h1>
  <p>Unit-wise notes, ranked by how often each topic appeared in the last 4 exams (Nov 2024 – May 2026), plus ${total} MCQs and the most-likely questions. Start with the <strong>Must-do</strong> topics.</p>
  <div class="btns"><a class="btn pri" href="#/plan">Open priority roadmap</a><a class="btn" href="#/mock">Take a mock Part A</a><a class="btn" href="#/pyq">See PYQ pattern</a></div></section>
  <div class="grid g2"><div class="card"><h2>Exam pattern (75 marks · 3 h)</h2><div class="tw"><table><tbody>${M.pattern.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>
  <p class="small muted">Part B has exactly one either/or question per unit, so <strong>every unit is worth 8 guaranteed marks</strong> – skipping one unit is the costliest mistake.</p></div>
  <div class="card"><h2>How to use this site</h2><ol><li>Read <a href="#/plan">Priority roadmap</a> – it lists topics in study order.</li><li>For each unit: read <em>Notes</em> top to bottom (already sorted by priority), tick <em>Done</em>.</li><li>Practise <em>MCQs</em> – every PYQ-repeated question is tagged.</li><li>Write 2–3 <em>Important Questions</em> per unit from memory using the outline.</li><li>Finish with the <a href="#/mock">mock Part A</a>.</li></ol><p class="small muted">Progress is saved on this device only. Items tagged “supplemented” were not in the slides and come from standard textbooks – cross-check with your faculty notes.</p></div></div>
  <h2>Units</h2><div class="grid g3">${U.map(u=>{const p=unitProgress(u);return `<a class="card" style="text-decoration:none;color:inherit" href="#/${u.id}"><div class="small muted">Unit ${u.no}</div><h3>${esc(u.title)}</h3><div class="small">${esc(u.partB)}</div><div class="small muted">MCQs ${u.mcqs.length} · Topics ${u.sections.length} · Questions ${u.questions.length}</div><div class="bar" style="height:5px;background:var(--line);border-radius:4px;margin-top:10px"><i style="display:block;height:100%;width:${p.pct}%;background:var(--accent);border-radius:4px"></i></div></a>`}).join('')}</div>`;
},
plan(){
  const all=[]; U.forEach(u=>u.sections.forEach(s=>all.push({u,s})));
  all.sort((a,b)=>score(b.s)-score(a.s));
  const tier=p=>all.filter(x=>x.s.priority===p);
  const list=a=>`<ol class="road">${a.map(x=>`<li><div><a href="#/${x.u.id}/notes/${x.s.id}"><strong>${esc(x.s.title)}</strong></a><div class="small muted">Unit ${x.u.no} · ${x.s.asked.length?'asked: '+x.s.asked.join(', '):'not asked yet'}</div></div></li>`).join('')}</ol>`;
  app.innerHTML=`<h1>Priority roadmap</h1><p class="muted">Ordered by exam frequency (4 papers) and marks at stake. Finish tier 1 across all units before touching tier 3.</p>
  <div class="card"><h2><span class="tag p1">Tier 1</span> Must-do first (${tier(1).length} topics)</h2>${list(tier(1))}</div>
  <div class="card"><h2><span class="tag p2">Tier 2</span> Important (${tier(2).length} topics)</h2>${list(tier(2))}</div>
  <div class="card"><h2><span class="tag p3">Tier 3</span> If time permits (${tier(3).length})</h2>${list(tier(3))}</div>
  <div class="card"><h2>Suggested schedule</h2><div class="tw"><table><thead><tr><th>Time left</th><th>Plan</th></tr></thead><tbody>
  <tr><td>1 day</td><td>Tier 1 notes only → 10 key 8-markers from <em>Important Questions</em> → Part A MCQs of all units.</td></tr>
  <tr><td>3 days</td><td>Day 1: Units 1 + 2 · Day 2: Units 3 + 4 · Day 3: Unit 5 (SLS, LOM, FDM sketches!) + mock Part A + PYQ page.</td></tr>
  <tr><td>1 week</td><td>One unit per day (notes + MCQs + questions), Day 6 revision of Tier 1, Day 7 mock + weak MCQs.</td></tr></tbody></table></div>
  <p class="small"><strong>Sketches to practise:</strong> RE 3-phase flow, scanner pipeline, contact/non-contact tree, triangulation geometry, CMM probe, 4-phase RE chain, SLA, SLS, LOM, FDM, 3DP.</p></div>`;
},
pyq(){
  const heat=M.matrix.slice().sort((a,b)=>(b[2]+b[3]+b[4]+b[5])-(a[2]+a[3]+a[4]+a[5]));
  app.innerHTML=`<h1>Past-paper analysis</h1><p class="muted">Topics from Part B &amp; C of the four papers you uploaded. ✔ = asked in that paper (either/or counts for the option that appeared).</p>
  <div class="card"><div class="tw"><table class="heat"><thead><tr><th>Topic</th><th>Unit</th>${M.papers.map(p=>`<th>${p.label}</th>`).join('')}<th>Times</th><th>Type</th></tr></thead><tbody>
  ${heat.map(r=>{const t=r[2]+r[3]+r[4]+r[5];return `<tr><td>${esc(r[0])}</td><td class="c">${r[1]}</td>${[2,3,4,5].map(i=>`<td class="c ${r[i]?'y':'n'}">${r[i]?'✔':'–'}</td>`).join('')}<td class="c"><strong>${t}/4</strong></td><td>${r[6]}</td></tr>`}).join('')}</tbody></table></div></div>
  <div class="card"><h2>What the pattern tells you</h2><ul><li>Part B Q21–Q25 map to Units 1–5 in every paper.</li><li>Part A repeats heavily: “first stage of scanner pipeline”, “forward engineering associated with”, “contact method = CMM”, “phase that understands components = Analysis”, “challenge in post-processing = merging point clouds”, “legal / ethical aspect”, “SLA/SLS/SLM identification”.</li><li>Part C was SLS/LOM/FDM-type in 3 of 4 papers; the other options were case studies or ‘fundamental RE operations’.</li></ul></div>`;
},
unit(u,tab,focus){
  const p=unitProgress(u);
  const tabs=[['notes','📘 Study notes'],['mcq','✅ MCQs ('+u.mcqs.length+')'],['imp','🎯 Important questions ('+u.questions.length+')']];
  let body='';
  if(tab==='mcq'){
    cur={}; u.mcqs.forEach((m,i)=>cur[u.id+':'+i]=m);
    body=`<div class="card stat"><span id="sc"></span><button class="btn" id="reset">Reset this unit</button><span class="small muted">Answers are saved on this device.</span></div>`+u.mcqs.map((m,i)=>mcqHTML(m,u.id+':'+i,i)).join('');
  } else if(tab==='imp'){
    body=`<p class="muted">Ranked by repetition. <span class="tag p1">Certain / Very high</span> = write these out fully.</p>`+u.questions.slice().sort((a,b)=>b.asked.length-a.asked.length).map(q=>qHTML(q,u)).join('');
  } else {
    body=`<p class="muted">Sorted in study order: Tier 1 first. Syllabus: ${esc(u.syllabus)}</p>`+sorted(u).map(s=>secHTML(s,u)).join('');
  }
  app.innerHTML=`<div class="small muted">Unit ${u.no} of 5 · Exam weight: ${esc(u.partA)}, ${esc(u.partB)}</div><h1>${esc(u.title)}</h1>
  <div class="tabs">${tabs.map(t=>`<a href="#/${u.id}/${t[0]}" class="${t[0]===tab?'on':''}">${t[1]}</a>`).join('')}</div>${body}`;
  if(tab==='mcq'){bindMcq(cur);updScore();$('#reset').onclick=()=>{Object.keys(cur).forEach(k=>delete answers[k]);store.set('ans',answers);route()}}
  if(!tab||tab==='notes'){app.querySelectorAll('[data-done]').forEach(c=>c.onchange=()=>{done[c.dataset.done]=c.checked;store.set('done',done);renderNav(['',u.id])});
    if(focus){const e=document.getElementById(focus);if(e){e.scrollIntoView();e.style.outline='2px solid var(--accent)'}}}
},
mock(){
  const weights={u1:7,u2:4,u3:3,u4:4,u5:2}; let pool=[];
  U.forEach(u=>{const s=u.mcqs.map((m,i)=>({m,k:'mock:'+u.id+':'+i,u})).sort(()=>Math.random()-.5).slice(0,weights[u.id]);pool.push(...s)});
  pool.sort(()=>Math.random()-.5); const key={}; pool.forEach(x=>key[x.k]=x.m); const mine={};
  let left=40*60, t;
  app.innerHTML=`<h1>Mock Part A</h1><p class="muted">20 random MCQs weighted like the real paper (U1:7, U2:4, U3:3, U4:4, U5:2). The real paper gives you 40 minutes.</p>
  <div class="card stat"><span class="timer" id="tm">40:00</span><span id="done-n">0/20 answered</span><button class="btn solid" id="sub">Submit</button><a class="btn" href="#/mock">New set</a></div><div id="mq">
  ${pool.map((x,i)=>`<article class="card" data-k="${x.k}"><div class="small muted">Q${i+1} · Unit ${x.u.no}</div><p><strong>${fmt(x.m.q)}</strong></p>${x.m.o.map((o,j)=>`<button class="opt" data-k="${x.k}" data-i="${j}">${String.fromCharCode(65+j)}. ${fmt(o)}</button>`).join('')}</article>`).join('')}</div>`;
  const finish=()=>{clearInterval(t);let c=0;pool.forEach(x=>{const card=app.querySelector(`article[data-k="${x.k}"]`);card.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(j===x.m.a)b.classList.add('ok');else if(mine[x.k]===j)b.classList.add('no')});if(mine[x.k]===x.m.a)c++;card.insertAdjacentHTML('beforeend',`<div class="exp">${mine[x.k]===x.m.a?'✅':'❌'} ${fmt(x.m.e)}</div>`)});
    $('#sub').outerHTML=`<strong>Score: ${c} / 20</strong>`;window.scrollTo(0,0)};
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const k=b.dataset.k;mine[k]=+b.dataset.i;app.querySelectorAll(`.opt[data-k="${k}"]`).forEach(o=>o.classList.remove('ok'));b.classList.add('ok');$('#done-n').textContent=Object.keys(mine).length+'/20 answered'});
  $('#sub').onclick=finish;
  t=setInterval(()=>{left--;$('#tm')?$('#tm').textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0'):clearInterval(t);if(left<=0)finish()},1000);
  window.__mockTimer=t;
},
search(q){
  q=q.toLowerCase(); const hits=[];
  U.forEach(u=>{
    u.sections.forEach(s=>{const txt=(s.title+' '+s.points.join(' ')).toLowerCase();if(txt.includes(q)){const i=s.points.findIndex(p=>p.toLowerCase().includes(q));hits.push({h:`#/${u.id}/notes/${s.id}`,t:`Unit ${u.no} · ${s.title}`,x:i>=0?s.points[i]:s.why,k:'Notes'})}});
    u.questions.forEach(x=>{if((x.q+x.outline.join(' ')).toLowerCase().includes(q))hits.push({h:`#/${u.id}/imp`,t:`Unit ${u.no} · ${x.q}`,x:x.marks+' marks · '+x.asked.join(', '),k:'Question'})});
    u.mcqs.forEach(m=>{if((m.q+m.o.join(' ')).toLowerCase().includes(q))hits.push({h:`#/${u.id}/mcq`,t:`Unit ${u.no} MCQ · ${m.q}`,x:'Answer: '+m.o[m.a],k:'MCQ'})});
  });
  app.innerHTML=`<h1>Search: “${esc(q)}”</h1><p class="muted">${hits.length} result(s)</p><div class="card">${hits.slice(0,60).map(h=>`<div class="hit"><span class="tag yr">${h.k}</span><a href="${h.h}"><strong>${fmt(esc(h.t))}</strong></a><div class="small muted">${fmt(esc(h.x)).slice(0,260)}</div></div>`).join('')||'Nothing found.'}</div>`;
}};

function route(){
  clearInterval(window.__mockTimer);
  const r=location.hash.replace(/^#\/?/,'').split('/');
  $('#nav').classList.remove('open');
  const u=U.find(x=>x.id===r[0]);
  renderNav(r);
  if(r[0]==='plan')views.plan();else if(r[0]==='pyq')views.pyq();else if(r[0]==='mock')views.mock();else if(r[0]==='search')views.search(decodeURIComponent(r[1]||''));
  else if(u)views.unit(u,r[1]||'notes',r[2]);else views.home();
  if(!(u&&r[2]))window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
$('#menu').onclick=()=>$('#nav').classList.toggle('open');
let st; $('#search').addEventListener('input',e=>{clearTimeout(st);const v=e.target.value.trim();st=setTimeout(()=>{if(v.length>1)location.hash='#/search/'+encodeURIComponent(v)},250)});
const root=document.documentElement, th=store.get('theme',null); if(th)root.dataset.theme=th;
$('#theme').onclick=()=>{const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;root.dataset.theme=dark?'light':'dark';store.set('theme',root.dataset.theme)};
route();
})();
