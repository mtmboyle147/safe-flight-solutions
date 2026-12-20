/* Original, static teaching diagrams. All illustrations are drawn from the stated
   mathematical examples, with text-equivalent captions and no remote assets. */
(() => {
 const C={ink:'#e4efff',muted:'#b9cde4',blue:'#78b9ff',green:'#75dfc3',gold:'#ffc479',purple:'#c4a3ff',red:'#fa9f9f',grid:'#334d68',bg:'#0a192c'};
 const colours=[C.blue,C.green,C.gold,C.purple,C.red];
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const t=(x,y,str,colour=C.ink,size=19,anchor='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+colour+'" font-size="'+size+'" text-anchor="'+anchor+'">'+esc(str)+'</text>';
 const line=(x,y,X,Y,colour=C.grid,w=2,dash='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+colour+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
 const rect=(x,y,w,h,fill,stroke=C.grid,rx=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'"/>';
 const dot=(x,y,r,fill,stroke=fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
 const svg=(w,h,body,label)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(label)+'" class="kb-teach-svg" preserveAspectRatio="xMidYMid meet"><title>'+esc(label)+'</title>'+body+'</svg>';
 const flow=(items)=>'<div class="kb-teach-flow">'+items.map(([label,value,ex],i)=>'<div class="kb-teach-node" style="--teach-colour:'+colours[i%colours.length]+'"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong>'+(ex?'<small>'+esc(ex)+'</small>':'')+'</div>').join('')+'</div>';
 const table=(headers,rows)=>'<div class="kb-teach-table-wrap"><table class="kb-teach-table"><thead><tr>'+headers.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 function plot({xmin,xmax,ymin,ymax,xlabel,ylabel,curves,xticks,yticks,points=[],guides=[]}){
  const W=620,H=320,l=67,r=20,top=27,bottom=54,w=W-l-r,h=H-top-bottom,X=x=>l+(x-xmin)/(xmax-xmin)*w,Y=y=>top+(ymax-y)/(ymax-ymin)*h;
  let s=rect(l,top,w,h,C.bg,C.grid,0);
  for(const a of xticks||[]){const [v,label]=Array.isArray(a)?a:[a,a];s+=line(X(v),top,X(v),H-bottom,C.grid,1)+t(X(v),H-bottom+23,label,C.muted,17)}
  for(const a of yticks||[]){const [v,label]=Array.isArray(a)?a:[a,a];s+=line(l,Y(v),W-r,Y(v),C.grid,1)+t(l-9,Y(v)+5,label,C.muted,17,'end')}
  if(xmin<=0&&xmax>=0)s+=line(X(0),top,X(0),H-bottom,C.muted,1.7);
  if(ymin<=0&&ymax>=0)s+=line(l,Y(0),W-r,Y(0),C.muted,1.7);
  // Each curve is independently sampled; discontinue at the explicitly specified gap.
  curves.forEach((c,i)=>{
   let d='',pen=false;
   for(let j=0;j<=240;j++){const x=xmin+(xmax-xmin)*j/240,y=c.fn(x);
    if(!Number.isFinite(y)||y<ymin||y>ymax||c.gap&&Math.abs(x-c.gap)<(xmax-xmin)/120){pen=false;continue}
    d+=(pen?'L':'M')+X(x).toFixed(2)+' '+Y(y).toFixed(2)+' ';pen=true;
   }
   s+='<path d="'+d+'" fill="none" stroke="'+colours[i%colours.length]+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  });
  for(const [x,y,X2,Y2] of guides)s+=line(X(x),Y(y),X(X2),Y(Y2),C.gold,2,'6 5');
  for(const [x,y,label,open,dx=10,dy=-10] of points)s+=dot(X(x),Y(y),5,open?C.bg:C.gold,C.gold)+(label?t(X(x)+dx,Y(y)+dy,label,C.gold,17,dx<0?'end':'start'):'');
  s+=t(l+w/2,H-5,xlabel,C.ink,20)+ '<text x="17" y="'+(top+h/2)+'" transform="rotate(-90 17 '+(top+h/2)+')" text-anchor="middle" fill="'+C.ink+'" font-size="19">'+esc(ylabel)+'</text>';
  return svg(W,H,s,xlabel+' against '+ylabel)+ '<div class="kb-teach-legend">'+curves.map((c,i)=>'<span><i style="background:'+colours[i%colours.length]+'"></i>'+esc(c.name)+'</span>').join('')+'</div>';
 }
 function nr(labels,rows,xmin,xmax,ticks){
  const W=620,H=80+rows.length*60,l=112,r=25,X=x=>l+(x-xmin)/(xmax-xmin)*(W-l-r),y0=35;let s='';
  for(const [j,row] of rows.entries()){const y=y0+j*60;s+=t(l-12,y+5,labels[j],C.muted,18,'end')+line(l,y,W-r,y,C.grid,2);
    for(const [start,end,openS,openE] of row){const co=colours[j%colours.length];s+=line(X(start),y,X(end),y,co,8)+dot(X(start),y,5,openS?C.bg:co,co);if(openE==='arrow')s+='<path d="M'+(X(end)-12)+' '+(y-10)+' L'+(X(end)+1)+' '+y+' L'+(X(end)-12)+' '+(y+10)+'" fill="none" stroke="'+co+'" stroke-width="4"/>';else s+=dot(X(end),y,5,openE?C.bg:co,co)}
  }
  const y=H-32;s+=line(l,y,W-r,y,C.muted,1);for(const x of ticks)s+=line(X(x),y-5,X(x),y+5,C.muted,1)+t(X(x),y+24,x,C.ink,18);
  return svg(W,H,s,'Number lines showing '+labels.join(', '));
 }
 const sets=()=>'<div class="kb-teach-sets">'+[['Complex numbers (ℂ)','2 + 3i'],['Real numbers (ℝ)','√2, π (irrational)'],['Rational numbers (ℚ)','2/3, 0.5'],['Integers (ℤ)','−3, −2, −1, 0, 1…'],['Natural numbers (ℕ)','0, 1, 2, 3…']].reduceRight((inner,[a,b],i)=>'<div style="--teach-colour:'+colours[i]+'"><strong>'+esc(a)+'</strong><span>'+esc(b)+'</span>'+inner+'</div>','')+'</div>';
 const venn=()=>svg(580,255,'<circle cx="224" cy="132" r="100" fill="#78b9ff35" stroke="'+C.blue+'" stroke-width="2"/><circle cx="356" cy="132" r="100" fill="#75dfc335" stroke="'+C.green+'" stroke-width="2"/>'+t(167,24,'Set A',C.blue,22)+t(412,24,'Set B',C.green,22)+t(176,126,'1, 2',C.ink,22)+t(290,137,'3',C.gold,27)+t(405,126,'4, 5',C.ink,22)+t(290,251,'Intersection = {3}',C.gold,20),'Overlapping sets A and B; three is shared');
 function frac(){
  const rows=[[3,1,'1/3 = 4/12'],[4,1,'1/4 = 3/12'],[12,7,'7/12']];let s='';
  rows.forEach(([n,m,label],j)=>{const x=15,y=40+j*100,W=420;for(let k=0;k<n;k++)s+=rect(x+k*W/n,y,W/n-2,45,k<m?colours[j]+'70':C.bg,colours[j],3);s+=t(445,y+30,label,colours[j],20,'start');});
  return svg(620,320,s,'Three fraction strips of the same length: one third, one quarter and seven twelfths');
 }
 function balance(){return svg(620,270,rect(35,32,250,82,'#78b9ff20',C.blue)+rect(335,32,250,82,'#75dfc320',C.green)+t(160,81,'x + 3',C.blue,28)+t(460,81,'7',C.green,28)+line(70,130,550,130,C.ink,5)+'<path d="M310 130 L270 215 L350 215 Z" fill="#334d68" stroke="'+C.muted+'"/>'+line(160,120,160,130,C.ink,2)+line(460,120,460,130,C.ink,2)+t(310,247,'Remove 3 from each side: x = 4',C.gold,21),'Balanced scales showing x plus three equals seven');}
 function sum(){return '<div class="kb-teach-sum"><div class="kb-teach-sum-top"><span>Stop at 4</span><strong>4</strong></div><div class="kb-teach-sum-mid"><small>Add together</small><b>∑</b><strong>k²</strong><small>Square each counter</small></div><div class="kb-teach-sum-bottom"><strong>k = 1</strong><span>Start at 1</span></div></div>'+table(['Counter k','1','2','3','4','Total'],[['k²','1','4','9','16','30'],['Fixed 3','3','3','3','3','12']]);}
 function area(){const x=95,y=28,w=200,h=200,a=130,b=130;return svg(510,260,rect(x,y,a,b,'#78b9ff30',C.blue,0)+rect(x+a,y,w-a,b,'#75dfc330',C.green,0)+rect(x,y+b,a,h-b,'#75dfc330',C.green,0)+rect(x+a,y+b,w-a,h-b,'#ffc47935',C.gold,0)+t(x+a/2,y+b/2+7,'a²',C.blue,25)+t(x+a+(w-a)/2,y+b/2+7,'ab',C.green,25)+t(x+a/2,y+b+(h-b)/2+7,'ab',C.green,25)+t(x+a+(w-a)/2,y+b+(h-b)/2+7,'b²',C.gold,25)+t(x+a/2,21,'a',C.blue,20)+t(x+a+(w-a)/2,21,'b',C.gold,20)+t(x-12,y+b/2,'a',C.blue,20,'end')+t(x-12,y+b+(h-b)/2,'b',C.gold,20,'end')+t(413,95,'(a + b)²',C.ink,22)+t(413,130,'= a² + 2ab',C.ink,20)+t(413,158,'+ b²',C.ink,20),'A square partitioned into a squared, two ab rectangles and b squared (schematic)');}
 function triangle(force=false){const x0=65,y0=225,x1=365,y1=225-300/Math.sqrt(3);let s='<path d="M'+x0+' '+y0+' L'+x1+' '+y0+' L'+x1+' '+y1+' Z" fill="#78b9ff18" stroke="'+C.blue+'" stroke-width="3"/><path d="M343 225 L343 203 L365 203" stroke="'+C.ink+'" fill="none" stroke-width="2"/><path d="M130 225 A65 65 0 0 0 121.29 192.5" fill="none" stroke="'+C.gold+'" stroke-width="3"/>'+t(144,200,force?'30°':'θ',C.gold,23)+t(215,255,force?'10 cos 30° ≈ 8.66 N':'Adjacent',C.blue,20)+t(382,146,force?'5 N':'Opposite',C.green,21,'start')+t(201,121,force?'Force = 10 N':'Hypotenuse',C.ink,21)+line(x0,y0,x1,y1,C.gold,force?4:2);
 if(force)s+=line(x1,y1,x1-16,y1+2,C.gold,4)+line(x1,y1,x1-7,y1+15,C.gold,4);
 return svg(535,278,s,force?'Force and its horizontal and vertical components':'Right triangle with opposite, adjacent and hypotenuse relative to theta');}
 function circle(angle=60,arc=false){const cx=240,cy=140,R=106,p=angle*Math.PI/180,x=cx+R*Math.cos(p),y=cy-R*Math.sin(p);let s='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#78b9ff0b" stroke="'+C.blue+'" stroke-width="2"/>'+line(90,cy,390,cy,C.muted,1)+line(cx,12,cx,267,C.muted,1)+line(cx,cy,x,y,C.gold,3)+line(x,y,x,cy,C.green,2,'5 4')+line(cx,cy,x,cy,C.green,3)+dot(x,y,5,C.gold)+t(cx+(x-cx)/2,cy+23,'r cos θ',C.green,17)+t(x+13,(y+cy)/2,'r sin θ',C.green,17,'start')+'<path d="M'+(cx+R)+' '+cy+' A'+R+' '+R+' 0 0 0 '+x+' '+y+'" stroke="'+C.gold+'" fill="none" stroke-width="5"/>'+t(cx+41,cy-17,'θ',C.gold,22)+t(403,65,arc?'Arc s = rθ':'θ = 60°',C.gold,22,'start')+t(403,100,arc?'1 rad: s = r':'Radius = 1',C.ink,19,'start')+t(403,135,arc?'Full turn: 2π':'x = cos θ',C.ink,19,'start')+t(403,169,arc?'Half: π':'y = sin θ',C.ink,19,'start');
 return svg(620,283,s,arc?'Circle with radius, angle and arc length':'Unit circle with horizontal and vertical projections');}
 const pi=Math.PI, sin=Math.sin, cos=Math.cos, exp=Math.exp;
 const fig=(title,caption,draw)=>({title,caption,draw});
 const plots=(opts)=>()=>plot(opts);
 const diagram={
 'sets-notation':[
  fig('Number families fit inside one another','Every natural number is an integer; every integer is rational; every rational number is real; every real number is complex. The boxes show inclusion, not relative sizes.',sets),
  fig('One-way implication versus equivalence','Both +3 and −3 square to 9. Going from a sign to its square loses information; the reverse question has two possible answers.',()=>flow([['Allowed input','−3','Square it'],['Output','9','Could come from either sign'],['Allowed input','+3','Square it']])),
  fig('A visual picture of intersection','The overlap contains only 3. The union contains all five distinct numbers; the regions do not count 3 twice.',venn),
  fig('Read both restrictions on one number line','Solid endpoint dots include a value; an empty dot excludes it. The overlap of [3,7] and x>4 is (4,7]. The second band continues right beyond the displayed window.',()=>nr(['|x−5|≤2','x>4','Both'],[[[3,7,false,false]],[[4,9,true,"arrow"]],[[4,7,true,false]]],2,9,[2,3,4,5,6,7,8,9])),
  fig('From a problem to an admissible answer','An answer must be checked against the type of quantity and the problem’s restrictions before it is accepted.',()=>flow([['Identify','Length','Real, nonnegative'],['Solve','x² = 4','Two real roots'],['Check','−2 or +2','Length cannot be negative'],['Answer','2','Allowed solution']]))
 ],
 'algebra':[
  fig('Expand a product by breaking up a bracket','Each part inside the bracket is multiplied by the outside factor. Reverse the process to factorise.',()=>flow([['Original','5(x + 2)','One grouped expression'],['Multiply','5x + 5×2','Both terms receive the factor'],['Simplify','5x + 10','Same value for every x']])),
  fig('A power and a root undo each other for lengths','A 3-by-3 square contains nine unit squares; side length is the principal square root of area.',()=>svg(620,250,Array.from({length:9},(_,i)=>rect(58+(i%3)*64,25+Math.floor(i/3)*64,60,60,'#78b9ff40',C.blue,3)+t(88+(i%3)*64,60+Math.floor(i/3)*64,'1',C.ink,20)).join('')+t(153,244,'3 units',C.ink,21)+t(425,67,'3 × 3 = 9',C.blue,26)+t(425,111,'Area = 9',C.ink,22)+t(425,159,'√9 = 3',C.gold,26)+t(425,199,'Side = 3',C.ink,22),'Nine unit squares in a square of side three')),
  fig('Fractions need the same-sized pieces','The three bars show the same whole. One third has four twelfths and one quarter has three twelfths; seven twelfths is their sum.',frac),
  fig('Treat the equals sign as a balanced scale','Removing the same quantity from both pans preserves equality. You are undoing an operation, not merely moving a symbol.',balance),
  fig('An inverse relationship','In the ideal-gas example at fixed temperature and amount, p is proportional to 1/V. Doubling the volume halves the pressure.',plots({xmin:1,xmax:4,ymin:0,ymax:4.5,xlabel:'Relative volume V',ylabel:'Relative pressure p',xticks:[1,2,3,4],yticks:[0,1,2,3,4],curves:[{name:'p = 4/V',fn:x=>4/x}],points:[[1,4,'4',false,10,12],[2,2,'2']]}))
 ],
 'functions':[
  fig('A function behaves like a machine','The same rule accepts different allowed inputs. It gives exactly one output for each of them.',()=>flow([['Input','3','x'],['Rule','× 2, then + 1','f(x) = 2x + 1'],['Output','7','f(3)']])),
  fig('A removable gap in a graph','The reduced rule x+2 gives the same line everywhere except x=2. The open point represents the undefined original expression.',plots({xmin:-2,xmax:5,ymin:-1,ymax:8,xlabel:'Input x',ylabel:'Output f(x)',xticks:[-2,0,2,4],yticks:[0,2,4,6,8],curves:[{name:'(x²−4)/(x−2)',fn:x=>x+2,gap:2}],points:[[2,4,'Missing point',true,12,-12]]})),
  fig('Composition depends on the order','Doubling and adding three are two different machines. The same starting input can give different results if the order is reversed.',()=>table(['First operation','Second operation','Input → output'],[['Add 3','Double','4 → 7 → 14'],['Double','Add 3','4 → 8 → 11']])),
  fig('The same family, different parameters','Increasing the slope tilts the line; increasing the intercept shifts it vertically.',plots({xmin:-2,xmax:3,ymin:-4,ymax:8,xlabel:'Input x',ylabel:'Output y',xticks:[-2,-1,0,1,2,3],yticks:[-4,-2,0,2,4,6,8],curves:[{name:'y = x',fn:x=>x},{name:'y = 2x',fn:x=>2*x},{name:'y = x + 2',fn:x=>x+2}]})),
  fig('A calibration rule has a valid working range','The example line covers 0–50 °C. At 30 °C the model returns 7 V; extrapolating beyond the specified range is not established.',plots({xmin:0,xmax:60,ymin:0,ymax:13,xlabel:'Temperature (°C)',ylabel:'Output (V)',xticks:[0,10,20,30,40,50,60],yticks:[0,3,5,7,9,11,13],curves:[{name:'V = 0.2T + 1 (valid 0–50 °C)',fn:x=>x<=50?0.2*x+1:NaN}],points:[[30,7,'30 °C, 7 V',false,10,-12]],guides:[[30,0,30,7],[0,7,30,7]]}))
 ],
 'exponentials':[
  fig('Constant multiplication versus constant addition','Both start at 100. Repeated addition of 10 gives a line; multiplying by 1.1 produces increasing increments.',plots({xmin:0,xmax:8,ymin:80,ymax:225,xlabel:'Number of changes',ylabel:'Quantity',xticks:[0,2,4,6,8],yticks:[100,125,150,175,200,225],curves:[{name:'Add 10 each time',fn:x=>100+10*x},{name:'Multiply by 1.1',fn:x=>100*1.1**x}]})),
  fig('Undoing a power with a logarithm','A logarithm returns the exponent, not the base. In this example log₂ 8 = 3.',()=>flow([['Base','2','Raise to power 3'],['Power','2³ = 8','Forward operation'],['Logarithm','log₂ 8 = 3','Recover the exponent']])),
  fig('Temperature difference during idealised cooling','The temperature difference falls to 22.1 °C after one time constant, then approaches zero without reaching it at a finite time in the model.',plots({xmin:0,xmax:16,ymin:0,ymax:60,xlabel:'Time (minutes)',ylabel:'Difference (°C)',xticks:[0,4,8,12,16],yticks:[0,10,20,40,60],curves:[{name:'60e^(−t/4)',fn:x=>60*exp(-x/4)}],points:[[4,60/Math.E,'τ = 4 min',false,10,-12]],guides:[[4,0,4,60/Math.E]]})),
  fig('The exponential curve becomes a straight line in log coordinates','For the cooling model, ln(ΔT/ΔT₀) = −t/4. Its slope is −0.25 per minute.',plots({xmin:0,xmax:16,ymin:-4,ymax:0,xlabel:'Time (minutes)',ylabel:'ln(ΔT/ΔT₀)',xticks:[0,4,8,12,16],yticks:[-4,-3,-2,-1,0],curves:[{name:'−t/4',fn:x=>-x/4}]})),
  fig('Recognise different decay laws','The same numerical starting value does not guarantee the same physical rule. A fixed subtraction eventually reaches zero; an exponential keeps a positive fraction.',plots({xmin:0,xmax:8,ymin:0,ymax:100,xlabel:'Time',ylabel:'Quantity remaining',xticks:[0,2,4,6,8],yticks:[0,25,50,75,100],curves:[{name:'Linear: 100−20t (until zero)',fn:x=>x<=5?100-20*x:NaN},{name:'Exponential: 100 × 0.7ᵗ',fn:x=>100*.7**x}]}))
 ],
 'binomial':[
  fig('Read every part of a summation','For each value of k, evaluate the instruction to the right of sigma. A constant is evaluated at every counter value too.',sum),
  fig('Three slots and three different tools','The first choice determines what remains. The six possible orders illustrate 3! = 3×2×1 = 6.',()=>table(['First tool','Second then third','Possible orders'],[['A','B,C or C,B','ABC, ACB'],['B','A,C or C,A','BAC, BCA'],['C','A,B or B,A','CAB, CBA']])),
  fig('The four products in a squared binomial','Each rectangle represents one product. Two rectangles have area ab, explaining the middle coefficient 2. The sketch is not drawn to a specified a:b ratio.',area),
  fig('Exact result versus approximations','For (1+x)³ the second-order estimate tracks the exact answer more closely around x=0. A first-order estimate keeps only the linear change.',plots({xmin:0,xmax:.5,ymin:1,ymax:3.5,xlabel:'Fractional change x',ylabel:'Volume ratio',xticks:[0,.1,.2,.3,.4,.5],yticks:[1,1.5,2,2.5,3,3.5],curves:[{name:'Exact (1+x)³',fn:x=>(1+x)**3},{name:'First order 1+3x',fn:x=>1+3*x},{name:'Second order 1+3x+3x²',fn:x=>1+3*x+3*x*x}]})),
  fig('Omitted terms grow rapidly when x is not small','For the second-order approximation to (1+x)³, the omitted term is x³. At x=0.5 it is 125 times larger than at x=0.1.',plots({xmin:0,xmax:.5,ymin:0,ymax:.13,xlabel:'Fractional change x',ylabel:'Absolute error',xticks:[0,.1,.2,.3,.4,.5],yticks:[0,.025,.05,.075,.1,.125],curves:[{name:'Error = x³',fn:x=>x**3}],points:[[.1,.001,'0.001',false,10,-12],[.5,.125,'0.125',false,-12,18]]}))
 ],
 'equation-solving':[
  fig('Solving means finding an intersection','The line y=5+2x meets the horizontal line y=13 at x=4; both sides of the equation have the same value.',plots({xmin:0,xmax:6,ymin:0,ymax:18,xlabel:'Number of attachments x',ylabel:'Cost (£)',xticks:[0,1,2,3,4,5,6],yticks:[0,5,10,13,18],curves:[{name:'5 + 2x',fn:x=>5+2*x},{name:'Budget = 13',fn:x=>13}],points:[[4,13,'x = 4',false,10,-12]]})),
  fig('A quadratic can cross the axis twice','The parabola y=x²−2x−3 has roots −1 and 3. Its vertex is at (1,−4).',plots({xmin:-2,xmax:4,ymin:-5,ymax:6,xlabel:'x',ylabel:'y',xticks:[-2,-1,0,1,2,3,4],yticks:[-4,-2,0,2,4,6],curves:[{name:'x² − 2x − 3',fn:x=>x*x-2*x-3}],points:[[-1,0,'−1',false,-10,-10],[3,0,'3',false,10,-10],[1,-4,'Vertex',false,8,-10]]})),
  fig('Squaring may introduce an extra candidate','For √x=x−2, the value x=1 is a root of the squared equation but does not make the original statement true.',()=>table(['Candidate','√x','x−2','Original equal?'],[['1','1','−1','No'],['4','2','2','Yes']])),
  fig('Two equations, one simultaneous solution','The point (6,4) belongs to both lines. Every point on just one line fails at least one condition.',plots({xmin:0,xmax:10,ymin:0,ymax:10,xlabel:'Price x',ylabel:'Price y',xticks:[0,2,4,6,8,10],yticks:[0,2,4,6,8,10],curves:[{name:'y = 10−x',fn:x=>10-x},{name:'y = x−2',fn:x=>x-2}],points:[[6,4,'(6, 4)',false,10,-12]]})),
  fig('The context filters the mathematical answers','Negative and positive roots may both be valid mathematically. A length permits only the positive one.',()=>flow([['Equation','x² = 16','Mathematical condition'],['Roots','−4 and +4','Both satisfy the equation'],['Length','+4','Only nonnegative values']] ))
 ],
 'trigonometry':[
  fig('A radian connects a turn to curved distance','The arc length s equals radius r times angle θ in radians. A full circle has arc length 2πr.',()=>circle(57.2957795,true)),
  fig('Name the three sides relative to the angle','The opposite and adjacent sides depend on the chosen angle; the hypotenuse is always opposite the right angle. This is a schematic right triangle.',()=>triangle(false)),
  fig('Rotation gives repeating sine and cosine curves','Cosine begins at one and sine at zero. They repeat after 2π radians. The sine and cosine axes are values, not lengths with units.',plots({xmin:0,xmax:2*pi,ymin:-1.2,ymax:1.2,xlabel:'Angle θ (radians)',ylabel:'Ratio',xticks:[[0,'0'],[pi/2,'π/2'],[pi,'π'],[3*pi/2,'3π/2'],[2*pi,'2π']],yticks:[-1,-.5,0,.5,1],curves:[{name:'sin θ',fn:sin},{name:'cos θ',fn:cos}]})),
  fig('The unit circle makes the Pythagorean identity visible','The radius is one; the horizontal and vertical coordinates are cos θ and sin θ. Their squared sum equals one at every angle.',()=>circle(60,false)),
  fig('Resolving a 10 N force into components','The horizontal component uses cosine and the vertical one uses sine. The arrow represents the force; its horizontal and vertical projections represent its components.',()=>triangle(true))
 ],
 'waves':[
  fig('Amplitude and period on one time graph','The signal has amplitude 2 and period 2 seconds. The maximum and minimum are equally distant from the central value.',plots({xmin:0,xmax:4,ymin:-2.5,ymax:2.5,xlabel:'Time (s)',ylabel:'Signal value',xticks:[0,1,2,3,4],yticks:[-2,-1,0,1,2],curves:[{name:'2 sin(πt)',fn:x=>2*sin(pi*x)}],points:[[.5,2,'Peak',false,10,-8],[2.5,2,'Next peak',false,10,-8]]})),
  fig('A quarter-cycle phase difference','For a period of two seconds, adding π/2 to the argument produces a leftward shift of half a second.',plots({xmin:0,xmax:4,ymin:-1.4,ymax:1.4,xlabel:'Time (s)',ylabel:'Signal value',xticks:[0,1,2,3,4],yticks:[-1,0,1],curves:[{name:'sin(πt)',fn:x=>sin(pi*x)},{name:'sin(πt + π/2)',fn:x=>sin(pi*x+pi/2)}]})),
  fig('Snapshots of a right-travelling wave','For y=sin(πx−πt), peaks move 0.5 m right in 0.5 s. The wavelength is 2 m; the phase speed is 1 m/s.',plots({xmin:0,xmax:5,ymin:-1.4,ymax:1.4,xlabel:'Position x (m)',ylabel:'Wave value',xticks:[0,1,2,3,4,5],yticks:[-1,0,1],curves:[{name:'At t = 0 s',fn:x=>sin(pi*x)},{name:'At t = 0.5 s',fn:x=>sin(pi*x-pi/2)}],points:[[.5,1,'Peak 1',false,9,-8],[1,1,'Peak 2',false,10,-8]]})),
  fig('Superposition with opposite phase','The two waves are equal and opposite at every time, so their summed value is zero in a linear model.',plots({xmin:0,xmax:4,ymin:-1.4,ymax:1.4,xlabel:'Time (s)',ylabel:'Signal value',xticks:[0,1,2,3,4],yticks:[-1,0,1],curves:[{name:'Wave 1',fn:x=>sin(pi*x)},{name:'Wave 2 (opposite phase)',fn:x=>-sin(pi*x)},{name:'Sum = 0',fn:()=>0}]})),
  fig('Harmonics build a more complex repeated form','The curve combines a fundamental sine wave with a third harmonic at one-third of its amplitude; it is not a perfect square wave.',plots({xmin:0,xmax:4,ymin:-1.5,ymax:1.5,xlabel:'Time (s)',ylabel:'Signal value',xticks:[0,1,2,3,4],yticks:[-1,0,1],curves:[{name:'Fundamental',fn:x=>sin(pi*x)},{name:'Third harmonic / 3',fn:x=>sin(3*pi*x)/3},{name:'Sum',fn:x=>sin(pi*x)+sin(3*pi*x)/3}]}))
 ]
 };
 function render(id,index){const f=diagram[id.split(':')[1]]?.[index];if(!f)return window.SFS_ZERO_FIGURES?.render(id,index)||'';return '<figure class="kb-teach-figure" aria-label="'+esc(f.title)+'"><h3>'+esc(f.title)+'</h3><div class="kb-teach-illustration">'+f.draw()+'</div><figcaption>'+esc(f.caption)+'</figcaption></figure>'}
 // Place the visual immediately after the paragraph introducing its concept.
 const placement={'sets-notation':[4,4,1,2,1],algebra:[3,1,1,0,0],functions:[0,2,0,0,1],exponentials:[1,0,1,0,1],binomial:[2,0,0,2,1],'equation-solving':[2,3,2,2,0],trigonometry:[1,1,0,0,1],waves:[2,1,2,1,0]};
 const after=(id,index,count)=>window.SFS_ZERO_LESSONS?.[id.split(':')[1]]?0:Math.min(count-1,placement[id.split(':')[1]]?.[index]??count-1);
 window.SFS_TEACH_FIGURES={render,diagram,after,helpers:{C,colours,esc,t,line,rect,dot,svg,flow,table,plot,circle}};
})();
