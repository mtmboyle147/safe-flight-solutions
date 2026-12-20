(() => {
 const K=window.SFS_KNOWLEDGE,section=document.body.dataset.section,view=document.getElementById("knowledge-view");
 const html=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const url=a=>html(a.url), link=a=>'<a href="'+url(a)+'">'+html(a.title)+'</a>';
 const articleCard=a=>'<a class="kb-card" href="'+url(a)+'"><span class="kb-meta">'+html(a.section+' · '+a.topic)+'</span><h3>'+html(a.title)+'</h3><p>'+html(a.description)+'</p></a>';
 const list=as=>as.map(a=>'<li>'+link(a)+' <span class="kb-meta"> · '+html(a.section)+'</span></li>').join("");
 const termURL=t=>"../knowledge/#term/"+t.id;
 const lessonGroups=()=>window.SFS_CURRICULUM[section].map(g=>{
   const linked=g.links.map(id=>K.byId.get(id));return '<section class="kb-card"><span class="kb-meta">'+html(g.level)+'</span><h3>'+html(g.title)+'</h3><p>'+html(g.topics)+'</p>'+(linked.length?'<h4>'+ (g.lessons?(g.complete?'Full module':'Core refresher')+' · '+g.lessons.length+' lessons':'Available reading') +'</h4><ul>'+list(linked)+'</ul>':'<p class="kb-meta">Full lessons planned</p>')+'</section>';
 }).join("");
 function subjectReading(){
  const modules=window.SFS_CURRICULUM[section].filter(g=>g.lessons),used=new Set(modules.flatMap(g=>g.lessons));
  return '<p class="kb-muted">Choose a module and work through its lessons in order. Each lesson starts with an accessible explanation and a worked visual at the point of use, then develops the formal undergraduate theory. Follow the prerequisite articles whenever a tool is unfamiliar.</p>'+modules.map((g,i)=>{
    const heading=html(g.title)+' <span class="kb-meta">· '+html(g.level)+' · '+g.lessons.length+' lessons</span>',lessons='<ol class="kb-lesson-list">'+g.lessons.map(id=>'<li>'+articleCard(K.byId.get(id))+'</li>').join("")+'</ol>';
    return g.complete?'<section class="kb-module"><h3>'+heading+'</h3>'+lessons+'</section>':'<details class="kb-module kb-module-fold"'+(section==="physics"&&i===0?' open':'')+'><summary><strong>'+heading+'</strong></summary><p class="kb-muted">'+html(g.topics)+'</p>'+lessons+'</details>';
  }).join("")+ (K.articles.some(a=>a.section.toLowerCase()===section&&!used.has(a.id))?'<h3>Further reading</h3><div class="kb-grid">'+K.articles.filter(a=>a.section.toLowerCase()===section&&!used.has(a.id)).map(articleCard).join("")+'</div>':'');
 }
 const portal=()=>'<div class="kb-intro"><h1>'+ (section==="maths"?"Maths":"Physics")+'</h1><p class="lead">'+(section==="maths"?"Start with the meaning of numbers and mathematical language, then build towards the methods used to describe physical systems.":"Explore the laws of nature, their mathematical foundations and their engineering implications.")+'</p></div><h2>Start exploring</h2>'+subjectReading()+'<h2>Curriculum</h2><p class="kb-muted">All curriculum areas have core reading. Maths is the primary home for mathematical theory; Physics develops physical principles and Engineering applies them.</p><div class="kb-grid">'+lessonGroups()+'</div>';
 function groupedLinks(as){return ['Maths','Physics','Engineering Academy'].map(s=>{const group=as.filter(a=>a.section===s);return group.length?'<div><h3>'+html(s)+'</h3><ul>'+list(group)+'</ul></div>':""}).join("");}
 function moduleNav(a){
  const module=window.SFS_CURRICULUM[a.section.toLowerCase()].find(g=>g.lessons?.includes(a.id));if(!module)return "";
  const i=module.lessons.indexOf(a.id),prev=K.byId.get(module.lessons[i-1]),next=K.byId.get(module.lessons[i+1]);
  return '<nav class="kb-module-nav" aria-label="'+html(module.title)+' lesson sequence"><span class="kb-meta">'+html(module.title)+' · Lesson '+(i+1)+' of '+module.lessons.length+'</span><div>'+(prev?'<a href="'+url(prev)+'">← '+html(prev.title)+'</a>':'<a href="../'+html(a.section.toLowerCase())+'/">'+html(a.section)+' overview</a>')+(next?'<a href="'+url(next)+'">'+html(next.title)+' →</a>':'<a href="../'+html(a.section.toLowerCase())+'/">Return to curriculum →</a>')+'</div></nav>';
 }
 function article(a){
  // Link the first textual mention of each explicitly defined chapter term.
  // Escape every text segment before writing HTML; definitions remain available on touch.
  const seen=new Set(), ownTerms=a.terms.map(([n,d])=>({n,d,term:K.library.find(t=>K.normal(t.name)===K.normal(n))})).sort((a,b)=>b.n.length-a.n.length);
  const pattern=new RegExp("\\b(?:"+ownTerms.map(x=>x.n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")\\b","gi");
  function prose(p){let out="",last=0;for(const m of p.matchAll(pattern)){out+=html(p.slice(last,m.index));const t=ownTerms.find(x=>K.normal(x.n)===K.normal(m[0]));out+=seen.has(t.n)?html(m[0]):'<a class="kb-term" href="'+html(termURL(t.term))+'" title="'+html(t.d)+'">'+html(m[0])+'</a>';seen.add(t.n);last=m.index+m[0].length;}return out+html(p.slice(last));}

  const mathPrereqs=a.prerequisites.map(id=>K.byId.get(id)).filter(c=>c?.section==="Maths"),otherPrereqs=a.prerequisites.map(id=>K.byId.get(id)).filter(c=>c&&c.section!=="Maths");
  const prereqHtml=a.section==="Physics"?'<section class="kb-panel kb-zero-prereqs"><h2>Maths behind this lesson</h2><p>The lesson explains each tool as it is used. For a complete explanation, start here:</p><ul>'+list(mathPrereqs)+'</ul>'+(otherPrereqs.length?'<h3>Related physical foundations</h3><ul>'+list(otherPrereqs)+'</ul>':'')+'</section>':a.prerequisites.length?'<section class="kb-panel"><h2>Prerequisite reading</h2><ul>'+list(a.prerequisites.map(id=>K.byId.get(id)))+'</ul></section>':'<p class="kb-muted">Start here — no prerequisite reading needed.</p>';
  const terms=a.terms.map(([n,d])=>{const t=K.library.find(t=>K.normal(t.name)===K.normal(n));return '<details><summary><a href="'+html(termURL(t))+'">'+html(n)+'</a></summary><p>'+html(d)+'</p></details>';}).join("");
  const equations=a.equations.map(([n,e,nt,m])=>'<div class="kb-equation"><h3>'+html(n)+'</h3><div class="kb-math">'+window.SFS_MATH.equation(e)+'</div><p>'+html(nt)+'</p><p>'+html(m)+'</p></div>').join("");
  view.innerHTML='<a href="#">← '+html(a.section)+'</a><article class="kb-article" data-teaching="'+html(a.learningApproach||"refresher")+'">'+moduleNav(a)+'<div class="kb-intro"><span class="kb-meta">'+html(a.topic)+'</span><h1>'+html(a.title)+'</h1><p class="lead">'+html(a.description)+'</p></div>'+prereqHtml+'<nav aria-label="On this page" class="kb-toc"><h2>In this lesson</h2>'+a.sections.map(([t],i)=>'<button type="button" data-jump="section-'+i+'">'+html(t)+'</button>').join("")+'<button type="button" data-jump="demo">Interactive exploration</button></nav>'+a.sections.map(([t,paras],i)=>'<section id="section-'+i+'"><h2>'+html(t)+'</h2>'+paras.map((p,j)=>'<p>'+prose(p)+'</p>'+(j===window.SFS_TEACH_FIGURES?.after(a.id,i,paras.length)?window.SFS_TEACH_FIGURES.render(a.id,i):'')).join("")+'</section>').join("")+'<section><h2>Key equations</h2>'+equations+'</section><section id="demo"><h2>Interactive exploration</h2><div id="model"></div></section><section><h2>Check your understanding</h2>'+[a.exercise,...(a.exercises||[])].map(([q,ans])=>'<details class="kb-panel"><summary>'+html(q)+'</summary><p>'+html(ans)+'</p></details>').join("")+'</section><section><h2>Glossary</h2>'+terms+'</section><section><h2>Related concepts and applications</h2>'+groupedLinks(K.related(a.id))+'</section>'+moduleNav(a)+'</article>';
  view.querySelectorAll("[data-jump]").forEach(b=>b.addEventListener("click",()=>document.getElementById(b.dataset.jump).scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})));
  window.SFS_DEMOS.mount(document.getElementById("model"),a.demo);
 }
 const filterForm=(placeholder)=>'<label for="kb-filter">Filter results</label><input id="kb-filter" type="search" placeholder="'+html(placeholder)+'" autocomplete="off"><p id="kb-status" class="kb-meta" role="status"></p><div id="kb-results"></div>';
 function glossary(){
  view.innerHTML='<div class="kb-intro"><h1>Glossary</h1><p class="lead">Definitions and article references, with distinct meanings retained in context.</p></div>'+filterForm("Find a term or definition");
  const input=document.getElementById("kb-filter"),results=document.getElementById("kb-results");
  function draw(){const ts=K.library.filter(t=>K.matches(input.value,t.name+" "+t.definitions.map(d=>d.text).join(" ")));document.getElementById("kb-status").textContent=ts.length+" terms";results.innerHTML='<div class="kb-grid">'+ts.map(t=>'<a class="kb-card" href="'+html(termURL(t))+'"><h3>'+html(t.name)+'</h3><p>'+html(t.definitions[0].text)+'</p><span class="kb-meta">'+t.articles.size+' linked articles</span></a>').join("")+'</div>'}
  input.addEventListener("input",draw);draw();
 }
 function term(t){
  if(!t){notFound();return;}
  view.innerHTML='<a href="#glossary">← Glossary</a><div class="kb-intro"><h1>'+html(t.name)+'</h1></div><h2>Definitions in context</h2>'+t.definitions.map(d=>'<section class="kb-panel"><p>'+html(d.text)+'</p>'+(d.articles.size?'<ul>'+list([...d.articles].map(id=>K.byId.get(id)))+'</ul>':'<p class="kb-meta">Shared definition</p>')+'</section>').join("")+'<h2>Articles that define or mention this term</h2><p class="kb-muted">References include explicit definitions and exact text matches in the indexed lesson content.</p>'+groupedLinks([...t.articles].map(id=>K.byId.get(id)));
 }
 function equationCard(e){return '<section class="kb-equation"><span class="kb-meta">'+html(e.topic)+'</span><h3>'+html(e.name)+'</h3><div class="kb-math">'+window.SFS_MATH.equation(e.expression)+'</div>'+e.entries.map(x=>'<details><summary>'+html(K.byId.get(x.article).title)+'</summary><p>'+html(x.notation)+'</p><p>'+html(x.meaning)+'</p>'+link(K.byId.get(x.article))+'</details>').join("")+window.SFS_MATH.original(e.expression)+'</section>'}
 function equations(){
  view.innerHTML='<div class="kb-intro"><h1>Equation library</h1><p class="lead">Find named equations, inspect their notation and limitations, and follow them to the full lessons.</p></div><label for="kb-sort">Group by</label><select id="kb-sort"><option value="topic">Topic</option><option value="name">Alphabetical</option></select>'+filterForm("Find an equation, symbol or topic");
  const input=document.getElementById("kb-filter"),sort=document.getElementById("kb-sort"),results=document.getElementById("kb-results");
  function draw(){const es=K.equations.filter(e=>K.matches(input.value,[e.name,e.expression,e.topic,...e.entries.map(x=>x.notation+" "+x.meaning)].join(" "))).sort((a,b)=>a[sort.value].localeCompare(b[sort.value])||a.name.localeCompare(b.name));
   let last="";document.getElementById("kb-status").textContent=es.length+" equations";results.innerHTML=es.map(e=>{const key=sort.value==="topic"?e.topic:e.name[0].toUpperCase(),head=key===last?"":'<h2>'+html(key)+'</h2>';last=key;return head+equationCard(e)}).join("");
  }input.addEventListener("input",draw);sort.addEventListener("change",draw);draw();
 }
 function search(initial=""){
  view.innerHTML='<div class="kb-intro"><h1>Search the knowledge base</h1><p class="lead">Search across maths, physics, the Engineering Academy, the glossary and equations.</p></div><form id="kb-search" role="search"><label for="kb-query">Search query</label><div class="kb-search-row"><input id="kb-query" type="search" placeholder="Try eigenvalues, heat equation or quantum" autocomplete="off"><button type="submit">Search</button></div></form><p id="kb-status" class="kb-meta" role="status"></p><div id="kb-results"></div>';
  const input=document.getElementById("kb-query"),results=document.getElementById("kb-results");input.value=initial;
  function draw(){const q=input.value.trim();if(!q){document.getElementById("kb-status").textContent="";results.innerHTML='<p class="kb-muted">Enter a topic, term, equation or application.</p>';return;}
   const r=K.search(q),n=Object.values(r).reduce((sum,x)=>sum+x.length,0);
   document.getElementById("kb-status").textContent=n+" matches";results.innerHTML=(n===0?'<p>No matching results. Try a broader search.</p>':'')+
    (r.articles.length?'<h2>Articles ('+r.articles.length+')</h2><div class="kb-grid">'+r.articles.map(articleCard).join("")+'</div>':'')+
    (r.terms.length?'<h2>Glossary ('+r.terms.length+')</h2><ul>'+r.terms.map(t=>'<li><a href="'+html(termURL(t))+'">'+html(t.name)+'</a> — '+html(t.definitions[0].text)+'</li>').join("")+'</ul>':'')+
    (r.equations.length?'<h2>Equations ('+r.equations.length+')</h2>'+r.equations.map(equationCard).join(""):'')+
    (r.curriculum.length?'<h2>Curriculum topics ('+r.curriculum.length+')</h2>'+r.curriculum.map(g=>'<div class="kb-panel"><h3><a href="../'+html(g.section)+'/">'+html(g.title)+'</a></h3><p>'+html(g.topics)+'</p></div>').join(""):'')+
    (r.apps.length?'<h2>Apps</h2><div class="kb-grid">'+r.apps.map(a=>'<a class="kb-card" href="'+url(a)+'"><h3>'+html(a.title)+'</h3><p>'+html(a.description)+'</p></a>').join("")+'</div>':'');
  }
  input.addEventListener("input",()=>{history.replaceState(null,"","#search/"+encodeURIComponent(input.value.trim()));draw()});document.getElementById("kb-search").addEventListener("submit",e=>{e.preventDefault();location.hash="search/"+encodeURIComponent(input.value.trim());});draw();
 }
 function extendedMath(d){
  const primary=d.id==="partial-derivatives"?["math:partial-total","math:related-rates","math:vector-fields"]:["math:pde-classification","math:pde-separation","math:ode-second-order"];
  const reads=primary.map(id=>K.byId.get(id));
  const starter=d.id==="partial-derivatives"?"Imagine a temperature map of a plate. You can move horizontally or vertically, and the temperature can change at a different rate in each direction. A partial derivative isolates one direction while holding the others fixed. This chapter develops that idea formally.":"Imagine a heated rod whose temperature changes both along its length and over time. A partial differential equation connects those changes and uses initial and boundary information to predict the evolving field. This extended chapter develops the full derivations and worked examples.";
  const sections=d.sections.map(sec=>'<section class="deep-section" id="deep-'+html(sec.id)+'"><h2>'+html(sec.title)+'</h2>'+window.SFS_MATH.deep(sec.body.replace(/href="#topic\/([^"]+)"/g,(match,id)=>'href="'+html(K.byId.get(window.SFS_TOPIC_OWNERSHIP?.[id]?.primary||"eng:"+id)?.url||'../engineering-academy/index.html#topic/'+id)+'"'))+'</section>').join("");
  view.innerHTML='<a href="../maths/">← Maths</a><article class="kb-article deep-body" data-teaching="extended"><div class="kb-intro"><span class="kb-meta">Extended mathematics · '+html(d.level)+'</span><h1>'+html(d.title)+'</h1><p class="lead">'+html(d.description)+'</p></div><section class="kb-panel"><h2>Start with the idea</h2><p>'+html(starter)+'</p><h3>Learn the foundations first</h3><ul>'+list(reads)+'</ul><h3>Learning outcomes</h3><ul>'+d.outcomes.map(o=>'<li>'+html(o)+'</li>').join("")+'</ul></section><nav class="kb-toc" aria-label="Chapter contents"><h2>Chapter contents</h2>'+d.sections.map(sec=>'<button type="button" data-jump="deep-'+html(sec.id)+'">'+html(sec.title)+'</button>').join("")+'</nav>'+sections+(d.id==="partial-differential-equations"?'<section><h2>Study reference</h2><p>Chapter scope and sequence informed by University of Strathclyde, MM311 Mathematics 4B, Chapter 2: Partial Differential Equations (2011), from the supplied lecture notes. Explanations, examples and visualisations are original.</p></section>':'')+'<section><h2>Related concepts and applications</h2>'+groupedLinks(K.related("deep:"+d.id))+'</section></article>';
  view.querySelectorAll("[data-jump]").forEach(b=>b.addEventListener("click",()=>document.getElementById(b.dataset.jump)?.scrollIntoView({behavior:"smooth"})));
  window.renderEADeepVisuals?.(d.id);
 }
 function notFound(){view.innerHTML=section==="knowledge"?'<h1>Term not found</h1><p><a href="#glossary">Return to glossary</a></p>':'<h1>Article not found</h1><p><a href="#">Return to overview</a></p>'}
 function render(){
  const raw=location.hash.slice(1);const [page,...rest]=raw.split("/");const id=rest.join("/");
  if(page==="main"){view.focus();return;}
  if(section==="knowledge"){if(page==="term"){let key=id;try{key=encodeURIComponent(K.normal(decodeURIComponent(id)))}catch{}term(K.termById.get(key));}else if(page==="equations")equations();else if(page==="glossary")glossary();else {let q="";try{q=decodeURIComponent(id)}catch{}search(q)}}
  else if(page==="deep"&&section==="maths"){const d=window.EA_DEEP_DIVES.find(d=>d.id===id);if(d)extendedMath(d);else notFound()}
  else if(page==="article"){const a=K.byId.get((section==="maths"?"math:":"phys:")+id);if(a&&a.sections&&a.section.toLowerCase()===section)article(a);else notFound()}
  else if(!page) view.innerHTML=portal();else notFound();
  document.querySelectorAll(".kb-subnav a").forEach(a=>{const target=a.getAttribute("href").split("#")[1];if(section==="knowledge"&&(target===(page==="term"?"glossary":page||"search")||(target==="search"&&!["glossary","equations","term"].includes(page))))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  document.title=(view.querySelector("h1")?.textContent||"Knowledge base")+" | Safe Flight Solutions";window.scrollTo({top:0,behavior:"instant"});view.focus({preventScroll:true});
 }
 window.addEventListener("hashchange",render);render();
})();
