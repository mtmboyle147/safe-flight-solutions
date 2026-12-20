/* Shared read-only index. Existing Academy content remains the canonical source. */
(() => {
 const normal=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/ς/g,"σ").replace(/[–—−]/g,"-").replace(/\s+/g," ").trim();
 const strip=s=>String(s??"").replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();
 const mathText=s=>strip(String(s).replace(/<sub>(.*?)<\/sub>/g,"_($1)").replace(/<sup>(.*?)<\/sup>/g,"^($1)"));
 const groups=window.SFS_CURRICULUM, chapters=window.SFS_CHAPTERS;
 const topics=window.EA_TOPICS, subjects=new Map(window.EA_CATALOG.map(s=>[s.id,s.name]));
 const articles=[], equations=[], terms=new Map(), termById=new Map();
 const termKey=s=>normal(s);
 const termId=s=>encodeURIComponent(termKey(s));
 function addTerm(name,definition,id){
  const key=termKey(name); if(!terms.has(key)){const t={id:termId(name),name,definitions:[],articles:new Set()};terms.set(key,t);termById.set(t.id,t);}
  const t=terms.get(key);let d=t.definitions.find(d=>normal(d.text)===normal(definition));
  if(!d){d={text:definition,articles:new Set()};t.definitions.push(d);}
  if(id){d.articles.add(id);t.articles.add(id);}
 }
 function addEquation(name,expression,notation,meaning,article){
  if(!name||!expression)return;
  // Do not merge unrelated formulae merely because their names/symbols match.
  const key=normal(name)+"|"+normal(expression)+"|"+article.topic;
  let e=equations.find(e=>e.key===key);
  if(!e){e={key,name,expression,topic:article.topic,entries:[]};equations.push(e);}
  if(!e.entries.some(x=>x.article===article.id))e.entries.push({article:article.id,notation,meaning});
 }
 for(const t of topics){
  const d=window.EA_CONTEXT[t.id],g=window.EA_GROUNDING[t.id],f=window.EA_FOUNDATIONS[t.id],extra=window.EA_INTERPRETATION?.[t.id];
  const article={id:"eng:"+t.id,section:"Engineering Academy",topic:subjects.get(t.subject),title:t.title,description:t.theory,aliases:t.aliases,url:"../engineering-academy/index.html#topic/"+t.id,
   related:[...t.related.map(x=>"eng:"+x),...new Set([...(window.SFS_TOPIC_OWNERSHIP?.[t.id]?.links||[]),...(extra?.links||[])])],prerequisites:(f?.prerequisites||[]).map(x=>"eng:"+x),
   body:[t.theory,t.formula,t.example,t.caution,d?.context,d?.symbols,g?.why,g?.deep,...(f?.basics||[]),...(f?.derivation||[]),...(f?.example||[]),extra?.mechanism,extra?.implication,extra?.visual,window.EA_ZERO_TEACHING?.[t.id]?.question,window.EA_ZERO_TEACHING?.[t.id]?.meaning,...(window.EA_ZERO_TEACHING?.[t.id]?.diagram||[]).flat(),...(extra?.terms||[]).flatMap(d=>[d.term,d.definition])].join(" ")};
  articles.push(article);
  for(const entry of [...(g?.terms||[]),...(extra?.terms||[])])addTerm(entry.term,entry.definition,article.id);
  t.formula.split("; ").forEach((expression,i)=>addEquation(d?.names[i]||t.title,expression,d?.symbols||"",t.caution,article));
 }
 const theoryId=id=>window.SFS_TOPIC_OWNERSHIP?.[id]?.primary||"eng:"+id;
 for(const d of window.EA_DEEP_DIVES){
  const article={id:"deep:"+d.id,section:"Maths",topic:d.id==="partial-derivatives"?"Multivariable calculus":"Partial differential equations",title:d.title,description:d.description,aliases:[],url:"../maths/#deep/"+d.id,related:[...d.related.map(theoryId),...d.next.map(x=>"deep:"+x)],prerequisites:d.prerequisites.map(theoryId),body:d.sections.map(s=>strip(s.body)).join(" ")};
  articles.push(article);
  for(const s of d.sections){
   for(const block of s.body.matchAll(/<div class="deep-equation"><h4>(.*?)<\/h4>((?:<div class="deep-math">[\s\S]*?<\/div>)+)<\/div>/g)){
    for(const line of block[2].matchAll(/<div class="deep-math">([\s\S]*?)<\/div>/g))addEquation(strip(block[1]),mathText(line[1]),"See the extended lesson for notation and derivation.","See accompanying assumptions in the lesson.",article);
   }
  }
 }
 for(const c of chapters){
  const article={...c,url:"../"+c.section.toLowerCase()+"/#article/"+c.id.split(":")[1],body:c.sections.flatMap(([title,paras])=>[title,...paras]).concat(c.exercise,(c.exercises||[]).flat(),...(window.SFS_ZERO_LESSONS?.[c.id.split(":")[1]]?.sections||[]).flatMap(s=>[s.title,s.caption,...s.cells.flat()])).join(" ")};
  articles.push(article);
  for(const [name,def] of c.terms)addTerm(name,def,c.id);
  for(const [name,exp,notation,meaning] of c.equations)addEquation(name,exp,notation,meaning,article);
 }
 for(const t of window.EA_SHARED_TERMS||[])addTerm(t.term,t.definition);
 const byId=new Map(articles.map(a=>[a.id,a]));
 // Index textual occurrences, independently of explicit definitions. Boundaries
 // avoid false hits such as "mass" inside "amass". Not a linguistic parser.
 const patterns=[...terms].map(([key,t])=>[key,t,new RegExp("(^|[^\\p{L}\\p{N}])"+key.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"($|[^\\p{L}\\p{N}])","u")]);
 for(const a of articles){
  const corpus=normal([a.title,a.description,...a.aliases,a.body].join(" "));a.searchText=corpus;
  for(const [key,t,pattern] of patterns){if(corpus.includes(key)&&pattern.test(corpus))t.articles.add(a.id);}
 }
 for(const e of equations)e.id=encodeURIComponent(e.key);
 const library=[...terms.values()].sort((a,b)=>a.name.localeCompare(b.name));
 const catalogue=Object.entries(groups).flatMap(([section,gs])=>gs.map(g=>({...g,section})));
 const related=id=>{
  const a=byId.get(id);if(!a)return [];
  const ids=new Set([...a.related,...a.prerequisites,...articles.filter(b=>b.related.includes(id)||b.prerequisites.includes(id)).map(b=>b.id)]);
  ids.delete(id);return [...ids].map(x=>byId.get(x)).filter(Boolean);
 };
 const matches=(query,text)=>{const hay=normal(text);return normal(query).split(" ").every(q=>hay.includes(q));};
 const apps=[["Mech Log","Aircraft maintenance experience and logbooks","mech-log"],["VFRT","Visual flight rules training","vfrt"],["Check","Checklists and procedures","check"],["ReadSpeed","Reading practice","readspeed"],["Scran Plan","Meal planning","scran-plan"]].map(([title,description,path])=>({title,description,url:"../"+path+"/"}));
 function search(q){
  if(!normal(q))return {articles:[],terms:[],equations:[],curriculum:[],apps:[]};
  const rank=(arr,field)=>arr.sort((a,b)=>Number(normal(b[field]).includes(normal(q)))-Number(normal(a[field]).includes(normal(q)))||a[field].localeCompare(b[field]));
  return {
   articles:rank(articles.filter(a=>matches(q,a.searchText+" "+a.topic+" "+a.section)),"title"),
   terms:rank(library.filter(t=>matches(q,t.name+" "+t.definitions.map(d=>d.text).join(" "))),"name"),
   equations:rank(equations.filter(e=>matches(q,[e.name,e.expression,e.topic,...e.entries.map(x=>x.notation+" "+x.meaning)].join(" "))),"name"),
   curriculum:rank(catalogue.filter(g=>matches(q,g.title+" "+g.topics+" "+g.section)),"title"),
   apps:rank(apps.filter(a=>matches(q,a.title+" "+a.description)),"title")
  };
 }
 window.SFS_KNOWLEDGE={articles,byId,library,termById,equations,catalogue,related,search,matches,normal};
})();
