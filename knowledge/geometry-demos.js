/* Dependency-free geometry models. The 3D illustrations use an orthographic
   projection, not a perspective distortion; yaw and elevation affect only view.
   Pure mathematical calculations are exported for acceptance/unit tests. */
(() => {
 const rad=x=>x*Math.PI/180,EPS=1e-9,fmt=n=>Number(n.toFixed(3)).toString(),vec=x=>"("+x.map(fmt).join(", ")+")";
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>Math.hypot(...a);
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const lines=(m,b,n,c)=>Math.abs(m-n)<EPS?{kind:Math.abs(b-c)<EPS?"coincident":"parallel"}:{kind:"intersecting",point:[(c-b)/(m-n),m*(c-b)/(m-n)+b]};
 const polar=(r,theta,h)=>{const a=rad(theta),p=[r*Math.cos(a),r*Math.sin(a)],q=r*r-h*h;return {p,kind:q>EPS?"secant":q>=-EPS?"tangent":"disjoint",points:q>EPS?[[-Math.sqrt(q),h],[Math.sqrt(q),h]]:q>=-EPS?[[0,h]]:[]}};
 const conic=(e,d)=>({kind:Math.abs(e-1)<EPS?"parabola":e<1?"ellipse":"hyperbola",vertex:e*d/(1+e),other:Math.abs(e-1)<EPS?null:e*d/(e-1),y2:x=>e*e*(x-d)**2-x*x});
 const passive=(a,theta)=>{const t=rad(theta),c=Math.cos(t),s=Math.sin(t);return [a[0]*c+a[1]*s,-a[0]*s+a[1]*c]};
 const project=(a,b)=>{const l=norm(b);if(l<EPS)return null;const scalar=dot(a,b)/l,projection=mul(b,scalar/l);return {scalar,projection,residual:sub(a,projection),dot:dot(a,b)}};
 function spatial(p,d,q,u){
  const n=cross(d,u),delta=sub(q,p),nl=norm(n);
  if(norm(d)<EPS||norm(u)<EPS)return {kind:"invalid"};
  if(nl<EPS){const dist=norm(cross(delta,d))/norm(d);return {kind:dist<EPS?"coincident":"parallel",distance:dist}};
  const dist=Math.abs(dot(delta,n))/nl;
  // t and s minimise |p+td-q-su|; the common-normal equation supplies t.
  const t=dot(cross(delta,u),n)/(nl*nl),s=dot(cross(delta,d),n)/(nl*nl),a=add(p,mul(d,t)),b=add(q,mul(u,s));
  return {kind:dist<EPS?"intersecting":"skew",distance:dist,t,s,a,b};
 }
 function plane(p,d,n,c){
  if(norm(n)<EPS||norm(d)<EPS)return {kind:"invalid"};
  const numerator=c-dot(n,p),den=dot(n,d);
  if(Math.abs(den)<EPS)return {kind:Math.abs(numerator)<EPS?"contained":"parallel",distance:Math.abs(numerator)/norm(n)};
  const t=numerator/den;return {kind:"intersecting",t,point:add(p,mul(d,t)),distance:0};
 }
 const blue="#79b9ff",gold="#ffc16b",mint="#7ce1c4",muted="#a7bbd5",bg="#09172b",grid="#25415f";
 const definitions={
  "geom-lines":{intro:"Move the slopes and intercepts of two nonvertical lines. Their equations describe whole loci; only a point satisfying both belongs to the intersection. Try matching their slopes and then their intercepts. The equal-scale axes preserve angles.",legend:[[blue,"Line 1"],[gold,"Line 2"],[mint,"Intersection"]],controls:[["m","Line 1 slope",-2,2,.25,1],["b","Line 1 intercept",-3,3,.5,1],["n","Line 2 slope",-2,2,.25,-1],["c","Line 2 intercept",-3,3,.5,1]]},
  "geom-polar":{intro:"Change the circle radius, polar angle and height of a horizontal line. The selected point is on the circumference; the line may cut a chord, touch at one point or miss the circle.",legend:[[blue,"Circle and polar radius"],[gold,"Horizontal line"],[mint,"Intersection points"]],controls:[["r","Radius",1,4,.5,3],["theta","Angle (degrees)",0,360,15,45],["h","Line height",-5,5,.5,2]]},
  "geom-conic":{intro:"A focus at the origin and a fixed directrix x = 3 define points whose focus distance is e times their directrix distance. Change eccentricity and explore the transition from a closed ellipse to a parabola and a two-branch hyperbola. The plot is a finite window, not the entire locus.",legend:[[blue,"Conic"],[gold,"Directrix"],[mint,"Focus and vertices"]],controls:[["e","Eccentricity e",.2,1.8,.1,.6]]},
  "geom-add":{intro:"Set the Cartesian components of a and b. The dashed arrows show head-to-tail addition. Rotate the coordinate axes while holding the physical arrows fixed; the resultant stays the same length but its coordinates change.",legend:[[blue,"Vector a"],[gold,"Vector b"],[mint,"Resultant a+b"],[muted,"Rotated axes"]],controls:[["ax","a − x component",-3,3,.5,2],["ay","a − y component",-3,3,.5,1],["bx","b − x component",-3,3,.5,1],["by","b − y component",-3,3,.5,2],["theta","Axes rotation (degrees)",-180,180,15,0]]},
  "geom-dot":{intro:"Vector a is fixed along positive x. Change the length and direction of b; the projection of b onto a is a signed component. A perpendicular residual connects the projected point to b. See why the dot product changes sign as the angle passes 90°.",legend:[[blue,"a"],[gold,"b"],[mint,"Projection of b onto a"]],controls:[["length","Magnitude of b",1,4,.5,3],["theta","Angle (degrees)",0,180,15,60]]},
  "geom-cross":{intro:"Change the lengths and included angle of vectors a and b in the xy-plane. Their cross product is perpendicular to the shaded parallelogram. The green arrow indicates its signed normal direction (not area to the same length scale). Rotate the viewing angles; computed coordinates and area do not change.",legend:[[blue,"a"],[gold,"b"],[mint,"Cross-product direction"]],controls:[["a","Magnitude of a",1,3,.5,2],["b","Magnitude of b",1,3,.5,2],["theta","Angle (degrees)",-180,180,15,90],["yaw","View azimuth (degrees)",0,360,15,45],["pitch","View elevation (degrees)",15,75,15,30]]},
  "geom-spatial":{intro:"Line A follows the x-axis. Line B passes through (0, y₀, z₀) and has an xy-plane direction specified by its angle. Change the offsets and angle to produce intersecting, skew, parallel or coincident lines. Rotate the camera to see apparent versus actual crossings. Only a finite section of each infinite line is drawn.",legend:[[blue,"Line A"],[gold,"Line B"],[mint,"Closest segment / common point"]],controls:[["y","Line B y offset",-2,2,.5,1],["z","Line B z offset",-2,2,.5,1],["theta","Line B angle (degrees)",0,180,15,90],["yaw","View azimuth (degrees)",0,360,15,45],["pitch","View elevation (degrees)",15,75,15,30]]},
  "geom-plane":{intro:"The blue plane obeys z = h + sx, with normal (−s,0,1). The gold line passes through (0,0,z₀) in direction (1,0,k). Vary slopes and offsets to find a unique intersection, a disjoint parallel line, or a line contained in the plane. The patch and line segments are schematic finite windows of infinite objects.",legend:[[blue,"Plane and normal"],[gold,"Line"],[mint,"Intersection"]],controls:[["h","Plane height h",-2,2,.5,0],["s","Plane x slope s",-1,1,.25,.5],["z","Line starting height z₀",-2,2,.5,1],["k","Line x slope k",-1,1,.25,-.5],["yaw","View azimuth (degrees)",0,360,15,45],["pitch","View elevation (degrees)",15,75,15,30]]}
 };
 function mount(el,type){
  const def=definitions[type];if(!el||!def)return;
  el.innerHTML='<div class="kb-demo"><p>'+def.intro+'</p><div class="kb-legend">'+def.legend.map(([colour,text])=>'<span><i aria-hidden="true" style="--legend-colour:'+colour+'"></i>'+text+'</span>').join("")+'</div><canvas width="720" height="420" role="img"></canvas><div class="kb-demo-controls">'+def.controls.map(([id,label,min,max,step,v])=>'<label for="model-'+id+'">'+label+' <output id="out-'+id+'">'+v+'</output><input id="model-'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>').join("")+'</div><p id="model-result" role="status"></p><button id="model-reset" type="button">Reset model</button></div>';
  const canvas=el.querySelector("canvas"),ctx=canvas.getContext("2d"),result=el.querySelector("#model-result");
  const values=()=>Object.fromEntries(def.controls.map(([id])=>[id,Number(el.querySelector("#model-"+id).value)]));
  const X=720,Y=420;
  const line=(a,b,col,width=2,dashed=false)=>{ctx.beginPath();ctx.strokeStyle=col;ctx.lineWidth=width;ctx.setLineDash(dashed?[9,7]:[]);ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();ctx.setLineDash([])};
  const label=(txt,pt,col=muted)=>{ctx.fillStyle=col;ctx.font=(canvas.clientWidth<450?"28":"19")+"px system-ui";ctx.fillText(txt,pt[0],pt[1])};
  const mark=(a,c,r=5)=>{ctx.beginPath();ctx.fillStyle=c;ctx.arc(...a,r,0,Math.PI*2);ctx.fill()};
  const arrow=(a,b,c,width=3,dashed=false)=>{line(a,b,c,width,dashed);const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<1){mark(b,c,4);return}const v=[dx/l,dy/l],n=[-v[1],v[0]],h=Math.min(13,l*.5),w=h*.48;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(...b);ctx.lineTo(b[0]-h*v[0]+w*n[0],b[1]-h*v[1]+w*n[1]);ctx.lineTo(b[0]-h*v[0]-w*n[0],b[1]-h*v[1]-w*n[1]);ctx.closePath();ctx.fill()};
  const polygon=(points,fill,stroke)=>{ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(p=>ctx.lineTo(...p));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke()};
  const plot=(extent=5)=>{
   const s=32*5/extent,cx=360,cy=207,left=42,right=678,top=24,bottom=390,to=p=>[cx+s*p[0],cy-s*p[1]],xmin=(left-cx)/s,xmax=(right-cx)/s,ymin=(cy-bottom)/s,ymax=(cy-top)/s;
   const step=extent<=5?1:2;
   for(let x=Math.ceil(xmin/step)*step;x<=xmax;x+=step){const px=to([x,0])[0];line([px,top],[px,bottom],grid,1);if(x!==0&&x%2===0)label(String(x),[px-8,cy+22]);}
   for(let y=Math.ceil(ymin/step)*step;y<=ymax;y+=step){const py=to([0,y])[1];line([left,py],[right,py],grid,1);if(y!==0&&y%2===0)label(String(y),[cx+8,py-5]);}
   line([left,cy],[right,cy],muted);line([cx,top],[cx,bottom],muted);label("x",[right+8,cy+6]);label("y",[cx+8,top]);label("0",[cx+8,cy+22]);
   const inside=q=>q[0]>=xmin&&q[0]<=xmax&&q[1]>=ymin&&q[1]<=ymax;
   // Canvas clipping applies to plotted geometry, not labels outside the grid.
   const clip=fn=>{ctx.save();ctx.beginPath();ctx.rect(left,top,right-left,bottom-top);ctx.clip();fn();ctx.restore()};
   const infinite=(point,d,col,width=3)=>{const l=Math.hypot(...d),v=mul(d,1/l),span=4*Math.max(xmax-xmin,ymax-ymin);clip(()=>line(to(sub(point,mul(v,span))),to(add(point,mul(v,span))),col,width))};
   return {to,inside,clip,infinite,xmin,xmax,ymin,ymax,s};
  };
  function view3(p,extent=6){
   const az=rad(p.yaw),elv=rad(p.pitch),ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(elv),se=Math.sin(elv),scale=180/extent;
   const to=v=>[360+scale*(-sa*v[0]+ca*v[1]),207-scale*(-se*(ca*v[0]+sa*v[1])+ce*v[2])];
   const axes=[[1,0,0],[0,1,0],[0,0,1]],axisNames=["x","y","z"],origin=[0,0,0];
   for(let i=0;i<3;i++){const a=axes[i],q=to(mul(a,extent*.87));arrow(to(mul(a,-extent*.65)),q,muted,1);label(axisNames[i],[q[0]+7,q[1]-7]);}
   mark(to(origin),muted,3);
   return {to,extent};
  }
  function draw(){
   const p=values();for(const id in p)el.querySelector("#out-"+id).value=String(p[id]);
   ctx.fillStyle=bg;ctx.fillRect(0,0,X,Y);
   let text="";
   if(type==="geom-lines"){
    const r=lines(p.m,p.b,p.n,p.c),g=plot(5);
    g.infinite([0,p.b],[1,p.m],blue,3);g.infinite([0,p.c],[1,p.n],gold,r.kind==="coincident"?1.5:3);
    if(r.kind==="intersecting"&&g.inside(r.point))mark(g.to(r.point),mint,7);
    text="Line 1: y = "+fmt(p.m)+"x "+(p.b<0?"− ":"+ ")+fmt(Math.abs(p.b))+"; line 2: y = "+fmt(p.n)+"x "+(p.c<0?"− ":"+ ")+fmt(Math.abs(p.c))+". "+(r.kind==="intersecting"?"Intersection "+vec(r.point)+(g.inside(r.point)?".":" (outside plotted window)."):r.kind==="parallel"?"Parallel: no intersection.":"Coincident: infinitely many common points.")+(Math.abs(p.m*p.n+1)<EPS?" The lines are perpendicular.":"");
   }else if(type==="geom-polar"){
    const r=polar(p.r,p.theta,p.h),g=plot(5),o=g.to([0,0]);
    ctx.strokeStyle=blue;ctx.lineWidth=3;ctx.beginPath();ctx.arc(...o,p.r*g.s,0,Math.PI*2);ctx.stroke();
    g.infinite([0,p.h],[1,0],gold);arrow(o,g.to(r.p),blue,4);mark(g.to(r.p),blue,5);
    for(const q of r.points)mark(g.to(q),mint,7);
    text="Polar point: r = "+fmt(p.r)+", θ = "+p.theta+"°; Cartesian "+vec(r.p)+". "+(r.kind==="secant"?"Two intersections: "+r.points.map(vec).join(" and ")+"; chord length "+fmt(norm(sub(r.points[1],r.points[0])))+".":r.kind==="tangent"?"Tangent: one intersection at "+vec(r.points[0])+".":"No real intersections.");
   }else if(type==="geom-conic"){
    const d=3,r=conic(p.e,d),g=plot(5);
    g.infinite([d,0],[0,1],gold,2);
    g.clip(()=>{for(const sign of [-1,1]){
     ctx.beginPath();ctx.strokeStyle=blue;ctx.lineWidth=3;let pen=false;
     for(let i=0;i<=1000;i++){const x=g.xmin+(g.xmax-g.xmin)*i/1000,q=r.y2(x);if(q<0){pen=false;continue;}const pt=g.to([x,sign*Math.sqrt(q)]);if(!pen){ctx.moveTo(...pt);pen=true;}else ctx.lineTo(...pt);}
     ctx.stroke();
    }});
    mark(g.to([0,0]),mint,6);mark(g.to([r.vertex,0]),mint,6);
    if(r.other!==null&&g.inside([r.other,0]))mark(g.to([r.other,0]),mint,6);
    text="e = "+fmt(p.e)+": "+r.kind+". Focus (0, 0), directrix x = 3. Axis vertex x = "+fmt(r.vertex)+(r.other===null?".":"; other axis vertex x = "+fmt(r.other)+".")+(r.other!==null&&!g.inside([r.other,0])?" The other vertex is outside the window.":"");
   }else if(type==="geom-add"){
    const a=[p.ax,p.ay],b=[p.bx,p.by],r=add(a,b),g=plot(7),o=g.to([0,0]),t=rad(p.theta),ex=[Math.cos(t),Math.sin(t)],ey=[-Math.sin(t),Math.cos(t)];
    if(p.theta!==0){g.infinite([0,0],ex,muted,1);g.infinite([0,0],ey,muted,1);label("x′",g.to(mul(ex,5.5)));label("y′",g.to(mul(ey,5.5)));}
    arrow(o,g.to(a),blue,4);arrow(o,g.to(b),gold,4);
    arrow(g.to(a),g.to(r),gold,2,true);arrow(g.to(b),g.to(r),blue,2,true);arrow(o,g.to(r),mint,4);
    text="a+b = "+vec(r)+"; magnitude = "+fmt(norm(r))+". In axes rotated "+p.theta+"°, resultant components = "+vec(passive(r,p.theta))+". The magnitude is unchanged.";
   }else if(type==="geom-dot"){
    const a=[3,0],b=[p.length*Math.cos(rad(p.theta)),p.length*Math.sin(rad(p.theta))],r=project(b,a),g=plot(5),o=g.to([0,0]);
    arrow(o,g.to(a),blue,4);arrow(o,g.to(b),gold,4);arrow(o,g.to(r.projection),mint,5);line(g.to(b),g.to(r.projection),mint,2,true);
    text="a·b = "+fmt(r.dot)+"; signed projection of b onto a = "+fmt(r.scalar)+"; vector projection "+vec(r.projection)+"; perpendicular residual "+vec(r.residual)+". "+(Math.abs(r.dot)<EPS?"Orthogonal directions.":r.dot>0?"Positive alignment.":"Negative alignment.");
   }else if(type==="geom-cross"){
    const a=[p.a,0,0],b=[p.b*Math.cos(rad(p.theta)),p.b*Math.sin(rad(p.theta)),0],r=cross(a,b),g=view3(p,6),o=g.to([0,0,0]);
    polygon([o,g.to(a),g.to(add(a,b)),g.to(b)],"#284b6a80",muted);arrow(o,g.to(a),blue,4);arrow(o,g.to(b),gold,4);
    if(norm(r)>EPS)arrow(o,g.to([0,0,Math.sign(r[2])*2.4]),mint,4);else mark(o,mint);
    text="a×b = "+vec(r)+"; parallelogram area = "+fmt(norm(r))+"; triangle area = "+fmt(norm(r)/2)+". "+(norm(r)<EPS?"Collinear vectors: no unique normal.":r[2]>0?"Normal in +z direction.":"Normal in −z direction.");
   }else if(type==="geom-spatial"){
    const a=[0,0,0],d=[1,0,0],b=[0,p.y,p.z],u=[Math.cos(rad(p.theta)),Math.sin(rad(p.theta)),0],r=spatial(a,d,b,u),limit=5;
    const g=view3(p,6.8);
    line(g.to(mul(d,-limit)),g.to(mul(d,limit)),blue,4);line(g.to(add(b,mul(u,-limit))),g.to(add(b,mul(u,limit))),gold,r.kind==="coincident"?1.5:4);
    if(r.a&&Math.abs(r.t)<=limit&&Math.abs(r.s)<=limit){if(r.kind==="intersecting")mark(g.to(r.a),mint,7);else{line(g.to(r.a),g.to(r.b),mint,4);mark(g.to(r.a),mint);mark(g.to(r.b),mint)}}
    if(r.kind==="parallel")line(g.to(a),g.to(b),mint,3,true);
    text=(r.kind==="intersecting"?"Intersection at "+vec(r.a)+".":r.kind==="skew"?"Skew: no intersection.":r.kind==="parallel"?"Parallel: no intersection.":"Coincident: infinitely many common points.")+" Shortest distance = "+fmt(r.distance)+"."+(r.a&&(Math.abs(r.t)>limit||Math.abs(r.s)>limit)?" Closest point(s) outside the drawn segments.":"");
   }else if(type==="geom-plane"){
    const normal=[-p.s,0,1],a=[0,0,p.z],d=[1,0,p.k],r=plane(a,d,normal,p.h),extent=3.5,limit=4,g=view3(p,7),at=(x,y)=>[x,y,p.h+p.s*x];
    polygon([at(-extent,-extent),at(extent,-extent),at(extent,extent),at(-extent,extent)].map(g.to),"#79b9ff35",blue);
    for(const v of [-2,0,2]){line(g.to(at(v,-extent)),g.to(at(v,extent)),grid,1);line(g.to(at(-extent,v)),g.to(at(extent,v)),grid,1)}
    const base=at(0,0);arrow(g.to(base),g.to(add(base,mul(normal,2/norm(normal)))),blue,3);
    line(g.to(add(a,mul(d,-limit))),g.to(add(a,mul(d,limit))),gold,4);
    if(r.point&&Math.abs(r.t)<=extent)mark(g.to(r.point),mint,7);
    text="n·d = "+fmt(dot(normal,d))+". "+(r.kind==="intersecting"?"Unique intersection "+vec(r.point)+" at t = "+fmt(r.t)+".":r.kind==="parallel"?"Parallel: no intersection; distance "+fmt(r.distance)+".":"Contained: the entire line lies in the plane.")+(r.point&&Math.abs(r.t)>extent?" Intersection is outside the drawn patch.":"");
   }
   result.textContent=text;canvas.setAttribute("aria-label",def.intro+" "+text);
  }
  el.querySelectorAll("input").forEach(i=>i.addEventListener("input",draw));
  el.querySelector("#model-reset").addEventListener("click",()=>{for(const [id,,,,,v] of def.controls)el.querySelector("#model-"+id).value=v;draw()});draw();
 }
 const base=window.SFS_DEMOS;
 window.SFS_DEMOS={...base,mount:(el,type)=>Object.hasOwn(definitions,type)?mount(el,type):base.mount(el,type),geometry:{lines,polar,conic,passive,project,cross,spatial,plane,add,sub,dot,norm,types:Object.keys(definitions)}};
})();
