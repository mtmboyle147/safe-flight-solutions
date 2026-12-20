/* Educational analytical models: dimensionless modes and one harmonic plate mode. */
(() => {
  const pi=Math.PI;
  const modeScale=(kind,n,tau)=>kind==='heat'?Math.exp(-n*n*pi*pi*tau):Math.cos(n*pi*tau);
  const mode=(kind,n,tau,x)=>Math.sin(n*pi*x)*modeScale(kind,n,tau);
  const plate=(x,y)=>50*Math.sin(pi*x)*Math.sinh(pi*y)/Math.sinh(pi);
  window.EA_DEEP_MATH={modeScale,mode,plate};
  const ink='#dceaf7', muted='#9fb7cd', teal='#74dacc', gold='#ffc980', grid='#29445b',bg='#0b1c2e';
  const base=(canvas,w,h)=>{const c=canvas.getContext('2d');c.clearRect(0,0,w,h);c.fillStyle=bg;c.fillRect(0,0,w,h);c.font='15px system-ui';c.lineWidth=1;return c};
  const line=(c,x1,y1,x2,y2,color=grid,w=1)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
  const label=(c,txt,x,y,color=ink,align='left')=>{c.fillStyle=color;c.textAlign=align;c.fillText(txt,x,y)};
  const arrow=(c,x1,y1,x2,y2,color)=>{line(c,x1,y1,x2,y2,color,3);let a=Math.atan2(y2-y1,x2-x1);line(c,x2,y2,x2-13*Math.cos(a-.52),y2-13*Math.sin(a-.52),color,3);line(c,x2,y2,x2-13*Math.cos(a+.52),y2-13*Math.sin(a+.52),color,3)};
  function heatSlice(root){
    root.innerHTML='<h3>Energy balance on a differential slice</h3><canvas width="640" height="250" role="img" aria-label="Heat flows in and out of a rod slice of length delta x, with cross-sectional area A"></canvas><p class="deep-caption">Energy enters through the left face at rate Aq(x,t), leaves through the right at Aq(x+Δx,t), and changes the energy stored in the slice. The arrows denote positive-x flux; actual flux can be negative.</p>';
    let c=base(root.querySelector('canvas'),640,250);
    c.fillStyle='#15364b';c.fillRect(45,76,550,100);c.strokeStyle=muted;c.lineWidth=2;c.strokeRect(45,76,550,100);
    c.fillStyle='#2e5966';c.fillRect(255,76,135,100);c.strokeStyle=teal;c.strokeRect(255,76,135,100);
    for(let i=0;i<8;i++){line(c,55+i*72,66,65+i*72,55,grid);line(c,55+i*72,196,65+i*72,185,grid)}
    arrow(c,115,126,255,126,gold);arrow(c,390,126,530,126,gold);
    label(c,'Aq(x,t)',185,111,gold,'center');label(c,'Aq(x+Δx,t)',465,111,gold,'center');
    label(c,'Storage',322,122,ink,'center');label(c,'ρcₚAΔx Tₜ',322,145,ink,'center');
    label(c,'Insulated surface',320,42,muted,'center');line(c,320,49,320,71,muted);
    label(c,'x',255,197,muted,'center');label(c,'x+Δx',390,197,muted,'center');
    line(c,255,210,390,210,teal);line(c,255,202,255,218,teal);line(c,390,202,390,218,teal);
    label(c,'Δx',322,238,teal,'center');arrow(c,485,221,558,221,muted);label(c,'+x',573,226,muted);
  }
  function drawMode(canvas,kind,n,tau){
    const c=base(canvas,640,300),x0=70,x1=610,y0=37,y1=240,X=x=>x0+(x1-x0)*x,Y=v=>(y0+y1)/2-v*(y1-y0)/2;
    label(c,'u/A',x0,23,muted);label(c,'x/L',x1,283,muted,'right');
    for(let v=-1;v<=1.01;v+=.5){line(c,x0,Y(v),x1,Y(v),v===0?muted:grid);label(c,v.toFixed(1),x0-10,Y(v)+5,muted,'right')}
    for(let x=0;x<=1.01;x+=.25){line(c,X(x),y0,X(x),y1);label(c,x.toFixed(2),X(x),y1+21,muted,'center')}
    function curve(fn,color,dash){c.setLineDash(dash);c.beginPath();for(let i=0;i<=300;i++){let x=i/300;c[i?'lineTo':'moveTo'](X(x),Y(fn(x)))}c.strokeStyle=color;c.lineWidth=3;c.stroke();c.setLineDash([])}
    curve(x=>Math.sin(n*pi*x),muted,[6,6]);curve(x=>mode(kind,n,tau,x),teal,[]);
    line(c,180,18,215,18,muted,2);label(c,'Initial',222,23,muted);line(c,310,18,345,18,teal,3);label(c,'Current',352,23,teal);
  }
  function modes(root){
    root.innerHTML='<div class="deep-figure"><h3>Interactive: compare heat and wave eigenmodes</h3><p>Choose an equation and a mode number, then move time forward. The dashed curve is the initial shape; the solid curve is the analytical solution at the selected time. Both have zero values at the ends.</p><div class="deep-controls"><label>Equation<select id="deep-mode-kind"><option value="heat">Heat equation — diffusion</option><option value="wave">Wave equation — oscillation</option></select></label><label>Mode number <output id="deep-mode-nval">1</output><input id="deep-mode-n" type="range" min="1" max="5" step="1" value="1"></label><label>Dimensionless time τ <output id="deep-mode-tval">0.05</output><input id="deep-mode-t" type="range" min="0" max="1" step="0.005" value="0.05"></label></div><canvas width="640" height="300" role="img" aria-label="Initial and current mode shapes as a function of dimensionless position"></canvas><div class="deep-model-readout" id="deep-mode-readout" role="status"></div><p class="deep-caption">Heat: τ=αt/L²; wave: τ=ct/L and initial velocity zero. Normalised displacement or excess temperature u/A is dimensionless. The time scales are different: this compares mathematical behaviours, not the same physical time.</p></div>';
    const sel=id=>root.querySelector('#'+id),kind=sel('deep-mode-kind'),n=sel('deep-mode-n'),t=sel('deep-mode-t'),read=sel('deep-mode-readout'),canvas=root.querySelector('canvas');
    function update(){let k=kind.value,m=+n.value,tau=+t.value,a=modeScale(k,m,tau);sel('deep-mode-nval').textContent=m;sel('deep-mode-tval').textContent=tau.toFixed(3);read.textContent=(k==='heat'?'Remaining amplitude: ':'Signed amplitude: ')+(a*100).toFixed(2)+'% of initial amplitude. '+(k==='heat'?'Decay rate increases with n².':'Frequency increases with n; negative amplitude denotes a reversed shape.');drawMode(canvas,k,m,tau)}
    kind.addEventListener('change',update);n.addEventListener('input',update);t.addEventListener('input',update);update();
  }
  const ramp=v=>{const stops=[[20,47,105],[33,139,159],[104,207,168],[253,208,112]],s=Math.min(2.99999,Math.max(0,v)*3),i=Math.floor(s),f=s-i;return 'rgb('+stops[i].map((x,j)=>Math.round(x+f*(stops[i+1][j]-x))).join(',')+')'};
  function drawPlate(canvas,x,y){
    const c=base(canvas,640,365),left=85,top=46,size=270,N=60,cell=size/N;label(c,'Top: 50 sin(πx) K',left+size/2,24,ink,'center');
    for(let i=0;i<N;i++)for(let j=0;j<N;j++){c.fillStyle=ramp(plate((i+.5)/N,(j+.5)/N)/50);c.fillRect(left+i*cell,top+(N-1-j)*cell,cell+.35,cell+.35)}
    c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(left,top,size,size);
    label(c,'y (m)',20,40,muted);label(c,'1',left-13,top+5,muted,'right');label(c,'0',left-13,top+size+5,muted,'right');label(c,'0',left,top+size+22,muted,'center');label(c,'1',left+size,top+size+22,muted,'center');label(c,'x (m)',left+size/2,top+size+40,muted,'center');
    let cx=left+x*size,cy=top+(1-y)*size;c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.arc(cx,cy,6,0,2*pi);c.stroke();line(c,cx+8,cy,cx+15,cy,'#fff',1.5);
    for(let i=0;i<180;i++){c.fillStyle=ramp(1-i/179);c.fillRect(440,70+i,26,1.3)}
    label(c,'Excess (K)',435,54,muted);for(let v=0;v<=50;v+=10)label(c,String(v),478,255-v/50*180,ink);
    label(c,'Sample point',410,287,muted);label(c,plate(x,y).toFixed(2)+' K',410,311,teal);
  }
  function plateMap(root){
    root.innerHTML='<div class="deep-figure"><h3>Interactive: steady conduction in a square plate</h3><p>Explore the single-mode analytical solution in Example 7. The three blue edges are maintained at zero excess temperature; the upper edge peaks at 50 K.</p><div class="deep-controls"><label>x position (m) <output id="deep-plate-xval">0.50</output><input type="range" id="deep-plate-x" min="0" max="1" step="0.01" value="0.5"></label><label>y position (m) <output id="deep-plate-yval">0.50</output><input type="range" id="deep-plate-y" min="0" max="1" step="0.01" value="0.5"></label></div><canvas width="640" height="365" role="img" aria-label="Temperature map of a square plate, with one sinusoidal heated edge and a sample point"></canvas><div class="deep-model-readout" id="deep-plate-readout" role="status"></div><p class="deep-caption">The heatmap uses u=50 sin(πx) sinh(πy)/sinh(π), with x and y measured in metres for this 1 m square. It is an analytical field, not an FEA result.</p></div>';
    const sel=id=>root.querySelector('#'+id),x=sel('deep-plate-x'),y=sel('deep-plate-y'),c=root.querySelector('canvas');
    function update(){sel('deep-plate-xval').textContent=(+x.value).toFixed(2);sel('deep-plate-yval').textContent=(+y.value).toFixed(2);sel('deep-plate-readout').textContent='u('+Number(x.value).toFixed(2)+', '+Number(y.value).toFixed(2)+') = '+plate(+x.value,+y.value).toFixed(2)+' K above reference temperature.';drawPlate(c,+x.value,+y.value)}
    x.addEventListener('input',update);y.addEventListener('input',update);update();
  }
  window.renderEADeepVisuals=id=>{if(id==='partial-derivatives'){const root=document.getElementById('deep-gradient-visual');if(root&&window.renderEAVisual)window.renderEAVisual(root,'gradients')}else if(id==='partial-differential-equations'){for(const [id,fn] of [['deep-heat-slice',heatSlice],['deep-mode-visual',modes],['deep-laplace-visual',plateMap]]){const root=document.getElementById(id);if(root)fn(root)}}};
})();
