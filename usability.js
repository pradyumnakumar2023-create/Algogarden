// Grouped/searchable lessons, mobile lesson access, and keyboard controls.
const lessonGroups=[
  {name:'DATA STRUCTURES',ids:['arrays','linked','stacks','queues','trees','graphs','hash','heaps','tries']},
  {name:'ALGORITHMS',ids:['search','sorting','recursion','complexity']}
];
const desktopNav=byId('lessonNav'),mobileNav=byId('mobileLessonNav');
const lessonButtons=new Map();
desktopNav.replaceChildren();mobileNav.replaceChildren();
for(const group of lessonGroups){
  const title=document.createElement('div');title.className='lesson-group-title';title.textContent=group.name;desktopNav.append(title);
  for(const id of group.ids){const lesson=lessons.find(x=>x.id===id);if(!lesson)continue;
    const btn=document.createElement('button');btn.type='button';btn.className='nav-item';btn.dataset.lessonId=id;btn.innerHTML=`<span class="nav-icon">${lesson.icon}</span><span>${esc(lesson.name)}</span>`;btn.setAttribute('aria-label',`Open ${lesson.name} lesson`);btn.onclick=()=>selectLesson(lesson);
    desktopNav.append(btn);lessonButtons.set(id,btn);
    const quick=document.createElement('button');quick.type='button';quick.className='mobile-lesson-pill';quick.dataset.lessonId=id;quick.textContent=lesson.name;quick.onclick=()=>selectLesson(lesson);mobileNav.append(quick);
  }
}
function selectLesson(lesson){chooseLesson(lesson,lessonButtons.get(lesson.id));syncSelectedLesson(lesson.id);const search=byId('lessonSearch');if(search?.value){search.value='';filterLessons('')}}
function syncSelectedLesson(id){for(const [key,btn] of lessonButtons){const active=key===id;btn.classList.toggle('active',active);btn.setAttribute('aria-current',active?'page':'false')}mobileNav.querySelectorAll('.mobile-lesson-pill').forEach(btn=>{const active=btn.dataset.lessonId===id;btn.classList.toggle('active',active);if(active)btn.scrollIntoView({block:'nearest',inline:'nearest'})})}
function filterLessons(query){const q=query.trim().toLocaleLowerCase();let matches=0;for(const [id,btn] of lessonButtons){const lesson=lessons.find(x=>x.id===id),show=!q||`${lesson.name} ${lesson.desc} ${lesson.idea}`.toLocaleLowerCase().includes(q);btn.hidden=!show;if(show)matches++}desktopNav.querySelectorAll('.lesson-group-title').forEach(title=>{let next=title.nextElementSibling,hasItem=false;while(next&&!next.classList.contains('lesson-group-title')){if(next.matches('.nav-item:not([hidden])'))hasItem=true;next=next.nextElementSibling}title.hidden=!hasItem});byId('lessonSearchEmpty').hidden=matches>0;byId('clearLessonSearch').hidden=!q;byId('navLessonCount').textContent=q?`${matches} FOUND`:`${lessons.length} LESSONS`}
const search=byId('lessonSearch');search.addEventListener('input',()=>filterLessons(search.value));byId('clearLessonSearch').onclick=()=>{search.value='';filterLessons('');search.focus()};
const originalSetCodeMode=setCodeMode;
setCodeMode=function(on){originalSetCodeMode(on);const hint=byId('controlHint');if(hint)hint.textContent=on?'Paste code or load the example, then press Play. Ctrl+Enter also starts playback.':'Press Enter in a value field to run. Space = play/pause.';if(on)byId('codeModePanel').scrollIntoView({behavior:'smooth',block:'start'})};
const originalPlayCode=byId('playCodeBtn').onclick;
byId('playCodeBtn').onclick=()=>{if(!byId('codeInput').value.trim()){setCodeMode(true);byId('codeLiveLine').textContent='Paste code here or choose Load example to begin.';byId('codeInput').focus();return}originalPlayCode()};
byId('loadExampleBtn').addEventListener('click',()=>{byId('codeInput').focus();byId('codeInput').setSelectionRange(0,0);byId('codeLiveLine').textContent='Example loaded. Press Play code animation or Ctrl+Enter.'});
document.addEventListener('keydown',event=>{
  const target=event.target,typing=target instanceof HTMLElement&&(target.isContentEditable||['INPUT','TEXTAREA','SELECT'].includes(target.tagName));
  if(event.key==='Enter'&&target instanceof HTMLInputElement&&target.closest('#controlFields')){event.preventDefault();const run=byId('runBtn');if(run&&!run.disabled)run.click();return}
  if(event.key==='/'&&!typing&&!event.ctrlKey&&!event.metaKey){event.preventDefault();search.focus();return}
  if(event.key==='Escape'&&document.activeElement===search&&search.value){search.value='';filterLessons('');return}
  if(event.key==='Escape'&&codeModeActive){setCodeMode(false);return}
  if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();if(codeModeActive)byId('playCodeBtn').click();else byId('runBtn').click();return}
  if(event.code==='Space'&&!typing){event.preventDefault();if(codeModeActive)byId('pauseCodeBtn').click();else byId('playBtn').click()}
});
byId('lessonCount').textContent=lessons.length;filterLessons('');syncSelectedLesson(selected.id);
