/* Dependency-free data and analytical model checks. Run node knowledge/test.js. */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,".."),c={};c.window=c;vm.createContext(c);
for(const f of ["engineering-academy/curriculum","engineering-academy/expansion","engineering-academy/context","engineering-academy/foundations","engineering-academy/grounding","engineering-academy/interpretation","engineering-academy/deep-dive","knowledge/curriculum","knowledge/chapters","knowledge/foundations-chapters","knowledge/geometry-chapters","knowledge/calculus-chapters","knowledge/applications-chapters","knowledge/expanded-maths","knowledge/expanded-physics","knowledge/ownership","knowledge/zero-teaching","engineering-academy/zero-engineering","knowledge/foundation-figures","knowledge/zero-figures","knowledge/model","knowledge/demos","knowledge/geometry-demos","knowledge/calculus-demos","knowledge/applications-demos","knowledge/expanded-demos"])vm.runInContext(fs.readFileSync(path.join(root,f+".js"),"utf8"),c,{filename:f});
for(let i=1;i<=4;i++)vm.runInContext(fs.readFileSync(path.join(root,'knowledge/equations/mathml-'+i+'.js'),'utf8'),c);
vm.runInContext(fs.readFileSync(path.join(root,'knowledge/math-render.js'),'utf8'),c);
const K=c.SFS_KNOWLEDGE;
assert.equal(K.articles.length,c.EA_TOPICS.length+c.EA_DEEP_DIVES.length+c.SFS_CHAPTERS.length);
assert.equal(K.byId.size,K.articles.length);
assert.equal(K.termById.size,K.library.length);
assert.equal(new Set(K.equations.map(e=>e.id)).size,K.equations.length);
for(const a of K.articles){
 assert.ok(a.title&&a.body&&a.url);
 for(const id of [...a.prerequisites,...a.related]){assert.ok(K.byId.has(id),a.id+" missing "+id);assert.ok(K.related(id).some(x=>x.id===a.id),a.id+" non-reciprocal "+id);}
 if(a.sections){assert.ok(a.terms.length&&a.equations.length&&a.exercise.length===2);assert.ok(["eigen","well","modes","sets","fractions","composition","decay","binomial","quadratic","circle","wave",...c.SFS_DEMOS.geometry.types,...c.SFS_DEMOS.calculus.types,...c.SFS_DEMOS.applications.types,...c.SFS_DEMOS.expanded.types].includes(a.demo));}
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
const F=c.SFS_DEMOS;
const foundation=K.catalogue.find(g=>g.title==="Foundations");
assert.equal(foundation.lessons.length,8);assert.ok(foundation.complete);
for(const id of foundation.lessons){
 const a=K.byId.get(id);assert.ok(a&&a.sections.length>=5&&a.exercises.length>=2,id);
 assert.ok(foundation.links.includes(id));assert.ok(K.search(a.title).articles.some(x=>x.id===id),id);
 assert.ok(K.equations.some(e=>e.entries.some(x=>x.article===id)),id);
}
for(const [a,b,c,d,lo,hi,empty] of [[1,5,3,7,3,5,false],[1,3,3,5,3,3,false],[0,2,4,6,4,2,true]]){const r=F.interval(a,b,c,d);assert.equal(r.lo,lo);assert.equal(r.hi,hi);assert.equal(r.empty,empty);}
let f=F.fractions(1,3,1,4);assert.equal(f.num,7);assert.equal(f.den,12);f=F.fractions(2,4,1,2);assert.equal(f.reducedNum,1);assert.equal(f.reducedDen,1);
near(F.composition(1,1,1).fg,4);near(F.composition(1,1,1).gf,2);
near(F.decay(4,4).remaining,1/Math.E);near(F.decay(4,4*Math.log(2)).remaining,.5);
near(F.binomial(2,.3).exact,F.binomial(2,.3).second);near(F.binomial(3,.2).exact,1.728);near(F.binomial(3,.2).second,1.72);
for(const [a,b,c,n] of [[1,-2,-3,2],[1,2,1,1],[1,0,1,0],[2,-5,-3,2]]){const r=F.quadratic(a,b,c);assert.equal(r.roots.length,n);for(const root of r.roots)near(a*root*root+b*root+c,0);}
near(F.circle(180).x,-1);near(F.circle(-90).y,-1);assert.equal(F.circle(90).tan,null);near(F.circle(45).tan,1);
near(F.wave(2,1,90,0).y,2);near(F.wave(1,2,0,.125).y,1);near(F.wave(1,2,90,0).shift,-.125);near(F.wave(1,2,0,0).period,.5);
const G=F.geometry,geometry=K.catalogue.find(g=>g.title==="Geometry and vectors");
assert.equal(geometry.lessons.length,8);assert.ok(geometry.complete);
for(const id of geometry.lessons){
 const a=K.byId.get(id);assert.ok(a&&a.sections.length>=5&&a.exercises.length>=2,id);
 assert.ok(geometry.links.includes(id));assert.ok(K.search(a.title).articles.some(x=>x.id===id),id);
 assert.ok(K.equations.some(e=>e.entries.some(x=>x.article===id)),id);
}
const vectorNear=(a,b)=>{assert.equal(a.length,b.length);a.forEach((v,i)=>near(v,b[i]));};
vectorNear(G.lines(1,1,-1,1).point,[0,1]);assert.equal(G.lines(1,1,1,2).kind,"parallel");assert.equal(G.lines(1,1,1,1).kind,"coincident");
let po=G.polar(3,90,3);vectorNear(po.p,[0,3]);assert.equal(po.kind,"tangent");assert.equal(G.polar(3,0,4).kind,"disjoint");assert.equal(G.polar(3,0,2).points.length,2);
for(const [e,kind] of [[.6,"ellipse"],[1,"parabola"],[1.4,"hyperbola"]]){const r=G.conic(e,3);assert.equal(r.kind,kind);near(r.y2(r.vertex),0);if(r.other!==null)near(r.y2(r.other),0);}
vectorNear(G.passive([1,0],90),[0,-1]);near(G.norm(G.passive([3,4],35)),5);
let pr=G.project([3,4],[1,1]);vectorNear(pr.projection,[3.5,3.5]);near(G.dot(pr.residual,[1,1]),0);assert.equal(G.project([1,1],[0,0]),null);
vectorNear(G.cross([2,0,0],[0,3,0]),[0,0,6]);vectorNear(G.cross([0,3,0],[2,0,0]),[0,0,-6]);near(G.dot(G.cross([1,2,3],[2,-1,6]),[1,2,3]),0);
let sp=G.spatial([0,0,0],[1,0,0],[0,2,1],[0,1,0]);assert.equal(sp.kind,"skew");near(sp.distance,1);vectorNear(sp.a,[0,0,0]);vectorNear(sp.b,[0,0,1]);
sp=G.spatial([1,0,0],[1,1,1],[0,2,2],[1,0,0]);assert.equal(sp.kind,"intersecting");vectorNear(sp.a,[3,2,2]);vectorNear(sp.b,[3,2,2]);
sp=G.spatial([0,0,0],[1,0,0],[0,1,2],[2,0,0]);assert.equal(sp.kind,"parallel");near(sp.distance,Math.sqrt(5));assert.equal(G.spatial([0,0,0],[1,0,0],[4,0,0],[-1,0,0]).kind,"coincident");
let pl=G.plane([1,0,1],[1,1,0],[1,2,1],6);assert.equal(pl.kind,"intersecting");vectorNear(pl.point,[7/3,4/3,1]);near(G.dot(pl.point,[1,2,1]),6);
assert.equal(G.plane([1,2,3],[1,0,0],[0,0,1],3).kind,"contained");pl=G.plane([1,2,3],[1,0,0],[0,0,1],4);assert.equal(pl.kind,"parallel");near(pl.distance,1);
const C=F.calculus,calc=K.catalogue.find(g=>g.title==="Single-variable calculus");
assert.equal(calc.lessons.length,10);assert.ok(calc.complete);assert.equal(C.types.length,10);
for(const id of calc.lessons){
 const a=K.byId.get(id);assert.ok(a&&a.sections.length>=5&&a.exercises.length>=2,id);
 assert.ok(calc.links.includes(id));assert.ok(K.search(a.title).articles.some(x=>x.id===id),id);
 assert.ok(K.equations.some(e=>e.entries.some(x=>x.article===id)),id);
}
for(const [h,j,v,kind] of [[.5,0,1,"removable"],[.1,0,2,"continuous"],[1,1,2,"jump"]]){
 const r=C.limit(h,j,v);assert.equal(r.kind,kind);near(r.left,2-h);near(r.right,2+h+j);near(r.rightLimit,2+j);
}
for(const x of [-2,0,1,2])for(const h of [.1,.5,1.5]){
 const r=C.secant(x,h);near(r.derivative,2*x);near(r.error,h);near((r.b-r.a)/h,r.slope);
}
for(const h of [.1,.5,1]){const r=C.product(h);near(r.change,(2+h)*(2+h/2)-4);near(r.change,r.right+r.top+r.corner);near(r.quotient,r.change/h);near(r.rate,3);}
for(const k of [-1.5,0,1.5])for(const x of [-1,0,1]){const r=C.exponential(k,x);near(r.rate,k*r.y);near(r.rate/r.y,k);}
for(const c of [-3,0,3]){const r=C.anti(c,2);near(r.y-r.reference,c);near(r.rate,4);}
for(const b of [1,2,3,4])for(const n of [2,4,40]){const r=C.riemann(b,n);near(r.exact,b**3/6-2*b);near(r.error,b**3/(24*n*n));assert.ok(r.distance>=Math.abs(r.exact)-1e-8);}
near(C.riemann(4,4).sum,2.5);near(C.riemann(4,4).distance,8);
for(const b of [.5,1,2,3]){const r=C.substitution(b);near(r.original,r.transformed);near(r.upper,1+b*b);}
for(const b of [.5,1,2]){const r=C.parts(b);near(r.boundary-r.remainder,r.integral);assert.ok(r.integral>=0);}
for(const b of [2,3,5])for(const x of [0,1,4]){const r=C.partial(b,x);near(r.positive+r.negative,r.original);near(r.sum,r.original);}
for(const b of [2,10,40]){near(C.improper(1,b).partial,Math.log(b));assert.equal(C.improper(1,b).converges,false);assert.equal(C.improper(.5,b).converges,false);near(C.improper(2,b).partial,1-1/b);near(C.improper(2,b).tail,1/b);near(C.improper(2,b).limit,1);}
const A=F.applications,apps=K.catalogue.find(g=>g.title==="Applications of calculus");
assert.equal(apps.lessons.length,10);assert.ok(apps.complete);assert.equal(A.types.length,10);
for(const id of apps.lessons){
 const a=K.byId.get(id);assert.ok(a&&a.sections.length>=5&&a.exercises.length>=2,id);
 assert.ok(apps.links.includes(id));assert.ok(K.search(a.title).articles.some(x=>x.id===id),id);
 assert.ok(K.equations.some(e=>e.entries.some(x=>x.article===id)),id);
}
for(const a of [1,3,4])for(const b of [1,2,4])for(const t of [0,45,90,180,270,360]){const r=A.implicit(a,b,t);near(r.x*r.x/(a*a)+r.y*r.y/(b*b),1);near(r.dx*r.nx+r.dy*r.ny,0);if(t%180===0)assert.equal(r.slope,null);}
near(A.parametric(-1).slope,-1);near(A.parametric(1).slope,1);assert.equal(A.parametric(0).slope,null);
for(const Q of [-1,0,1]){const r=A.rates(2,.5,Q);near(r.area,Math.PI);near(r.area*r.dh,Q);}
let u=A.uncertainty(2,1);near(u.bound,5);near(u.upper,5.0804);near(u.lower,4.9204);near(u.rss,Math.sqrt(17));near(A.uncertainty(0,1).upper,1);near(A.uncertainty(0,0).rss,0);
for(const a of [1,4]){near(A.linear(a,0).error,0);for(const h of [-.75,.5,1.5])assert.ok(A.linear(a,h).error>0);}
assert.equal(A.curve(-1).stationary.length,0);assert.equal(A.curve(0).kind,"stationary inflection");vectorNear(A.curve(1).stationary,[-1,1]);
for(const q of [.5,1,2]){const r=Math.cbrt(q),o=A.optimum(q,r);near(o.h,2*r);near(o.S,o.min);near(o.excess,0);assert.ok(A.optimum(q,2).S>=o.min);}
near(A.area(-1).signed,0);near(A.area(2).signed,4.5);near(A.area(3).signed,8/3);near(A.area(3).geometric,19/3);
for(const L of [1,2,3])for(const k of [.5,1,1.5])for(const axis of [0,1]){const r=A.volume(axis,L,k,.5);near(r.V,(axis?2*k:k*k)*Math.PI*L**3/3);let total=0;for(let i=0;i<10000;i++){total+=A.volume(axis,L,k,(i+.5)/10000).area*r.height/10000;}assert.ok(Math.abs(total-r.V)<1e-6);}
for(const b of [.5,2,3]){const low=A.length(b,2),high=A.length(b,40);assert.ok(low.error>high.error&&high.error>0);near(low.exact,high.exact);}
const expandedGroups=K.catalogue.filter(g=>g.coverage),expandedIDs=expandedGroups.flatMap(g=>g.lessons).filter(id=>!["math:eigenvalues","phys:normal-modes","phys:energy-eigenstates"].includes(id));
assert.equal(expandedGroups.length,25);assert.equal(expandedIDs.length,79);assert.equal(new Set(expandedIDs).size,79);
for(const id of expandedIDs){const a=K.byId.get(id);assert.ok(a&&a.sections.length>=4&&a.terms.length>=3&&a.equations.length>=2&&a.exercises.length>=1,id);assert.ok(a.prerequisites.length&&a.related.length,id);assert.ok(K.search(a.title).articles.some(x=>x.id===id),id);assert.ok(K.equations.some(e=>e.entries.some(x=>x.article===id)),id);}
assert.ok(K.catalogue.every(g=>g.lessons&&g.lessons.length));
const E=F.expanded.definitions;assert.equal(F.expanded.types.length,62);let cases=0;
for(const [id,d] of Object.entries(E)){
 const defaults=Object.fromEntries(d.controls.map(c=>[c.id,c.v]));const samples=[defaults,Object.fromEntries(d.controls.map(c=>[c.id,c.min])),Object.fromEntries(d.controls.map(c=>[c.id,c.max]))];
 for(const c of d.controls)for(const v of [c.min,c.max])samples.push({...defaults,[c.id]:v});
 for(const p of samples){const m=d.calculate(p);assert.ok(m.text&&!/NaN|Infinity/.test(m.text),id);assert.ok(m.x&&m.y&&m.series.length,id);for(const series of m.series){assert.ok(series.name&&series.points.length,id);for(const v of series.points)if(v!==null)assert.ok(v.length===2&&v.every(Number.isFinite),id+" non-finite coordinate");}if(m.bounds)assert.ok(m.bounds.length===4&&m.bounds.every(Number.isFinite)&&m.bounds[0]<m.bounds[1]&&m.bounds[2]<m.bounds[3],id);cases++;}
}
assert.match(E["complex-plane"].calculate({a:3,b:4}).text,/Modulus = 5;/);assert.match(E.tensor.calculate({s1:10,s2:2,theta:45}).text,/σ′xx = 6 MPa; σ′yy = 6 MPa; σ′xy = -4 MPa; trace = 12 MPa/);
for(const p of [0,.2,.5,.9,1]){const v=E.distributions.calculate({p}).series[0].points;near(v.reduce((a,x)=>a+x[1],0),1);near(v.reduce((a,x)=>a+x[0]*x[1],0),10*p);}
for(const theta of [0,45,90,180])for(const phi of [0,90,180,360]){const v=E["quantum-state"].calculate({theta,phi}).series;for(const s of v)near(s.points.reduce((a,x)=>a+x[1],0),1);}
near(E["quantum-state"].calculate({theta:90,phi:0}).series[1].points[0][1],1);near(E["quantum-state"].calculate({theta:90,phi:180}).series[1].points[0][1],0);
const rootPoints=E.roots.calculate({n:4,r:16,theta:0}).series[1].points;for(const v of rootPoints)near(Math.hypot(...v),2);
assert.match(E.orbit.calculate({e:0,theta:45}).text,/Radius = 1; speed = 1; specific energy = −0.5/);
assert.match(E.quadrature.calculate({n:2}).text,/Simpson = 0.2083333; exact = 0.2/);
assert.match(E.bayes.calculate({p:0}).text,/posterior given flag = 0%/);
// Validate all beginner sections and explanatory diagrams, and the canonical ownership map.
let figureCount=0;for(const id of foundation.lessons){const a=K.byId.get(id);assert.equal(a.learningApproach,'zero-to-hero');assert.equal(a.sections.length,5);
 for(let i=0;i<a.sections.length;i++){const markup=c.SFS_TEACH_FIGURES.render(id,i);assert.ok(markup.includes('<figure')&&markup.includes('<figcaption>'),id+' section '+i);figureCount++;}
}
assert.equal(figureCount,40);
let extraFigures=0;for(const a of c.SFS_CHAPTERS.filter(a=>!foundation.lessons.includes(a.id))){
 const records=c.SFS_ZERO_LESSONS[a.id.split(':')[1]];
 assert.ok(records,a.id);assert.equal(a.learningApproach,'zero-to-hero');assert.equal(records.sections.length,a.sections.length,a.id);
 for(let i=0;i<a.sections.length;i++){const record=records.sections[i];assert.ok(record.intro.length>90&&record.cells.length>=2&&record.caption.length>10,a.id+' '+i);assert.ok(a.sections[i][1][0]===record.intro&&a.sections[i][1].length>1,a.id);assert.ok(c.SFS_TEACH_FIGURES.render(a.id,i).includes('<figcaption>'),a.id);extraFigures++}
 if(a.section==='Physics')assert.ok(a.prerequisites.some(id=>id.startsWith('math:')),a.id);
}
assert.equal(Object.keys(c.SFS_ZERO_LESSONS).length,110);assert.equal(extraFigures,470);
assert.equal(Object.keys(c.EA_ZERO_TEACHING).length,106);for(const t of c.EA_TOPICS){assert.ok(c.EA_ZERO_TEACHING[t.id]?.meaning.length>80,t.id);assert.ok(c.EA_ZERO_TEACHING[t.id].diagram.length>=3,t.id);}
assert.ok(K.byId.get('deep:partial-derivatives').url.startsWith('../maths/'));assert.ok(K.byId.get('deep:partial-differential-equations').url.startsWith('../maths/'));
console.log('PASS: 110 further beginner lessons, 470 section visuals, 106 Engineering introduction scenarios and 2 canonical extended Maths routes.');

assert.equal(Object.keys(c.SFS_TOPIC_OWNERSHIP).length,15);
for(const [id,owner] of Object.entries(c.SFS_TOPIC_OWNERSHIP)){const a=K.byId.get('eng:'+id);assert.ok(a&&K.byId.has(owner.primary));for(const link of owner.links){assert.ok(K.byId.has(link));assert.ok(K.related(link).some(x=>x.id===a.id));}}
assert.equal(K.byId.get('eng:matrices').title,'Structural stiffness and coupled systems');
assert.ok(K.byId.get('math:matrix-operations').sections.some(([title])=>title==='Worked example — multiplying two matrices'));
assert.ok(K.byId.get('math:sets-notation').body.includes('admissible values, meaning allowed values'));
assert.ok(K.byId.get('math:binomial').body.includes('3+3+3+3=12'));
for(const name of ['admissible value','ratio','index','factorial'])assert.ok(K.termById.has(encodeURIComponent(name)));
console.log('PASS: 8 beginner lessons, 40 explanatory figures, 15 canonical ownership records and matrix application migration.');
for(const [id,d] of Object.entries(c.EA_INTERPRETATION)){const a=K.byId.get('eng:'+id);assert.ok(a,id);for(const link of d.links){assert.ok(K.byId.has(link),id+' '+link);assert.ok(K.related(link).some(x=>x.id===a.id),link);}for(const t of d.terms){const term=K.library.find(x=>K.normal(x.name)===K.normal(t.term));assert.ok(term?.articles.has(a.id),t.term)}}
const source=JSON.parse(fs.readFileSync(path.join(root,'knowledge/equations/equation-tex.json'),'utf8')),compiled=c.SFS_MATHML;assert.equal(Object.keys(source).length,839);assert.equal(Object.keys(compiled).length,833);
for(const e of K.equations){assert.ok(Object.hasOwn(source,e.expression),e.expression);if(source[e.expression]!==null)assert.ok(compiled[e.expression]?.includes('<annotation encoding="application/x-tex">'),e.expression);}
for(const raw of ['v = dx/dt','σ = F/A','Eₙ = n²π²ℏ²/(2mL²)'])assert.ok(compiled[raw]?.includes('<mfrac>'),raw);assert.ok(compiled['kₑ = k[[1,−1],[−1,1]]'].includes('<mtable'));assert.ok(compiled['f(z)=Σₙ₌₋∞∞ cₙ(z−a)ⁿ'].includes('<munderover>'));assert.ok(c.SFS_MATH.equation('<script>alert(1)</script>').includes('&lt;script&gt;'));
console.log('PASS: 106 interpretation records, all reciprocal academic cross-links and glossary definitions; 833 MathML expressions, 6 qualitative relationships.');
console.log("PASS: "+K.articles.length+" articles, "+K.library.length+" glossary terms, "+K.equations.length+" named equations; 29 curriculum groups, 79 new lessons, reciprocal links, search, 101 models ("+cases+" expanded model endpoint cases) and numerical regression.");
