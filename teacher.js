// Classroom tools: themes, projector mode, predict-first, quick checks, worksheets, deep links, offline install.
(()=>{
const $=byId,store={get:(k,d)=>{try{return localStorage.getItem(k)??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
const root=document.documentElement;let size=+store.get('ag-size',1),predict=false,bypass=false;
const dark0=store.get('ag-theme',matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
function apply(){root.dataset.theme=store.get('ag-theme',dark0);const themeMeta=document.querySelector('meta[name="theme-color"]');if(themeMeta)themeMeta.content=root.dataset.theme==='dark'?'#101713':'#f7f8fa';root.toggleAttribute('data-projector',store.get('ag-proj','0')==='1');document.body.style.setProperty('--zoom',size*(root.hasAttribute('data-projector')?1.2:1))}
const skip=document.createElement('a');skip.className='skip';skip.href='#top';skip.textContent='Skip to lesson';document.body.prepend(skip);
const sheet=document.createElement('div');sheet.id='printSheet';document.body.append(sheet);
const dock=document.createElement('div');dock.className='dock';dock.innerHTML='<button id="dkTheme" aria-label="Toggle dark mode" title="Dark / light">◐</button><button id="dkTeach" aria-label="Open teacher tools" title="Teacher tools (?)">Teacher tools</button>';document.body.append(dock);
const tp=document.createElement('aside');tp.className='tp';tp.hidden=true;tp.setAttribute('aria-label','Teacher tools');
tp.innerHTML=`<div class="tp-head"><strong>Teacher tools</strong><button id="tpClose" aria-label="Close">×</button></div>
<section><h4>Classroom</h4><label class="tp-row"><input type="checkbox" id="tpProj"> Projector mode <small>larger text, hides sidebar</small></label><label class="tp-row"><input type="checkbox" id="tpPred"> Predict first <small>students guess before each animation plays</small></label><div class="tp-row">Text size <span><button id="tpMinus" aria-label="Smaller text">A−</button><button id="tpPlus" aria-label="Larger text">A+</button></span></div></section>
<section><h4>Share</h4><div class="tp-btns"><button id="tpLink">Copy lesson link</button><button id="tpPrint">Print worksheet</button></div><small id="tpMsg" role="status"></small></section>
<section><h4>Quick check</h4><div id="tpQuiz"></div><button id="tpNewQ">New questions</button></section>
<section><h4>Shortcuts</h4><small>← → step · Space play/pause · / search · Ctrl+Enter run · ? this panel</small></section>`;document.body.append(tp);
const msg=t=>{$('tpMsg').textContent=t};
const open=on=>{tp.hidden=!on;if(on){buildQuiz();$('tpClose').focus()}else $('dkTeach').focus()};
$('dkTeach').onclick=()=>open(tp.hidden);$('tpClose').onclick=()=>open(false);
$('dkTheme').onclick=()=>{store.set('ag-theme',root.dataset.theme==='dark'?'light':'dark');apply()};
$('tpProj').onchange=e=>{store.set('ag-proj',e.target.checked?'1':'0');apply()};$('tpProj').checked=store.get('ag-proj','0')==='1';
$('tpPred').onchange=e=>predict=e.target.checked;
$('tpPlus').onclick=()=>{size=Math.min(1.5,size+.1);store.set('ag-size',size);apply()};$('tpMinus').onclick=()=>{size=Math.max(.9,size-.1);store.set('ag-size',size);apply()};
// Predict-first: pause the first Run/Play until the class has guessed.
const banner=document.createElement('div');banner.className='predict';banner.hidden=true;banner.innerHTML='<span>✋ Predict first: what will happen? Say it aloud.</span><button type="button">Reveal</button>';document.querySelector('.visual-card').prepend(banner);
let pending=null;banner.querySelector('button').onclick=()=>{banner.hidden=true;bypass=true;pending?.click();bypass=false};
for(const id of['runBtn','playBtn'])$(id).addEventListener('click',e=>{if(bypass||!predict||playing||codeModeActive)return;e.stopImmediatePropagation();pending=$(id);banner.hidden=false},true);
// Celebration when a task reaches its result.
new MutationObserver(()=>{if($('stepKicker').textContent!=='RESULT'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.querySelector('.visual-card');c.classList.add('celebrate');for(let i=0;i<14;i++){const s=document.createElement('i');s.className='spark';s.style.setProperty('--a',i*25.7+'deg');s.style.setProperty('--d',60+Math.random()*50+'px');c.append(s);setTimeout(()=>s.remove(),900)}setTimeout(()=>c.classList.remove('celebrate'),900)}).observe($('stepKicker'),{childList:true,characterData:true,subtree:true});
// Deep links: #lesson-arrays opens that lesson, so teachers can share exact lessons.
const fromHash=()=>{const m=location.hash.match(/^#lesson-(\w+)/),b=m&&document.querySelector(`.nav-item[data-lesson-id="${m[1]}"]`);if(b&&selected.id!==m[1])b.click()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-lesson-id]');if(b)history.replaceState(null,'','#lesson-'+b.dataset.lessonId)});
addEventListener('hashchange',fromHash);fromHash();
$('tpLink').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);msg('Link copied.')}catch{msg(location.href)}};
$('tpPrint').onclick=()=>{const l=selected,h=[...document.querySelectorAll('#taskHistory li:not(.history-empty)')].map(x=>`<li>${esc(x.textContent)}</li>`).join('')||'<li>None yet</li>';sheet.innerHTML=`<h1>${esc(l.name)} worksheet</h1><p>Name: ____________ Date: ________</p><h3>${esc(l.idea)}</h3><p>${esc(l.body)}</p><ol><li>Predict the result of ${esc(l.ops[0])} on your own input. Check it with the animation.</li><li>Draw the structure after step two.</li><li>Why is the time ${esc(l.time)}?</li><li>Name one real-world use.</li></ol><h3>Tasks run in class</h3><ul>${h}</ul>`;print()};
// Quick check: generated from the open lesson.
const mix=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function buildQuiz(){const l=selected,cx=['O(1)','O(log n)','O(n)','O(n log n)','O(n²)'],other=mix(lessons.filter(x=>x!==l).flatMap(x=>x.ops).filter(o=>!l.ops.includes(o))).slice(0,3);
const qs=[[`Typical time complexity in the ${l.name} lesson?`,l.time,cx],[`Extra space the ${l.name} lesson typically needs?`,l.space,cx],[`Which operation belongs to ${l.name}?`,l.ops[Math.floor(Math.random()*l.ops.length)],other]];let score=0,done=0;const box=$('tpQuiz');box.innerHTML='';
qs.forEach(([q,a,pool])=>{const opts=mix([a,...mix(pool.filter(x=>x!==a)).slice(0,3)]),d=document.createElement('div');d.className='tp-q';d.innerHTML=`<p>${esc(q)}</p>`;opts.forEach(o=>{const b=document.createElement('button');b.textContent=o;b.onclick=()=>{if(d.dataset.done)return;d.dataset.done=1;done++;const ok=o===a;if(ok)score++;b.classList.add(ok?'ok':'bad');d.querySelectorAll('button').forEach(x=>{if(x.textContent===a)x.classList.add('ok')});if(done===qs.length)msg(`Score: ${score} / ${qs.length}`)};d.append(b)});box.append(d)});msg('')}
$('tpNewQ').onclick=buildQuiz;
document.addEventListener('keydown',e=>{const t=e.target,typing=t instanceof HTMLElement&&(t.isContentEditable||['INPUT','TEXTAREA','SELECT'].includes(t.tagName));if(typing||e.ctrlKey||e.metaKey)return;
if(e.key==='?'){e.preventDefault();open(tp.hidden)}else if(e.key==='Escape'&&!tp.hidden)open(false);else if(!codeModeActive&&e.key==='ArrowRight'){e.preventDefault();$('nextBtn').click()}else if(!codeModeActive&&e.key==='ArrowLeft'){e.preventDefault();$('prevBtn').click()}});
apply();
if('serviceWorker'in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
