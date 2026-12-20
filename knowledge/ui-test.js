/* Dependency-free route and event-handler smoke checks using a deliberately
   small DOM harness. This does not substitute for the real browser suite. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const files=['engineering-academy/curriculum','engineering-academy/expansion','engineering-academy/context','engineering-academy/foundations','engineering-academy/grounding','engineering-academy/interpretation','engineering-academy/deep-dive','knowledge/curriculum','knowledge/chapters','knowledge/foundations-chapters','knowledge/geometry-chapters','knowledge/calculus-chapters','knowledge/applications-chapters','knowledge/expanded-maths','knowledge/expanded-physics','knowledge/ownership','knowledge/zero-teaching','engineering-academy/zero-engineering','knowledge/foundation-figures','knowledge/zero-figures','knowledge/model','knowledge/demos','knowledge/geometry-demos','knowledge/calculus-demos','knowledge/applications-demos','knowledge/expanded-demos','knowledge/equations/mathml-1','knowledge/equations/mathml-2','knowledge/equations/mathml-3','knowledge/equations/mathml-4','knowledge/math-render','knowledge/ui'];
const script=f=>fs.readFileSync(path.join(root,f+'.js'),'utf8');
const ctx={window:null};ctx.window=ctx;vm.createContext(ctx);
for(const f of files.slice(0,-1))vm.runInContext(script(f),ctx,{filename:f});
const canvasCalls=[];
class Element{
 constructor(tag='div',attributes={}){this.tag=tag;this.attributes=attributes;this.value=attributes.value??'';this.dataset={jump:attributes['data-jump']};this.listeners={};this.textContent='';this.clientWidth=720;this.html='';this.children=[];}
 set innerHTML(markup){this.html=markup;this.children=[];for(const m of markup.matchAll(/<([a-z][a-z0-9-]*)(?:\s+([^>]*))?>/gi)){const attrs={};for(const a of (m[2]||'').matchAll(/([\w:-]+)="([^"]*)"/g))attrs[a[1]]=a[2];if(attrs.id||m[1]==='canvas'||attrs['data-jump']||m[1]==='input'||m[1]==='h1'){const node=new Element(m[1],attrs);if(m[1]==='h1')node.textContent=markup.slice(m.index+m[0].length).split('</h1>')[0];if(m[1]==='select')node.value='topic';this.children.push(node)}}}
 get innerHTML(){return this.html}
 querySelectorAll(selector){
  const wanted=n=>selector[0]==='#'?n.attributes.id===selector.slice(1):selector==='[data-jump]'?!!n.dataset.jump:n.tag===selector;
  return this.children.flatMap(n=>[...(wanted(n)?[n]:[]),...n.querySelectorAll(selector)]);
 }
 querySelector(s){return this.querySelectorAll(s)[0]??null}
 addEventListener(name,fn){this.listeners[name]=fn;}
 fire(name){assert.ok(this.listeners[name],this.tag+' missing '+name);this.listeners[name]({preventDefault(){}});}
 getAttribute(name){return this.attributes[name]??null;}
 setAttribute(name,value){this.attributes[name]=value;}
 removeAttribute(name){delete this.attributes[name];}
 focus(){this.focused=true;}
 scrollIntoView(){this.scrolled=true;}
 getContext(){return new Proxy({}, {get:(target,k)=>target[k]??((...args)=>{canvasCalls.push([k,...args]);}),set:(target,k,v)=>{target[k]=v;return true}});}
}
function mount(section,hash){
 const view=new Element('div',{id:'knowledge-view'}),nav=['search','glossary','equations'].map(id=>new Element('a',{href:'../knowledge/#'+id}));
 const callbacks={},location={hash},document={body:{dataset:{section}},getElementById:id=>id==='knowledge-view'?view:view.querySelector('#'+id),querySelectorAll:s=>s==='.kb-subnav a'?nav:[],title:''};
 const sandbox={...ctx,document,location,history:{replaceState:(_s,_t,value)=>{location.hash=value;}},matchMedia:()=>({matches:true}),scrollTo(){},addEventListener:(name,fn)=>{callbacks[name]=fn;}};
 sandbox.window=sandbox;vm.createContext(sandbox);vm.runInContext(script('knowledge/ui'),sandbox,{filename:'knowledge/ui'});
 function route(next){location.hash=next;callbacks.hashchange();}
 function event(id,value,kind='input'){const field=document.getElementById(id);assert.ok(field,id);field.value=value;field.fire(kind)}
 return {view,document,nav,location,route,event,get:id=>document.getElementById(id)};
}
let count=0;function check(name,fn){fn();count++;console.log('PASS '+name)}
check('Maths and Physics portals publish linked available reading',()=>{
 for(const section of ['maths','physics']){const p=mount(section,'');assert.match(p.view.innerHTML,/Start exploring/);assert.match(p.view.innerHTML,/Curriculum/);assert.ok(p.view.focused);}
});
check('eigenvalues route and model slider/reset callbacks',()=>{
 const p=mount('maths','#article/eigenvalues');assert.match(p.view.innerHTML,/Eigenvalues and eigenvectors/);assert.match(p.view.innerHTML,/kb-term/);
 assert.match(p.get('model-result').textContent,/Eigenvector: scaling factor 3.000/);
 p.event('model-theta','0');assert.match(p.get('model-result').textContent,/Not an eigenvector/);p.get('model-reset').fire('click');
 assert.equal(Number(p.get('model-theta').value),45);assert.match(p.get('model-result').textContent,/scaling factor 3.000/);
 assert.ok(p.view.querySelector('canvas').getAttribute('aria-label'));
 const jump=p.view.querySelectorAll('[data-jump]').find(x=>x.dataset.jump==='demo');jump.fire('click');assert.ok(p.get('demo').scrolled);
});
check('normal modes zero coupling and reset callback',()=>{
 const p=mount('physics','#article/normal-modes');p.event('model-c','0');assert.match(p.get('model-result').textContent,/ω₂ = 3.000/);
 p.get('model-reset').fire('click');assert.match(p.get('model-result').textContent,/ω₂ = 4.000/);
});
check('infinite well quantum number, width, nodes and reset',()=>{
 const p=mount('physics','#article/energy-eigenstates');p.event('model-n','4');assert.match(p.get('model-result').textContent,/internal nodes = 3/);
 p.event('model-L','2');assert.match(p.get('model-result').textContent,/4.000/);
 p.get('model-reset').fire('click');assert.match(p.get('model-result').textContent,/internal nodes = 1/);
});
check('eight Foundations routes, lesson order, exercises and all model controls',()=>{
 const samples=[
  ['sets-notation','a','8',/intersection = ∅/,/intersection = \[3, 5\]/],
  ['algebra','a','2',/11\/12/,/7\/12/],
  ['functions','a','2',/f\(g\(x\)\) = 9/,/f\(g\(x\)\) = 4/],
  ['exponentials','t','0',/Remaining = 100.00%/,/Remaining = 36.79%/],
  ['binomial','x','0',/absolute error 0.00000/,/Exact: 1.728/],
  ['equation-solving','c','4',/no real roots/,/two real roots: -1, 3/],
  ['trigonometry','theta','90',/tan θ = undefined/,/sin θ = 0.707/],
  ['waves','phase','90',/time shift = -0.25 s/,/time shift = -0.125 s/]
 ];
 for(const [i,[slug,field,v,expected,reset]] of samples.entries()){
  const p=mount('maths','#article/'+slug);
  assert.match(p.view.innerHTML,new RegExp('Lesson '+(i+1)+' of 8'));
  assert.ok(p.view.innerHTML.includes('Check your understanding'));
  assert.ok(p.view.innerHTML.includes('Related concepts and applications'));
  const r=p.get('model-result');assert.ok(r,slug);p.event('model-'+field,v);assert.match(r.textContent,expected);
  p.get('model-reset').fire('click');assert.match(r.textContent,reset);
  assert.ok(p.view.querySelector('canvas').getAttribute('aria-label'));
 }
});
check('eight Geometry and Vectors routes, lesson order, model controls and edge cases',()=>{
 const samples=[
  ['lines-2d','n','1',/Coincident/,/Intersection/],
  ['circles-polar','h','3',/Tangent/,/Two intersections/],
  ['conics','e','1',/parabola/i,/ellipse/i],
  ['vector-algebra','theta','90',/components = \(3, -3\)/,/components = \(3, 3\)/],
  ['dot-product','theta','90',/Orthogonal directions/,/Positive alignment/],
  ['cross-product','theta','-90',/Normal in −z direction/,/Normal in \+z direction/],
  ['lines-3d','z','0',/Intersection at/,/Skew: no intersection/],
  ['planes-3d','k','.5',/Parallel: no intersection/,/Unique intersection/]
 ];
 for(const [i,[slug,field,v,expected,reset]] of samples.entries()){
  const p=mount('maths','#article/'+slug);
  assert.match(p.view.innerHTML,new RegExp('Lesson '+(i+1)+' of 8'));
  assert.ok(p.view.innerHTML.includes('Check your understanding'));
  assert.ok(p.view.innerHTML.includes('Related concepts and applications'));
  const r=p.get('model-result');assert.match(r.textContent,reset);p.event('model-'+field,v);assert.match(r.textContent,expected);
  if(slug==='lines-2d'){p.event('model-c','2');assert.match(r.textContent,/Parallel: no intersection/);}
  if(slug==='circles-polar'){p.event('model-h','5');assert.match(r.textContent,/No real intersections/);}
  if(slug==='conics'){p.event('model-e','1.8');assert.match(r.textContent,/hyperbola/i);}
  if(slug==='lines-3d'){p.event('model-theta','0');assert.match(r.textContent,/Parallel/);p.event('model-y','0');assert.match(r.textContent,/Coincident/);}
  if(slug==='planes-3d'){p.event('model-z','0');assert.match(r.textContent,/Contained/);}
  if(['cross-product','lines-3d','planes-3d'].includes(slug)){const before=r.textContent;p.event('model-yaw','135');p.event('model-pitch','75');assert.equal(r.textContent,before);}
  p.get('model-reset').fire('click');assert.match(r.textContent,reset);
  assert.ok(p.view.querySelector('canvas').getAttribute('aria-label'));
 }
});
check('ten Single-variable calculus routes, lesson order, examples, controls and limiting cases',()=>{
 const samples=[
  ['limits-continuity','v','2',/Continuous at zero/,/Removable discontinuity/],
  ['derivatives','h','0.1',/absolute slope error = 0.1/,/absolute slope error = 1/],
  ['differentiation-rules','h','0.1',/finite rate ΔA\/h = 3.05/,/finite rate ΔA\/h = 3.25/],
  ['transcendental-derivatives','k','0',/Constant function/,/Exponential decay/],
  ['antiderivatives','c','-2',/F\(x\) = -1/,/F\(x\) = 3/],
  ['definite-integration','n','40',/absolute error = 0.002/,/absolute error = 0.167/],
  ['integration-substitution','b','1',/u bounds: 1 to 2/,/u bounds: 1 to 5/],
  ['integration-parts','b','2',/integral = 8.389/,/integral = 1\./],
  ['rational-trig-integrals','b','2',/original = 0.166667/,/original = 0.125/],
  ['improper-integrals','p','1',/Diverges: logarithmic/,/Converges: infinite integral = 1/]
 ];
 for(const [i,[slug,field,v,expected,reset]] of samples.entries()){
  const p=mount('maths','#article/'+slug);assert.match(p.view.innerHTML,new RegExp('Lesson '+(i+1)+' of 10'));
  assert.ok(p.view.innerHTML.includes('Check your understanding'));
  assert.ok(p.view.innerHTML.includes('Related concepts and applications'));
  const r=p.get('model-result');assert.match(r.textContent,reset);p.event('model-'+field,v);assert.match(r.textContent,expected);
  if(slug==='limits-continuity'){p.event('model-j','1');assert.match(r.textContent,/no two-sided limit/);}
  if(slug==='transcendental-derivatives'){p.event('model-k','1');assert.match(r.textContent,/Exponential growth/);}
  if(slug==='improper-integrals'){p.event('model-p','0.5');assert.match(r.textContent,/Diverges: power-law/);}
  p.get('model-reset').fire('click');assert.match(r.textContent,reset);
  assert.ok(p.view.querySelector('canvas').getAttribute('aria-label'));
 }
});
check('ten Applications of calculus routes, lesson order, controls and limiting cases',()=>{
 const samples=[
  ['implicit-differentiation','theta','0',/Vertical tangent/,/Slope dy\/dx = -0.667/],
  ['parametric-differentiation','t','0',/Vertical tangent/,/Slope dy\/dx = 1/],
  ['related-rates','Q','0',/Stationary/,/dh\/dt = 0.159/],
  ['uncertainty-calculus','r','0',/worst-case ±1%/,/worst-case ±5%/],
  ['linear-approximation','h','0',/approximation − exact = 0/,/approximation − exact = 0.01393/],
  ['curve-sketching','p','0',/Stationary inflection/,/Local maximum at x = -1/],
  ['optimisation','r','1',/excess area = 0%/,/optimal radius = 1/],
  ['area-between-curves','b','3',/geometric area = 6.333/,/geometric area = 4.5/],
  ['volumes-revolution','axis','1',/y-axis: cylinder with conical void; volume = 16.755/,/x-axis: cone; volume = 8.378/],
  ['arc-length','n','40',/missing length = 0.00009/,/Exact arc length = 2.95789/]
 ];
 for(const [i,[slug,field,v,expected,reset]] of samples.entries()){
  const p=mount('maths','#article/'+slug);assert.match(p.view.innerHTML,new RegExp('Lesson '+(i+1)+' of 10'));
  assert.ok(p.view.innerHTML.includes('Check your understanding'));assert.ok(p.view.innerHTML.includes('Related concepts and applications'));
  const r=p.get('model-result');assert.match(r.textContent,reset);p.event('model-'+field,v);assert.match(r.textContent,expected);
  if(slug==='volumes-revolution'){const before=r.textContent;p.event('model-view','60');assert.equal(r.textContent,before);}
  p.get('model-reset').fire('click');assert.match(r.textContent,reset);assert.ok(p.view.querySelector('canvas').getAttribute('aria-label'));
 }
});
check('79 new lesson routes and model controls',()=>{
 let tested=0;for(const g of ctx.SFS_KNOWLEDGE.catalogue.filter(g=>g.coverage))for(const id of g.lessons){
  if(['math:eigenvalues','phys:normal-modes','phys:energy-eigenstates'].includes(id))continue;
  const a=ctx.SFS_KNOWLEDGE.byId.get(id),p=mount(a.section.toLowerCase(),'#article/'+id.split(':')[1]);
  assert.ok(p.view.innerHTML.includes('Lesson '+(g.lessons.indexOf(id)+1)+' of '+g.lessons.length),id);assert.ok(p.view.innerHTML.includes('Check your understanding'),id);
  const result=p.get('model-result'),before=result.textContent;assert.ok(before,id);assert.ok(p.view.querySelector('canvas').getAttribute('aria-label'),id);
  const def=ctx.SFS_DEMOS.expanded.definitions[a.demo];if(def){const field=def.controls[0];p.event('model-'+field.id,String(field.min));assert.ok(result.textContent,id);p.event('model-'+field.id,String(field.max));assert.ok(result.textContent,id);}
  p.get('model-reset').fire('click');assert.equal(result.textContent,before,id);tested++;
 }
 assert.equal(tested,79);
});
check('search query route, status, result escaping, empty and no matches',()=>{
 const p=mount('knowledge','#search');assert.match(p.get('kb-results').innerHTML,/Enter a topic/);p.event('kb-query','eigenvalues');
 assert.equal(p.location.hash,'#search/eigenvalues');assert.match(p.get('kb-results').innerHTML,/Eigenvalues and eigenvectors/);assert.match(p.get('kb-status').textContent,/\d+ matches/);
 p.event('kb-query','<script>alert(1)</script>');assert.equal(p.get('kb-status').textContent,'0 matches');assert.doesNotMatch(p.get('kb-results').innerHTML,/<script>/);
 p.route('#search/energy%20eigenstates');assert.equal(p.get('kb-query').value,'energy eigenstates');p.event('kb-query','');assert.equal(p.get('kb-status').textContent,'');
});
check('glossary filtering, backlink rendering and valid/invalid term routes',()=>{
 const p=mount('knowledge','#glossary');p.event('kb-filter','eigenvector');assert.match(p.get('kb-results').innerHTML,/Eigenvector/i);
 p.route('#term/Eigenvector');assert.match(p.view.innerHTML,/Definitions in context/);assert.match(p.view.innerHTML,/Eigenvalues and eigenvectors/);assert.equal(p.nav[1].getAttribute('aria-current'),'page');
 p.route('#term/%E0%A4%A');assert.match(p.view.innerHTML,/Return to glossary/);
});
check('equation filtering, alphabetical grouping and source links',()=>{
 const p=mount('knowledge','#equations');p.event('kb-filter','Schrödinger');assert.match(p.get('kb-results').innerHTML,/Time-independent Schrödinger equation/);
 p.event('kb-sort','name','change');assert.match(p.get('kb-results').innerHTML,/Energy eigenstates and quantisation/);assert.match(p.get('kb-status').textContent,/\d+ equations/);
 p.event('kb-filter','zzzz-impossible');assert.equal(p.get('kb-status').textContent,'0 equations');
});
check('missing article route, overview and skip link route',()=>{
 const p=mount('maths','#article/unknown');assert.match(p.view.innerHTML,/Article not found/);p.route('');assert.match(p.view.innerHTML,/Curriculum/);p.route('#main');assert.ok(p.view.focused);
});
assert.ok(canvasCalls.length>100,'canvas draw calls were exercised');
console.log('PASS '+count+' UI smoke groups (mock DOM, not browser layout).');
