/* Real-browser acceptance suite. Run after installing Playwright and its Chromium.
   Starts a local HTTP server with a GitHub Pages-style project prefix.
   Does not access external sites or production data. */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const vm=require('node:vm');
const data={window:{SFS_CHAPTERS:[]}};vm.createContext(data);
for(const f of ['curriculum','expanded-maths','expanded-physics'])vm.runInContext(require('node:fs').readFileSync(path.join(__dirname,f+'.js'),'utf8'),data);
const expanded=data.window.SFS_CHAPTERS,expandedGroups=Object.entries(data.window.SFS_CURRICULUM).flatMap(([section,groups])=>groups.filter(g=>g.coverage).map(g=>({...g,section})));
const engineeringData={window:{}};vm.createContext(engineeringData);
for(const f of ['curriculum','expansion','interpretation'])vm.runInContext(require('node:fs').readFileSync(path.join(__dirname,'../engineering-academy',f+'.js'),'utf8'),engineeringData);
vm.runInContext(require('node:fs').readFileSync(path.join(__dirname,'ownership.js'),'utf8'),engineeringData);
vm.runInContext(require('node:fs').readFileSync(path.join(__dirname,'../engineering-academy/zero-engineering.js'),'utf8'),engineeringData);
const academyTopics=engineeringData.window.EA_TOPICS,interpretation=engineeringData.window.EA_INTERPRETATION,ownership=engineeringData.window.SFS_TOPIC_OWNERSHIP;
const newById=new Map(expanded.map(a=>[a.id,a]));
const allData={window:{SFS_CHAPTERS:[]}};vm.createContext(allData);
for(const f of ['chapters','foundations-chapters','geometry-chapters','calculus-chapters','applications-chapters','expanded-maths','expanded-physics','ownership','zero-teaching'])vm.runInContext(require('node:fs').readFileSync(path.join(__dirname,f+'.js'),'utf8'),allData);
const root=path.resolve(__dirname,'..'),prefix='/safe-flight-solutions/';
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon'};
const server=http.createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(!pathname.startsWith(prefix)){res.writeHead(404).end();return;}
  const relative=pathname.slice(prefix.length),file=path.resolve(root,relative+(relative===''||relative.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  const data=await fs.readFile(file);res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'}).end(data);
 }catch{res.writeHead(404).end();}
});
(async()=>{
 await new Promise((resolve,reject)=>server.listen(0,'127.0.0.1',resolve).once('error',reject));
 const base='http://127.0.0.1:'+server.address().port+prefix;
 const browser=await chromium.launch(process.env.SFS_CHROMIUM_PATH?{executablePath:process.env.SFS_CHROMIUM_PATH}:{});
 let passed=0;const failures=[];
 const check=async(name,test)=>{try{await test();passed++;console.log('PASS '+name);}catch(error){failures.push(name);console.error('FAIL '+name+': '+error.message);}};
 const screenshots=process.env.SFS_SCREENSHOTS;
 if(screenshots)await fs.mkdir(screenshots,{recursive:true});
 try {
  const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'}),errors=[],failed=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('response',resp=>{if(resp.url().startsWith(base)&&resp.status()>=400&&!resp.url().endsWith('favicon.ico'))failed.push(resp.status()+' '+resp.url())});
  const visit=async(route,heading)=>{
   await page.goto(base+route);await page.locator('h1').filter({hasText:heading}).waitFor({timeout:15000});
  };
  const heading=async(name)=>page.getByRole('heading',{name,level:1,exact:true}).waitFor();
  const result=async()=>page.locator('#model-result').textContent();
  const snapshot=async(name)=>{if(screenshots)await page.screenshot({path:path.join(screenshots,name+'.png')})};
  const link=txt=>page.getByRole('link',{name:txt,exact:true});
  await check('home and four navigation sections',async()=>{
   await visit('','Practical apps');
   for(const label of ['Apps','Engineering Academy','Physics','Maths'])assert.ok(await page.locator('header').getByRole('link',{name:label,exact:true}).count(),label);
   await page.locator('header').getByRole('link',{name:'Apps',exact:true}).click();
   await page.getByRole('heading',{name:'Our applications'}).waitFor();
   await page.locator('header').getByRole('link',{name:'Maths',exact:true}).click();await heading('Maths');
   await snapshot('desktop-maths');
  });
  await check('five pre-existing app landing routes',async()=>{
   for(const [route,title] of [['mech-log/','Your maintenance experience, organised.'],['vfrt/','VFRT'],['check/','Check'],['readspeed/','ReadSpeed'],['scran-plan/','Scran Plan']])await visit(route,title);
  });
  await check('eigenvalues chart, keyboard controls and reset',async()=>{
   await visit('maths/','Maths');await link('Eigenvalues and eigenvectors').filter({visible:true}).first().click();await heading('Eigenvalues and eigenvectors');
   assert.match(await result(),/Eigenvector: scaling factor 3.000/);
   await page.locator('#model-theta').press('Home');assert.match(await result(),/Not an eigenvector/);
   await page.locator('#model-reset').click();assert.equal(await page.locator('#model-theta').inputValue(),'45');
   assert.match(await result(),/Eigenvector: scaling factor 3.000/);
   assert.ok(await page.locator('#model canvas').getAttribute('aria-label'));
   await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('desktop-eigen-model');
  });
  await check('contextual term link and backlinks',async()=>{
   await visit('maths/#article/eigenvalues','Eigenvalues and eigenvectors');
   assert.ok(await page.locator('.kb-term').count()>0);
   await page.locator('.kb-term').first().click();
   await page.getByRole('heading',{name:'Definitions in context'}).waitFor();
   assert.ok(await link('Eigenvalues and eigenvectors').count());
   await link('Eigenvalues and eigenvectors').first().click();await heading('Eigenvalues and eigenvectors');
  });
  await check('quantum state controls, nodes and energy ratio',async()=>{
   await visit('physics/#article/energy-eigenstates','Energy eigenstates');
   await page.locator('#model-n').press('ArrowRight');await page.locator('#model-n').press('ArrowRight');
   assert.match(await result(),/internal nodes = 3/);assert.match(await result(),/16.000/);
   await page.locator('#model-reset').click();assert.match(await result(),/internal nodes = 1/);
  });
  await check('coupled oscillators zero coupling and reset',async()=>{
   await visit('physics/#article/normal-modes','Coupled oscillators');
   await page.locator('#model-c').press('Home');assert.match(await result(),/ω₁ = 3.000 rad\/s; ω₂ = 3.000/);
   await page.locator('#model-reset').click();assert.match(await result(),/ω₂ = 4.000/);
  });
  const foundations=[
   ['sets-notation','Number systems, sets and mathematical notation','a','End',/intersection = ∅/,/intersection = \[3, 5\]/],
   ['algebra','Algebra, powers, fractions and rearranging formulae','a','ArrowRight',/11\/12/,/7\/12/],
   ['functions','Functions, domains, composition and inverses','a','End',/f\(g\(x\)\) = 9/,/f\(g\(x\)\) = 4/],
   ['exponentials','Exponentials and logarithms','t','Home',/Remaining = 100.00%/,/Remaining = 36.79%/],
   ['binomial','Summations, factorials and the binomial theorem','x','Home',/Exact: 0.064/,/Exact: 1.728/],
   ['equation-solving','Solving linear, polynomial and simultaneous equations','c','End',/no real roots/,/two real roots: -1, 3/],
   ['trigonometry','Trigonometry, radians and identities','theta','End',/tan θ = 0/,/sin θ = 0.707/],
   ['waves','Sinusoidal functions, phase and wave superposition','phase','End',/time shift = -0.5 s/,/time shift = -0.125 s/]
  ];
  await check('Foundations ordered learning sequence and worked exercises',async()=>{
   await visit('maths/','Maths');
   await page.locator('.kb-lesson-list').getByRole('link',{name:/Number systems, sets and mathematical notation/}).click();
   await heading(foundations[0][1]);
   for(const [i,[slug,title]] of foundations.entries()){
    await heading(title);assert.match(await page.locator('.kb-module-nav').first().textContent(),new RegExp('Lesson '+(i+1)+' of 8'));
    const practice=page.locator('section').filter({has:page.getByRole('heading',{name:'Check your understanding',exact:true})});
    assert.equal(await practice.locator('details').count(),3);
    await practice.locator('summary').first().click();assert.ok(await practice.locator('details').first().getAttribute('open')!==null);
    if(i+1<foundations.length)await page.locator('.kb-module-nav').first().getByRole('link',{name:foundations[i+1][1]+' →',exact:true}).click();
   }
  });
  await check('Zero-to-Hero Foundations: plain-language sections and 40 static diagrams',async()=>{
   for(const [slug,title] of foundations){
    await visit('maths/#article/'+slug,title);
    assert.equal(await page.locator('.kb-teach-figure').count(),5,slug);
    assert.equal(await page.locator('.kb-teach-figure figcaption').count(),5,slug);
    assert.equal(await page.locator('article[data-teaching="zero-to-hero"]').count(),1);
   }
   await visit('maths/#article/sets-notation',foundations[0][1]);assert.match(await page.locator('article').innerText(),/admissible values, meaning allowed values/);
   await visit('maths/#article/binomial',foundations[4][1]);assert.match(await page.locator('article').innerText(),/temporary counter/);
   assert.ok(await page.locator('.kb-teach-sum').isVisible());
  });
  for(const [slug,title,field,key,changed,reset] of foundations){
   await check('Foundations model: '+slug,async()=>{
    await visit('maths/#article/'+slug,title);assert.match(await result(),reset);
    await page.locator('#model-'+field).press(key);assert.match(await result(),changed);
    await page.locator('#model-reset').click();assert.match(await result(),reset);
    assert.ok(await page.locator('#model canvas').getAttribute('aria-label'));
    if(['functions','binomial','trigonometry','waves'].includes(slug)){await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('foundations-'+slug);}
   });
  }
  await check('Foundations search, equation index, glossary and engineering back-links',async()=>{
   await visit('knowledge/#search','Search the knowledge base');await page.locator('#kb-query').fill('binomial theorem');
   await page.locator('#kb-results').getByRole('link',{name:/Summations, factorials and the binomial theorem/}).first().click();await heading(foundations[4][1]);
   await visit('knowledge/#equations','Equation library');await page.locator('#kb-filter').fill('Quadratic discriminant');
   const card=page.locator('.kb-equation').filter({hasText:'Quadratic discriminant'}).first();await card.locator('summary').first().click();await card.getByRole('link',{name:foundations[5][1],exact:true}).click();await heading(foundations[5][1]);
   await visit('knowledge/#term/discriminant','Discriminant');assert.ok(await link(foundations[5][1]).count());
   await visit('engineering-academy/index.html#topic/measurement','Measurement');
   await link(foundations[2][1]).click();await heading(foundations[2][1]);
  });
  const geometry=[
   ['lines-2d','Cartesian geometry, straight lines, tangents and normals',[['n',1,/Coincident/],['c',2,/Parallel: no intersection/]],/Intersection/],
   ['circles-polar','Circles, polar coordinates and geometric intersections',[['h',3,/Tangent/],['h',5,/No real intersections/]],/Two intersections/],
   ['conics','Conic sections and quadratic curves',[['e',1,/parabola/i],['e',1.8,/hyperbola/i]],/ellipse/i],
   ['vector-algebra','Vectors, components, bases and coordinate transformations',[['theta',90,/components = \(3, -3\)/]],/components = \(3, 3\)/],
   ['dot-product','Dot products, angles and orthogonal projections',[['theta',90,/Orthogonal directions/],['theta',180,/Negative alignment/]],/Positive alignment/],
   ['cross-product','Cross products, oriented area and moments',[['theta',-90,/Normal in −z direction/],['theta',0,/Collinear/]],/Normal in \+z direction/],
   ['lines-3d','Lines in three dimensions and skew intersections',[['z',0,/Intersection at/],['theta',0,/Parallel/],['y',0,/Coincident/]],/Skew: no intersection/],
   ['planes-3d','Planes, surface normals and line-plane intersections',[['k',.5,/Parallel: no intersection/],['z',0,/Contained/]],/Unique intersection/]
  ];
  await check('Geometry and Vectors ordered learning sequence and worked exercises',async()=>{
   await visit('maths/','Maths');
   await page.locator('.kb-lesson-list').getByRole('link',{name:new RegExp(geometry[0][1])}).click();
   for(const [i,[slug,title]] of geometry.entries()){
    await heading(title);assert.match(await page.locator('.kb-module-nav').first().textContent(),new RegExp('Lesson '+(i+1)+' of 8'));
    const practice=page.locator('section').filter({has:page.getByRole('heading',{name:'Check your understanding',exact:true})});
    assert.equal(await practice.locator('details').count(),3);
    await practice.locator('summary').first().click();assert.ok(await practice.locator('details').first().getAttribute('open')!==null);
    if(i+1<geometry.length)await page.locator('.kb-module-nav').first().getByRole('link',{name:geometry[i+1][1]+' →',exact:true}).click();
   }
  });
  for(const [slug,title,steps,reset] of geometry){
   await check('Geometry model: '+slug,async()=>{
    await visit('maths/#article/'+slug,title);assert.match(await result(),reset);
    for(const [field,value,expected] of steps){
     const control=page.locator('#model-'+field);
     // Exercise real keyboard input rather than dispatching synthetic events.
     const step=Number(await control.getAttribute('step')),current=Number(await control.inputValue());
     const n=Math.round((value-current)/step);
     for(let i=0;i<Math.abs(n);i++)await control.press(n>0?'ArrowRight':'ArrowLeft');
     assert.equal(Number(await control.inputValue()),value);assert.match(await result(),expected);
    }
    if(['cross-product','lines-3d','planes-3d'].includes(slug)){
     const before=await result();await page.locator('#model-yaw').press('ArrowRight');await page.locator('#model-pitch').press('ArrowRight');assert.equal(await result(),before);
    }
    await page.locator('#model-reset').click();assert.match(await result(),reset);
    assert.ok(await page.locator('#model canvas').getAttribute('aria-label'));
    await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('geometry-'+slug);
   });
  }
  await check('Geometry search, equation index, glossary and engineering back-links',async()=>{
   await visit('knowledge/#search','Search the knowledge base');await page.locator('#kb-query').fill('skew lines');
   await page.locator('#kb-results').getByRole('link',{name:new RegExp(geometry[6][1])}).first().click();await heading(geometry[6][1]);
   await visit('knowledge/#equations','Equation library');await page.locator('#kb-filter').fill('Scalar triple product');
   const card=page.locator('.kb-equation').filter({hasText:'Scalar triple product'}).first();await card.locator('summary').first().click();await card.getByRole('link',{name:geometry[5][1],exact:true}).click();await heading(geometry[5][1]);
   await visit('knowledge/#term/skew%20lines','Skew lines');assert.ok(await link(geometry[6][1]).count());
   await visit('engineering-academy/index.html#topic/orbits','Orbital mechanics');await link(geometry[2][1]).click();await heading(geometry[2][1]);
  });
  const calculus=[
   ['limits-continuity','Limits, continuity and approaching a value',[['v',2,/Continuous at zero/],['j',1,/no two-sided limit/]],/Removable discontinuity/],
   ['derivatives','Derivatives, instantaneous rates and higher derivatives',[['h',.1,/absolute slope error = 0.1/],['x',-1,/tangent derivative = -2/]],/absolute slope error = 1/],
   ['differentiation-rules','Differentiation rules: sums, products, quotients and chains',[['h',.1,/finite rate ΔA\/h = 3.05/]],/finite rate ΔA\/h = 3.25/],
   ['transcendental-derivatives','Derivatives of exponential, logarithmic and inverse trigonometric functions',[['k',0,/Constant function/],['k',1,/Exponential growth/]],/Exponential decay/],
   ['antiderivatives','Antiderivatives and indefinite integration',[['c',-2,/F\(x\) = -1.*Both derivatives = 2/]],/F\(x\) = 3/],
   ['definite-integration','Definite integrals, signed accumulation and the fundamental theorem',[['n',40,/absolute error = 0.002/],['b',1,/exact displacement = -1.833/]],/absolute error = 0.167/],
   ['integration-substitution','Integration by substitution and changing variables',[['b',1,/u bounds: 1 to 2.*Original area = 0.693; transformed area = 0.693/]],/u bounds: 1 to 5/],
   ['integration-parts','Integration by parts and reduction of products',[['b',2,/integral = 8.389/]],/integral = 1\./],
   ['rational-trig-integrals','Integrating rational and trigonometric functions',[['b',2,/sum = 0.166667; original = 0.166667/]],/original = 0.125/],
   ['improper-integrals','Improper integrals, convergence and infinite intervals',[['p',1,/Diverges: logarithmic/],['p',.5,/Diverges: power-law/]],/Converges: infinite integral = 1/]
  ];
  await check('Single-variable calculus ordered learning sequence and worked exercises',async()=>{
   await visit('maths/','Maths');
   await page.locator('.kb-lesson-list').getByRole('link',{name:new RegExp(calculus[0][1])}).click();
   for(const [i,[slug,title]] of calculus.entries()){
    await heading(title);assert.match(await page.locator('.kb-module-nav').first().textContent(),new RegExp('Lesson '+(i+1)+' of 10'));
    const practice=page.locator('section').filter({has:page.getByRole('heading',{name:'Check your understanding',exact:true})});
    assert.equal(await practice.locator('details').count(),3);
    await practice.locator('summary').first().click();assert.ok(await practice.locator('details').first().getAttribute('open')!==null);
    if(i+1<calculus.length)await page.locator('.kb-module-nav').first().getByRole('link',{name:calculus[i+1][1]+' →',exact:true}).click();
   }
  });
  for(const [slug,title,steps,reset] of calculus){
   await check('Calculus model: '+slug,async()=>{
    await visit('maths/#article/'+slug,title);assert.match(await result(),reset);
    for(const [field,value,expected] of steps){
     const control=page.locator('#model-'+field),step=Number(await control.getAttribute('step')),current=Number(await control.inputValue());
     if(value===Number(await control.getAttribute('min')))await control.press('Home');
     else if(value===Number(await control.getAttribute('max')))await control.press('End');
     else{const n=Math.round((value-current)/step);for(let i=0;i<Math.abs(n);i++)await control.press(n>0?'ArrowRight':'ArrowLeft');}
     assert.equal(Number(await control.inputValue()),value);assert.match(await result(),expected);
    }
    await page.locator('#model-reset').click();assert.match(await result(),reset);
    assert.ok(await page.locator('#model canvas').getAttribute('aria-label'));
    await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('calculus-'+slug);
   });
  }
  await check('Calculus search, equation index, glossary and engineering back-links',async()=>{
   await visit('knowledge/#search','Search the knowledge base');await page.locator('#kb-query').fill('improper integral');
   await page.locator('#kb-results').getByRole('link',{name:new RegExp(calculus[9][1])}).first().click();await heading(calculus[9][1]);
   await visit('knowledge/#equations','Equation library');await page.locator('#kb-filter').fill('Power test at infinity');
   const card=page.locator('.kb-equation').filter({hasText:'Power test at infinity'}).first();await card.locator('summary').first().click();await card.getByRole('link',{name:calculus[9][1],exact:true}).click();await heading(calculus[9][1]);
   await visit('knowledge/#term/integrable%20singularity','Integrable singularity');assert.ok(await link(calculus[9][1]).count());
   await visit('engineering-academy/index.html#topic/energy','Work, energy');await link(calculus[5][1]).click();await heading(calculus[5][1]);
  });
  const applications=[
   ['implicit-differentiation','Implicit differentiation and constrained curves',[['theta',0,/Vertical tangent/],['theta',90,/Slope dy\/dx = 0/]],/Slope dy\/dx = -0.667/],
   ['parametric-differentiation','Parametric curves, motion and tangent vectors',[['t',-1,/Slope dy\/dx = -1/],['t',0,/Vertical tangent/]],/Slope dy\/dx = 1/],
   ['related-rates','Related rates and time-dependent constraints',[['Q',0,/Stationary/],['Q',-.5,/Falling/]],/dh\/dt = 0.159/],
   ['uncertainty-calculus','Small variations, sensitivity and uncertainty propagation',[['r',0,/worst-case ±1%; exact gain \+1%/]],/worst-case ±5%; exact gain \+5.0804%/],
   ['linear-approximation','Linear approximation, differentials and local models',[['h',0,/approximation − exact = 0/]],/approximation − exact = 0.01393/],
   ['curve-sketching','Curve sketching, stationary points and inflection',[['p',0,/Stationary inflection/],['p',-1,/No stationary points/]],/Local maximum at x = -1/],
   ['optimisation','Optimisation with constraints and feasible domains',[['r',1,/excess area = 0%/]],/optimal radius = 1/],
   ['area-between-curves','Areas between curves and accumulated differences',[['b',3,/Signed integral = 2.667; geometric area = 6.333/]],/Signed integral = 4.5; geometric area = 4.5/],
   ['volumes-revolution','Volumes of revolution, discs, washers and shells',[['axis',1,/y-axis: cylinder with conical void; volume = 16.755/],['view',60,/y-axis: cylinder with conical void; volume = 16.755/]],/x-axis: cone; volume = 8.378/],
   ['arc-length','Arc length of Cartesian and parametric curves',[['n',40,/missing length = 0.00009/]],/Exact arc length = 2.95789/]
  ];
  await check('Applications of calculus ordered learning sequence and worked exercises',async()=>{
   await visit('maths/','Maths');
   await page.locator('.kb-lesson-list').getByRole('link',{name:new RegExp(applications[0][1])}).click();
   for(const [i,[slug,title]] of applications.entries()){
    await heading(title);assert.match(await page.locator('.kb-module-nav').first().textContent(),new RegExp('Lesson '+(i+1)+' of 10'));
    const practice=page.locator('section').filter({has:page.getByRole('heading',{name:'Check your understanding',exact:true})});
    assert.equal(await practice.locator('details').count(),3);
    await practice.locator('summary').first().click();assert.ok(await practice.locator('details').first().getAttribute('open')!==null);
    if(i+1<applications.length)await page.locator('.kb-module-nav').first().getByRole('link',{name:applications[i+1][1]+' →',exact:true}).click();
   }
  });
  for(const [slug,title,steps,reset] of applications){
   await check('Applications model: '+slug,async()=>{
    await visit('maths/#article/'+slug,title);assert.match(await result(),reset);
    for(const [field,value,expected] of steps){
     const control=page.locator('#model-'+field),step=Number(await control.getAttribute('step')),current=Number(await control.inputValue());
     if(value===Number(await control.getAttribute('min')))await control.press('Home');
     else if(value===Number(await control.getAttribute('max')))await control.press('End');
     else{const n=Math.round((value-current)/step);for(let i=0;i<Math.abs(n);i++)await control.press(n>0?'ArrowRight':'ArrowLeft');}
     assert.equal(Number(await control.inputValue()),value);assert.match(await result(),expected);
    }
    await page.locator('#model-reset').click();assert.match(await result(),reset);
    assert.ok(await page.locator('#model canvas').getAttribute('aria-label'));
    await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('applications-'+slug);
   });
  }
  await check('Applications search, equation index, glossary and engineering back-links',async()=>{
   await visit('knowledge/#search','Search the knowledge base');await page.locator('#kb-query').fill('arc length');
   await page.locator('#kb-results').getByRole('link',{name:new RegExp(applications[9][1])}).first().click();await heading(applications[9][1]);
   await visit('knowledge/#equations','Equation library');await page.locator('#kb-filter').fill('Parametric arc length');
   const card=page.locator('.kb-equation').filter({hasText:'Parametric arc length'}).first();await card.locator('summary').first().click();await card.getByRole('link',{name:applications[9][1],exact:true}).click();await heading(applications[9][1]);
   await visit('knowledge/#term/rectifiable%20curve','Rectifiable curve');assert.ok(await link(applications[9][1]).count());
   await visit('engineering-academy/index.html#topic/section-properties','Centroids');await link(applications[7][1]).click();await heading(applications[7][1]);
  });
  await check('live search, accessible status, blank and no results, query restored on Back',async()=>{
   await visit('knowledge/#search','Search the knowledge base');
   assert.match(await page.locator('#kb-results').textContent(),/Enter a topic/);
   await page.locator('#kb-query').fill('eigenvalues');assert.match(await page.locator('#kb-status').textContent(),/\d+ matches/);
   assert.ok(await page.locator('#kb-results').getByRole('link',{name:/Eigenvalues and eigenvectors/}).count());
   await page.locator('#kb-results').getByRole('link',{name:/Eigenvalues and eigenvectors/}).first().click();
   await heading('Eigenvalues and eigenvectors');await page.goBack();
   await heading('Search the knowledge base');assert.equal(await page.locator('#kb-query').inputValue(),'eigenvalues');
   await page.locator('#kb-query').fill('zzzz-impossible');assert.equal(await page.locator('#kb-status').textContent(),'0 matches');
   await page.getByText('No matching results.',{exact:false}).waitFor();
   await page.locator('#kb-query').fill('');assert.equal(await page.locator('#kb-status').textContent(),'');
  });
  await check('glossary filter and term deep link',async()=>{
   await visit('knowledge/#glossary','Glossary');
   await page.locator('#kb-filter').fill('eigenvector');assert.match(await page.locator('#kb-status').textContent(),/\d+ terms/);
   await page.locator('#kb-results').getByRole('link',{name:/Eigenvector/}).first().click();
   await page.getByRole('heading',{name:'Definitions in context'}).waitFor();
   await page.reload();await page.getByRole('heading',{name:'Definitions in context'}).waitFor();
   assert.equal(await page.locator('.kb-subnav a[aria-current=page]').textContent(),'Glossary');
  });
  await check('equation filtering, sort and source article links',async()=>{
   await visit('knowledge/#equations','Equation library');
   await page.locator('#kb-filter').fill('Schrödinger');assert.ok(await page.locator('.kb-equation').count());
   await page.locator('#kb-sort').selectOption('name');assert.ok(await page.locator('.kb-equation').count());
   const card=page.locator('.kb-equation').filter({hasText:'Time-independent Schrödinger equation'}).first();
   await card.locator('summary').first().click();await card.getByRole('link',{name:/Energy eigenstates/}).click();await heading('Energy eigenstates and quantisation');
  });
  await check('legacy Academy progress persists across pages and reload',async()=>{
   await visit('engineering-academy/index.html#topic/eigenvalues','Structural modes and critical values');
   const mark=page.locator('#mark');await mark.click();assert.match(await mark.textContent(),/Completed/);
   await page.reload();await mark.waitFor();assert.match(await mark.textContent(),/Completed/);
   await visit('engineering-academy/index.html#progress','My progress');assert.match(await page.locator('#view').textContent(),/1\/106/);
  });
  await check('Academy reciprocal links and original extended chapters',async()=>{
   await visit('engineering-academy/index.html#topic/eigenvalues','Structural modes and critical values');
   await page.getByRole('heading',{name:'Explore the maths and physics behind this topic'}).waitFor();
   await link('Eigenvalues and eigenvectors').click();await heading('Eigenvalues and eigenvectors');
   await visit('engineering-academy/index.html#deep/partial-derivatives','Partial differentiation');
   await link('Open the full Maths chapter →').click();await page.locator('.deep-section').first().waitFor();assert.ok(page.url().includes('/maths/#deep/partial-derivatives'));
   assert.ok(await page.locator('.deep-section a[href="../maths/#article/vector-algebra"]').count());
   await visit('engineering-academy/index.html#deep/partial-differential-equations','Partial differential equations');await link('Open the full Maths chapter →').click();await page.locator('#deep-mode-visual canvas').waitFor();assert.ok(page.url().includes('/maths/#deep/partial-differential-equations'));
   await visit('engineering-academy/index.html#labs','Interactive laboratories');
   assert.equal(await page.locator('#view .subject-card').count(),31);
  });
  for(const {id:subject} of engineeringData.window.EA_CATALOG){
   await check('Academy interpretation: '+subject,async()=>{
    for(const t of academyTopics.filter(t=>t.subject===subject)){
     await visit('engineering-academy/index.html#topic/'+t.id,t.title);
     assert.ok(await page.locator('#interpretation').isVisible(),t.id);
     assert.ok(await page.locator('.example-result').isVisible(),t.id+' result');
     assert.ok(await page.locator('#engineering-depth .advanced-bridge').isVisible(),t.id+' deeper theory');assert.equal(await page.locator('.ea-zero-start').count(),1,t.id);assert.ok(await page.locator('.ea-zero-cell').count()>=3,t.id);
     assert.equal(await page.locator('.ea-learning-links a').count(),new Set([...(ownership[t.id]?.links||[]),...interpretation[t.id].links]).size,t.id);
     await page.locator('#key-terms summary').click();assert.ok(await page.locator('#key-terms dt').count()>=interpretation[t.id].terms.length,t.id);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),t.id+' overflow');
    }
   });
  }
  await check('Academy coupled spring model and native matrix layout',async()=>{
   await visit('engineering-academy/index.html#topic/matrices','Structural stiffness and coupled systems');
   assert.ok(await page.locator('.ea-owner-summary').isVisible());
   assert.ok(await page.getByRole('link',{name:'Matrices as linear maps and compositions',exact:true}).count());
   assert.match(await page.locator('#coupling-result').textContent(),/u₁ = 2 mm; u₂ = 1 mm/);
   await page.locator('#coupling-k').press('Home');assert.match(await page.locator('#coupling-result').textContent(),/u₁ = 3 mm; u₂ = 0 mm/);
   await page.locator('#coupling-reset').click();assert.match(await page.locator('#coupling-result').textContent(),/u₁ = 2 mm; u₂ = 1 mm/);
   assert.ok(await page.locator('.sfs-equation-math math').count());
   await page.locator('#coupling-model canvas').scrollIntoViewIfNeeded();await snapshot('academy-coupling-desktop');
   await page.locator('.sfs-equation-math math').first().scrollIntoViewIfNeeded();await snapshot('academy-latex-desktop');
  });
  await check('LaTeX fractions and equation library source disclosure',async()=>{
   await visit('maths/#article/equation-solving',foundations[5][1]);assert.ok(await page.locator('.sfs-equation-math math mfrac').count());
   await visit('knowledge/#equations','Equation library');await page.locator('#kb-filter').fill('Schrödinger');
   const card=page.locator('.kb-equation').filter({hasText:'Time-independent Schrödinger equation'}).first();
   assert.ok(await card.locator('math').count());await card.locator('.sfs-source summary').click();
   assert.ok(await card.locator('.sfs-source code').isVisible());assert.ok((await card.locator('.sfs-source code').textContent()).length>0);
  });
  await check('not-found routes and malformed term links remain navigable',async()=>{
   await visit('knowledge/#term/%E0%A4%A','Term not found');
   await link('Return to glossary').click();await heading('Glossary');
   await visit('maths/#article/not-a-chapter','Article not found');await link('Return to overview').click();await heading('Maths');
  });
  for(const g of expandedGroups){
   await check('expanded module: '+g.title,async()=>{
    for(const id of g.lessons){const a=newById.get(id);if(!a)continue;
     await visit(g.section+'/#article/'+id.split(':')[1],a.title);
     assert.ok((await page.locator('.kb-module-nav').first().textContent()).includes('Lesson '+(g.lessons.indexOf(id)+1)+' of '+g.lessons.length),id);
     const control=page.locator('#model input[type=range]').first(),before=await result();assert.ok(before,id);assert.ok(await page.locator('#model canvas').getAttribute('aria-label'),id);
     await control.press('Home');assert.ok(await result(),id);await control.press('End');assert.ok(await result(),id);await page.locator('#model-reset').click();assert.equal(await result(),before,id);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),id+' horizontal overflow');
    }
   });
  }
  await check('Zero-to-Hero: every standalone Maths and Physics chapter has one visual per section',async()=>{
   for(const a of allData.window.SFS_CHAPTERS){
    await visit(a.section.toLowerCase()+'/#article/'+a.id.split(':')[1],a.title);
    assert.equal(await page.locator('article[data-teaching="zero-to-hero"]').count(),1,a.id);
    assert.equal(await page.locator('.kb-teach-figure figcaption').count(),a.sections.length,a.id);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),a.id+' overflow');
    if(a.section==='Physics')assert.ok(await page.locator('.kb-zero-prereqs a[href*="/maths/"]').count(),a.id);
   }
  });
  await check('expanded glossary, equation index and cross-disciplinary links',async()=>{
   await visit('knowledge/#search/tensor','Search the knowledge base');assert.ok(await page.locator('#kb-results').getByRole('link',{name:/Tensor components/}).count());
   await visit('knowledge/#term/Metric%20tensor','Metric tensor');await page.getByRole('heading',{name:'Definitions in context'}).waitFor();
   await visit('knowledge/#equations','Equation library');await page.locator('#kb-filter').fill('Passive stress rotation');assert.ok(await page.locator('.kb-equation').count());
   await visit('maths/#article/tensor-transform',newById.get('math:tensor-transform').title);assert.ok(await page.getByRole('link',{name:/Stress & strain tensors/}).count());
   await visit('physics/#article/quantum-states',newById.get('phys:quantum-states').title);assert.ok(await page.getByRole('link',{name:/Eigenvalues and eigenvectors/}).count());
  });
  for(const width of [320,390,768,1280]){
   await check('responsive layout at '+width+'px',async()=>{
    await page.setViewportSize({width,height:844});
    for(const [route,h] of [['','Practical apps'],['maths/','Maths'],['physics/','Physics'],['maths/#article/eigenvalues','Eigenvalues'],['physics/#article/energy-eigenstates','Energy eigenstates'],['physics/#article/normal-modes','Coupled oscillators'],['knowledge/#search','Search'],['knowledge/#glossary','Glossary'],['knowledge/#equations','Equation library'],['engineering-academy/index.html#topic/eigenvalues','Structural modes and critical values'],['engineering-academy/index.html#topic/matrices','Structural stiffness and coupled systems'],...foundations.map(([slug,title])=>['maths/#article/'+slug,title]),...geometry.map(([slug,title])=>['maths/#article/'+slug,title]),...calculus.map(([slug,title])=>['maths/#article/'+slug,title]),...applications.map(([slug,title])=>['maths/#article/'+slug,title]),...['math:tensor-transform','math:metric-curvature','math:fourier-series','phys:quantum-states','phys:relativistic-spacetime','phys:magnetism-induction'].map(id=>{const a=newById.get(id);return [a.section.toLowerCase()+'/#article/'+id.split(':')[1],a.title]})]){
     await visit(route,h);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),route+' horizontal overflow at '+width);
    }
    await visit('engineering-academy/index.html#topic/matrices','Structural stiffness and coupled systems');await page.locator('#coupling-model canvas').scrollIntoViewIfNeeded();await snapshot('academy-coupling-'+width);
    await page.locator('.sfs-equation-math math').first().scrollIntoViewIfNeeded();await snapshot('academy-latex-'+width);
    await visit('physics/#article/energy-eigenstates','Energy eigenstates');await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('quantum-'+width);
    await visit('maths/#article/functions',foundations[2][1]);await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('foundations-functions-'+width);
    await visit('maths/#article/sets-notation',foundations[0][1]);await page.locator('.kb-teach-figure').first().scrollIntoViewIfNeeded();await snapshot('zero-sets-'+width);
    await visit('maths/#article/binomial',foundations[4][1]);await page.locator('.kb-teach-figure').first().scrollIntoViewIfNeeded();await snapshot('zero-sum-'+width);
    await page.locator('.kb-teach-figure').nth(3).scrollIntoViewIfNeeded();await snapshot('zero-binomial-plot-'+width);

    await visit('maths/#article/tensor-components','Tensor components');await page.locator('.kb-zero-figure').first().scrollIntoViewIfNeeded();await snapshot('zero-tensor-'+width);
    await visit('physics/#article/quantum-states','Quantum states');await page.locator('.kb-zero-figure').first().scrollIntoViewIfNeeded();await snapshot('zero-quantum-'+width);
    await visit('engineering-academy/index.html#topic/eigenvalues','Structural modes and critical values');await page.locator('.ea-zero-start').scrollIntoViewIfNeeded();await snapshot('zero-engineering-'+width);
    await visit('maths/#article/lines-2d',geometry[0][1]);await page.locator('.kb-zero-figure').first().scrollIntoViewIfNeeded();await snapshot('zero-geometry-'+width);
    await visit('maths/#article/planes-3d',geometry[7][1]);await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('geometry-plane-'+width);
    await visit('maths/#article/integration-substitution',calculus[6][1]);await page.locator('#demo').scrollIntoViewIfNeeded();if(width<=390)assert.equal(await page.locator('#model canvas').getAttribute('height'),'850');await snapshot('calculus-substitution-'+width);
    await visit('maths/#article/definite-integration',calculus[5][1]);await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('calculus-riemann-'+width);
    await visit('maths/#article/volumes-revolution',applications[8][1]);await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('applications-volume-'+width);
    await visit('maths/#article/uncertainty-calculus',applications[3][1]);await page.locator('#demo').scrollIntoViewIfNeeded();await snapshot('applications-uncertainty-'+width);
    for(const id of ['math:tensor-transform','math:fourier-series','phys:quantum-states']){const a=newById.get(id);await visit(a.section.toLowerCase()+'/#article/'+id.split(':')[1],a.title);await page.locator('#model canvas').scrollIntoViewIfNeeded();await snapshot('expanded-'+id.split(':')[1]+'-'+width);}
   });
  }
  await check('no uncaught page errors or missing local resources',async()=>{assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);});
  console.log(passed+' browser acceptance groups passed; '+failures.length+' failed.');assert.deepEqual(failures,[],'Failed browser acceptance groups');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;}).finally(()=>server.close());
