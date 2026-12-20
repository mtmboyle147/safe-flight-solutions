/* Each worked visual is authored with the section's introductory example.
   Graphs/schematics below are drawn from the same numerical relationships.
   The labelled cells also provide a text equivalent at narrow viewport widths. */
(() => {
 const {C,colours,esc,t,line,rect,dot,svg,plot,flow}=window.SFS_TEACH_FIGURES.helpers;
 const charts={};
 function graph(id,i,xmin,xmax,ymin,ymax,xlabel,ylabel,curves,xticks,yticks,points=[],guides=[]){
  charts[id+':'+i]=()=>plot({xmin,xmax,ymin,ymax,xlabel,ylabel,curves:curves.map(([name,fn,gap])=>({name,fn,gap})),xticks,yticks,points,guides});
 }
 // Geometry: use a square plot area so equal physical coordinate lengths are equal on screen.
 function plane(id,i,{extent=6,segments=[],vectors=[],points=[],rings=[],curves=[],label='x–y coordinate plane'}){
  charts[id+':'+i]=()=>{
   const W=620,H=410,l=132,top=24,size=350,X=x=>l+size*(x+extent)/(2*extent),Y=y=>top+size*(extent-y)/(2*extent);
   let s=rect(l,top,size,size,C.bg,C.grid,0);const step=extent<=6?1:2;
   for(let k=-extent;k<=extent;k+=step){s+=line(X(k),top,X(k),top+size,k===0?C.muted:C.grid,k===0?2:1)+line(l,Y(k),l+size,Y(k),k===0?C.muted:C.grid,k===0?2:1);if(k%2===0){s+=t(X(k),top+size+21,k,C.muted,16)+t(l-9,Y(k)+5,k,C.muted,16,'end')}}
   s+=t(l+size+20,Y(0)+5,'x',C.ink,20)+t(X(0)+10,top-7,'y',C.ink,20);
   for(const [x,y,r,co] of rings)s+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="'+(size*r/(2*extent))+'" fill="none" stroke="'+(co||C.blue)+'" stroke-width="3"/>';
   for(const [a,b,c,d,co,dash] of segments)s+=line(X(a),Y(b),X(c),Y(d),co||C.green,3,dash||'');
   for(const [a,b,c,d,name,co=C.gold] of vectors){const x=X(a),y=Y(b),xx=X(c),yy=Y(d),ang=Math.atan2(yy-y,xx-x);s+=line(x,y,xx,yy,co,4)+line(xx,yy,xx-13*Math.cos(ang-.55),yy-13*Math.sin(ang-.55),co,4)+line(xx,yy,xx-13*Math.cos(ang+.55),yy-13*Math.sin(ang+.55),co,4);if(name)s+=t((x+xx)/2+6,(y+yy)/2-11,name,co,17);}
   for(const [x,y,name,dx=10,dy=-9] of points)s+=dot(X(x),Y(y),5,C.gold)+(name?t(X(x)+dx,Y(y)+dy,name,C.gold,16,dx<0?'end':'start'):'');
   for(const [name,fn,co=C.blue] of curves){let d='',pen=false;for(let k=0;k<=400;k++){let x=-extent+2*extent*k/400,y=fn(x);if(!Number.isFinite(y)||Math.abs(y)>extent){pen=false;continue}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1)+' ';pen=true;}s+='<path d="'+d+'" fill="none" stroke="'+co+'" stroke-width="3"/>';}
   return svg(W,H,s,label);
  };
 }
 plane('lines-2d',0,{extent:10,vectors:[[-2,1,4,9,'10',C.gold]],segments:[[-2,1,4,1,C.green,'5 4'],[4,1,4,9,C.green,'5 4']],points:[[-2,1,'P',-10,15],[4,9,'Q']],label:'Right triangle showing displacement of six horizontally and eight vertically'});
 plane('lines-2d',2,{extent:6,curves:[['line A',x=>2*x-1,C.blue],['line B',x=>-x+5,C.green]],points:[[2,3,'(2,3)']],label:'Two straight lines intersect at (2,3)'});
 graph('lines-2d',3,0,3,0,9,'x','y',[['x²',x=>x*x],['tangent y=2x−1',x=>2*x-1],['secant h=1',x=>3*x-2]],[0,1,2,3],[0,3,6,9],[[1,1,'Point']]);
 graph('lines-2d',4,0,3,0,30,'Displacement (mm)','Force (N)',[['F=10u',x=>10*x]],[0,1,2,3],[0,10,20,30]);
 plane('circles-polar',0,{extent:6,rings:[[2,-1,3,C.blue]],points:[[2,-1,'Centre',10,15],[5,-1,'(5,−1)',-8,-10],[2,2,'(2,2)'],[-1,-1,'(−1,−1)',-8,-8],[2,-4,'(2,−4)']],label:'Circle of radius three centred at (2,−1)'});
 plane('circles-polar',1,{extent:6,vectors:[[0,0,4,3,'r=5']],segments:[[0,0,4,0,C.green],[4,0,4,3,C.green,'5 4']],points:[[4,3,'(4,3)']],label:'Polar description of displacement four across and three up'});
 plane('circles-polar',2,{extent:7,rings:[[0,0,5,C.blue]],segments:[[-6,3,6,3,C.green],[-6,5,6,5,C.gold],[-6,6,6,6,C.purple]],points:[[-4,3,'',0,0],[4,3,'',0,0],[0,5,'',0,0]],label:'Three lines: two intersections, one tangent, and no intersection'});
 plane('conics',1,{extent:8,rings:[[-3,2,4,C.blue]],points:[[-3,2,'Centre',-8,-8]],label:'Circle radius four centred at (−3,2)'});
 plane('vector-algebra',0,{extent:6,vectors:[[0,0,5,0,'A',C.blue],[0,0,0,5,'B',C.green]],label:'Equal-length vectors pointing in distinct directions'});
 plane('vector-algebra',1,{extent:6,vectors:[[0,0,3,4,'A',C.gold]],segments:[[0,0,3,0,C.green],[3,0,3,4,C.green,'5 4']],points:[[3,4,'(3,4)']],label:'Components build a vector of magnitude five'});
 plane('vector-algebra',2,{extent:5,vectors:[[0,0,3,1,'First',C.blue],[3,1,2,3,'Second',C.green],[0,0,2,3,'Net',C.gold]],label:'Head-to-tail vector addition'});
 plane('dot-product',2,{extent:5,vectors:[[0,0,3,4,'A',C.blue],[0,0,-3,4,'B',C.green]],segments:[[3,4,3,0,C.blue,'5 4'],[-3,4,-3,0,C.green,'5 4']],points:[[3,0,'+3'],[-3,0,'−3',-9,15]],label:'Signed projections onto the horizontal axis'});
 plane('complex-arithmetic',1,{extent:3,vectors:[[0,0,1,0,'1',C.blue],[0,0,0,1,'i',C.green],[0,0,-1,0,'−1',C.gold],[0,0,0,-1,'−i',C.purple]],rings:[[0,0,1,C.muted]],label:'Successive multiplication by i rotates by a quarter-turn'});
 plane('complex-roots',1,{extent:3,vectors:[[0,0,2,0,'2',C.blue],[0,0,0,2,'2i',C.green],[0,0,-2,0,'−2',C.gold],[0,0,0,-2,'−2i',C.purple]],rings:[[0,0,2,C.muted]],label:'Four equally spaced complex fourth roots of sixteen'});
 plane('matrix-operations',0,{extent:5,segments:[[0,0,1,0,C.blue],[1,0,1,1,C.blue],[1,1,0,1,C.blue],[0,1,0,0,C.blue],[0,0,2,0,C.green],[2,0,2,3,C.green],[2,3,0,3,C.green],[0,3,0,0,C.green]],label:'A unit square stretches into a two by three rectangle'});
 plane('eigenvalues',0,{extent:4,vectors:[[0,0,1,0,'v₁',C.blue],[0,0,2,0,'Av₁',C.gold],[0,0,0,1,'v₂=Av₂',C.green],[0,0,1,1,'v',C.purple],[0,0,2,1,'Av',C.red]],label:'Axis vectors keep direction; a diagonal vector changes direction'});
 graph('limits-continuity',0,0,2,1,3,'x','f(x)',[['x+1, x≠1',x=>x+1,1]],[0,1,2],[1,2,3],[[1,2,'hole',true]]);
 graph('limits-continuity',1,-2,2,-1.5,1.5,'x','f(x)',[['left and right',x=>x<0?-1:1,0]],[-2,-1,0,1,2],[-1,0,1],[[0,-1,'',true],[0,1,'',true]]);
 graph('derivatives',1,-2,2,-4,4,'x','Value or slope',[['f(x)=x²',x=>x*x],['f′(x)=2x',x=>2*x]],[-2,-1,0,1,2],[-4,-2,0,2,4]);
 graph('derivatives',2,-2,2,0,2,'x','|x|',[['absolute value',Math.abs]],[-2,-1,0,1,2],[0,1,2],[[0,0,'corner']]);
 graph('transcendental-derivatives',0,0,Math.PI,-1.2,1.2,'Angle (rad)','Value',[['sine',Math.sin],['cosine (slope)',Math.cos]],[[0,'0'],[Math.PI/2,'π/2'],[Math.PI,'π']],[-1,0,1]);
 graph('antiderivatives',0,-2,2,-6,8,'t','Position',[['t²',x=>x*x],['t²+3',x=>x*x+3],['t²−5',x=>x*x-5]],[-2,-1,0,1,2],[-5,0,5]);
 graph('definite-integration',3,0,2,0,10,'Displacement (m)','Force (N)',[['linear spring force',x=>5*x]],[0,1,2],[0,5,10],[[2,10,'10 N']]);
 graph('improper-integrals',0,1,10,0,1,'Cutoff b','Accumulated area',[['1−1/b',x=>1-1/x],['limit',()=>1]],[1,2,4,6,8,10],[0,.25,.5,.75,1]);
 graph('linear-approximation',0,1,3,0,9.5,'x','y',[['x²',x=>x*x],['tangent at x=2',x=>4*x-4]],[1,2,3],[0,2,4,6,8],[[2,4,'Contact']]);
 graph('linear-approximation',2,0,.5,0,.25,'Offset h','Error',[['h²',x=>x*x]],[0,.1,.2,.3,.4,.5],[0,.05,.1,.15,.2,.25]);
 graph('curve-sketching',2,-2,2,-4,4,'x','y',[['x²',x=>x*x],['−x²',x=>-x*x],['x³',x=>x*x*x]],[-2,-1,0,1,2],[-4,-2,0,2,4]);
 graph('optimisation',2,.4,1.5,0,7,'Radius','Surface area / π',[['2r²+2/r',x=>2*x*x+2/x]],[.5,.75,1,1.25,1.5],[0,2,4,6],[[Math.cbrt(.5),2*Math.cbrt(.5)**2+2/Math.cbrt(.5),'Minimum',false,10,-9]]);
 graph('area-between-curves',0,0,2,0,4.3,'x','y',[['Upper y=4',()=>4],['Lower y=x²',x=>x*x]],[0,1,2],[0,1,2,3,4],[],[[0,0,0,4],[1,1,1,4],[2,4,2,4]]);
 graph('ode-first-order',3,0,3,0,5.2,'Time','y',[['5e^(−2t)',x=>5*Math.exp(-2*x)]],[0,1,2,3],[0,1,2,3,4,5]);
 graph('ode-second-order',1,0,Math.PI*2,-1.1,1.1,'Time','Displacement',[['cos(2t)',x=>Math.cos(2*x)],['sin(2t)',x=>Math.sin(2*x)]],[[0,'0'],[Math.PI/2,'π/2'],[Math.PI,'π'],[3*Math.PI/2,'3π/2'],[Math.PI*2,'2π']],[-1,0,1]);
 graph('taylor-series',3,0,1,0,1,'Angle (rad)','Value',[['sin θ',Math.sin],['θ',x=>x]],[0,.2,.4,.6,.8,1],[0,.2,.4,.6,.8,1]);
 graph('fourier-series',0,0,Math.PI*2,-1.5,1.5,'Phase (rad)','Signal',[['Fundamental',Math.sin],['Third / 3',x=>Math.sin(3*x)/3],['Sum',x=>Math.sin(x)+Math.sin(3*x)/3]],[[0,'0'],[Math.PI,'π'],[Math.PI*2,'2π']],[-1,0,1]);
 graph('pde-separation',3,0,1,-1.1,1.1,'x/L','Spatial mode',[['n=1',x=>Math.sin(Math.PI*x)],['n=2',x=>Math.sin(2*Math.PI*x)],['n=3',x=>Math.sin(3*Math.PI*x)]],[0,.25,.5,.75,1],[-1,0,1]);
 graph('metric-curvature',0,0,3,0,.3,'Radius','Arc length for Δθ=0.1 rad',[['s=0.1r',x=>.1*x]],[0,1,2,3],[0,.1,.2,.3]);
 graph('kinematics-dynamics',2,0,.8,0,1,'Time (s)','Vertical displacement (m)',[['y=4t−4.905t²',x=>4*x-4.905*x*x]],[0,.2,.4,.6,.8],[0,.25,.5,.75,1]);
 graph('oscillators',0,0,2*Math.PI,-1.1,1.1,'Phase (rad)','Normalised displacement',[['cos θ',Math.cos]],[[0,'0'],[Math.PI/2,'π/2'],[Math.PI,'π'],[1.5*Math.PI,'3π/2'],[2*Math.PI,'2π']],[-1,0,1]);
 graph('wave-propagation',2,0,1,-1.1,1.1,'x/L','Standing spatial pattern',[['n=1',x=>Math.sin(Math.PI*x)],['n=2',x=>Math.sin(2*Math.PI*x)],['n=3',x=>Math.sin(3*Math.PI*x)]],[0,.25,.5,.75,1],[-1,0,1]);
 graph('energy-eigenstates',1,0,1,-1.1,1.1,'x/L','Unnormalised mode shape',[['n=1',x=>Math.sin(Math.PI*x)],['n=2',x=>Math.sin(2*Math.PI*x)],['n=3',x=>Math.sin(3*Math.PI*x)]],[0,.25,.5,.75,1],[-1,0,1]);
 graph('energy-eigenstates',2,0,1,0,2.1,'x/L','Dimensionless density L|ψ|²',[['Ground state',x=>2*Math.sin(Math.PI*x)**2]],[0,.25,.5,.75,1],[0,.5,1,1.5,2]);
 graph('nuclear-decay',1,0,4,0,1,'Elapsed half-lives','Fraction remaining',[['2^(−t)',x=>2**(-x)]],[0,1,2,3,4],[0,.25,.5,.75,1],[[1,.5,'½'],[2,.25,'¼'],[3,.125,'⅛']]);
 graph('relativistic-spacetime',3,0,.9,1,2.4,'Speed / c','Lorentz factor γ',[['γ',x=>1/Math.sqrt(1-x*x)]],[0,.2,.4,.6,.8],[1,1.5,2]);
 // A tensor traction map: components respond to one plane normal. The
 // orthonormal coordinate illustration supplements the numerical cells.
 plane('tensor-components',0,{extent:5,vectors:[[0,0,2,0,'nₓ',C.blue],[0,0,0,2,'nᵧ',C.green],[0,0,4,0,'tₓ',C.gold],[0,0,0,.8,'tᵧ',C.purple]],label:'Schematic: equal unit plane normals in x and y have different traction magnitudes in the example stress tensor'});
 function tensorRotation(){const W=620,H=280;let s='';for(const [cx,angle,label,normals,shear] of [[155,0,'Principal axes','10, 2 MPa','0 MPa'],[465,45,'Axes turned 45°','6, 6 MPa','|4| MPa']]){const cy=115;s+='<g transform="rotate('+(-angle)+' '+cx+' '+cy+')">'+rect(cx-55,cy-55,110,110,'#133452',C.blue,0)+line(cx-85,cy,cx+85,cy,C.muted,2)+line(cx,cy-85,cx,cy+85,C.muted,2)+'</g>'+t(cx,213,label,C.ink,20)+t(cx,239,'Normal: '+normals,C.green,17)+t(cx,262,'Shear: '+shear,C.gold,17)}return svg(W,H,s,'A stress state described on principal axes and on axes rotated 45 degrees; same principal stresses.');}
 charts['tensor-transform:1']=tensorRotation;
 // A worked visual is a compact labelled comparison or process map. Graphs
 // are optional supplements where an exact numerical relationship is appropriate.
 const render=(id,i)=>{
  const record=window.SFS_ZERO_LESSONS[id.split(':')[1]]?.sections[i];if(!record)return '';
  const graph=charts[id.split(':')[1]+':'+i];
  const cells='<div class="kb-teach-flow">'+record.cells.map(([label,value],j)=>'<div class="kb-teach-node" style="--teach-colour:'+colours[j%colours.length]+'"><span>'+esc(label)+'</span><strong>'+(window.SFS_MATH?.inline(value)||esc(value))+'</strong></div>').join('')+'</div>';
  return '<figure class="kb-teach-figure kb-zero-figure" aria-label="'+esc(record.title)+'"><h3>'+esc(record.title)+'</h3><div class="kb-teach-illustration">'+(graph?graph():'')+cells+'</div><figcaption>'+esc(record.caption)+'</figcaption></figure>';
 };
 window.SFS_ZERO_FIGURES={render,charts};
})();
