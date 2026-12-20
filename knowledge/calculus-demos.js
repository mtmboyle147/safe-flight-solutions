/* Stage 5C: original canvas explorations. Pure calculations are exposed for tests.
   Models are illustrative finite windows; all controls work with keyboard/touch. */
(() => {
 const fmt=(n,d=3)=>Number(n.toFixed(d)).toString(),blue="#79b9ff",gold="#ffc16b",mint="#7ce1c4",violet="#c0a3ff",muted="#a7bbd5",bg="#09172b",grid="#25415f";
 const limit=(h,jump,value)=>({left:2-h,right:2+h+jump,leftLimit:2,rightLimit:2+jump,value,kind:jump===0?(value===2?"continuous":"removable"):"jump"});
 const secant=(x,h)=>({a:x*x,b:(x+h)**2,slope:2*x+h,derivative:2*x,error:Math.abs(h)});
 const product=(h)=>({base:4,width:h,height:h/2,right:2*h,top:h,corner:h*h/2,change:3*h+h*h/2,quotient:3+h/2,rate:3});
 const exponential=(k,x)=>{const y=Math.exp(k*x);return {y,rate:k*y,relative:k}};
 const anti=(c,x)=>({y:x*x+c,reference:x*x,rate:2*x});
 const riemann=(b,n)=>{
  const f=t=>t*t/2-2,F=t=>t**3/6-2*t,h=b/n;
  let sum=0;for(let i=0;i<n;i++)sum+=f((i+.5)*h)*h;
  const exact=F(b),distance=b<=2?-exact:exact-2*F(2);
  return {sum,exact,error:Math.abs(exact-sum),distance,h};
 };
 const substitution=b=>({upper:1+b*b,original:Math.log1p(b*b),transformed:Math.log(1+b*b)});
 const parts=b=>{const e=Math.exp(b);return {boundary:b*e,remainder:e-1,integral:(b-1)*e+1}};
 const partial=(b,x)=>({positive:1/((b-1)*(x+1)),negative:-1/((b-1)*(x+b)),original:1/((x+1)*(x+b)),sum:1/((b-1)*(x+1))-1/((b-1)*(x+b))});
 const improper=(p,b)=>({partial:p===1?Math.log(b):Math.expm1((1-p)*Math.log(b))/(1-p),converges:p>1,limit:p>1?1/(p-1):null,tail:p>1?Math.pow(b,1-p)/(p-1):null});
 const definitions={
  "calc-limit":{intro:"The left branch is f(x)=x+2. The right branch is f(x)=x+2+j. Slide the sample distance towards zero; change j to create a jump, and change the assigned value f(0) independently. Open rings mark one-sided limits; the filled point is f(0).",legend:[[blue,"Left branch"],[gold,"Right branch"],[mint,"Assigned point"]],controls:[["h","Distance from zero h",.1,1.5,.1,1],["j","Right branch offset j",0,2,.5,0],["v","Assigned value f(0)",0,5,.5,1]]},
  "calc-secant":{intro:"For f(x)=x², move the base point x and reduce the positive increment h. The secant between x and x+h approaches the tangent; its slope differs from the derivative by h. Horizontal and vertical axes have different scales.",legend:[[blue,"f(x)=x²"],[gold,"Secant"],[mint,"Tangent"]],controls:[["x","Base point x",-2,2,.25,1],["h","Right increment h",.1,1.5,.1,1]]},
  "calc-product":{intro:"A rectangle begins with width 2 and height 2. During an input increment h its width increases by h and its height by h/2. The two strips are first-order area changes; the small corner has area h²/2. Reduce h to see why only the two strips survive in the derivative.",legend:[[blue,"Original area"],[gold,"Width strip"],[mint,"Height strip"],[violet,"Mixed corner"]],controls:[["h","Input increment h",.1,1,.1,.5]]},
  "calc-exp":{intro:"For y=e^(kx), adjust the constant k and the selected x. The tangent represents the absolute rate ky, while k is the relative rate y′/y. A negative k gives decay, k=0 gives a constant, and a positive k gives growth.",legend:[[blue,"Exponential"],[mint,"Tangent"]],controls:[["k","Relative rate k",-1.5,1.5,.25,-.5],["x","Point x",-1.5,1.5,.25,1]]},
  "calc-antiderivative":{intro:"Every F(x)=x²+C has derivative 2x. Shift C and move the comparison point x. The selected curve and the reference curve F₀(x)=x² have parallel tangents at the same x; a vertical shift does not change the rate.",legend:[[blue,"F(x)=x²+C"],[muted,"F₀(x)=x²"],[mint,"Tangents"]],controls:[["c","Constant C",-3,3,.5,2],["x","Selected x",-2,2,.25,1]]},
  "calc-riemann":{intro:"The signed velocity is v(t)=t²/2−2 (m/s, with t in seconds). The coloured midpoint rectangles approximate net displacement; negative area counts below zero. Increase the number of strips or move the upper time bound. Travel distance accumulates |v|, not v.",legend:[[blue,"Velocity"],[mint,"Positive strips"],[gold,"Negative strips"]],controls:[["b","Upper time (s)",1,4,.5,4],["n","Number of strips",2,40,2,4]]},
  "calc-substitution":{intro:"Compare ∫₀ᵇ 2x/(1+x²) dx with ∫₁^(1+b²) du/u. The substitution u=1+x² changes both width and endpoint. Both shaded regions have the same area even though their shapes and axis scales differ.",legend:[[blue,"Original in x"],[mint,"Transformed in u"]],controls:[["b","Original upper bound b",.5,3,.25,2]]},
  "calc-parts":{intro:"For I=∫₀ᵇ xeˣ dx, integration by parts gives I=[xeˣ]₀ᵇ−∫₀ᵇ eˣ dx. The bars use one common numerical scale: the boundary product is exactly the sum of the desired integral and the remainder.",legend:[[blue,"Boundary product"],[mint,"Desired integral"],[gold,"Remainder"]],controls:[["b","Upper limit b",.5,2,.25,1]]},
  "calc-partial-fractions":{intro:"For b>1, 1/[(x+1)(x+b)] equals [1/(b−1)]·[1/(x+1)−1/(x+b)]. Read the two fractions and their sum at a selected x≥0; the dashed sum follows the original curve exactly. Singularities at negative x are outside this model window.",legend:[[blue,"Original"],[gold,"Positive fraction"],[violet,"Negative fraction"],[mint,"Sum (dashed)"]],controls:[["b","Denominator factor b",2,5,.5,3],["x","Selected x",0,4,.25,1]]},
  "calc-improper":{intro:"Integrate x^(−p) from 1 to a finite cutoff B. Increasing B never reaches infinity. Compare the finite area with the analytical infinite limit or divergence; p=1 is the logarithmic threshold. For p>1 the omitted tail is shown numerically, not as a finite plot.",legend:[[blue,"x^(−p)"],[mint,"Finite integral"]],controls:[["p","Decay exponent p",.5,2.5,.25,2],["b","Finite cutoff B",2,40,2,10]]}
 };
 function mount(el,type){
  const def=definitions[type];let W=900,H=500,compact=false;
  el.innerHTML='<div class="kb-demo"><p>'+def.intro+'</p><div class="kb-legend">'+def.legend.map(([col,txt])=>'<span><i aria-hidden="true" style="--legend-colour:'+col+'"></i>'+txt+'</span>').join("")+'</div><canvas width="'+W+'" height="'+H+'" role="img"></canvas><div class="kb-demo-controls">'+def.controls.map(([id,label,min,max,step,v])=>'<label for="model-'+id+'">'+label+' <output id="out-'+id+'">'+v+'</output><input id="model-'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>').join("")+'</div><p id="model-result" role="status"></p><button id="model-reset" type="button">Reset model</button></div>';
  const canvas=el.querySelector("canvas"),ctx=canvas.getContext("2d"),result=el.querySelector("#model-result");
  const values=()=>Object.fromEntries(def.controls.map(([id])=>[id,Number(el.querySelector("#model-"+id).value)]));
  function line(a,b,col,w=2,dash=false){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dash?[12,8]:[]);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();ctx.setLineDash([])}
  function label(msg,p,col=muted,size=24){ctx.fillStyle=col;ctx.font=size+"px system-ui, sans-serif";ctx.fillText(String(msg),...p)}
  function point(p,col,r=7,open=false){ctx.beginPath();ctx.arc(...p,r,0,Math.PI*2);ctx.fillStyle=open?bg:col;ctx.fill();if(open){ctx.strokeStyle=col;ctx.lineWidth=3;ctx.stroke()}}
  function box(x,y,w,h,fill,stroke){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.strokeRect(x,y,w,h)}}
  // Explicit independent scales: calculus diagrams communicate numeric gradients, not geometric angles.
  function graph(xmin,xmax,ymin,ymax,rect=[76,26,W-126,H-100],axisX="x",axisY="y",nx=5,ny=4){
   const [l,t,w,h]=rect,r=l+w,bt=t+h,tx=x=>l+(x-xmin)*w/(xmax-xmin),ty=y=>bt-(y-ymin)*h/(ymax-ymin),to=(x,y)=>[tx(x),ty(y)];
   for(let i=0;i<=nx;i++){const x=xmin+(xmax-xmin)*i/nx,px=tx(x);line([px,t],[px,bt],grid,1);label(fmt(x,2),[px-14,bt+29],muted,22);}
   for(let i=0;i<=ny;i++){const y=ymin+(ymax-ymin)*i/ny,py=ty(y);line([l,py],[r,py],grid,1);label(fmt(y,2),[l-66,py+7],muted,21);}
   const zeroX=tx(Math.max(xmin,Math.min(xmax,0))),zeroY=ty(Math.max(ymin,Math.min(ymax,0)));
   line([l,zeroY],[r,zeroY],muted,1.7);line([zeroX,t],[zeroX,bt],muted,1.7);
   label(axisX,[l+w/2-12,bt+59],muted,24);label(axisY,[l-3,t-5],muted,24);
   const clip=fn=>{ctx.save();ctx.beginPath();ctx.rect(l,t,w,h);ctx.clip();fn();ctx.restore()};
   const curve=(f,col,a=xmin,b=xmax,stroke=4,dash=false)=>clip(()=>{ctx.strokeStyle=col;ctx.lineWidth=stroke;ctx.setLineDash(dash?[10,8]:[]);ctx.beginPath();let drawing=false;for(let i=0;i<=360;i++){const x=a+(b-a)*i/360,y=f(x);if(!Number.isFinite(y)){drawing=false;continue;}const p=to(x,y);if(drawing)ctx.lineTo(...p);else{ctx.moveTo(...p);drawing=true}}ctx.stroke();ctx.setLineDash([])});
   const shade=(f,a,b,col)=>clip(()=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(...to(a,0));for(let i=0;i<=200;i++){const x=a+(b-a)*i/200;ctx.lineTo(...to(x,f(x)))}ctx.lineTo(...to(b,0));ctx.closePath();ctx.fill()});
   return {to,clip,curve,shade};
  }
  function draw(){
   compact=canvas.clientWidth<520;W=compact?560:900;
   H=compact?(type==="calc-substitution"?850:type==="calc-product"?530:440):500;
   if(canvas.width!==W)canvas.width=W;if(canvas.height!==H)canvas.height=H;
   const p=values();for(const id in p)el.querySelector("#out-"+id).value=String(p[id]);
   ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);let text="";
   if(type==="calc-limit"){
    const q=limit(p.h,p.j,p.v),g=graph(-2,2,-1,6,undefined,"x","f(x)",4,7);
    g.curve(x=>x+2,blue,-2,0);g.curve(x=>x+2+p.j,gold,0,2);
    point(g.to(0,2),blue,8,true);if(p.j!==0)point(g.to(0,2+p.j),gold,8,true);
    point(g.to(-p.h,q.left),blue);point(g.to(p.h,q.right),gold);point(g.to(0,p.v),mint,7);
    text="Left sample = "+fmt(q.left)+"; right sample = "+fmt(q.right)+". Left limit = 2; right limit = "+fmt(q.rightLimit)+". f(0) = "+fmt(p.v)+". "+(q.kind==="continuous"?"Continuous at zero.":q.kind==="removable"?"Removable discontinuity: limit = 2.":"Jump discontinuity: no two-sided limit.");
   }else if(type==="calc-secant"){
    const q=secant(p.x,p.h),g=graph(-3,4,-2,16,undefined,"x","f(x)",7,3),t=x=>q.a+q.derivative*(x-p.x),s=x=>q.a+q.slope*(x-p.x);
    g.curve(x=>x*x,blue);g.curve(t,mint);g.curve(s,gold,p.x,p.x+p.h,6);
    point(g.to(p.x,q.a),mint);point(g.to(p.x+p.h,q.b),gold);
    text="Secant slope = "+fmt(q.slope)+"; tangent derivative = "+fmt(q.derivative)+"; absolute slope error = "+fmt(q.error)+". Reducing h approaches the instantaneous rate.";
   }else if(type==="calc-product"){
    const q=product(p.h),scale=110,l=compact?90:130,b=compact?365:425,w=2*scale,h=2*scale,dx=q.width*scale,dy=q.height*scale;
    box(l,b-h,w,h,blue+"50",blue);box(l+w,b-h,dx,h,gold+"75",gold);box(l,b-h-dy,w,dy,mint+"75",mint);box(l+w,b-h-dy,dx,dy,violet+"75",violet);
    label("Original 4",[l+46,b-100],blue,27);label("2",[l+w/2,b+34]);label("2",[l-35,b-h/2]);label("h",[l+w+dx/2-8,b+34]);label("h/2",[l-70,b-h-dy/2+8]);
    if(compact){label("Width strip: "+fmt(q.right),[90,430],gold);label("Height strip: "+fmt(q.top),[90,463],mint);label("Corner: "+fmt(q.corner),[90,496],violet);}else{label("Width strip: "+fmt(q.right),[525,94],gold);label("Height strip: "+fmt(q.top),[525,150],mint);label("Corner: "+fmt(q.corner),[525,206],violet);}
    text="Area change = "+fmt(q.change)+"; finite rate ΔA/h = "+fmt(q.quotient)+"; exact derivative at h = 0 is 3. Mixed corner contribution per h = "+fmt(q.corner/p.h)+".";
   }else if(type==="calc-exp"){
    const q=exponential(p.k,p.x),maximum=Math.max(2,Math.ceil(Math.exp(Math.abs(p.k)*2))),g=graph(-2,2,-maximum*.15,maximum*1.12,undefined,"x","y",4,4);
    g.curve(x=>Math.exp(p.k*x),blue);g.curve(x=>q.y+q.rate*(x-p.x),mint);point(g.to(p.x,q.y),mint);
    text="y = "+fmt(q.y)+"; derivative ky = "+fmt(q.rate)+"; relative rate y′/y = "+fmt(q.relative)+". "+(p.k===0?"Constant function.":p.k<0?"Exponential decay.":"Exponential growth.");
   }else if(type==="calc-antiderivative"){
    const q=anti(p.c,p.x),g=graph(-3,3,-4,12,undefined,"x","F",6,4);
    g.curve(x=>x*x,muted,undefined,undefined,3,true);g.curve(x=>x*x+p.c,blue);
    g.curve(x=>q.reference+q.rate*(x-p.x),mint,p.x-.65,p.x+.65,3,true);g.curve(x=>q.y+q.rate*(x-p.x),mint,p.x-.65,p.x+.65,4);
    point(g.to(p.x,q.reference),muted);point(g.to(p.x,q.y),mint);
    text="F(x) = "+fmt(q.y)+", reference F₀(x) = "+fmt(q.reference)+". Both derivatives = "+fmt(q.rate)+". Changing C changes position, not the rate.";
   }else if(type==="calc-riemann"){
    const q=riemann(p.b,p.n),f=t=>t*t/2-2,g=graph(0,4,-3,7,undefined,"t (s)","v",4,5);
    g.clip(()=>{for(let i=0;i<p.n;i++){const a=i*q.h,b=a+q.h,y=f((a+b)/2),o=g.to(a,0),z=g.to(b,y);box(o[0],Math.min(o[1],z[1]),z[0]-o[0],Math.abs(z[1]-o[1]),(y>=0?mint:gold)+"40",y>=0?mint:gold)}});
    g.curve(f,blue,0,p.b);
    text="Midpoint sum = "+fmt(q.sum)+" m; exact displacement = "+fmt(q.exact)+" m; absolute error = "+fmt(q.error)+" m. Distance travelled = "+fmt(q.distance)+" m.";
   }else if(type==="calc-substitution"){
    const q=substitution(p.b),f=x=>2*x/(1+x*x),g1=graph(0,3,0,1.2,compact?[73,62,450,295]:[62,62,325,340],"x","f(x)",3,3),g2=graph(1,10,0,1.2,compact?[73,465,450,295]:[535,62,305,340],"u","1/u",3,3);
    label("Original variable",compact?[73,30]:[62,30],blue,25);label("Transformed variable",compact?[73,433]:[535,30],mint,25);
    g1.shade(f,0,p.b,blue+"55");g1.curve(f,blue,0,p.b);g2.shade(u=>1/u,1,q.upper,mint+"55");g2.curve(u=>1/u,mint,1,q.upper);
    text="x bounds: 0 to "+fmt(p.b)+"; u bounds: 1 to "+fmt(q.upper)+". Original area = "+fmt(q.original)+"; transformed area = "+fmt(q.transformed)+". Equal by change of variable.";
   }else if(type==="calc-parts"){
    const q=parts(p.b),l=64,width=W-128,max=q.boundary,scale=width/max;
    label("Boundary product",[l,66],blue,27);box(l,84,width,76,blue+"80",blue);label(fmt(q.boundary),[l+14,134],"#fff",28);
    label("Integral + remainder",[l,222],muted,27);box(l,240,q.integral*scale,76,mint+"85",mint);box(l+q.integral*scale,240,q.remainder*scale,76,gold+"85",gold);
    label(fmt(q.integral),[l+12,290],"#fff",24);label(fmt(q.remainder),[l+q.integral*scale+12,290],"#fff",24);
    line([l,375],[l+width,375],muted);for(let i=0;i<=4;i++){const x=l+width*i/4;line([x,375],[x,390],muted);label(fmt(max*i/4),[x-12,418],muted,23);}
    text="Boundary term = "+fmt(q.boundary)+"; remainder = "+fmt(q.remainder)+"; integral = "+fmt(q.integral)+". Boundary − remainder = integral.";
   }else if(type==="calc-partial-fractions"){
    const q=partial(p.b,p.x),g=graph(0,4,-.6,1.1,undefined,"x","f(x)",4,4),f=x=>partial(p.b,x);
    g.curve(x=>f(x).positive,gold);g.curve(x=>f(x).negative,violet);g.curve(x=>f(x).original,blue,0,4,6);g.curve(x=>f(x).sum,mint,0,4,3,true);
    point(g.to(p.x,q.positive),gold);point(g.to(p.x,q.negative),violet);point(g.to(p.x,q.original),mint);
    text="Positive term = "+fmt(q.positive,6)+"; negative term = "+fmt(q.negative,6)+"; sum = "+fmt(q.sum,6)+"; original = "+fmt(q.original,6)+".";
   }else if(type==="calc-improper"){
    const q=improper(p.p,p.b),g=graph(1,p.b,0,1.1,undefined,"x","f(x)",4,4),f=x=>x**(-p.p);
    g.shade(f,1,p.b,mint+"50");g.curve(f,blue);
    text="Finite approximation (1 to "+fmt(p.b)+") = "+fmt(q.partial)+". "+(q.converges?"Converges: infinite integral = "+fmt(q.limit)+"; omitted tail = "+fmt(q.tail)+".":"Diverges: "+(p.p===1?"logarithmic growth.":"power-law growth."));
   }
   result.textContent=text;canvas.setAttribute("aria-label",def.intro+" "+text);
  }
  el.querySelectorAll("input").forEach(i=>i.addEventListener("input",draw));
  el.querySelector("#model-reset").addEventListener("click",()=>{for(const [id,,,,,v] of def.controls)el.querySelector("#model-"+id).value=v;draw()});draw();
  if(typeof ResizeObserver==="function"){const observer=new ResizeObserver(()=>{if(!canvas.isConnected){observer.disconnect();return;}if((canvas.clientWidth<520)!==compact)draw();});observer.observe(canvas);}
 }
 const base=window.SFS_DEMOS;
 window.SFS_DEMOS={...base,mount:(el,type)=>Object.hasOwn(definitions,type)?mount(el,type):base.mount(el,type),calculus:{limit,secant,product,exponential,anti,riemann,substitution,parts,partial,improper,types:Object.keys(definitions)}};
})();
