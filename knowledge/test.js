/* Dependency-free data and analytical model checks. Run node knowledge/test.js. */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,".."),c={};c.window=c;vm.createContext(c);
for(const f of ["engineering-academy/curriculum","engineering-academy/expansion","engineering-academy/context","engineering-academy/foundations","engineering-academy/grounding","engineering-academy/deep-dive","knowledge/curriculum","knowledge/chapters","knowledge/model","knowledge/demos"])vm.runInContext(fs.readFileSync(path.join(root,f+".js"),"utf8"),c,{filename:f});
const K=c.SFS_KNOWLEDGE;
assert.equal(K.articles.length,c.EA_TOPICS.length+c.EA_DEEP_DIVES.length+c.SFS_CHAPTERS.length);
assert.equal(K.byId.size,K.articles.length);
assert.equal(K.termById.size,K.library.length);
assert.equal(new Set(K.equations.map(e=>e.id)).size,K.equations.length);
for(const a of K.articles){
 assert.ok(a.title&&a.body&&a.url);
 for(const id of [...a.prerequisites,...a.related]){assert.ok(K.byId.has(id),a.id+" missing "+id);assert.ok(K.related(id).some(x=>x.id===a.id),a.id+" non-reciprocal "+id);}
 if(a.sections){assert.ok(a.terms.length&&a.equations.length&&a.exercise.length===2);assert.ok(["eigen","well","modes"].includes(a.demo));}
 const route=a.url.split("#")[0].replace(/^\.\.\//,"");assert.ok(fs.existsSync(path.join(root,route.endsWith("/")?route+"index.html":route)),a.url);
}
for(const g of K.catalogue)for(const id of g.links)assert.ok(K.byId.has(id),g.title+": "+id);
for(const e of K.equations){assert.ok(e.name&&e.expression&&e.entries.length);for(const x of e.entries)assert.ok(K.byId.has(x.article));}
for(const t of K.library){assert.ok(t.definitions.length&&t.definitions.every(d=>d.text));for(const id of t.articles)assert.ok(K.byId.has(id));}
for(const q of ["eigenvalues","Schrödinger","heat equation","determinant","Av = λv"]){const r=K.search(q);assert.ok(r.articles.length+r.equations.length+r.terms.length>0,q);}
assert.ok(K.search("eigenvalues").articles.some(a=>a.id==="math:eigenvalues"));
assert.ok(K.search("energy eigenstates").articles.some(a=>a.id==="phys:energy-eigenstates"));
assert.ok(K.search("mech log").apps.some(a=>a.title==="Mech Log"));
assert.equal(K.search("zzzz-impossible").articles.length,0);
const {eigen,modes,well}=c.SFS_DEMOS,near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+" != "+b);
let r=eigen(4,1,4,45);near(r.lambda[0],5);near(r.lambda[1],3);assert.ok(r.aligned);near(r.scale,5);assert.ok(!eigen(4,1,4,0).aligned);assert.ok(eigen(0,0,1,0).aligned);
r=modes(2,18,7,0);near(r.w1,3);near(r.w2,4);near(r.x1,1);near(r.x2,0);
r=modes(2,18,0,3);near(r.x2,0);
near(well(2,1,.5).density,0);near(well(2,2,.5).energy,1);near(well(3,1,.1).energy,9);
for(const L of [.5,1,3])for(const n of [1,2,8]){let integral=0;for(let i=0;i<1000;i++)integral+=well(n,L,L*(i+.5)/1000).density*L/1000;near(integral,1);}
console.log("PASS: "+K.articles.length+" articles, "+K.library.length+" glossary terms, "+K.equations.length+" named equations, reciprocal links, curriculum references, search and three analytical models.");
