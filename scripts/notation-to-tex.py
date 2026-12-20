#!/usr/bin/env python3
"""Conservative conversion of legacy display notation into TeX source.

This produces source for offline MathML compilation. It is not a symbolic
algebra engine: retain ambiguous division/grouping as explicit slash notation.
Curated overrides are checked first; prose-only relationships retain their text.
"""
import json,sys,re,unicodedata
from pathlib import Path
SUP=dict(zip('¹²³⁴⁵⁶⁷⁸⁹⁰⁺⁻⁽⁾ⁿᵃᵇᵈᵉᵍᵏᵐᵖᵗⁱʲʸˡˣᶜᶿᴰᴳᴸᴺᵀ','1234567890+-()nabdegkmptijylxcθDGLNT'))
SUB=dict(zip('₀₁₂₃₄₅₆₇₈₉₊₋₌ₐₑₓₕₖₗₘₙₚₛₜᵢⱼᵤᵥᵦᵧ','0123456789+-=aexhklmnpstijuvβy'))
GREEK={c:'\\'+name+' ' for c,name in zip('ΓΔΛΣΦΩαβγδεζηθκλμνξπρστφχψω','Gamma Delta Lambda Sigma Phi Omega alpha beta gamma delta epsilon zeta eta theta kappa lambda mu nu xi pi rho sigma tau phi chi psi omega'.split())}
SYMS={**GREEK,'∆':r'\Delta ','∇':r'\nabla ','∂':r'\partial ','∫':r'\int ','∮':r'\oint ','∞':r'\infty ','±':r'\pm ','∓':r'\mp ','×':r'\times ','·':r'\cdot ','⊗':r'\otimes ','⊥':r'\perp ','≤':r'\leq ','≥':r'\geq ','≲':r'\lesssim ','≈':r'\approx ','→':r'\to ','⇒':r'\Rightarrow ','⇔':r'\Leftrightarrow ','∈':r'\in ','∃':r'\exists ','∀':r'\forall ','∪':r'\cup ','∩':r'\cap ','⊂':r'\subset ','∘':r'\circ ','ℏ':r'\hbar ','ℓ':r'\ell ','ℒ':r'\mathcal{L}','ℱ':r'\mathcal{F}','ℕ':r'\mathbb{N}','ℤ':r'\mathbb{Z}','ℚ':r'\mathbb{Q}','ℝ':r'\mathbb{R}','ℂ':r'\mathbb{C}','⟨':r'\langle ','⟩':r'\rangle ','‖':r'\Vert ','∥':r'\Vert ','′':r'\prime ','″':r'\prime\prime ','†':r'\dagger ','°':r'^{\circ}','…':r'\ldots ','½':r'\frac{1}{2}','−':'-','–':'-','𝓏':'z','𝑐':'c','%':r'\%','&':r'\&','#':r'\#','$':r'\$','~':r'\sim '}
OPS={'sin','cos','tan','sec','csc','cot','sinh','cosh','tanh','arcsin','arccos','arctan','ln','log','exp','det','min','max','lim','gcd','mod','arg','rank','nullity','tr','atan2','asinh','acosh','atanh','Var','Res','Re','Im','proj','erf'}
LATEX_OPS={'sin','cos','tan','sec','csc','cot','sinh','cosh','tanh','arcsin','arccos','arctan','ln','log','exp','det','min','max','lim','gcd','arg','Re','Im'}
UNITS={'Pa','kPa','MPa','GPa','N','J','kg','mm','cm','km','Hz','kHz','rad','m','s','W','kW','MW','K','V','A','eV','keV','MeV','mol','tonne','dB','mbar'}
# multi-character symbols used in legacy authored equations; don't guess all concatenations
LABELS='max min local nom root tip fine coarse ref model reference centroid th cond conv rad sur rms ext int modal plastic elastic thermal creep total mechanical bypass core out in displaced perp net Carnot gen true odd even xy xx yy zz xz yz vm cr SB HP R L eq rev'.split()
# Curated cases where Unicode limits, vectors or ambiguous adjacency deserve particular care.
OVERRIDES={
 'Av = λv':r'A\mathbf{v}=\lambda\mathbf{v}', 'Ku = F':r'\mathbf K\mathbf u=\mathbf F','Ax = b':r'A\mathbf{x}=\mathbf{b}',
 'Kφ = ω²Mφ':r'\mathbf K\boldsymbol\phi=\omega^2\mathbf M\boldsymbol\phi', 'Kφ=ω²Mφ':r'\mathbf K\boldsymbol\phi=\omega^2\mathbf M\boldsymbol\phi',
 'σ′=QᵀσQ':r'\boldsymbol\sigma^{\prime}=Q^{\mathsf T}\boldsymbol\sigma Q', 'ds²=gᵢⱼdqⁱdqʲ':r'ds^2=g_{ij}\,dq^i dq^j',
 'kₑ = k[[1,−1],[−1,1]]':r'\mathbf k_e=k\begin{bmatrix}1&-1\\-1&1\end{bmatrix}',
 'A⁻¹=(1/(ad−bc))[[d,−b],[−c,a]]':r'A^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}',
 'σ₁,₂ = (σₓ + σᵧ)/2 ± √[((σₓ − σᵧ)/2)² + τₓᵧ²]':r'\sigma_{1,2}=\frac{\sigma_x+\sigma_y}{2}\pm\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}',
 'σᵥ = √{[(σ₁−σ₂)²+(σ₂−σ₃)²+(σ₃−σ₁)²]/2}':r'\sigma_v=\sqrt{\frac{(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2}{2}}',
 'x = (−b ± √(b²−4ac))/(2a)':r'x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}',
 'mẍ + cẋ + kx = F(t)':r'm\ddot{x}+c\dot{x}+kx=F(t)',
 'mẍ+cẋ+kx=F(t)':r'm\ddot{x}+c\dot{x}+kx=F(t)',
 'Mü+Cū+Ku=F(t)':r'M\ddot{u}+C\dot{u}+Ku=F(t)', # legacy accents: equation of motion, not literal umlaut/macron
 '∂T/∂t = α∇²T':r'\frac{\partial T}{\partial t}=\alpha\nabla^2 T',
 'EI d²w/dx² = M(x)':r'EI\frac{d^2 w}{dx^2}=M(x)',
 'd/dt(∂L/∂q̇ᵢ)−∂L/∂qᵢ=0':r'\frac{d}{dt}\left(\frac{\partial L}{\partial\dot q_i}\right)-\frac{\partial L}{\partial q_i}=0',
 'A=UΣVᵀ':r'A=U\Sigma V^{\mathsf T}',
 'A = PDP⁻¹':r'A=PDP^{-1}', 'A=PDP⁻¹':r'A=PDP^{-1}',
 'Σ roots=−aₙ₋₁/aₙ':r'\sum\text{roots}=-\frac{a_{n-1}}{a_n}',
 'f(z)=Σₙ₌₋∞∞ cₙ(z−a)ⁿ':r'f(z)=\sum_{n=-\infty}^{\infty} c_n(z-a)^n',
 'f(x)~a₀/2+Σₙ≥1[aₙcos(nπx/L)+bₙsin(nπx/L)]':r'f(x)\sim\frac{a_0}{2}+\sum_{n\ge1}\left[a_n\cos\left(\frac{n\pi x}{L}\right)+b_n\sin\left(\frac{n\pi x}{L}\right)\right]',
 'aₙ=(1/L)∫₋Lᴸ f(x)cos(nπx/L)dx':r'a_n=\frac1L\int_{-L}^L f(x)\cos\left(\frac{n\pi x}{L}\right)\,dx',
 'bₙ=(1/L)∫₋Lᴸ f(x)sin(nπx/L)dx':r'b_n=\frac1L\int_{-L}^L f(x)\sin\left(\frac{n\pi x}{L}\right)\,dx',
 '(1/T)∫₀ᵀ ‖f‖²dt=Σₙ₌₋∞∞ ‖cₙ‖²':r'\frac1T\int_0^T |f|^2\,dt=\sum_{n=-\infty}^\infty|c_n|^2',
 'F(ω)=∫₋∞∞ f(t)e^(−iωt)dt':r'F(\omega)=\int_{-\infty}^{\infty} f(t)e^{-i\omega t}\,dt',
 'F(s)=∫₀∞ f(t)e^(−st)dt':r'F(s)=\int_0^\infty f(t)e^{-st}\,dt',
 '∫₋∞∞ dx/(x²+a²)=π/a':r'\int_{-\infty}^{\infty}\frac{dx}{x^2+a^2}=\frac{\pi}{a}',
 'Σ(a uₖ+b vₖ)=aΣuₖ+bΣvₖ':r'\sum_k(au_k+bv_k)=a\sum_k u_k+b\sum_k v_k',
 'P(A given B)=P(A∩B)/P(B)':r'P(A\mid B)=\frac{P(A\cap B)}{P(B)}',
 'P(A given B)=P(B given A)P(A)/P(B)':r'P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}',
 'L=qSCᴸ':r'L=qS C_L','D=qSCᴰ':r'D=qS C_D',
 'δWᵢₙₜ=δWₑₓₜ':r'\delta W_{\mathrm{int}}=\delta W_{\mathrm{ext}}',
 'h_{n+1}=r h_n':r'h_{n+1}=rh_n',
 'Γⁱⱼₖ=½gⁱˡ(∂ⱼgₗₖ+∂ₖgₗⱼ−∂ₗgⱼₖ)':r'\Gamma^i{}_{jk}=\frac12 g^{il}(\partial_jg_{lk}+\partial_kg_{lj}-\partial_lg_{jk})',
 'q̈ⁱ+Γⁱⱼₖq̇ʲq̇ᵏ=0':r'\ddot q^i+\Gamma^i{}_{jk}\dot q^j\dot q^k=0',
 '∇·u=∂uₓ/∂x+∂uᵧ/∂y+∂u𝓏/∂z':r'\nabla\cdot\mathbf u=\frac{\partial u_x}{\partial x}+\frac{\partial u_y}{\partial y}+\frac{\partial u_z}{\partial z}',
 '∇T = [∂T/∂x, ∂T/∂y, ∂T/∂z]ᵀ':r'\nabla T=\begin{bmatrix}\partial T/\partial x\\\partial T/\partial y\\\partial T/\partial z\end{bmatrix}',
 'ΣF=ṁ(Vout−Vin) (steady single-inlet/outlet vector form)':r'\sum\mathbf F=\dot m(\mathbf V_{\mathrm{out}}-\mathbf V_{\mathrm{in}})\quad\text{(steady single-inlet/outlet vector form)}',
}
# Additional explicit transcriptions for script conventions and integral limits.
OVERRIDES.update({
 'M ü+C u̇+Ku=F(t)':r'M\ddot u+C\dot u+Ku=F(t)',
 'L=∫ₜ₀ᵗ₁ √((x′(t))²+(y′(t))²) dt':r'L=\int_{t_0}^{t_1}\sqrt{(x^{\prime}(t))^2+(y^{\prime}(t))^2}\,dt',
 'V′ᵃ=(∂x′ᵃ/∂xᵇ)Vᵇ':r'{V^{\prime}}^a=\frac{\partial {x^{\prime}}^a}{\partial x^b}V^b',
 'ω′_a=(∂xᵇ/∂x′ᵃ)ω_b':r'\omega^{\prime}_a=\frac{\partial x^b}{\partial {x^{\prime}}^a}\omega_b',
 'E=Qr̂/(4πε₀r²)':r'\mathbf E=\frac{Q\hat{\mathbf r}}{4\pi\epsilon_0r^2}',
 '∫ᵦᵃ f(x) dx=−∫ₐᵇ f(x) dx':r'\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx',
 '∫ₐᵇ f(g(x))g′(x) dx=∫_(g(a))^(g(b)) f(u) du':r'\int_a^b f(g(x))g^{\prime}(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du',
 '∫ₐ∞ f(x) dx=limᵦ→∞ ∫ₐᵇ f(x) dx':r'\int_a^\infty f(x)\,dx=\lim_{b\to\infty}\int_a^b f(x)\,dx',
 'e^(At)=Σₙ₌₀∞(At)ⁿ/n!':r'e^{At}=\sum_{n=0}^\infty\frac{(At)^n}{n!}',
 'P_N(x)=Σₙ₌₀ᴺ f^(n)(a)(x−a)ⁿ/n!':r'P_N(x)=\sum_{n=0}^N\frac{f^{(n)}(a)(x-a)^n}{n!}',
 '∫₁∞ x⁻ᵖ dx=1/(p−1) for p>1; diverges for p≤1':r'\int_1^\infty x^{-p}\,dx=\frac{1}{p-1}\quad(p>1);\quad\text{diverges for }p\le1',
 '∫ₜ∞ e^(−λx) dx=e^(−λt)/λ':r'\int_t^\infty e^{-\lambda x}\,dx=\frac{e^{-\lambda t}}{\lambda}',
 'Kₑ=∫Ωₑ BᵀDB dΩ':r'K_e=\int_{\Omega_e} B^{\mathsf T}DB\,d\Omega',
 'S=(h/3)[f₀+4Σodd fᵢ+2Σeven fᵢ+fₙ]':r'S=\frac h3\left[f_0+4\sum_{i\,\mathrm{odd}}f_i+2\sum_{i\,\mathrm{even}}f_i+f_n\right]',
 'Δε/2=(σ′f/E)(2Nf)ᵇ+ε′f(2Nf)ᶜ':r'\frac{\Delta\epsilon}{2}=\frac{\sigma_f^{\prime}}{E}(2N_f)^b+\epsilon_f^{\prime}(2N_f)^c',
 '∫₀¹ f(x) dx=limₑ→₀₊ ∫ₑ¹ f(x) dx':r'\int_0^1 f(x)\,dx=\lim_{e\to0^+}\int_e^1 f(x)\,dx',
 'limₓ→ₐ f(x)=L ⇔ limₓ→ₐ₋ f(x)=limₓ→ₐ₊ f(x)=L':r'\lim_{x\to a} f(x)=L\iff\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L',
 'limₓ→ₐ f(x)=f(a)':r'\lim_{x\to a}f(x)=f(a)',
 'limₓ→₀ sin(x)/x=1':r'\lim_{x\to0}\frac{\sin x}{x}=1',
 'limₓ→∞ 1/x=0':r'\lim_{x\to\infty}\frac1x=0',
 'f′(x)=limₕ→₀ [f(x+h)−f(x)]/h':r'f^{\prime}(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h',
 'limₓ→±∞ f(x)=L':r'\lim_{x\to\pm\infty}f(x)=L',
 'M = Fd⊥':r'M=Fd_\perp',
 'σₐ=(σmax−σmin)/2':r'\sigma_a=\frac{\sigma_{\max}-\sigma_{\min}}2',
 'σₘ=(σmax+σmin)/2':r'\sigma_m=\frac{\sigma_{\max}+\sigma_{\min}}2',
 'R=σmin/σmax':r'R=\frac{\sigma_{\min}}{\sigma_{\max}}',
})
OVERRIDES.update({
 '∮_∂V F·n dS=∫_V ∇·F dV':r'\oint_{\partial V}\mathbf F\cdot\mathbf n\,dS=\int_V\nabla\cdot\mathbf F\,dV',
 '∮_∂S F·dr=∫_S(∇×F)·n dS':r'\oint_{\partial S}\mathbf F\cdot d\mathbf r=\int_S(\nabla\times\mathbf F)\cdot\mathbf n\,dS',
 'fα=(Cβ−C₀)/(Cβ−Cα)':r'f_\alpha=\frac{C_\beta-C_0}{C_\beta-C_\alpha}',
 'fβ=(C₀−Cα)/(Cβ−Cα)':r'f_\beta=\frac{C_0-C_\alpha}{C_\beta-C_\alpha}',
 '‖∫_arc f(z)dz‖≤πR max_arc ‖f(z)‖':r'\left|\int_{\mathrm{arc}} f(z)\,dz\right|\leq\pi R\max_{\mathrm{arc}}|f(z)|',
 'x̄=Σᵢxᵢ/n':r'\bar{x}=\frac{\sum_i x_i}{n}',
 's²=Σᵢ(xᵢ−x̄)²/(n−1)':r's^2=\frac{\sum_i(x_i-\bar x)^2}{n-1}',
 'sample s = √[Σ(xᵢ−x̄)²/(n−1)]':r's=\sqrt{\frac{\sum_i(x_i-\bar x)^2}{n-1}}\quad\text{(sample standard deviation)}',
 'θ = TL/(GJ)':r'\theta=\frac{TL}{GJ}',
 'Kᵦ = E/[3(1 − 2ν)]':r'K_b=\frac{E}{3(1-2\nu)}',
 '∇f=Σᵢ eᵢ (1/hᵢ)∂ᵢf':r'\nabla f=\sum_i\frac{\mathbf e_i}{h_i}\partial_i f',
 '∇·F=(1/r)d(rF_r)/dr':r'\nabla\cdot\mathbf F=\frac1r\frac{d(rF_r)}{dr}',
 '∇²f=(1/r²)d(r² df/dr)/dr':r'\nabla^2 f=\frac1{r^2}\frac{d}{dr}\left(r^2\frac{df}{dr}\right)',
 '∫∫_D f(x,y)dA=∫∫_U f(x(u,v),y(u,v))‖det J‖du dv':r'\iint_D f(x,y)\,dA=\iint_U f(x(u,v),y(u,v))|\det J|\,du\,dv',
 'Kₑ=∫Ωₑ BᵀDB dΩ':r'\mathbf K_e=\int_{\Omega_e}\mathbf B^{\mathsf T}\mathbf D\mathbf B\,d\Omega',
})
SUB['𝓏']='z'
# Explicit suffixes used in canonical teaching notation. Match the entire
# contiguous symbol, not arbitrary adjacent letters in mathematical products.
SUFFIX={**{x:x for x in LABELS},'th':'th','gen':'gen','nom':'nom','avg':'avg','cr':'cr','fine':'fine','coarse':'coarse'}
EXACT_LABELS={x:x[0]+'_{\\mathrm{'+x[1:]+'}}' for x in ['cp','cv','rp','Ti','Ts','Tsur','Wb','Qin','Qout','Win','QL','QH','Pcr','Fn','Vout','Vin','Fext','Fint','Rcond','Rconv','Lc','kf','Sf','Qref','Qfine','Qcoarse','Tref','Qmodel','Qreference','Nf','Vf','Vm','Ef','Em','Mmax','Icentroid','Uout','Uin','Qnet','XQ','Sgen','Qtotal','Qin','Qout']}
EXACT_LABELS.update({'COPR':r'\mathrm{COP}_R','COPHP':r'\mathrm{COP}_{\mathrm{HP}}','ωn':r'\omega_n','fn':r'f_n','αth':r'\alpha_{\mathrm{th}}','εth':r'\epsilon_{\mathrm{th}}','fα':r'f_\alpha','fβ':r'f_\beta','Cα':r'C_\alpha','Cβ':r'C_\beta'})
# Translate explicit superscripts/subscripts even when contiguous. Preserve prose as upright text.
def txt(s):
 return r'\text{'+''.join({'\\':r'\textbackslash{}','{':r'\{','}':r'\}','%':r'\%','&':r'\&','#':r'\#','$':r'\$','_':r'\_','^':r'\textasciicircum{}','~':r'\textasciitilde{}'}.get(c,c) for c in s)+'}'

