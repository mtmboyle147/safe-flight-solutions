/* Stage 5D: illustrative calculus models, with testable numerical functions. */
(()=>{
 const fmt=(n,d=3)=>Number(n.toFixed(d)).toString(),pi=Math.PI,blue="#79b9ff",gold="#ffc16b",mint="#7ce1c4",violet="#c0a3ff",muted="#a7bbd5",bg="#09172b",grid="#25415f";
 const implicit=(a,b,theta)=>{const t=theta*pi/180,c=Math.cos(t),s=Math.sin(t);return {x:a*c,y:b*s,dx:-a*s,dy:b*c,nx:c/a,ny:s/b,slope:Math.abs(s)<1e-10?null:-b*c/(a*s)}};
 const parametric=t=>({x:t*t,y:t**3-t,dx:2*t,dy:3*t*t-1,slope:t===0?null:(3*t*t-1)/(2*t),speed:Math.hypot(2*t,3*t*t-1)});
 const rates=(h,k,Q)=>({area:pi*k*k*h*h,dh:Q/(pi*k*k*h*h),r:k*h,V:pi*k*k*h**3/3});
 const uncertainty=(r,h)=>({bound:2*r+h,upper:100*((1+r/100)**2*(1+h/100)-1),lower:100*(1-(1-r/100)**2*(1-h/100)),rss:Math.hypot(2*r,h)});
 const linear=(a,h)=>({exact:Math.sqrt(a+h),approx:Math.sqrt(a)+h/(2*Math.sqrt(a)),error:Math.sqrt(a)+h/(2*Math.sqrt(a))-Math.sqrt(a+h)});
 const curve=p=>({stationary:p>0?[-Math.sqrt(p),Math.sqrt(p)]:p===0?[0]:[],kind:p>0?"two":p===0?"stationary inflection":"none"});
 const optimum=(q,r)=>{const V=2*pi*q,h=V/(pi*r*r),S=2*pi*r*r+2*V/r,ideal=Math.cbrt(q),min=6*pi*ideal*ideal;return {V,h,S,ideal,min,excess:100*(S/min-1)}};
 const area=b=>{const F=x=>x*x/2+2*x-x**3/3,signed=F(b)-F(-1);return {signed,geometric:b<=2?signed:9-signed}};
 const volume=(axis,L,k,slice)=>{const height=axis?k*L:L,z=height*slice,R=axis?L:k*z,r=axis?z/k:0;return {height,z,R,r,area:pi*(R*R-r*r),V:(axis?2*k:k*k)*pi*L**3/3}};
 const length=(b,n)=>{let sum=0;for(let i=0;i<n;i++){const x=i*b/n,u=(i+1)*b/n;sum+=Math.hypot(u-x,(u*u-x*x)/2)}const exact=(b*Math.sqrt(1+b*b)+Math.asinh(b))/2;return {exact,sum,error:exact-sum}};
 const definitions={
 "app-implicit":{intro:"Move around the ellipse x²/a²+y²/b²=1. The tangent follows the curve; the gradient points across the curve at right angles to it. A vertical tangent is a valid direction even when dy/dx is undefined.",legend:[[blue,"Ellipse"],[mint,"Tangent"],[gold,"Gradient"]],controls:[["a","Horizontal semi-axis a",1,4,.5,3],["b","Vertical semi-axis b",1,4,.5,2],["theta","Parameter angle (°)",0,360,15,45]]},
 "app-parametric":{intro:"For x=t² and y=t³−t, move the parameter through the self-intersection. The arrow shows the direction of increasing t. The same point (1,0) has two different tangents at t=−1 and t=1.",legend:[[blue,"Parametric curve"],[mint,"Tangent direction"],[gold,"Crossing"]],controls:[["t","Parameter t",-1.5,1.5,.25,1]]},
 "app-rates":{intro:"An ideal cone has radius r=kh at water depth h. Its local free-surface area controls how fast the water level changes. Positive Q fills, negative Q drains; the model describes an instantaneous rate, not a time simulation.",legend:[[blue,"Water"],[muted,"Tank boundary"],[mint,"Free surface"]],controls:[["h","Depth h (m)",.5,3,.25,2],["k","Radius/depth ratio k",.25,1,.25,.5],["Q","Net flow Q (m³/s)",-1,1,.25,.5]]},
 "app-uncertainty":{intro:"For V=πr²h, adjust the input percentage changes. Compare the exact extremal losses and gains with the first-order worst-case bound. RSS instead combines independent uncorrelated standard uncertainties; it is not a guaranteed bound.",legend:[[blue,"Exact upper gain"],[gold,"Exact lower loss"],[mint,"Linear worst-case"],[violet,"RSS"]],controls:[["r","Radius variation (%)",0,10,1,2],["h","Height variation (%)",0,10,1,1]]},
 "app-linear":{intro:"Compare √(a+h) with its tangent approximation √a+h/(2√a). Move the base point or the increment; the segment connecting exact and approximate values is the approximation error.",legend:[[blue,"Square root"],[mint,"Linear approximation"],[gold,"Error"]],controls:[["a","Expansion point a",1,4,.5,4],["h","Input increment h",-.75,1.5,.25,1]]},
 "app-curve":{intro:"The family f(x)=x³−3px changes its stationary points as p passes through zero. The origin remains an inflection point. At p=0, it becomes a stationary inflection, not an extremum.",legend:[[blue,"Curve"],[gold,"Local maximum/minimum"],[mint,"Inflection"]],controls:[["p","Shape parameter p",-1,2,.25,1]]},
 "app-optimum":{intro:"A closed cylinder with prescribed volume V=2πq can trade height for radius. The curve shows total surface area; the minimum occurs when h=2r. This is a material-area optimum only under the idealised assumptions.",legend:[[blue,"Surface area"],[gold,"Selected radius"],[mint,"True minimum"]],controls:[["q","Volume factor q",.5,2,.25,1],["r","Selected radius r",.5,2,.25,1.5]]},
 "app-area":{intro:"Integrate the difference between y=x+2 and y=x² from x=−1 to x=b. Beyond the second crossing at x=2, the signed integral decreases even though the total geometric area continues to grow.",legend:[[blue,"Line"],[violet,"Parabola"],[mint,"Positive difference"],[gold,"Negative difference"]],controls:[["b","Right bound b",-1,3,.25,2]]},
 "app-volume":{intro:"Rotate the triangular region 0≤y≤kx, 0≤x≤L about either axis. About x it creates a cone; about y it creates a cylinder with a conical void. The highlighted cross-section is a disc or washer. View elevation only changes the schematic projection.",legend:[[blue,"Outer surface"],[gold,"Inner void (dashed)"],[mint,"Cross-section"]],controls:[["axis","Rotation axis (0 = x, 1 = y)",0,1,1,0],["L","Triangle length L",1,3,.5,2],["k","Slope k",.5,1.5,.25,1],["slice","Axial slice fraction",.1,.9,.1,.5],["view","View elevation (°)",15,60,15,30]]},
 "app-length":{intro:"Approximate the length of y=x²/2 from x=0 to x=b with straight chords. Increasing the number of segments resolves the curvature more closely; the limiting integral gives the exact length.",legend:[[blue,"Curve"],[gold,"Polygonal approximation"]],controls:[["b","Upper bound b",.5,3,.25,2],["n","Number of chords",2,40,2,4]]}
 };
 function mount(el,type){
 const def=definitions[type];let W=900,H=500;
 el.innerHTML='<div class="kb-demo"><p>'+def.intro+'</p><div class="kb-legend">'+def.legend.map(([c,t])=>'<span><i aria-hidden="true" style="--legend-colour:'+c+'"></i>'+t+'</span>').join("")+'</div><canvas width="'+W+'" height="'+H+'" role="img"></canvas><div class="kb-demo-controls">'+def.controls.map(([id,label,min,max,step,v])=>'<label for="model-'+id+'">'+label+' <output id="out-'+id+'">'+v+'</output><input id="model-'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>').join("")+'</div><p id="model-result" role="status"></p><button id="model-reset" type="button">Reset model</button></div>';
 const canvas=el.querySelector("canvas"),ctx=canvas.getContext("2d"),result=el.querySelector("#model-result"),values=()=>Object.fromEntries(def.controls.map(([id])=>[id,Number(el.querySelector("#model-"+id).value)]));
 function path(points,col,w=3,dashed=false,fill=null){ctx.beginPath();for(let i=0;i<points.length;i++){if(i)ctx.lineTo(...points[i]);else ctx.moveTo(...points[i])}if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash(dashed?[9,7]:[]);ctx.stroke();ctx.setLineDash([])}
 function line(a,b,col,w=2,dashed=false){path([a,b],col,w,dashed)}
 function label(s,p,col=muted,size=23){ctx.font=size+"px system-ui, sans-serif";ctx.fillStyle=col;ctx.fillText(String(s),...p)}
 function dot(p,col,r=6){ctx.beginPath();ctx.arc(...p,r,0,2*pi);ctx.fillStyle=col;ctx.fill()}
 function samples(f,a,b,n=240){return Array.from({length:n+1},(_,i)=>f(a+(b-a)*i/n))}
 function arrow(a,b,col){line(a,b,col,4);const t=Math.atan2(b[1]-a[1],b[0]-a[0]);line(b,[b[0]-14*Math.cos(t-.45),b[1]-14*Math.sin(t-.45)],col,3);line(b,[b[0]-14*Math.cos(t+.45),b[1]-14*Math.sin(t+.45)],col,3)}
 function graph(xmin,xmax,ymin,ymax,ax="x",ay="y",equal=false){
 let l=72,t=35,r=W-35,bt=H-75;if(equal){const s=Math.min((r-l)/(xmax-xmin),(bt-t)/(ymax-ymin)),w=s*(xmax-xmin),h=s*(ymax-ymin);l+=(r-l-w)/2;r=l+w;t+=(bt-t-h)/2;bt=t+h}
 const X=x=>l+(x-xmin)*(r-l)/(xmax-xmin),Y=y=>bt-(y-ymin)*(bt-t)/(ymax-ymin),to=(x,y)=>[X(x),Y(y)];
 for(let i=0;i<=4;i++){const x=xmin+(xmax-xmin)*i/4,y=ymin+(ymax-ymin)*i/4;line([X(x),t],[X(x),bt],grid,1);line([l,Y(y)],[r,Y(y)],grid,1);label(fmt(x,2),[X(x)-15,bt+27]);label(fmt(y,1),[l-66,Y(y)+6])}
 if(xmin<=0&&xmax>=0)line([X(0),t],[X(0),bt],muted,1.5);if(ymin<=0&&ymax>=0)line([l,Y(0)],[r,Y(0)],muted,1.5);label(ax,[(l+r)/2-15,bt+60]);label(ay,[l,t-8]);
 const clip=fn=>{ctx.save();ctx.beginPath();ctx.rect(l,t,r-l,bt-t);ctx.clip();fn();ctx.restore()};
 const draw=(f,c,a=xmin,b=xmax,w=4)=>clip(()=>path(samples(x=>to(x,f(x)),a,b),c,w));
 return {to,clip,draw};
 }
 function draw(){
 W=canvas.clientWidth<520?560:900;H=canvas.clientWidth<520?440:500;if(canvas.width!==W)canvas.width=W;if(canvas.height!==H)canvas.height=H;
 const p=values();for(const id in p)el.querySelector("#out-"+id).value=String(p[id]);ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);let txt="";
 if(type==="app-implicit"){
 const q=implicit(p.a,p.b,p.theta),g=graph(-5,5,-5,5,"x","y",true);g.clip(()=>{path(samples(t=>g.to(p.a*Math.cos(t),p.b*Math.sin(t)),0,2*pi),blue,4);const n=Math.hypot(q.nx,q.ny),d=Math.hypot(q.dx,q.dy);line(g.to(q.x-1.6*q.dx/d,q.y-1.6*q.dy/d),g.to(q.x+1.6*q.dx/d,q.y+1.6*q.dy/d),mint,4);arrow(g.to(q.x,q.y),g.to(q.x+1.2*q.nx/n,q.y+1.2*q.ny/n),gold);dot(g.to(q.x,q.y),mint)});
 txt="Point = ("+fmt(q.x)+", "+fmt(q.y)+"). "+(q.slope===null?"Vertical tangent; dy/dx is undefined.":"Slope dy/dx = "+fmt(q.slope)+".")+" Tangent and gradient are perpendicular.";
 }else if(type==="app-parametric"){
 const q=parametric(p.t),g=graph(-.5,2.5,-2,2,"x","y");g.clip(()=>{path(samples(t=>{const a=parametric(t);return g.to(a.x,a.y)},-1.5,1.5),blue,4);dot(g.to(1,0),gold);arrow(g.to(q.x,q.y),g.to(q.x+.52*q.dx/q.speed,q.y+.52*q.dy/q.speed),mint);dot(g.to(q.x,q.y),mint)});
 txt="(x,y) = ("+fmt(q.x)+", "+fmt(q.y)+"); derivative vector = ("+fmt(q.dx)+", "+fmt(q.dy)+"). "+(q.slope===null?"Vertical tangent.":"Slope dy/dx = "+fmt(q.slope)+".")+" Speed per parameter unit = "+fmt(q.speed)+".";
 }else if(type==="app-rates"){
 const q=rates(p.h,p.k,p.Q),base=[W/2,H-55],s=Math.min((W-100)/(6*p.k), (H-125)/3),P=(x,y)=>[base[0]+x*s,base[1]-y*s];
 path([P(-3*p.k,3),P(0,0),P(3*p.k,3)],muted,4);path([P(-q.r,p.h),P(0,0),P(q.r,p.h)],blue,3,false,"#3169a580");line(P(-q.r,p.h),P(q.r,p.h),mint,5);if(p.Q!==0)arrow([W/2,36+(p.Q<0?45:0)],[W/2,36+(p.Q>0?45:0)],gold);label("Q = "+fmt(p.Q)+" m³/s",[20,30]);label("h = "+fmt(p.h)+" m",[20,H-15]);
 txt="Free-surface area = "+fmt(q.area)+" m²; volume = "+fmt(q.V)+" m³; dh/dt = "+fmt(q.dh)+" m/s. "+(p.Q>0?"Rising.":p.Q<0?"Falling.":"Stationary.")+" A smaller surface area gives a larger level rate for the same flow.";
 }else if(type==="app-uncertainty"){
 const q=uncertainty(p.r,p.h),rows=[["Exact upper gain",q.upper,blue],["Exact lower loss",q.lower,gold],["Linear bound",q.bound,mint],["RSS",q.rss,violet]],max=Math.max(q.upper,q.lower,q.bound,q.rss,1),width=W-64;
 rows.forEach(([name,v,col],i)=>{const y=30+i*(H-38)/4;label(name+"  "+fmt(v)+"%",[26,y],col);ctx.fillStyle=grid;ctx.fillRect(26,y+12,width,26);ctx.fillStyle=col;ctx.fillRect(26,y+12,width*v/max,26)});
 txt="First-order worst-case ±"+fmt(q.bound)+"%; exact gain +"+fmt(q.upper,4)+"%, exact loss −"+fmt(q.lower,4)+"%; RSS = "+fmt(q.rss)+"% only for independent uncorrelated standard uncertainties.";
 }else if(type==="app-linear"){
 const q=linear(p.a,p.h),g=graph(0,6,0,3,"x","y");g.draw(Math.sqrt,blue);g.draw(x=>Math.sqrt(p.a)+(x-p.a)/(2*Math.sqrt(p.a)),mint);const x=p.a+p.h;line(g.to(x,q.exact),g.to(x,q.approx),gold,6);dot(g.to(p.a,Math.sqrt(p.a)),mint);dot(g.to(x,q.exact),blue);dot(g.to(x,q.approx),gold,4);
 txt="Exact = "+fmt(q.exact,5)+"; approximation = "+fmt(q.approx,5)+"; approximation − exact = "+fmt(q.error,5)+".";
 }else if(type==="app-curve"){
 const q=curve(p.p),g=graph(-3,3,-24,24,"x","f(x)"),f=x=>x**3-3*p.p*x;g.draw(f,blue);dot(g.to(0,0),mint);if(q.kind==="two"){q.stationary.forEach(x=>dot(g.to(x,f(x)),gold,8));txt="Local maximum at x = "+fmt(q.stationary[0])+"; local minimum at x = "+fmt(q.stationary[1])+". Inflection at x = 0."}else txt=q.kind==="none"?"No stationary points; non-stationary inflection at x = 0.":"Stationary inflection at x = 0; no local maximum or minimum.";
 }else if(type==="app-optimum"){
 const q=optimum(p.q,p.r),g=graph(.5,2.5,0,Math.max(70,2*pi*.25+2*q.V/.5+5),"r","S");g.draw(r=>optimum(p.q,r).S,blue);dot(g.to(p.r,q.S),gold,8);dot(g.to(q.ideal,q.min),mint,8);txt="Height = "+fmt(q.h)+"; area = "+fmt(q.S)+"; optimal radius = "+fmt(q.ideal)+"; minimum area = "+fmt(q.min)+"; excess area = "+fmt(q.excess)+"%.";
 }else if(type==="app-area"){
 const q=area(p.b),g=graph(-1,3,-1,10,"x","y"),f=x=>x+2,h=x=>x*x;
 function region(a,b,c){if(b>a)g.clip(()=>path([...samples(x=>g.to(x,f(x)),a,b),...samples(x=>g.to(x,h(x)),b,a)],c,1,false,c+"55"))}
 region(-1,Math.min(p.b,2),mint);region(2,p.b,gold);g.draw(f,blue);g.draw(h,violet);dot(g.to(-1,1),muted);dot(g.to(2,4),muted);txt="Signed integral = "+fmt(q.signed)+"; geometric area = "+fmt(q.geometric)+". Beyond x = 2, the signed contribution is negative.";
 }else if(type==="app-volume"){
 const q=volume(p.axis,p.L,p.k,p.slice),R=p.axis?p.L:p.k*p.L,a=p.view*pi/180,s=Math.min((W-80)/(2*R),(H-100)/(q.height*Math.cos(a)+2*R*Math.sin(a))),center=[W/2,H/2],project=(r,t,z)=>[center[0]+s*r*Math.cos(t),center[1]-s*((z-q.height/2)*Math.cos(a)+r*Math.sin(t)*Math.sin(a))],ring=(r,z,col,w=2,dash=false)=>path(samples(t=>project(r,t,z),0,2*pi,100),col,w,dash);
 const outer=z=>p.axis?R:p.k*z,inner=z=>z/p.k;
 for(let i=0;i<=10;i++){let z=q.height*i/10;ring(outer(z),z,blue,1.4);if(p.axis)ring(inner(z),z,gold,1,true)}
 for(let i=0;i<12;i++){const t=2*pi*i/12;line(project(outer(0),t,0),project(R,t,q.height),blue,2);if(p.axis)line(project(0,t,0),project(R,t,q.height),gold,1.5,true)}
 ring(q.R,q.z,mint,5);if(p.axis)ring(q.r,q.z,mint,4);label(p.axis?"Rotation about y":"Rotation about x",[20,30]);label("Axial slice z = "+fmt(q.z),[20,H-20]);
 txt=(p.axis?"y-axis: cylinder with conical void":"x-axis: cone")+"; volume = "+fmt(q.V)+"; slice area = "+fmt(q.area)+" (outer radius "+fmt(q.R)+", inner radius "+fmt(q.r)+").";
 }else if(type==="app-length"){
 const q=length(p.b,p.n),g=graph(0,3,0,5,"x","y"),f=x=>x*x/2;g.draw(f,blue,0,p.b);const pts=Array.from({length:p.n+1},(_,i)=>{const x=p.b*i/p.n;return g.to(x,f(x))});path(pts,gold,3);pts.forEach(v=>dot(v,gold,3));txt="Exact arc length = "+fmt(q.exact,5)+"; chord sum = "+fmt(q.sum,5)+"; missing length = "+fmt(q.error,5)+".";
 }
 result.textContent=txt;canvas.setAttribute("aria-label",def.intro+" "+txt);
 }
 def.controls.forEach(([id])=>el.querySelector("#model-"+id).addEventListener("input",draw));el.querySelector("#model-reset").addEventListener("click",()=>{def.controls.forEach(([id,,,,,v])=>el.querySelector("#model-"+id).value=v);draw()});
 draw();if(typeof ResizeObserver!=="undefined"){const observer=new ResizeObserver(()=>{if(canvas.isConnected)draw();else observer.disconnect()});observer.observe(canvas)}
 }
 const base=window.SFS_DEMOS;window.SFS_DEMOS={...base,mount:(el,type)=>Object.hasOwn(definitions,type)?mount(el,type):base.mount(el,type),applications:{types:Object.keys(definitions),implicit,parametric,rates,uncertainty,linear,curve,optimum,area,volume,length}};
})();
