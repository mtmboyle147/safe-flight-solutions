/* Analytic teaching models with local native controls. No network or animation dependencies. */
(() => {
 const eigen=(a,b,d,theta)=>{
  const t=theta*Math.PI/180,x=Math.cos(t),y=Math.sin(t),u=a*x+b*y,v=b*x+d*y;
  const mid=(a+d)/2,r=Math.hypot((a-d)/2,b);
  return {x,y,u,v,lambda:[mid+r,mid-r],aligned:Math.abs(x*v-y*u)<1e-8,scale:x*u+y*v};
 };
 const modes=(m,k,c,t)=>{const w1=Math.sqrt(k/m),w2=Math.sqrt((k+2*c)/m);return {w1,w2,x1:(Math.cos(w1*t)+Math.cos(w2*t))/2,x2:(Math.cos(w1*t)-Math.cos(w2*t))/2}};
 const well=(n,L,x)=>({energy:n*n/(L*L),psi:Math.sqrt(2/L)*Math.sin(n*Math.PI*x/L),density:2/L*Math.sin(n*Math.PI*x/L)**2});
 // Pure foundation calculations are also exercised by the regression suite.
 const interval=(a,b,c,d)=>{const lo=Math.max(a,c),hi=Math.min(b,d);return {lo,hi,empty:lo>hi}};
 const fractions=(a,b,c,d)=>{const gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);const den=b*d/gcd(b,d),num=a*(den/b)+c*(den/d),g=gcd(num,den);return {den,num,reducedNum:num/g,reducedDen:den/g}};
 const composition=(x,a,b)=>({fg:(a*x+b)**2,gf:a*x*x+b});
 const decay=(tau,t)=>({remaining:Math.exp(-t/tau),half:tau*Math.log(2)});
 const binomial=(n,x)=>{const exact=(1+x)**n,linear=1+n*x,second=linear+n*(n-1)*x*x/2;return {exact,linear,second,error:Math.abs(exact-second)}};
 const quadratic=(a,b,c)=>{const delta=b*b-4*a*c,vertex=-b/(2*a);return {delta,vertex,height:a*vertex*vertex+b*vertex+c,roots:delta<0?[]:delta===0?[vertex]:[(-b-Math.sqrt(delta))/(2*a),(-b+Math.sqrt(delta))/(2*a)].sort((x,y)=>x-y)}};
 const circle=theta=>{const r=theta*Math.PI/180,x=Math.cos(r),y=Math.sin(r);return {r,x,y,tan:Math.abs(x)<1e-10?null:y/x}};
 const wave=(a,f,phase,t)=>({y:a*Math.sin(2*Math.PI*f*t+phase*Math.PI/180),period:1/f,omega:2*Math.PI*f,shift:-phase/360/f});
 const descriptions={
  eigen:"Adjust the symmetric matrix and input direction. Watch the original vector (blue) and transformed vector (gold). When they lie on the same line, the input is an eigenvector.",
  modes:"Vary the central spring and the time. Two equal masses start at relative displacements (1,0) with zero velocity. The curves show independent modes combining into the displacements.",
  sets:"Two closed intervals start at A₁ and B₁ and have adjustable widths. Their overlap is the intersection: a value is admissible only when it belongs to both. Try making the intervals meet at one endpoint or separate completely.",
  fractions:"Adjust two proper or improper positive fractions. The bars show each fraction in units of their least common denominator, then their combined total. The subdivisions align even when the initial denominators differ.",
  composition:"Let f(x)=x² and g(x)=ax+b. Adjust g and the selected input. Blue shows f(g(x)); gold shows g(f(x)). Compare the outputs at the same x: composition need not commute.",
  decay:"Change the time constant and select a time. The curve shows Q/Q₀=e^(−t/τ) for a positive initial excess above equilibrium; the marker shows the selected remaining fraction.",
  binomial:"Compare the exact (1+x)ⁿ with its first- and second-order expansions about zero. Change the integer n and choose x; the markers and results show how approximation errors grow away from zero.",
  quadratic:"Change b and c in x²+bx+c. Watch the parabola move relative to y=0. The discriminant tells you whether the real roots are distinct, repeated or absent.",
  circle:"Rotate a radius on the unit circle. Its horizontal projection equals cosine and its vertical projection equals sine; tangent is their ratio where defined. Compare quadrants and axis angles.",
  wave:"Change amplitude, frequency and phase of A sin(2πft+φ). A zero-phase reference is shown for comparison. Move the time marker to measure the instantaneous value over two seconds.",
  well:"Choose a quantum number and well width. The upper curve is the normalised spatial wavefunction; the lower curve is its position probability density. Energy is expressed relative to the n=1, L=1 nm reference for the same mass."
 };
 const legends={
  eigen:[["#79b9ff","Original vector"],["#ffc16b","Transformed vector"]],
  modes:[["#79b9ff","Mass 1"],["#ffc16b","Mass 2"],["#7ce1c4","Selected time"]],
  sets:[["#79b9ff","A"],["#ffc16b","B"],["#7ce1c4","Intersection"]],
  fractions:[["#79b9ff","First fraction"],["#ffc16b","Second fraction"],["#7ce1c4","Combined sum"]],
  composition:[["#79b9ff","f(g(x))"],["#ffc16b","g(f(x))"]],
  decay:[["#79b9ff","Remaining fraction"],["#7ce1c4","Selected time"]],
  binomial:[["#79b9ff","Exact"],["#ffc16b","First order"],["#7ce1c4","Second order"]],
  quadratic:[["#79b9ff","y=x²+bx+c"],["#ffc16b","Real roots"],["#7ce1c4","Vertex"]],
  circle:[["#79b9ff","Radius"],["#ffc16b","Cosine"],["#7ce1c4","Sine"]],
  wave:[["#79b9ff","Selected phase"],["#ffc16b","Zero phase reference"],["#7ce1c4","Selected time"]],
  well:[["#79b9ff","Wavefunction ψ (nm⁻¹/²)"],["#7ce1c4","Probability density |ψ|² (nm⁻¹)"]]
 };
 const controls={
  eigen:[["a","Matrix A₁₁",-2,3,.1,2],["b","Matrix A₁₂ = A₂₁",-2,2,.1,1],["d","Matrix A₂₂",-2,3,.1,2],["theta","Input direction (degrees)",0,360,1,45]],
  modes:[["m","Mass (kg)",1,5,.1,2],["k","Outer spring (N/m)",2,30,1,18],["c","Coupling spring (N/m)",0,20,1,7],["t","Time (s)",0,12,.05,0]],
  sets:[["a","A start",0,8,1,1],["w","A width",1,4,1,4],["b","B start",0,8,1,3],["v","B width",1,4,1,4]],
  fractions:[["a","First numerator",1,6,1,1],["b","First denominator",2,6,1,3],["c","Second numerator",1,6,1,1],["d","Second denominator",2,6,1,4]],
  composition:[["a","g slope a",-2,2,.25,1],["b","g intercept b",-2,2,.25,1],["x","Input x",-2,2,.1,1]],
  decay:[["tau","Time constant τ (s)",1,8,.5,4],["t","Time (s)",0,20,.25,4]],
  binomial:[["n","Exponent n",1,6,1,3],["x","Perturbation x",-.6,.6,.05,.2]],
  quadratic:[["b","Coefficient b",-4,4,.5,-2],["c","Constant c",-4,4,.5,-3]],
  circle:[["theta","Angle (degrees)",-360,360,15,45]],
  wave:[["a","Amplitude",.5,3,.1,1],["f","Frequency (Hz)",.5,3,.25,1],["phase","Phase (degrees)",-180,180,15,45],["t","Time (s)",0,2,.025,.5]],
  well:[["n","Quantum number n",1,8,1,2],["L","Width (nm)",.5,3,.1,1]]
 };
 function mount(el,type){
  if(!el||!controls[type])return;
  el.innerHTML='<div class="kb-demo"><p>'+descriptions[type]+'</p><div class="kb-legend">'+legends[type].map(([colour,text])=>'<span><i aria-hidden="true" style="--legend-colour:'+colour+'"></i>'+text+'</span>').join("")+'</div><canvas width="720" height="380" role="img"></canvas><div class="kb-demo-controls">'+controls[type].map(([id,label,min,max,step,v])=>'<label for="model-'+id+'">'+label+' <output id="out-'+id+'">'+v+'</output><input id="model-'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>').join("")+'</div><p id="model-result" role="status"></p><button id="model-reset" type="button">Reset model</button></div>';
  const canvas=el.querySelector("canvas"),ctx=canvas.getContext("2d"),result=el.querySelector("#model-result");
  const values=()=>Object.fromEntries(controls[type].map(([id])=>[id,Number(el.querySelector("#model-"+id).value)]));
  const X=720,Y=380,blue="#79b9ff",gold="#ffc16b",mint="#7ce1c4",muted="#a7bbd5";
  function line(x1,y1,x2,y2,col,width=1){ctx.strokeStyle=col;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
  function label(text,x,y,col=muted){ctx.fillStyle=col;ctx.font=(canvas.clientWidth<450?"25":"19")+"px system-ui";ctx.fillText(text,x,y)}
  function curve(fn,col,left,right,origin,scale){ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=400;i++){const f=i/400,x=left+(right-left)*f,y=origin-scale*fn(f);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}
  function dot(x,y,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill()}
  // Scale a mathematical plot into a fixed canvas with labelled axes.
  function plot(xmin,xmax,ymin,ymax,xlabel,ylabel){
   const left=65,right=690,top=32,bottom=330,px=x=>left+(x-xmin)/(xmax-xmin)*(right-left),py=y=>bottom-(y-ymin)/(ymax-ymin)*(bottom-top);
   for(let i=0;i<=4;i++){const x=xmin+(xmax-xmin)*i/4,y=ymin+(ymax-ymin)*i/4;line(px(x),top,px(x),bottom,"#1b3858");line(left,py(y),right,py(y),"#1b3858");label(Number(x.toFixed(2)).toString(),px(x)-12,354);label(Number(y.toFixed(2)).toString(),3,py(y)+6)}
   if(ymin<=0&&ymax>=0)line(left,py(0),right,py(0),muted);
   if(xmin<=0&&xmax>=0)line(px(0),top,px(0),bottom,muted);
   label(xlabel,600,378);label(ylabel,left,23);
   const graph=(fn,col)=>{const scale=(bottom-top)/(ymax-ymin);curve(f=>fn(xmin+(xmax-xmin)*f),col,left,right,py(0),scale)};
   return {px,py,graph};
  }
  const fmt=x=>Number(x.toFixed(3)).toString();
  function draw(){
   const p=values();for(const id in p)el.querySelector("#out-"+id).value=String(p[id]);
   ctx.fillStyle="#09172b";ctx.fillRect(0,0,X,Y);
   if(type==="eigen"){
    const e=eigen(p.a,p.b,p.d,p.theta),cx=360,cy=190,s=30;
    for(let i=-5;i<=5;i++){line(cx+i*s,20,cx+i*s,360,"#1b3858");line(180,cy+i*s,540,cy+i*s,"#1b3858")}
    line(160,cy,560,cy,muted);line(cx,12,cx,368,muted);label("x",563,184);label("y",369,20);
    const v=(x,y,c)=>{line(cx,cy,cx+s*x,cy-s*y,c,4);dot(cx+s*x,cy-s*y,c)};
    v(e.x,e.y,blue);v(e.u,e.v,gold);
    result.textContent="Av = ("+e.u.toFixed(3)+", "+e.v.toFixed(3)+"); eigenvalues: "+e.lambda.map(v=>v.toFixed(3)).join(", ")+". "+(e.aligned?(Math.hypot(e.u,e.v)<1e-8?"Eigenvector: mapped to zero.":"Eigenvector: scaling factor "+e.scale.toFixed(3)+"."):"Not an eigenvector: the transformed vector is not proportional to the original.");
   }else if(type==="modes"){
    const r=modes(p.m,p.k,p.c,p.t);
    line(50,185,690,185,muted);line(50,42,50,327,muted);
    curve(f=>modes(p.m,p.k,p.c,12*f).x1,blue,50,690,185,120);
    curve(f=>modes(p.m,p.k,p.c,12*f).x2,gold,50,690,185,120);
    const px=50+640*p.t/12;line(px,42,px,327,mint);dot(px,185-120*r.x1,blue);dot(px,185-120*r.x2,gold);
    label("Time 0–12 s",50,355);label("1",20,70);label("0",20,190);label("−1",15,310);
    result.textContent="ω₁ = "+r.w1.toFixed(3)+" rad/s; ω₂ = "+r.w2.toFixed(3)+" rad/s. Relative displacements at t = "+p.t.toFixed(2)+" s: ("+r.x1.toFixed(3)+", "+r.x2.toFixed(3)+").";
   }else if(type==="sets"){
    const a=p.a,b=p.a+p.w,c=p.b,d=p.b+p.v,r=interval(a,b,c,d),sx=x=>55+x*50;
    for(let i=0;i<=12;i++){line(sx(i),44,sx(i),310,"#1b3858");label(String(i),sx(i)-5,345)}
    const bar=(l,h,y,col)=>{line(sx(l),y,sx(h),y,col,7);dot(sx(l),y,col);dot(sx(h),y,col)};
    bar(a,b,85,blue);bar(c,d,170,gold);if(!r.empty)bar(r.lo,r.hi,255,mint);
    label("A",10,90,blue);label("B",10,175,gold);label("A∩B",3,260,mint);
    result.textContent="A = ["+a+", "+b+"]; B = ["+c+", "+d+"]; intersection = "+(r.empty?"∅ (no common values)":r.lo===r.hi?"{"+r.lo+"} (one common endpoint)":"["+r.lo+", "+r.hi+"]")+".";
   }else if(type==="fractions"){
    const r=fractions(p.a,p.b,p.c,p.d),n1=p.a*(r.den/p.b),n2=p.c*(r.den/p.d),max=Math.max(r.den,r.num),s=610/max;
    const bar=(n,y,col)=>{ctx.fillStyle=col;ctx.fillRect(60,y-15,s*n,30);for(let i=0;i<=max;i++){const strong=i%r.den===0;line(60+i*s,y-15,60+i*s,y+15,strong?muted:"#09172b",strong?2:1)}};
    bar(n1,65,blue);bar(n2,155,gold);bar(r.num,245,mint);label(n1+"/"+r.den,60,107,blue);label(n2+"/"+r.den,60,197,gold);label(r.num+"/"+r.den,60,287,mint);
    label("Common unit: 1/"+r.den,60,350);
    result.textContent=p.a+"/"+p.b+" + "+p.c+"/"+p.d+" = "+n1+"/"+r.den+" + "+n2+"/"+r.den+" = "+r.num+"/"+r.den+" = "+r.reducedNum+"/"+r.reducedDen+". Each equal subdivision is 1/"+r.den+".";
   }else if(type==="composition"){
    const r=composition(p.x,p.a,p.b),m=Math.max(2,(2*Math.abs(p.a)+Math.abs(p.b))**2,4*Math.abs(p.a)+Math.abs(p.b)),g=plot(-2,2,-m,m,"x","Output");
    g.graph(x=>composition(x,p.a,p.b).fg,blue);g.graph(x=>composition(x,p.a,p.b).gf,gold);
    dot(g.px(p.x),g.py(r.fg),blue);dot(g.px(p.x),g.py(r.gf),gold);
    result.textContent="At x = "+fmt(p.x)+": f(g(x)) = "+fmt(r.fg)+"; g(f(x)) = "+fmt(r.gf)+". "+(Math.abs(r.fg-r.gf)<1e-8?"Equal at this input (not necessarily everywhere).":"Different outputs at this input.");
   }else if(type==="decay"){
    const r=decay(p.tau,p.t),g=plot(0,20,0,1.05,"t (s)","Q/Q₀");
    g.graph(t=>decay(p.tau,t).remaining,blue);line(g.px(p.t),g.py(0),g.px(p.t),g.py(1.05),mint);dot(g.px(p.t),g.py(r.remaining),mint);
    result.textContent="Remaining = "+(r.remaining*100).toFixed(2)+"%; half-life = "+r.half.toFixed(3)+" s. At t = τ, 36.79% remains.";
   }else if(type==="binomial"){
    const r=binomial(p.n,p.x),m=Math.max(2,(1.6)**p.n,Math.abs(1-.6*p.n)),g=plot(-.6,.6,-m,m,"x","Value");
    g.graph(x=>binomial(p.n,x).exact,blue);g.graph(x=>binomial(p.n,x).linear,gold);g.graph(x=>binomial(p.n,x).second,mint);
    dot(g.px(p.x),g.py(r.exact),blue);dot(g.px(p.x),g.py(r.linear),gold);dot(g.px(p.x),g.py(r.second),mint);
    result.textContent="Exact: "+fmt(r.exact)+"; first order: "+fmt(r.linear)+" (absolute error "+Math.abs(r.exact-r.linear).toFixed(5)+"); second order: "+fmt(r.second)+" (absolute error "+r.error.toFixed(5)+").";
   }else if(type==="quadratic"){
    const r=quadratic(1,p.b,p.c),m=5,g=plot(-5,5,-10,50,"x","y");
    g.graph(x=>x*x+p.b*x+p.c,blue);for(const root of r.roots)if(Math.abs(root)<=m)dot(g.px(root),g.py(0),gold);
    dot(g.px(r.vertex),g.py(r.height),mint);
    result.textContent="Discriminant = "+fmt(r.delta)+"; "+(r.roots.length===0?"no real roots":r.roots.length===1?"one repeated root: "+fmt(r.roots[0]):"two real roots: "+r.roots.map(fmt).join(", "))+". Vertex = ("+fmt(r.vertex)+", "+fmt(r.height)+")."+(r.roots.some(x=>Math.abs(x)>m)?" A root lies beyond the plotted range.":"");
   }else if(type==="circle"){
    const r=circle(p.theta),cx=360,cy=190,s=143,px=cx+s*r.x,py=cy-s*r.y;
    line(cx-s-25,cy,cx+s+25,cy,muted);line(cx,cy-s-25,cx,cy+s+25,muted);ctx.strokeStyle=muted;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,s,0,2*Math.PI);ctx.stroke();
    line(cx,cy,px,cy,gold,5);line(px,cy,px,py,mint,5);line(cx,cy,px,py,blue,4);dot(px,py,blue);
    label("+x",cx+s+30,cy);label("+y",cx+10,cy-s-18);label("cos θ = "+fmt(r.x),30,350,gold);label("sin θ = "+fmt(r.y),405,350,mint);
    result.textContent="θ = "+p.theta+"° = "+fmt(r.r)+" rad; cos θ = "+fmt(r.x)+"; sin θ = "+fmt(r.y)+"; tan θ = "+(r.tan===null?"undefined (cos θ = 0)":fmt(r.tan))+". sin²θ + cos²θ = "+fmt(r.y*r.y+r.x*r.x)+".";
   }else if(type==="wave"){
    const r=wave(p.a,p.f,p.phase,p.t),g=plot(0,2,-3.3,3.3,"t (s)","y");
    g.graph(t=>wave(p.a,p.f,0,t).y,gold);g.graph(t=>wave(p.a,p.f,p.phase,t).y,blue);
    line(g.px(p.t),g.py(-3.3),g.px(p.t),g.py(3.3),mint);dot(g.px(p.t),g.py(r.y),blue);
    result.textContent="y at "+fmt(p.t)+" s = "+fmt(r.y)+"; period = "+fmt(r.period)+" s; ω = "+fmt(r.omega)+" rad/s; time shift = "+fmt(r.shift)+" s (relative to zero phase). Peak-to-peak = "+fmt(2*p.a)+".";
   }else{
    const mid=well(p.n,p.L,p.L/2),maxPsi=Math.sqrt(2/p.L),maxDensity=2/p.L;
    label("ψ",20,115,blue);line(50,110,690,110,muted);
    curve(f=>well(p.n,p.L,p.L*f).psi,blue,50,690,110,75/maxPsi);
    label("|ψ|²",5,210,mint);line(50,340,690,340,muted);
    curve(f=>well(p.n,p.L,p.L*f).density,mint,50,690,340,110/maxDensity);
    for(let k=0;k<=p.n;k++){const x=50+640*k/p.n;dot(x,110,blue);dot(x,340,mint)}
    label("0",50,365);label("L = "+p.L.toFixed(1)+" nm",500,365);
    result.textContent="Eₙ/E₁(reference) = "+mid.energy.toFixed(3)+"; internal nodes = "+(p.n-1)+". Peak probability density: "+maxDensity.toFixed(3)+" nm⁻¹. Vertical scales are normalised for visibility; numerical amplitude changes with width.";
   }
   canvas.setAttribute("aria-label",descriptions[type]+" "+result.textContent);
  }
  el.querySelectorAll("input").forEach(i=>i.addEventListener("input",draw));
  el.querySelector("#model-reset").addEventListener("click",()=>{for(const [id,,,,,v] of controls[type])el.querySelector("#model-"+id).value=v;draw()});draw();
 }
 window.SFS_DEMOS={mount,eigen,modes,well,interval,fractions,composition,decay,binomial,quadratic,circle,wave};
})();
