/* Analytic teaching models with local native controls. No network or animation dependencies. */
(() => {
 const eigen=(a,b,d,theta)=>{
  const t=theta*Math.PI/180,x=Math.cos(t),y=Math.sin(t),u=a*x+b*y,v=b*x+d*y;
  const mid=(a+d)/2,r=Math.hypot((a-d)/2,b);
  return {x,y,u,v,lambda:[mid+r,mid-r],aligned:Math.abs(x*v-y*u)<1e-8,scale:x*u+y*v};
 };
 const modes=(m,k,c,t)=>{const w1=Math.sqrt(k/m),w2=Math.sqrt((k+2*c)/m);return {w1,w2,x1:(Math.cos(w1*t)+Math.cos(w2*t))/2,x2:(Math.cos(w1*t)-Math.cos(w2*t))/2}};
 const well=(n,L,x)=>({energy:n*n/(L*L),psi:Math.sqrt(2/L)*Math.sin(n*Math.PI*x/L),density:2/L*Math.sin(n*Math.PI*x/L)**2});
 const descriptions={
  eigen:"Adjust the symmetric matrix and input direction. Watch the original vector (blue) and transformed vector (gold). When they lie on the same line, the input is an eigenvector.",
  modes:"Vary the central spring and the time. Two equal masses start at relative displacements (1,0) with zero velocity. The curves show independent modes combining into the displacements.",
  well:"Choose a quantum number and well width. The upper curve is the normalised spatial wavefunction; the lower curve is its position probability density. Energy is expressed relative to the n=1, L=1 nm reference for the same mass."
 };
 const legends={
  eigen:[["#79b9ff","Original vector"],["#ffc16b","Transformed vector"]],
  modes:[["#79b9ff","Mass 1"],["#ffc16b","Mass 2"],["#7ce1c4","Selected time"]],
  well:[["#79b9ff","Wavefunction ψ (nm⁻¹/²)"],["#7ce1c4","Probability density |ψ|² (nm⁻¹)"]]
 };
 const controls={
  eigen:[["a","Matrix A₁₁",-2,3,.1,2],["b","Matrix A₁₂ = A₂₁",-2,2,.1,1],["d","Matrix A₂₂",-2,3,.1,2],["theta","Input direction (degrees)",0,360,1,45]],
  modes:[["m","Mass (kg)",1,5,.1,2],["k","Outer spring (N/m)",2,30,1,18],["c","Coupling spring (N/m)",0,20,1,7],["t","Time (s)",0,12,.05,0]],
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
 window.SFS_DEMOS={mount,eigen,modes,well};
})();
