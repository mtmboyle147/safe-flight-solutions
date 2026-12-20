/* Extra conceptual explorations. Keep the calculator independently testable. */
(() => {
 const support=10;
 function coupled(k,F1,F2){
  const a=support+k,det=a*a-k*k,u1=(a*F1+k*F2)/det,u2=(k*F1+a*F2)/det;
  return {a,off:-k,det,u1,u2,transmitted:k*(u1-u2),reactions:[-support*u1,-support*u2],residual:[F1-(a*u1-k*u2),F2-(-k*u1+a*u2)]};
 }
 function matrices(el){
  el.innerHTML='<section class="lesson-block ea-coupled" id="coupling-model"><h2>Interactive exploration — two connected coordinates</h2><p>Each guided point can move horizontally and is connected to a fixed support by a 10 N/mm spring. A third spring couples their motion. Positive forces act to the right. Guide reactions in the vertical direction are not part of this one-dimensional model.</p><canvas width="720" height="280" role="img" aria-label="Two guided points connected by three springs"></canvas><div class="visual-controls"><label for="coupling-k">Connecting stiffness (N/mm) <output id="coupling-k-out">10</output><input id="coupling-k" type="range" min="0" max="30" step="2" value="10"></label><label for="coupling-f1">Applied force at point 1 (N) <output id="coupling-f1-out">30</output><input id="coupling-f1" type="range" min="-40" max="40" step="5" value="30"></label><label for="coupling-f2">Applied force at point 2 (N) <output id="coupling-f2-out">0</output><input id="coupling-f2" type="range" min="-40" max="40" step="5" value="0"></label></div><div class="coupling-data"><div><h3>Stiffness matrix (N/mm)</h3><div class="coupling-bracket"><table aria-label="Stiffness matrix"><tbody><tr><td id="coupling-a"></td><td id="coupling-b"></td></tr><tr><td id="coupling-c"></td><td id="coupling-d"></td></tr></tbody></table></div></div><div><h3>Displacements (mm)</h3><div class="coupling-bracket"><table aria-label="Displacement vector"><tbody><tr><td id="coupling-u1"></td></tr><tr><td id="coupling-u2"></td></tr></tbody></table></div></div><div><h3>Applied forces (N)</h3><div class="coupling-bracket"><table aria-label="Applied force vector"><tbody><tr><td id="coupling-p1"></td></tr><tr><td id="coupling-p2"></td></tr></tbody></table></div></div></div><p id="coupling-result" role="status"></p><button id="coupling-reset" type="button" class="secondary-button">Reset model</button><p class="visual-footnote">Reference positions are dashed; motions are exaggerated for visibility. Supports are fixed, springs linear, and all quantities are in the horizontal direction. Set connecting stiffness to zero to remove coupling.</p></section>';
  const $=id=>el.querySelector('#'+id),canvas=el.querySelector('canvas'),ctx=canvas.getContext('2d');
  const fmt=n=>Math.abs(n)<1e-8?'0':Number(n.toFixed(3)).toString();
  const line=(x,y,X,Y,color,w=2)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()};
  function spring(a,b,y,k){if(!k){ctx.setLineDash([6,7]);line(a,y,b,y,'#63798f');ctx.setLineDash([]);return}const span=b-a;ctx.beginPath();ctx.moveTo(a,y);for(let i=1;i<=16;i++)ctx.lineTo(a+span*i/17,y+(i%2?10:-10));ctx.lineTo(b,y);ctx.strokeStyle='#7ce1c4';ctx.lineWidth=3;ctx.stroke()}
  function arrow(x,y,f,color){if(f===0)return;const d=Math.sign(f),end=x+f*1.6;line(x,y,end,y,color,3);line(end,y,end-9*d,y-5,color,3);line(end,y,end-9*d,y+5,color,3)}
  function label(s,x,y,color='#e6f4ff',size=19){ctx.font=size+'px system-ui';ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(s,x,y)}
  function draw(){const k=Number($('coupling-k').value),f1=Number($('coupling-f1').value),f2=Number($('coupling-f2').value),v=coupled(k,f1,f2),x1=260+v.u1*16,x2=460+v.u2*16;
   [['k',k],['f1',f1],['f2',f2]].forEach(([id,n])=>$('coupling-'+id+'-out').value=String(n));
   [['a',v.a],['b',v.off],['c',v.off],['d',v.a],['u1',v.u1],['u2',v.u2],['p1',f1],['p2',f2]].forEach(([id,n])=>$('coupling-'+id).textContent=fmt(n));
   ctx.fillStyle='#08182a';ctx.fillRect(0,0,720,280);const y=144;
   for(const x of [70,650]){line(x,y-48,x,y+48,'#9bacc2',4);for(let j=y-47;j<y+43;j+=12)line(x+(x<360?-14:14),j+7,x,j,'#64798c')}
   for(const x of [260,460]){ctx.setLineDash([5,6]);line(x,90,x,213,'#69849e');ctx.setLineDash([])}
   spring(70,x1-15,y,10);spring(x1+15,x2-15,y,k);spring(x2+15,650,y,10);
   for(const [x,n,f,u] of [[x1,1,f1,v.u1],[x2,2,f2,v.u2]]){ctx.fillStyle='#79b9ff';ctx.fillRect(x-14,y-14,28,28);label('Point '+n,x,107);arrow(x,65,f,'#ffc16b');label('F'+n+' = '+fmt(f)+' N',x,42,'#ffc16b',17);label('u'+n+' = '+fmt(u)+' mm',x,202,'#79b9ff',17)}
   label('10',148,178,'#7ce1c4',17);label(k+' N/mm',(x1+x2)/2,178,'#7ce1c4',17);label('10',572,178,'#7ce1c4',17);label('Fixed support',91,250,'#a7bbd5',15);label('Fixed support',629,250,'#a7bbd5',15);
   const msg='u₁ = '+fmt(v.u1)+' mm; u₂ = '+fmt(v.u2)+' mm. Connecting spring transmits '+fmt(v.transmitted)+' N towards point 2 (signed). Support reactions: '+fmt(v.reactions[0])+', '+fmt(v.reactions[1])+' N. Residual: '+fmt(Math.hypot(...v.residual))+' N.'; $('coupling-result').textContent=msg;canvas.setAttribute('aria-label','Two guided points with left and right grounded springs and one connecting spring. '+msg);
  }
  for(const id of ['coupling-k','coupling-f1','coupling-f2'])$(id).addEventListener('input',draw);
  $('coupling-reset').addEventListener('click',()=>{$('coupling-k').value=10;$('coupling-f1').value=30;$('coupling-f2').value=0;draw()});draw();
 }
 window.EA_INTERPRETATION_VISUALS={coupled,render:(id,el)=>{if(id==='matrices'&&el)matrices(el)}};
})();