def balanced(s,i):
 o=s[i];close={'(':')','[':']','{':'}'}[o];stack=[close]
 for j in range(i+1,len(s)):
  if s[j] in '([{':stack.append({'(':')','[':']','{':'}'}[s[j]])
  elif s[j] in ')]}':
   if s[j]!=stack[-1]:return None
   stack.pop()
   if not stack:return j
 return None

def top_positions(s,chars):
 idx=[];i=0;bars=False
 while i<len(s):
  c=s[i]
  if c in '([{':
   j=balanced(s,i)
   if j is not None:i=j+1;continue
  # Only skip properly paired vertical absolute values; don't try to parse conditional bars.
  if c=='|' and s.count('|')%2==0:bars=not bars
  if c in chars and not bars:idx.append(i)
  i+=1
 return idx

def unwrap(s):
 return s[1:-1] if len(s)>1 and s[0] in '([{' and balanced(s,0)==len(s)-1 else s

def groupable(x):
 if not x:return False
 if x[0] in '([{':return balanced(x,0)==len(x)-1
 # An isolated symbolic product without spaces, operators or multiple division signs.
 return not re.search(r'[\s=,+−\-;<>:∫∮Σ]',x) and not re.search(r'[A-Za-z]{4,}',x)

def convert(s,allow_frac=True):
 s=s.strip()
 if not s:return ''
 if s in OVERRIDES:return OVERRIDES[s]
 # Isolate top-level equations/addends without altering associativity.
 if allow_frac:
  positions=top_positions(s,'=;,+−±∓<>≤≥≈⇒⇔')
  if positions:
   out=[];start=0
   for j in positions:
    out.append(convert(s[start:j]));out.append(SYMS.get(s[j],s[j]));start=j+1
   out.append(convert(s[start:]));return ''.join(out)
  slash=top_positions(s,'/')
  if len(slash)==1:
   j=slash[0];a,b=s[:j].strip(),s[j+1:].strip()
   # Keep slash for quantities with ungrouped factors following the divisor,
   # text or a governing operator. A simple derivative or grouped quotient is safe.
   if a and b and not any(c in a for c in '∫∮Σ') and not re.search(r'\b[A-Za-z]{4,}\b',a) and groupable(b) and (groupable(a) or (a.startswith('√') and not re.search(r'\s',a))) and not (b[0].isdigit() and re.search(r'[A-Za-zα-ω]',b)):
    return r'\frac{'+convert(unwrap(a),False)+'}{'+convert(unwrap(b),False)+'}'
 # Lexically preserve legacy symbols. Converting grouped subexpressions recursively
 # makes fractions in radicals, denominators, and function arguments typeset.
 out=[];i=0
 while i<len(s):
  c=s[i]
  if c.isspace():
   out.append(r'\, ' if i and i+1<len(s) and (s[i-1].isalnum() and s[i+1].isalpha()) else ' ');i+=1;continue
  if c=='[' and s[i:i+2]=='[[':
   j=balanced(s,i)
   if j is not None:
    inner=s[i+1:j];rows=[];q=0
    while q<len(inner) and inner[q]=='[':
     end=balanced(inner,q)
     if end is None:break
     bits=top_positions(inner[q+1:end],',');st=0;cells=[];row=inner[q+1:end]
     for n in bits+[len(row)]:cells.append(convert(row[st:n]));st=n+1
     rows.append('&'.join(cells));q=end+1
     while q<len(inner) and inner[q] in ', ':q+=1
    if q==len(inner) and rows:
     out.append(r'\begin{bmatrix}'+r'\\'.join(rows)+r'\end{bmatrix}');i=j+1;continue
  if c=='√':
   j=i+1
   while j<len(s) and s[j].isspace():j+=1
   if j<len(s):
    if s[j] in '([{':
     end=balanced(s,j)
     if end is not None:out.append(r'\sqrt{'+convert(s[j+1:end])+'}');i=end+1;continue
    m=re.match(r'(?:\d+(?:\.\d+)?|[^\s=,+−;])['+re.escape(''.join(SUB)+''.join(SUP))+']*',s[j:])
    if m:out.append(r'\sqrt{'+convert(m.group(),False)+'}');i=j+len(m.group());continue
   out.append(txt(c));i+=1;continue
  if c in '([{':
   j=balanced(s,i)
   if j is not None:
    mid=s[i+1:j];o,cl={'(':('(',')'),'[':('[',']'),'{':(r'\{',r'\}') }[c];out.append(r'\left'+o+convert(mid)+r'\right'+cl);i=j+1;continue
  # Group Unicode scripts on the preceding atom. Explicit legacy _() and ^()
  # similarly preserve the whole suffix rather than treating it as multiplication.
  if c in SUP or c in SUB or c in '_^':
   kind='^' if c in SUP or c=='^' else '_';mp=SUP if kind=='^' else SUB
   if c in '_^':
    j=i+1
    if j<len(s) and s[j] in '([{':
     end=balanced(s,j)
     if end is not None:val=convert(s[j+1:end]);i=end+1
     else:val=txt(c);i+=1
    else:
     m=re.match(r'[A-Za-z]+|\d+|[^\s]',s[j:]);v=m.group() if m else '';i=j+len(v);val=(r'\mathrm{'+v+'}' if len(v)>1 and v.isalpha() else convert(v,False))
   else:
    j=i
    while j<len(s) and s[j] in mp:j+=1
    # Sum/integral limits sometimes use normal infinity glyphs in the legacy text.
    val=convert(''.join(mp[ch] for ch in s[i:j]),False);i=j
   if not out:out.append('{}')
   out.append(kind+'{'+val+'}');continue
  if c in '′″†°':
   if c=='°':out.append(r'^{\circ}')
   else:
    # Prime and derivative notation are superscripts of preceding atom.
    j=i
    while j<len(s) and s[j] in '′″†':j+=1
    out.append('^{'+''.join(SYMS[t].strip() for t in s[i:j])+'}');i=j;continue
   i+=1;continue
  # Detect combining accents on a letter, including precomposed macron/dot symbols.
  nfd=unicodedata.normalize('NFD',c)
  if len(nfd)>1 and nfd[-1] in '\u0302\u0304\u0307\u0308' or (i+1<len(s) and s[i+1] in '\u0302\u0304\u0307\u0308'):
   if len(nfd)>1:base,mark=nfd[0],nfd[-1];i+=1
   else:base,mark=c,s[i+1];i+=2
   out.append('\\'+{'\u0302':'hat','\u0304':'bar','\u0307':'dot','\u0308':'ddot'}[mark]+'{'+SYMS.get(base,base).strip()+'}');continue
  if c=='Σ':
   out.append(r'\sum ' if not re.search(r'A\s*=\s*UΣV',s) else r'\Sigma ');i+=1;continue
  if c in SYMS:
   m=re.match(r'[A-Za-z]+',s[i+1:]);word=m.group() if m else ''
   if c in GREEK and len(word)>1 and word in SUFFIX:
    out.append(SYMS[c]+'_{\\mathrm{'+word+'}}');i+=1+len(word);continue
   if c+word in EXACT_LABELS:
    out.append(EXACT_LABELS[c+word]);i+=1+len(word);continue
   # Infinity adjacent to a scalar (T∞ etc) is a subscript in the legacy notation.
   out.append(SYMS[c]);i+=1;continue
  if c in '{}':out.append('\\'+c);i+=1;continue
  if c.isascii() and c.isalpha():
   # Operators may be followed directly by Greek or by a variable letter.
   op=next((x for x in sorted(OPS,key=len,reverse=True) if s.startswith(x,i) and (len(x)>2 or x in {'ln','Re','Im','tr'})),None)
   m=re.match(r'[A-Za-z]+',s[i:]);word=m.group();
   if word in EXACT_LABELS:out.append(EXACT_LABELS[word]);i+=len(word);continue
   if i+len(word)<len(s) and s[i+len(word)]=='∞' and len(word)==1:out.append(word+r'_{\infty}');i+=len(word)+1;continue
   if op and (word==op or op in {'sin','cos','tan','sinh','cosh','tanh','ln','exp','log','atan2','tr','det'}):out.append('\\'+op+' ' if op in LATEX_OPS else r'\operatorname{'+op+'}');i+=len(op);continue
   # Recognise common labels appended to a single base symbol, e.g. Qfine.
   lab=next((x for x in LABELS if word[1:]==x),None) if len(word)>2 else None
   if lab:out.append(word[0]+'_{\\mathrm{'+lab+'}}');i+=len(word);continue
   if word in OPS:out.append('\\'+word+' ' if word in LATEX_OPS else r'\operatorname{'+word+'}')
   elif word in UNITS and len(word)>1:out.append(r'\mathrm{'+word+'}')
   elif len(word)>=4:out.append(txt(word))
   else:out.append(word)
   i+=len(word);continue
  if not c.isascii():out.append(txt(c));i+=1;continue
  if c=='\\':out.append(r'\backslash ')
  elif c=='&':out.append(r'\&')
  elif c=='|':out.append(r'\vert ')
  else:out.append(c)
  i+=1
 return ''.join(out)

