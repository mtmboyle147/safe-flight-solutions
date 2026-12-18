(() => {
  const subjects=window.EA_CATALOG,topics=window.EA_TOPICS,labTools=window.EA_LABS;
  const byId=new Map(topics.map(t=>[t.id,t])),bySubject=new Map(subjects.map(s=>[s.id,s]));
  const view=document.getElementById('view'), main=document.getElementById('main');
  const storageKey='sfs-engineering-academy-v1';
  let state={complete:[],answers:{},last:null};
  try{const saved=JSON.parse(localStorage.getItem(storageKey)||'null');if(saved&&Array.isArray(saved.complete))state={complete:saved.complete.filter(id=>byId.has(id)),answers:saved.answers||{},last:byId.has(saved.last)?saved.last:null}}catch{}
  const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{} updateProgress()};
  const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  const regexEscape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const idx=topics.flatMap(t=>t.aliases.map(alias=>({alias,id:t.id}))).sort((a,b)=>b.alias.length-a.alias.length);
  const aliasMap=new Map(idx.map(t=>[t.alias.toLowerCase(),t.id]));
  const aliases=new RegExp('(^|[^\\p{L}\\p{N}])('+idx.map(t=>regexEscape(t.alias)).join('|')+')(?=$|[^\\p{L}\\p{N}])','giu');
  function linkify(s,self){
    let result='',last=0;aliases.lastIndex=0;
    for(const v of s.matchAll(aliases)){
      const start=v.index+v[1].length,id=aliasMap.get(v[2].toLowerCase());result+=esc(s.slice(last,start));
      result+=id!==self?'<a href="#topic/'+esc(id)+'">'+esc(v[2])+'</a>':esc(v[2]);
      last=start+v[2].length;
    }
    return result+esc(s.slice(last));
  }
  const route=()=>{const hash=location.hash.slice(1).split('/');return [hash[0]||'home',hash[1]]};
  const subjectTopics=id=>topics.filter(t=>t.subject===id);
  const completed=id=>state.complete.includes(id);
  const percent=(n,d)=>d?Math.round(n/d*100):0;
  const countSubject=id=>subjectTopics(id).filter(t=>completed(t.id)).length;
  function updateProgress(){const done=state.complete.length;document.getElementById('sidebar-progress').textContent=percent(done,topics.length)+'%';document.getElementById('sidebar-bar').value=percent(done,topics.length)}
  document.getElementById('subject-nav').innerHTML=subjects.map(s=>'<a href="#subject/'+s.id+'" data-subject="'+s.id+'"><span>'+String(s.number).padStart(2,'0')+'</span>'+esc(s.name)+'</a>').join('');
  const lessonLink=t=>'<a class="lesson-link" href="#topic/'+t.id+'"><div><span class="lesson-name">'+esc(t.title)+'</span><span class="lesson-type">'+esc(t.level)+(t.lab?' · Interactive':'')+(completed(t.id)?' · Completed':'')+'</span></div><span class="lesson-arrow '+(completed(t.id)?'done':'')+'" aria-hidden="true">'+(completed(t.id)?'✓':'→')+'</span></a>';
  const card=s=>{const n=subjectTopics(s.id).length,c=countSubject(s.id);return '<a class="subject-card" href="#subject/'+s.id+'"><div class="section-kicker">EA-'+String(s.number).padStart(2,'0')+'</div><h3>'+esc(s.name)+'</h3><p>'+esc(s.desc)+'</p><div class="card-meta"><span>'+n+' '+(n===1?'lesson':'lessons')+(c?' · '+c+' complete':'')+'</span><strong>Explore →</strong></div></a>'};
  const crumb=(items)=>'<nav class="crumb" aria-label="Breadcrumb"><a href="#home">Academy</a>'+items.map(x=>'<span aria-hidden="true">/</span>'+(x[1]?'<a href="'+x[1]+'">'+esc(x[0])+'</a>':'<span>'+esc(x[0])+'</span>')).join('')+'</nav>';
  const intro=(title,desc)=>'<div class="page-intro"><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></div>';
  function home(){
    view.innerHTML='<section class="hero-academy"><div><div class="section-kicker">Safe Flight Solutions</div><h1>Engineering Academy</h1><p>Master the fundamentals. Connect engineering theory to practical calculations, analysis and real-world problem solving.</p><div class="button-row"><a class="primary-button" href="#subjects">Explore subjects →</a><a class="secondary-button" href="#labs">Interactive labs</a></div></div><div class="hero-visual"><canvas id="hero-diagram" width="600" height="270" role="img" aria-label="Cantilever beam diagram with fixed support, downward tip load and deflected beam"></canvas><p>Mechanics · Theory → model → evidence</p></div></section><div class="overview-stats"><div><strong>'+subjects.length+'</strong><span>Engineering disciplines</span></div><div><strong>'+topics.length+'</strong><span>Available refresher lessons</span></div><div><strong>'+Object.keys(labTools).length+'</strong><span>Interactive calculators</span></div></div><section class="study-band"><div><h3>'+(state.last?'Continue learning':'Start with the fundamentals')+'</h3><p>'+(state.last?esc(byId.get(state.last).title):'Begin with engineering mathematics, then connect it to stress, strain and FEA.')+'</p></div><a class="primary-button" href="'+(state.last?'#topic/'+state.last:'#subject/mathematics')+'"> '+(state.last?'Resume lesson':'Start learning')+' →</a></section><div class="heading-line"><h2>Explore the curriculum</h2><a href="#subjects">Browse all lessons →</a></div><div class="subject-grid">'+subjects.map(card).join('')+'</div>';
    let c=document.getElementById('hero-diagram').getContext('2d');c.fillStyle='#7798b6';c.fillRect(40,50,12,175);c.strokeStyle='#7798b6';c.lineWidth=2;for(let i=0;i<8;i++){c.beginPath();c.moveTo(20,55+i*23);c.lineTo(40,45+i*23);c.stroke()}
    c.strokeStyle='#9dcaff';c.lineWidth=15;c.beginPath();c.moveTo(52,115);c.lineTo(545,115);c.stroke();c.strokeStyle='#6be1d2';c.lineWidth=7;c.beginPath();for(let i=0;i<=100;i++){let x=i/100;c[i?'lineTo':'moveTo'](52+493*x,115+92*x*x*(3-x)/2)}c.stroke();c.strokeStyle='#fbbf69';c.lineWidth=4;c.beginPath();c.moveTo(545,25);c.lineTo(545,100);c.lineTo(532,82);c.moveTo(545,100);c.lineTo(558,82);c.stroke();c.font='22px system-ui';c.fillStyle='#fbbf69';c.fillText('F',557,50);c.fillStyle='#6be1d2';c.fillText('δ',535,243);c.fillStyle='#bdd2e6';c.fillText('Fixed',58,48);
  }
  function catalogue(){
    view.innerHTML=crumb([['All subjects']])+intro('Explore all subjects','Search the available lessons or choose a discipline. The wider undergraduate and postgraduate syllabus is mapped in each subject.')+'<div class="catalogue-controls"><label>Search topics<input id="search" type="search" placeholder="Matrices, fatigue, thermal stress…"></label><label>Level<select id="level"><option value="all">All levels</option><option value="UG">Undergraduate</option><option value="PG">Postgraduate / advanced</option></select></label></div><div id="search-results"></div>';
    const search=document.getElementById('search'),level=document.getElementById('level'),res=document.getElementById('search-results');
    function filter(){const q=search.value.trim().toLowerCase(),l=level.value;if(!q&&l==='all'){res.innerHTML='<div class="subject-grid">'+subjects.map(card).join('')+'</div>';return}
      const matches=topics.filter(t=>(l==='all'||t.level.includes(l))&&(!q||[t.title,t.theory,t.subject,bySubject.get(t.subject).name,...t.aliases].join(' ').toLowerCase().includes(q)));
      res.innerHTML='<p role="status">'+matches.length+' matching lessons</p>'+(matches.length?'<div class="lesson-list">'+matches.map(lessonLink).join('')+'</div>':'<p class="empty-state">No matching available lesson. Try a broader keyword or browse the subject syllabus.</p>');
    }
    search.addEventListener('input',filter);level.addEventListener('change',filter);filter();
  }
  function subject(s){
    const ts=subjectTopics(s.id);
    view.innerHTML=crumb([['All subjects','#subjects'],[s.name]])+'<div class="section-kicker">EA-'+String(s.number).padStart(2,'0')+'</div>'+intro(s.name,s.desc)+'<div class="study-band"><div><h3>'+countSubject(s.id)+' of '+ts.length+' lessons completed</h3><progress aria-label="Subject progress" value="'+countSubject(s.id)+'" max="'+ts.length+'"></progress></div><a class="secondary-button" href="#topic/'+(ts.find(t=>!completed(t.id))||ts[0]).id+'">Continue →</a></div><h2>Available lessons</h2><div class="lesson-list">'+ts.map(lessonLink).join('')+'</div><section class="syllabus"><h2>Full subject syllabus</h2><p>Roadmap of core undergraduate and postgraduate topics. The list is broader than the currently published lessons.</p><ul>'+s.syllabus.split('; ').map(t=>'<li>'+linkify(t,'')+'</li>').join('')+'</ul></section>';
  }
  function quiz(root,t){
    const [question,correct,d1,d2,explanation]=t.quiz,options=[correct,d1,d2],offset=topics.indexOf(t)%3,ordered=options.slice(offset).concat(options.slice(0,offset));
    const el=document.createElement('section');el.className='quiz';el.innerHTML='<h2>Knowledge check</h2><p>'+esc(question)+'</p><div class="quiz-options">'+ordered.map(a=>'<button type="button" class="quiz-option">'+esc(a)+'</button>').join('')+'</div><p class="quiz-feedback" role="status"></p><button class="text-button" type="button">Try again</button>';root.append(el);
    const buttons=[...el.querySelectorAll('.quiz-option')],feedback=el.querySelector('.quiz-feedback');
    function renderAnswer(answer){buttons.forEach((b,i)=>{b.classList.toggle('correct',answer!=null&&ordered[i]===correct);b.classList.toggle('incorrect',answer!=null&&ordered[i]===answer&&answer!==correct);b.disabled=answer!=null});feedback.className='quiz-feedback '+(answer===correct?'correct-text':answer!=null?'incorrect-text':'');feedback.textContent=answer==null?'':(answer===correct?'Correct. ':'Not quite. ')+explanation;el.querySelector('.text-button').hidden=answer==null}
    buttons.forEach((b,i)=>b.onclick=()=>{state.answers[t.id]=ordered[i];save();renderAnswer(ordered[i])});
    el.querySelector('.text-button').onclick=()=>{delete state.answers[t.id];save();renderAnswer(null)};
    renderAnswer(state.answers[t.id]??null);
  }
  function topic(t){
    const s=bySubject.get(t.subject),ts=subjectTopics(s.id),pos=ts.indexOf(t),related=[...new Set(t.related)].map(id=>byId.get(id)).filter(Boolean);
    state.last=t.id;save();
    view.innerHTML=crumb([['All subjects','#subjects'],[s.name,'#subject/'+s.id],[t.title]])+'<div class="lesson-layout"><article class="lesson-body"><div class="lesson-head"><div class="level">'+esc(t.level==='UG'?'Undergraduate':t.level==='PG'?'Postgraduate / advanced':'Undergraduate & postgraduate bridge')+' · '+esc(s.name)+'</div><h1>'+esc(t.title)+'</h1><div class="button-row"><button type="button" id="mark" class="primary-button">'+(completed(t.id)?'✓ Completed · Undo':'Mark lesson complete')+'</button><button type="button" class="secondary-button" id="print">Print lesson</button></div><p id="complete-status" class="status-line" role="status">'+(completed(t.id)?'Saved as completed.':'')+'</p></div><section class="lesson-block"><h2>Core concept</h2><p>'+linkify(t.theory,t.id)+'</p></section><section class="lesson-block"><h2>Key relationship</h2><div class="formula">'+esc(t.formula)+'</div></section><section class="lesson-block worked"><h2>Worked example</h2><p>'+linkify(t.example,t.id)+'</p></section><section class="lesson-block caution"><h2>Assumptions & limitations</h2><p>'+linkify(t.caution,t.id)+'</p></section><div id="interactive"></div><div id="knowledge-check"></div><section class="references"><h2>Further reading</h2><ul>'+window.EA_REFERENCES.filter(r=>r[2].split(',').includes(s.id)).map(r=>'<li>'+(r[1]?'<a href="'+esc(r[1])+'" target="_blank" rel="noopener noreferrer">'+esc(r[0])+'</a>':esc(r[0]))+'</li>').join('')+'<li>Original teaching summary and educational example; check applicability and appropriate reference data before using equations in practice.</li></ul></section><div class="lesson-footer">'+(pos>0?'<a class="secondary-button" href="#topic/'+ts[pos-1].id+'">← Previous lesson</a>':'<a class="secondary-button" href="#subject/'+s.id+'">← Subject overview</a>')+(pos<ts.length-1?'<a class="primary-button" href="#topic/'+ts[pos+1].id+'">Next lesson →</a>':'<a class="primary-button" href="#subjects">All subjects →</a>')+'</div></article><aside class="topic-aside"><h2>Related topics</h2>'+related.map(r=>'<a href="#topic/'+r.id+'">'+esc(r.title)+' →</a>').join('')+'<h2 style="margin-top:20px">In this subject</h2>'+ts.filter(r=>r.id!==t.id).map(r=>'<a href="#topic/'+r.id+'">'+esc(r.title)+'</a>').join('')+'</aside></div>';
    document.getElementById('print').onclick=()=>window.print();document.getElementById('mark').onclick=()=>{if(completed(t.id))state.complete=state.complete.filter(id=>id!==t.id);else state.complete.push(t.id);save();document.getElementById('mark').textContent=completed(t.id)?'✓ Completed · Undo':'Mark lesson complete';document.getElementById('complete-status').textContent=completed(t.id)?'Saved as completed.':'Completion removed.'};
    if(t.lab)renderEALab(document.getElementById('interactive'),t.lab);quiz(document.getElementById('knowledge-check'),t);
    document.title=t.title+' | Engineering Academy';
  }
  function labs(){const ts=topics.filter((t,i)=>t.lab&&topics.findIndex(a=>a.lab===t.lab)===i);view.innerHTML=crumb([['Interactive labs']])+intro('Interactive laboratories','Experiment with engineering relationships. Adjust numerical inputs and compare the calculated results and graphs with worked examples. These models are illustrative, not design or certification tools.')+'<div class="subject-grid">'+ts.map(t=>'<a class="subject-card" href="#topic/'+t.id+'"><div class="section-kicker">'+esc(bySubject.get(t.subject).name)+'</div><h3>'+esc(labTools[t.lab].title)+'</h3><p>'+esc(labTools[t.lab].intro)+'</p><div class="card-meta"><span>'+esc(t.level)+'</span><strong>Open lab →</strong></div></a>').join('')+'</div>'}
  function progress(){const n=state.complete.length,answers=topics.filter(t=>state.answers[t.id]!=null),correct=answers.filter(t=>state.answers[t.id]===t.quiz[1]);view.innerHTML=crumb([['My progress']])+intro('My progress','Completion and latest quiz answers are stored in this browser only. They are not synchronised across devices.')+'<div class="overview-stats"><div><strong>'+n+'/'+topics.length+'</strong><span>Lessons completed</span></div><div><strong>'+answers.length+'</strong><span>Questions attempted</span></div><div><strong>'+correct.length+'/'+answers.length+'</strong><span>Latest answers correct</span></div></div><h2>By subject</h2>'+subjects.map(s=>'<div class="progress-row"><a href="#subject/'+s.id+'">'+esc(s.name)+'</a><progress value="'+countSubject(s.id)+'" max="'+subjectTopics(s.id).length+'" aria-label="'+esc(s.name)+' progress"></progress><span>'+countSubject(s.id)+'/'+subjectTopics(s.id).length+'</span></div>').join('')+'<div class="button-row"><button class="secondary-button" id="reset-progress">Reset all local progress</button></div>';
    document.getElementById('reset-progress').onclick=()=>{if(confirm('Reset all completion and quiz records on this browser?')){state={complete:[],answers:{},last:null};save();progress()}};
  }
  function render(){
    let [page,id]=route();document.title='Engineering Academy | Safe Flight Solutions';
    if(page==='main'){main.focus();return}
    const selected=page==='topic'?byId.get(id)?.subject:page==='subject'?id:null;
    document.querySelectorAll('[data-nav]').forEach(a=>{let active=a.dataset.nav===(selected?'subjects':page);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    document.querySelectorAll('[data-subject]').forEach(a=>{let active=a.dataset.subject===selected;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    if(page==='home')home();else if(page==='subjects')catalogue();else if(page==='labs')labs();else if(page==='progress')progress();else if(page==='subject'&&bySubject.has(id))subject(bySubject.get(id));else if(page==='topic'&&byId.has(id))topic(byId.get(id));else view.innerHTML=intro('Lesson not found','This address does not match an available topic.')+'<a class="primary-button" href="#subjects">Browse all subjects →</a>';
    updateProgress();window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});
  }
  window.addEventListener('hashchange',render);render();
})();
