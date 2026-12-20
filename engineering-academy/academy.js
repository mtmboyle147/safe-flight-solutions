(() => {
  const subjects=window.EA_CATALOG,topics=window.EA_TOPICS,labTools=window.EA_LABS,pathway=window.EA_PATHWAY;
  const byId=new Map(topics.map(t=>[t.id,t])),bySubject=new Map(subjects.map(s=>[s.id,s]));
  const deepDives=window.EA_DEEP_DIVES||[],deepById=new Map(deepDives.map(d=>[d.id,d]));
  const view=document.getElementById('view'), main=document.getElementById('main');
  const storageKey='sfs-engineering-academy-v1';
  let state={complete:[],answers:{},last:null,sessions:[]};
  try{const saved=JSON.parse(localStorage.getItem(storageKey)||'null');if(saved&&Array.isArray(saved.complete))state={complete:saved.complete.filter(id=>byId.has(id)),answers:saved.answers||{},last:byId.has(saved.last)?saved.last:null,sessions:Array.isArray(saved.sessions)?saved.sessions:[]}}catch{}
  const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{} updateProgress()};
  const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  const regexEscape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const idx=topics.flatMap(t=>t.aliases.map(alias=>({alias,id:t.id}))).sort((a,b)=>b.alias.length-a.alias.length);
  const aliasMap=new Map(idx.map(t=>[t.alias.toLowerCase(),t.id]));
  // Keep the original deep links; where a term is defined, offer either a
  // contextual definition on the link or an expandable plain-language note.
  const termCache=new Map();
  function termsFor(self){
    if(termCache.has(self))return termCache.get(self);
    const glossary=new Map(),local=[...(window.EA_GROUNDING[self]?.terms||[]),...(window.EA_INTERPRETATION[self]?.terms||[])];
    for(const entry of [...(window.EA_SHARED_TERMS||[]),...local])glossary.set(entry.term.toLowerCase(),entry);
    const matches=new Map(idx.map(t=>[t.alias.toLowerCase(),t.alias]));
    const plural={matrix:'matrices',vector:'vectors',scalar:'scalars',eigenvalue:'eigenvalues',eigenvector:'eigenvectors','mode shape':'mode shapes','natural frequency':'natural frequencies','boundary condition':'boundary conditions','partial derivative':'partial derivatives'};
    for(const [key,entry] of [...glossary]){
      matches.set(key,entry.term);
      if(plural[key]&&!glossary.has(plural[key])){glossary.set(plural[key],entry);matches.set(plural[key],plural[key]);}
    }
    const pattern=new RegExp('(^|[^\\p{L}\\p{N}])('+[...matches.values()].sort((a,b)=>b.length-a.length).map(regexEscape).join('|')+')(?=$|[^\\p{L}\\p{N}])','giu');
    const result={glossary,pattern};termCache.set(self,result);return result;
  }
  let termSerial=0;
  function linkify(s,self,showDefinitions=true){
    let result='',last=0;
    const {glossary,pattern}=termsFor(self);pattern.lastIndex=0;
    for(const v of s.matchAll(pattern)){
      const start=v.index+v[1].length,key=v[2].toLowerCase(),id=self==='material-classes'&&(key==='matrix'||key==='matrices')?null:aliasMap.get(key),definition=showDefinitions?glossary.get(key):null;
      result+=esc(s.slice(last,start));
      if(id&&id!==self){
        result+='<a href="#topic/'+esc(id)+'"'+(definition?' title="'+esc(definition.definition)+'"':'')+'>'+esc(v[2])+'</a>';
      }else if(definition&&self){
        const note='term-note-'+(++termSerial);
        result+='<button type="button" class="inline-term" aria-expanded="false" aria-controls="'+note+'" title="'+esc(definition.definition)+'">'+esc(v[2])+'</button><span class="inline-definition" id="'+note+'" hidden> — '+esc(definition.definition)+'</span>';
      }else result+=esc(v[2]);
      last=start+v[2].length;
    }
    return result+esc(s.slice(last));
  }
  view.addEventListener('click',event=>{
    const term=event.target.closest('.inline-term');
    if(!term||!view.contains(term))return;
    const note=document.getElementById(term.getAttribute('aria-controls'));
    if(note){const expanded=term.getAttribute('aria-expanded')==='true';term.setAttribute('aria-expanded',String(!expanded));note.hidden=expanded;}
  });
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
    view.innerHTML='<section class="hero-academy"><div><div class="section-kicker">Safe Flight Solutions</div><h1>Engineering Academy</h1><p>Master the fundamentals. Connect engineering theory to practical calculations, analysis and real-world problem solving.</p><div class="button-row"><a class="primary-button" href="#subjects">Explore subjects →</a><a class="secondary-button" href="#pathway">4-week pathway</a><a class="secondary-button" href="#labs">Interactive labs</a><a class="secondary-button" href="#deep-dives">Extended lessons</a></div></div><div class="hero-visual"><canvas id="hero-diagram" width="600" height="270" role="img" aria-label="Cantilever beam diagram with fixed support, downward tip load and deflected beam"></canvas><p>Mechanics · Theory → model → evidence</p></div></section><div class="overview-stats"><div><strong>'+subjects.length+'</strong><span>Engineering disciplines</span></div><div><strong>'+topics.length+'</strong><span>Available refresher lessons</span></div><div><strong>'+Object.keys(labTools).length+'</strong><span>Interactive calculators</span></div></div><section class="study-band"><div><h3>'+(state.last?'Continue learning':'Start with the fundamentals')+'</h3><p>'+(state.last?esc(byId.get(state.last).title):'Begin with engineering mathematics, then connect it to stress, strain and FEA.')+'</p></div><a class="primary-button" href="'+(state.last?'#topic/'+state.last:'#subject/mathematics')+'"> '+(state.last?'Resume lesson':'Start learning')+' →</a></section><section class="pathway-banner"><div><div class="section-kicker">Guided study</div><h2>Four-week mechanical engineering refresher</h2><p>Follow a focused sequence of theory, practical benchmarks and technical recall. Study at your own pace.</p></div><a class="primary-button" href="#pathway">Open pathway →</a></section><div class="heading-line"><h2>Explore the curriculum</h2><a href="#subjects">Browse all lessons →</a></div><div class="subject-grid">'+subjects.map(card).join('')+'</div>';
    let c=document.getElementById('hero-diagram').getContext('2d');c.fillStyle='#7798b6';c.fillRect(40,50,12,175);c.strokeStyle='#7798b6';c.lineWidth=2;for(let i=0;i<8;i++){c.beginPath();c.moveTo(20,55+i*23);c.lineTo(40,45+i*23);c.stroke()}
    c.strokeStyle='#9dcaff';c.lineWidth=15;c.beginPath();c.moveTo(52,115);c.lineTo(545,115);c.stroke();c.strokeStyle='#6be1d2';c.lineWidth=7;c.beginPath();for(let i=0;i<=100;i++){let x=i/100;c[i?'lineTo':'moveTo'](52+493*x,115+92*x*x*(3-x)/2)}c.stroke();c.strokeStyle='#fbbf69';c.lineWidth=4;c.beginPath();c.moveTo(545,25);c.lineTo(545,100);c.lineTo(532,82);c.moveTo(545,100);c.lineTo(558,82);c.stroke();c.font='22px system-ui';c.fillStyle='#fbbf69';c.fillText('F',557,50);c.fillStyle='#6be1d2';c.fillText('δ',535,243);c.fillStyle='#bdd2e6';c.fillText('Fixed',58,48);
  }
  function catalogue(){
    view.innerHTML=crumb([['All subjects']])+intro('Explore all subjects','Search the available lessons or choose a discipline. The wider undergraduate and postgraduate syllabus is mapped in each subject.')+'<div class="catalogue-controls"><label>Search topics<input id="search" type="search" placeholder="Matrices, fatigue, thermal stress…"></label><label>Level<select id="level"><option value="all">All levels</option><option value="UG">Undergraduate</option><option value="PG">Postgraduate / advanced</option></select></label></div><div id="search-results"></div>';
    const search=document.getElementById('search'),level=document.getElementById('level'),res=document.getElementById('search-results');
    function filter(){const q=search.value.trim().toLowerCase(),l=level.value;if(!q&&l==='all'){res.innerHTML='<div class="subject-grid">'+subjects.map(card).join('')+'</div>';return}
      const matches=topics.filter(t=>(l==='all'||t.level.includes(l))&&(!q||[t.title,t.theory,t.formula,t.subject,bySubject.get(t.subject).name,...t.aliases,...(window.EA_CONTEXT[t.id]?.names||[]),window.EA_CONTEXT[t.id]?.context||'',...(window.EA_FOUNDATIONS[t.id]?.basics||[]),window.EA_GROUNDING[t.id]?.why||'',window.EA_GROUNDING[t.id]?.deep||'',...(window.EA_GROUNDING[t.id]?.terms||[]).map(d=>d.term+' '+d.definition),window.EA_INTERPRETATION[t.id]?.mechanism||'',window.EA_INTERPRETATION[t.id]?.implication||'',...(window.EA_INTERPRETATION[t.id]?.terms||[]).map(d=>d.term+' '+d.definition)].join(' ').toLowerCase().includes(q)));
      res.innerHTML='<p role="status">'+matches.length+' matching lessons</p>'+(matches.length?'<div class="lesson-list">'+matches.map(lessonLink).join('')+'</div>':'<p class="empty-state">No matching available lesson. Try a broader keyword or browse the subject syllabus.</p>');
    }
    search.addEventListener('input',filter);level.addEventListener('change',filter);filter();
  }
  function subject(s){
    const ts=subjectTopics(s.id);
    view.innerHTML=crumb([['All subjects','#subjects'],[s.name]])+'<div class="section-kicker">EA-'+String(s.number).padStart(2,'0')+'</div>'+intro(s.name,s.desc)+'<div class="study-band"><div><h3>'+countSubject(s.id)+' of '+ts.length+' lessons completed</h3><progress aria-label="Subject progress" value="'+countSubject(s.id)+'" max="'+ts.length+'"></progress></div><a class="secondary-button" href="#topic/'+(ts.find(t=>!completed(t.id))||ts[0]).id+'">Continue →</a></div><h2>Available lessons</h2><div class="lesson-list">'+ts.map(lessonLink).join('')+'</div>'+deepCollection(deepDives.filter(d=>d.subject===s.id),'Extended lessons')+'<section class="syllabus"><h2>Full subject syllabus</h2><p>Roadmap of core undergraduate and postgraduate topics. The list is broader than the currently published lessons.</p><ul>'+s.syllabus.split('; ').map(t=>'<li>'+linkify(t,'')+'</li>').join('')+'</ul></section>';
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
  function foundationSections(t){
    const f=window.EA_FOUNDATIONS[t.id],g=window.EA_GROUNDING[t.id],extra=window.EA_INTERPRETATION[t.id];if(!f||!g)return {intro:'',derive:'',worked:'',check:'',deep:''};
    const paras=xs=>xs.flatMap(p=>p.split('\n')).map(p=>'<p>'+linkify(p,t.id)+'</p>').join('');
    const list=xs=>'<ol class="scaffold-steps">'+xs.map(p=>'<li>'+linkify(p,t.id)+'</li>').join('')+'</ol>';
    const prereq=f.prerequisites.length?'<div class="prerequisite-links"><h3>Need a reminder?</h3><div class="session-links">'+f.prerequisites.map(id=>'<a class="topic-chip" href="#topic/'+esc(id)+'">'+esc(byId.get(id).title)+'</a>').join('')+'</div></div>':'';
    const allTerms=[...new Map([...g.terms,...(extra?.terms||[])].map(d=>[d.term.toLowerCase(),d])).values()];
    const glossary='<details class="scaffold-details glossary-details" id="key-terms"><summary>Key terms & definitions <span class="scaffold-summary-hint">'+allTerms.length+' terms</span></summary><dl class="term-list">'+allTerms.map(({term,definition})=>'<div><dt><a href="../knowledge/#term/'+encodeURIComponent(term.normalize('NFKC').toLowerCase().replace(/ς/g,'σ').replace(/[–—−]/g,'-').replace(/\s+/g,' ').trim())+'">'+esc(term)+'</a></dt><dd>'+linkify(definition,t.id,false)+'</dd></div>').join('')+'</dl></details>';
    const enhanced=window.EA_EXAMPLE_STEPS[t.id];
    const readings=(extra?.links||[]).map(id=>(window.SFS_CHAPTERS||[]).find(c=>c.id===id)).filter(Boolean);
    const foundations='<section class="ea-learning-links"><h3>Explore the maths and physics behind this topic</h3>'+['Maths','Physics'].map(section=>{const group=readings.filter(c=>c.section===section);return group.length?'<div><h4>'+section+'</h4><ul>'+group.map(c=>'<li><a href="../'+section.toLowerCase()+'/#article/'+esc(c.id.split(':')[1])+'">'+esc(c.title)+'</a></li>').join('')+'</ul></div>':''}).join('')+'</section>';
    const interpretation=extra?'<section class="lesson-block ea-interpretation" id="interpretation"><h2>What it really means</h2>'+paras([extra.mechanism])+'<h3>From theory to engineering application</h3>'+paras([extra.implication])+'</section>':'';

    const givens=enhanced?'<div class="example-givens"><h3>Given information</h3><dl>'+enhanced.given.map(([name,value])=>'<div><dt>'+esc(name)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl></div>':'';
    const steps=enhanced?enhanced.steps.map(([heading,explain,calc,meaning])=>'<li><div class="example-step"><h3>'+esc(heading)+'</h3><p>'+linkify(explain,t.id)+'</p><div class="calculation-line">'+window.SFS_MATH.equation(calc)+'</div><p class="step-meaning">'+linkify(meaning,t.id)+'</p></div></li>').join(''):f.example.map((p,i)=>'<li><div class="example-step"><p>'+linkify(p,t.id)+'</p></div></li>').join('');
    return {
      intro:'<section class="lesson-block scaffold-foundation" id="fundamentals"><h2>Start from the fundamentals</h2>'+prereq+foundations+'<div class="concept-purpose"><h3>Why do we need this?</h3>'+paras([g.why])+'</div><details class="scaffold-details foundation-details" open><summary>What is it? Understand the concept</summary><div class="scaffold-content">'+paras(f.basics)+'</div></details>'+interpretation+glossary+'<p class="definition-help">Select dotted technical terms to reveal their meaning. Linked terms open the related lesson; hover over defined links for a short explanation.</p></section>',
      derive:'<details class="scaffold-details derivation-details" id="derivation"><summary>How does it work? Derivation & equation rearrangement <span class="scaffold-summary-hint">'+f.derivation.length+' steps</span></summary><div class="scaffold-content">'+list(f.derivation)+'</div></details>',
      worked:'<section class="lesson-block scaffold-example" id="worked-example"><h2>Worked example — step by step</h2><div class="example-objective"><h3>What are we trying to find?</h3><p>'+linkify(g.goal,t.id)+'</p></div>'+givens+'<ol class="example-steps">'+steps+'</ol><div class="example-result"><h3>Result & engineering meaning</h3><p>'+linkify(g.result,t.id)+'</p></div></section>',
      check:'<section class="scaffold-check"><h2>Check your understanding</h2><p>'+linkify(f.question,t.id)+'</p><details class="scaffold-details"><summary>Reveal explanation</summary><div class="scaffold-content"><p>'+linkify(f.answer,t.id)+'</p></div></details></section>',
      deep:'<section class="lesson-block advanced-bridge"><h2>Beyond the fundamentals</h2>'+paras([g.deep])+'<details class="scaffold-details"><summary>Technical summary</summary><div class="scaffold-content"><p>'+linkify(t.theory,t.id)+'</p></div></details></section>'
    };
  }
  function topic(t){
    const s=bySubject.get(t.subject),ts=subjectTopics(s.id),pos=ts.indexOf(t),related=[...new Set(t.related)].map(id=>byId.get(id)).filter(Boolean);
    state.last=t.id;save();
    const detail=window.EA_CONTEXT[t.id],parts=t.formula.split('; '),foundation=foundationSections(t);
    const context=detail?'<section class="lesson-block context-block"><h2>Engineering context</h2><p>'+linkify(detail.context,t.id)+'</p></section>':'';
    const equations=detail?'<div class="equation-list">'+parts.map((p,i)=>'<div class="equation-card"><h3>'+linkify(detail.names[i],t.id)+'</h3><div class="equation-expression">'+window.SFS_MATH.equation(p)+'</div></div>').join('')+'</div><div class="notation"><h3>Symbols & notation</h3><p>'+linkify(detail.symbols,t.id)+'</p></div>':'<div class="formula">'+window.SFS_MATH.equation(t.formula)+'</div>';
    const solution=t.steps?.length?'<ol class="solution-steps">'+t.steps.map(step=>'<li>'+linkify(step,t.id)+'</li>').join('')+'</ol>':'';
    const recall=t.recall?(()=>{const q=t.recall.indexOf('?');return q>=0?'<section class="recall"><h2>Technical recall</h2><p>'+linkify(t.recall.slice(0,q+1),t.id)+'</p><details><summary>Reveal suggested response</summary><p>'+linkify(t.recall.slice(q+1).trim(),t.id)+'</p></details></section>':'<section class="recall"><h2>Portfolio / technical recall</h2><p>'+linkify(t.recall,t.id)+'</p></section>'})():'';
    view.innerHTML=crumb([['All subjects','#subjects'],[s.name,'#subject/'+s.id],[t.title]])+'<div class="lesson-layout"><article class="lesson-body"><div class="lesson-head"><div class="level">'+esc(t.level==='UG'?'Undergraduate':t.level==='PG'?'Postgraduate / advanced':'Undergraduate & postgraduate bridge')+' · '+esc(s.name)+'</div><h1>'+esc(t.title)+'</h1><div class="button-row"><button type="button" id="mark" class="primary-button">'+(completed(t.id)?'✓ Completed · Undo':'Mark lesson complete')+'</button><button type="button" class="secondary-button" id="print">Print lesson</button></div><p id="complete-status" class="status-line" role="status">'+(completed(t.id)?'Saved as completed.':'')+'</p></div>'+deepLinks(t.id)+'<nav class="lesson-jump" aria-label="Lesson sections"><button type="button" data-jump="fundamentals">Fundamentals</button><button type="button" data-jump="interpretation">Practical meaning</button><button type="button" data-jump="key-terms">Key terms</button><button type="button" data-jump="'+(window.EA_VISUALS[t.id]?'topic-visual':'interactive')+'">Visual / lab</button><button type="button" data-jump="equations">Equations</button><button type="button" data-jump="worked-example">Example</button><button type="button" data-jump="engineering-depth">Deeper theory</button><button type="button" data-jump="knowledge-check">Quiz</button></nav>'+foundation.intro+'<div id="concept-visual"></div><div id="topic-visual"></div>'+(window.EA_VISUALS[t.id]?'<div class="ea-read-visual"><h3>How to read the diagram</h3><p>'+linkify(window.EA_INTERPRETATION[t.id].visual,t.id)+'</p></div>':'')+'<section class="lesson-block equation-block" id="equations"><h2>Key relationships & equations</h2>'+equations+foundation.derive+'</section>'+foundation.worked+foundation.check+'<div id="engineering-depth">'+foundation.deep+context+'</div><details class="scaffold-details additional-example"><summary>Additional revision example</summary><div class="scaffold-content"><p>'+linkify(t.example,t.id)+'</p>'+solution+'</div></details><section class="lesson-block caution"><h2>Assumptions & limitations</h2><p>'+linkify(t.caution,t.id)+'</p></section><div id="interactive"></div>'+(!window.EA_VISUALS[t.id]?'<div class="ea-read-visual"><h3>How to read the exploration</h3><p>'+linkify(window.EA_INTERPRETATION[t.id].visual,t.id)+'</p></div>':'')+recall+'<div id="knowledge-check"></div><section class="references"><h2>Further reading</h2><ul>'+window.EA_REFERENCES.filter(r=>r[2].split(',').includes(s.id)).map(r=>'<li>'+(r[1]?'<a href="'+esc(r[1])+'" target="_blank" rel="noopener noreferrer">'+esc(r[0])+'</a>':esc(r[0]))+'</li>').join('')+'<li>Original teaching summary and educational example; check applicability and appropriate reference data before using equations in practice.</li></ul></section><div class="lesson-footer">'+(pos>0?'<a class="secondary-button" href="#topic/'+ts[pos-1].id+'">← Previous lesson</a>':'<a class="secondary-button" href="#subject/'+s.id+'">← Subject overview</a>')+(pos<ts.length-1?'<a class="primary-button" href="#topic/'+ts[pos+1].id+'">Next lesson →</a>':'<a class="primary-button" href="#subjects">All subjects →</a>')+'</div></article><aside class="topic-aside"><h2>Related topics</h2>'+related.map(r=>'<a href="#topic/'+r.id+'">'+esc(r.title)+' →</a>').join('')+'<h2 style="margin-top:20px">In this subject</h2>'+ts.filter(r=>r.id!==t.id).map(r=>'<a href="#topic/'+r.id+'">'+esc(r.title)+'</a>').join('')+'</aside></div>';
    document.querySelectorAll('[data-jump]').forEach(button=>button.onclick=()=>{const target=document.getElementById(button.dataset.jump);if(target){if(target.tagName==='DETAILS')target.open=true;target.scrollIntoView({block:'start',behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}});
    document.getElementById('print').onclick=()=>window.print();document.getElementById('mark').onclick=()=>{if(completed(t.id))state.complete=state.complete.filter(id=>id!==t.id);else state.complete.push(t.id);save();document.getElementById('mark').textContent=completed(t.id)?'✓ Completed · Undo':'Mark lesson complete';document.getElementById('complete-status').textContent=completed(t.id)?'Saved as completed.':'Completion removed.'};
    window.EA_INTERPRETATION_VISUALS?.render(t.id,document.getElementById('concept-visual'));if(window.EA_VISUALS[t.id])renderEAVisual(document.getElementById('topic-visual'),t.id);if(t.lab)renderEALab(document.getElementById('interactive'),t.lab);quiz(document.getElementById('knowledge-check'),t);
    document.title=t.title+' | Engineering Academy';
  }
  let printOpened=[];
  window.addEventListener('beforeprint',()=>{printOpened=[...document.querySelectorAll('.derivation-details:not([open]),.foundation-details:not([open]),.glossary-details:not([open]),.advanced-bridge details:not([open]),.additional-example:not([open]),.deep-derivation:not([open]),.deep-check:not([open])')];printOpened.forEach(d=>d.open=true)});
  window.addEventListener('afterprint',()=>{printOpened.forEach(d=>d.open=false);printOpened=[]});
  const deepCard=d=>'<a class="subject-card deep-card" href="#deep/'+esc(d.id)+'"><div class="level">'+esc(d.level)+' · '+d.minutes+' min</div><h3>'+esc(d.title)+'</h3><p>'+esc(d.description)+'</p><div class="card-meta"><span>'+d.sections.length+' sections</span><strong>Read chapter →</strong></div></a>';
  function deepCollection(ds,title){return ds.length?'<section class="deep-collection"><div class="heading-line"><h2>'+esc(title)+'</h2><a href="#deep-dives">All extended lessons →</a></div><div class="subject-grid">'+ds.map(deepCard).join('')+'</div></section>':''}
  function deepLinks(id){const ds=deepDives.filter(d=>d.related.includes(id));return ds.length?'<section class="deep-callout"><div><h2>Explore the theory in depth</h2><p>University-level chapters with derivations, worked calculations and practice problems.</p></div><div class="deep-callout-links">'+ds.map(d=>'<a href="#deep/'+esc(d.id)+'">'+esc(d.title)+' <span aria-hidden="true">→</span></a>').join('')+'</div></section>':''}
  function deepCatalogue(){
    view.innerHTML=crumb([['Extended lessons']])+intro('Extended lessons','Go beyond the refresher. These longer chapters develop the mathematical and physical foundations, derive key equations, solve problems and connect the theory to engineering applications.')+deepCollection(deepDives,'Engineering mathematics');
  }
  function deepLesson(d){
    const s=bySubject.get(d.subject), sections=d.sections;
    const chips=ids=>ids.map(id=>byId.get(id)).filter(Boolean).map(t=>'<a class="topic-chip" href="#topic/'+esc(t.id)+'">'+esc(t.title)+'</a>').join('');
    const toc=sections.map(sec=>'<button type="button" data-deep-jump="deep-'+esc(sec.id)+'">'+esc(sec.title)+'</button>').join('');
    const related=d.related.map(id=>byId.get(id)).filter(Boolean).map(t=>'<a href="#topic/'+esc(t.id)+'">'+esc(t.title)+' →</a>').join('');
    const sources=d.id==='partial-differential-equations'?'<section class="references"><h2>Study reference</h2><p>Chapter scope and sequence informed by University of Strathclyde, MM311 Mathematics 4B, Chapter 2: Partial Differential Equations (2011), from the supplied lecture notes. The explanations, worked examples and visualisations here are original.</p></section>':'';
    view.innerHTML=crumb([['Extended lessons','#deep-dives'],[d.title]])+'<div class="lesson-layout deep-layout"><article class="lesson-body deep-body"><div class="deep-header"><div class="level">'+esc(s.name)+' · '+esc(d.level)+' · '+d.minutes+' min estimated</div><h1>'+esc(d.title)+'</h1><p class="deep-lead">'+esc(d.description)+'</p><div class="button-row"><a class="secondary-button" href="#topic/'+esc(d.related[0])+'">← Quick refresher</a><button type="button" class="secondary-button" id="deep-print">Print chapter</button></div></div><section class="deep-start"><h2>Before you begin</h2><p>Revisit these refresher lessons if needed:</p><div class="session-links">'+chips(d.prerequisites)+'</div>'+ (d.id==='partial-differential-equations'?'<p>For a detailed calculus foundation, read <a href="#deep/partial-derivatives">partial differentiation &amp; multivariable calculus</a> first.</p>':'')+'<h3>Learning outcomes</h3><ul>'+d.outcomes.map(o=>'<li>'+esc(o)+'</li>').join('')+'</ul></section><details class="deep-toc"><summary>Chapter contents ('+sections.length+' sections)</summary><nav aria-label="Chapter contents">'+toc+'</nav></details>'+sections.map(sec=>'<section class="deep-section" id="deep-'+esc(sec.id)+'"><h2>'+esc(sec.title)+'</h2>'+window.SFS_MATH.deep(sec.body)+'</section>').join('')+sources+'<section class="deep-related"><h2>Related refresher lessons</h2><div class="session-links">'+chips(d.related)+'</div></section>'+deepCollection(d.next.map(id=>deepById.get(id)).filter(Boolean),'Continue studying')+'<div class="lesson-footer"><a class="secondary-button" href="#deep-dives">← All extended lessons</a><a class="primary-button" href="#subject/'+esc(s.id)+'">Subject overview →</a></div></article><aside class="topic-aside deep-aside"><h2>Chapter contents</h2><nav aria-label="Chapter contents">'+toc+'</nav><h2>Related refreshers</h2>'+related+'</aside></div>';
    document.querySelectorAll('[data-deep-jump]').forEach(button=>button.onclick=()=>document.getElementById(button.dataset.deepJump)?.scrollIntoView({block:'start',behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
    document.getElementById('deep-print').onclick=()=>window.print();
    if(window.renderEADeepVisuals)window.renderEADeepVisuals(d.id);
    document.title=d.title+' | Engineering Academy — Extended lessons';
  }
  function labs(){const ts=topics.filter((t,i)=>t.lab&&topics.findIndex(a=>a.lab===t.lab)===i);view.innerHTML=crumb([['Interactive labs']])+intro('Interactive laboratories','Experiment with engineering relationships. Adjust numerical inputs and compare the calculated results and graphs with worked examples. These models are illustrative, not design or certification tools.')+'<div class="subject-grid">'+ts.map(t=>'<a class="subject-card" href="#topic/'+t.id+'"><div class="section-kicker">'+esc(bySubject.get(t.subject).name)+'</div><h3>'+esc(labTools[t.lab].title)+'</h3><p>'+esc(labTools[t.lab].intro)+'</p><div class="card-meta"><span>'+esc(t.level)+'</span><strong>Open lab →</strong></div></a>').join('')+'</div>'}
  function pathwayPage(){
    const total=pathway.reduce((n,w)=>n+w.sessions.length,0);
    const totalMinutes=pathway.reduce((n,w)=>n+w.sessions.reduce((a,b)=>a+b.minutes,0),0);
    const sessionId=(w,i)=>w.id+'-session-'+(i+1);
    view.innerHTML=crumb([['Four-week pathway']])+intro('Four-week learning pathway','A flexible mechanical engineering refresher combining short review sessions, practical FEA benchmarks and evidence-led technical recall. Work through each session when time permits; the estimates include review and examples.')+
      '<div class="overview-stats"><div><strong>4 weeks</strong><span>6 sessions per week</span></div><div><strong>'+Math.round(totalMinutes/60)+' h</strong><span>Approximate study time</span></div><div><strong id="session-count">'+state.sessions.length+'/'+total+'</strong><span>Sessions completed</span></div></div>'+
      '<div class="pathway-guide"><p>Use 50–60 minute sessions for theory and approximately 90 minutes for practical exercises. Mark a session complete after studying and doing its task. Lesson completion remains independent.</p><progress id="pathway-progress" aria-label="Pathway session progress" max="'+total+'" value="'+state.sessions.length+'"></progress></div>'+
      pathway.map((w,wi)=>'<section class="week-card"><div class="week-heading"><div class="section-kicker">Week '+(wi+1)+'</div><h2>'+esc(w.title)+'</h2><p>'+esc(w.goal)+'</p><span class="week-detail">'+Math.round(w.sessions.reduce((a,b)=>a+b.minutes,0)/60*10)/10+' h estimated · 6 sessions</span></div><div class="session-list">'+w.sessions.map((session,i)=>{const id=sessionId(w,i),done=state.sessions.includes(id);return '<article class="session-card"><div class="session-top"><div><div class="session-number">Session '+(i+1)+' · '+session.minutes+' min</div><h3>'+esc(session.title)+'</h3></div><label class="session-check"><input type="checkbox" data-session="'+id+'" '+(done?'checked':'')+'> Complete</label></div><div class="session-links">'+session.topics.map(id=>{const t=byId.get(id);return '<a class="topic-chip" href="#topic/'+id+'">'+(completed(id)?'✓ ':'')+esc(t.title)+'</a>'}).join('')+'</div><p class="session-task"><strong>Practice:</strong> '+esc(session.task)+'</p></article>'}).join('')+'</div></section>').join('');
    document.querySelectorAll('[data-session]').forEach(input=>input.onchange=()=>{const id=input.dataset.session;if(input.checked&&!state.sessions.includes(id))state.sessions.push(id);if(!input.checked)state.sessions=state.sessions.filter(a=>a!==id);save();document.getElementById('session-count').textContent=state.sessions.length+'/'+total;document.getElementById('pathway-progress').value=state.sessions.length});
  }
  function progress(){const n=state.complete.length,answers=topics.filter(t=>state.answers[t.id]!=null),correct=answers.filter(t=>state.answers[t.id]===t.quiz[1]);view.innerHTML=crumb([['My progress']])+intro('My progress','Completion and latest quiz answers are stored in this browser only. They are not synchronised across devices.')+'<div class="overview-stats"><div><strong>'+n+'/'+topics.length+'</strong><span>Lessons completed</span></div><div><strong>'+answers.length+'</strong><span>Questions attempted</span></div><div><strong>'+correct.length+'/'+answers.length+'</strong><span>Latest answers correct</span></div></div><h2>By subject</h2>'+subjects.map(s=>'<div class="progress-row"><a href="#subject/'+s.id+'">'+esc(s.name)+'</a><progress value="'+countSubject(s.id)+'" max="'+subjectTopics(s.id).length+'" aria-label="'+esc(s.name)+' progress"></progress><span>'+countSubject(s.id)+'/'+subjectTopics(s.id).length+'</span></div>').join('')+'<div class="button-row"><button class="secondary-button" id="reset-progress">Reset all local progress</button></div>';
    document.getElementById('reset-progress').onclick=()=>{if(confirm('Reset all completion and quiz records on this browser?')){state={complete:[],answers:{},last:null,sessions:[]};save();progress()}};
  }
  function render(){
    let [page,id]=route();document.title='Engineering Academy | Safe Flight Solutions';
    if(page==='main'){main.focus();return}
    const selected=page==='topic'?byId.get(id)?.subject:page==='subject'?id:null;
    document.querySelectorAll('[data-nav]').forEach(a=>{let active=a.dataset.nav===(selected?'subjects':page==='deep'?'deep-dives':page);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    document.querySelectorAll('[data-subject]').forEach(a=>{let active=a.dataset.subject===selected;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    if(page==='home')home();else if(page==='subjects')catalogue();else if(page==='labs')labs();else if(page==='deep-dives')deepCatalogue();else if(page==='deep'&&deepById.has(id))deepLesson(deepById.get(id));else if(page==='pathway')pathwayPage();else if(page==='progress')progress();else if(page==='subject'&&bySubject.has(id))subject(bySubject.get(id));else if(page==='topic'&&byId.has(id))topic(byId.get(id));else view.innerHTML=intro('Lesson not found','This address does not match an available topic.')+'<a class="primary-button" href="#subjects">Browse all subjects →</a>';
    // Reciprocal links from the canonical Academy lesson to new academic chapters.
    const reference=page==='topic'?'eng:'+id:page==='deep'?'deep:'+id:null;
    const foundations=reference?(window.SFS_CHAPTERS||[]).filter(c=>(c.related.includes(reference)||c.prerequisites.includes(reference))&&!(page==='topic'&&window.EA_INTERPRETATION[id]?.links.includes(c.id))):[];
    if(foundations.length){
      const section=document.createElement('section');section.className='panel';
      section.innerHTML='<h2>'+ (page==='topic'?'Other relevant academic reading':'Explore the maths and physics behind this topic') +'</h2><ul>'+foundations.map(c=>'<li><a href="../'+esc(c.section.toLowerCase())+'/#article/'+esc(c.id.split(':')[1])+'">'+esc(c.title)+'</a> · '+esc(c.section)+'</li>').join('')+'</ul>';
      view.append(section);
    }
    updateProgress();window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});
  }
  window.addEventListener('hashchange',render);render();
})();