# Explicit radical groupings and variable products, not unit abbreviations.
OVERRIDES.update({
 'uᵧ≈√Σ(cᵢuᵢ)²':r'u_y\approx\sqrt{\sum_i(c_i u_i)^2}',
 'ω_(n)=c√λ_(n)=cnπ/L':r'\omega_n=c\sqrt{\lambda_n}=\frac{cn\pi}{L}',
 'ζ=c/(2√(km))':r'\zeta=\frac{c}{2\sqrt{km}}',
})
# Structural stiffness worked example: explicit grouping and units.
OVERRIDES.update({
 '[[20,−10],[−10,20]]·[u₁,u₂]ᵀ=[30,0]ᵀ':r'\begin{bmatrix}20&-10\\-10&20\end{bmatrix}\begin{bmatrix}u_1\\u_2\end{bmatrix}=\begin{bmatrix}30\\0\end{bmatrix}',
 '20u₁−10u₂=30':r'20u_1-10u_2=30',
 '−10u₁+20u₂=0':r'-10u_1+20u_2=0',
 'u₁=2u₂':r'u_1=2u_2',
 '20(2u₂)−10u₂=30':r'20(2u_2)-10u_2=30',
 '30u₂=30':r'30u_2=30',
 'u₂=1 mm':r'u_2=1\,\mathrm{mm}',
 '20(2)−10(1)=30 N':r'20(2)-10(1)=30\,\mathrm N',
 '−10(2)+20(1)=0 N':r'-10(2)+20(1)=0\,\mathrm N',
})
# Preserve explicitly prose-only teaching relationships as prose rather than fake equations.
def is_prose(s):
 return not re.search(r'[=≈≤≥∫∮∇∂√∈<>^⁰¹²³⁴ⁿ]',s) and bool(re.search(r'[A-Za-z]{3,}\s+[A-Za-z]{3,}\s+[A-Za-z]{3,}',s))

def format_latex(s):
 if is_prose(s):return None
 if s in OVERRIDES:return OVERRIDES[s]
 positions=top_positions(s,';')
 if positions:
  start=0;rows=[]
  for i in positions+[len(s)]:rows.append(convert(s[start:i]));start=i+1
  return r'\begin{gathered}'+r'\\'.join(rows)+r'\end{gathered}'
 # For ambiguous legacy descriptive qualifiers, retain the exact wording as upright text.
 # Long comma/semicolon-separated clauses stay separate display lines at rendering time.
 return convert(s)

if __name__=='__main__':
 lines=json.load(sys.stdin)
 json.dump({s:format_latex(s) for s in lines},sys.stdout,ensure_ascii=False,indent=1)
