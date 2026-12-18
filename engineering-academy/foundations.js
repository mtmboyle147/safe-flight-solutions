/* Original scaffolded explanations: recall foundations, derive relationships,
   work an example, then progress to the existing engineering depth.
   Every numerical example is educational, not approved design data. */
(() => {
const lessons={};
const lines=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean);
const add=(id,pre,basis,derive,example,question,answer)=>{
 if(lessons[id])throw Error('Duplicate foundation '+id);
 lessons[id]={prerequisites:pre?pre.split(' '):[],basics:lines(basis),derivation:lines(derive),example:lines(example),question,answer};
};
// Engineering mathematics
add('units','',`A quantity is a number multiplied by a unit. The number 10 alone does not say whether something is 10 metres long or 10 millimetres long. Dimensions are the underlying physical types — length, mass, time and temperature — whereas units are the chosen scales for those dimensions.
Prefixes describe powers of ten: kilo = 10³, milli = 10⁻³, micro = 10⁻⁶, mega = 10⁶, giga = 10⁹. When converting an area, square the length conversion; for volume, cube it. This is a common source of large errors.
A coherent structural unit system is N, mm, tonne, s and MPa; Newtons are then tonne·mm/s². In SI, use N, m, kg, s and Pa. Check material data, geometry and load units before solving.`,`Pressure or stress = force / area. 1 Pa = 1 N/m².
Since 1 mm = 10⁻³ m, 1 mm² = 10⁻⁶ m².
Thus 1 N/mm² = 10⁶ N/m² = 1 MPa. Similarly 1 GPa = 10³ MPa.
A joule is a newton-metre: 1 N·m = 1,000 N·mm.`,`Convert a 0.02 m × 0.005 m cross-section to 20 mm × 5 mm.
Its area is 100 mm² = 1×10⁻⁴ m², not 0.1 m².
Apply F = 1,500 N: stress = 1,500/100 = 15 N/mm² = 15 MPa.
In SI the same calculation is 1,500/(1×10⁻⁴) = 15,000,000 Pa. The answers agree.`,'Why must a length conversion be squared for area?','Area is the product of two lengths; 1 m² = 1,000 mm × 1,000 mm = 1,000,000 mm².');
add('vectors','units',`A scalar such as temperature or mass needs only a value. A vector needs a magnitude and a direction: a 100 N force pointing east is different from one pointing north. Write a vector as its projections on perpendicular axes, for example F = (Fx,Fy,Fz).
Vector addition combines components, and Pythagoras gives the magnitude. A dot product measures alignment; the dot product of perpendicular vectors is zero. A cross product produces a vector perpendicular to both inputs, with direction given by the right-hand rule.
A tensor is a more general directional relationship. Stress at a point is a 3×3 tensor because the force per area on a plane depends on the plane’s normal. The matrix entries describe normal and shear components, not nine unrelated force magnitudes.`,`For perpendicular axes, |F|² = Fx² + Fy² + Fz² by Pythagoras.
Project B along A: B_parallel = |B| cosθ. Multiply by |A| to obtain A·B = |A||B|cosθ.
A moment is force times perpendicular lever arm. Its vector form is M = r×F with magnitude |r||F|sinθ.`,`A cable pulls with components (60,80,0) N. Magnitude = √(60²+80²) = 100 N.
Its angle from +x is arctan(80/60) = 53.1°.
If a point moves 0.2 m along +x, work = F·d = 60×0.2 = 12 J; the y component does no work.
If the cable acts at r = (0.5,0,0) m, the moment about the origin is Mz = 0.5×80 = 40 N·m (positive z).`,'Can two vectors have equal magnitudes but different components?','Yes. (3,4) and (4,3) both have magnitude 5 but point in different directions.');
add('calculus','units vectors',`Differentiation means finding how quickly something changes. A straight line has a constant slope (rise divided by run). A curved line has a different slope at each point; shrinking the interval gives the instantaneous slope, called the derivative. Its units are output units divided by input units.
Integration performs accumulation. A varying force acting through successive tiny displacements does a small amount of work at each step; adding these gives the area under the force–displacement curve. Signed areas count negative contributions.
A derivative of a derivative describes how the change itself changes. Velocity is the derivative of position, acceleration is the derivative of velocity, and under small slopes beam curvature is approximately the second derivative of displacement with respect to position.`,`For y = x³, the slope over a small interval h is [(x+h)³−x³]/h = 3x²+3xh+h².
As h tends to zero the last two terms vanish: dy/dx = 3x². This illustrates the power rule d(xⁿ)/dx = nxⁿ⁻¹.
The inverse operation gives ∫3x² dx = x³+C. For definite integration from a to b evaluate the antiderivative at b and subtract its value at a.
For F(x)=20x, ∫F dx = 10x²+C; the arbitrary C cancels between limits.`,`A position follows x(t)=2t² metres. Differentiate: v(t)=4t m/s, then a(t)=4 m/s².
At t=3 s the position is 18 m, velocity 12 m/s and acceleration 4 m/s².
Check displacement from velocity: ∫₀³4t dt = [2t²]₀³ = 18 m.
For a force rising linearly from 0 to 40 N over 2 m, work is the triangular area ½×2×40 = 40 J, also ∫₀²20x dx.`,'What does the slope of a displacement–time graph represent?','Velocity, in units of distance/time; the slope of its velocity–time graph is acceleration.');
add('gradients','calculus vectors',`A field assigns a value to every point. Temperature is a scalar field T(x,y,z), while velocity is a vector field. At a particular point, moving in x may change temperature differently from moving in y. A partial derivative isolates one direction by holding all the other coordinates fixed.
Visualise a hilly surface: walking east along one slice produces a different slope from walking north. The gradient collects those partial derivatives into a vector. It points toward the steepest local increase and its magnitude is the slope in that direction.
For isotropic conduction heat flows toward lower temperature: the heat-flux vector points opposite the gradient. A temperature contour connects points of equal temperature; the gradient is perpendicular to it where the gradient is nonzero.`,`Use T(x,y)=20+2x²+3y²+2xy, with x,y measured in m and numerical coefficients carrying consistent units.
Holding y constant, ∂T/∂x = 4x+2y; the terms 20 and 3y² do not vary with x.
Holding x constant, ∂T/∂y = 6y+2x. Assemble ∇T = (4x+2y,6y+2x).
For an isotropic material Fourier's law gives q = −k∇T. The minus sign expresses decreasing temperature along the heat-flow direction.`,`At x=1 m, y=0.5 m, T=20+2+0.75+1 = 23.75°C.
The x slope = 4×1+2×0.5 = 5 K/m; the y slope = 6×0.5+2×1 = 5 K/m.
Gradient magnitude = √(5²+5²) = 7.07 K/m, directed at 45° from +x.
If k=2 W/(m·K), heat flux is (−10,−10) W/m². Move the surface sliders and see how the values change.`,'When calculating ∂T/∂x, what happens to terms involving only y?','They are constant with respect to x, so their partial derivatives are zero.');
add('matrices','vectors',`A matrix is a rectangular arrangement of numbers. A 2×3 matrix has two rows and three columns. Matrices let us write many connected equations as one object: in Ax=b, each row of A contains coefficients of a single equation and each column corresponds to one unknown.
Multiply a matrix by a column vector by taking each row in turn: multiply matching entries and add. Matrix-matrix multiplication does the same for each row and column; it is only defined when the inner dimensions match. It is not ordinary element-by-element multiplication.
The identity matrix I has ones along its diagonal and zeros elsewhere, so Ix=x. The determinant of a square matrix describes whether the transformation collapses a dimension; a zero determinant means that no unique inverse exists. An inverse, where defined, reverses a linear transformation, but numerical solvers usually solve systems directly.`,`Start with 2x+y=5 and x+3y=7. Write [[2,1],[1,3]]·[x,y]ᵀ=[5,7]ᵀ.
Eliminate x: multiply the second equation by 2, then subtract the first: (2x+6y)−(2x+y)=14−5.
5y=9, so y=1.8. Substitute into the first equation: 2x=5−1.8=3.2 → x=1.6.
For a 2×2 matrix det(A)=ad−bc. Here det=2×3−1×1=5, so a unique solution exists.`,`Consider A=[[2,1],[1,3]] and B=[[1,4],[2,1]]. These are both 2×2 matrices.
Calculate entry C₁₁ from row 1 and column 1: 2×1+1×2=4. Entry C₁₂=2×4+1×1=9.
Calculate row 2: C₂₁=1×1+3×2=7; C₂₂=1×4+3×1=7.
Thus C=[[4,9],[7,7]]. Try selecting the result cells in the visual. If A were stiffness K and x a nodal displacement vector, each row of Kx would represent a corresponding force balance.`,'Can a 2×3 matrix multiply a 3×1 vector? What shape is the result?','Yes, the inner dimensions match; the resulting vector is 2×1.');
add('eigenvalues','vectors matrices differential-equations vibration',`The problem starts with matrix multiplication. A matrix transforms a vector, which might stretch, shrink, rotate or reflect it. Take A=[[2,1],[1,2]]: multiplying [1,0]ᵀ gives [2,1]ᵀ, so the direction changes. Multiplying [1,1]ᵀ gives [3,3]ᵀ: the vector is three times as long, but lies along the same line.
An eigenvector is a non-zero vector v whose line is preserved by multiplication by a square matrix A. Its eigenvalue λ (lambda) is the scale factor in Av=λv. λ>1 stretches, 0<λ<1 shrinks, λ<0 reverses direction, and λ=0 maps the vector to zero. A vector of zero length cannot tell us a direction, so it is excluded.
Imagine connecting two masses by springs. Some combinations of displacement make both masses move together in a fixed ratio, while other combinations make them move opposite one another. Those characteristic shapes are the eigenvectors of the appropriate structural problem; the associated eigenvalues determine their natural frequencies.
In ordinary eigenvalue problems the identity matrix lets us rewrite a scalar multiple λv as λIv. The determinant of A−λI is zero exactly when that matrix can have a non-zero null vector. This is why the characteristic equation finds eigenvalues instead of merely guessing directions.`,`Standard eigenvalue problem: Av=λv. Write λv=λIv, where I is the identity matrix.
Bring everything to the left: (A−λI)v=0. A non-zero v exists when A−λI is singular, so det(A−λI)=0 (characteristic equation).
For A=[[2,1],[1,2]], subtract λ from the diagonal: det([[2−λ,1],[1,2−λ]])=(2−λ)²−1=0.
Expand: λ²−4λ+3=0. Factor: (λ−3)(λ−1)=0. Thus λ₁=3, λ₂=1.
For λ=3, (−1)v₁+v₂=0, so v₂=v₁; choose [1,1]ᵀ. For λ=1, v₁+v₂=0; choose [1,−1]ᵀ. Multiplying either eigenvector by any non-zero scalar yields another eigenvector of that eigenvalue.
Structural derivation: free, undamped motion obeys M ü+Ku=0. Seek harmonic motion u(t)=φ cos(ωt), so ü=−ω²φ cos(ωt).
Substitute and cancel the common time factor to obtain Kφ=ω²Mφ. This is a generalised eigenproblem; ω² is the eigenvalue, φ is the mode shape, f=√(ω²)/(2π) in Hz for nonnegative eigenvalues.`,`Verify λ=3: A[1,1]ᵀ=[2+1,1+2]ᵀ=[3,3]ᵀ=3[1,1]ᵀ.
Verify λ=1: A[1,−1]ᵀ=[2−1,1−2]ᵀ=[1,−1]ᵀ, unchanged.
Test [1,0]ᵀ: A[1,0]ᵀ=[2,1]ᵀ. No scalar λ can turn [1,0]ᵀ into [2,1]ᵀ, so it is not an eigenvector.
Engineering bridge: for one mass m=10 kg on k=1,000 N/m, the generalised equation reduces to kφ=ω²mφ. Cancel nonzero φ: ω²=k/m=100 s⁻².
ω=10 rad/s, f=10/(2π)=1.59 Hz. In a multi-degree-of-freedom model, solving the matrices provides several such frequencies and their relative mode shapes, not the actual vibration amplitudes under an operating load.`,'If Av=−2v, is v still an eigenvector?','Yes. It stays on the same line, reverses direction and doubles its magnitude; the eigenvalue is −2.');
add('differential-equations','calculus',`A normal algebraic equation finds unknown numbers. A differential equation finds an unknown function using its derivatives. For example, knowing that velocity is proportional to remaining distance does not immediately give position at each time; the differential equation describes how the position evolves.
An ordinary differential equation (ODE) involves one independent variable, usually time or one spatial coordinate. A partial differential equation (PDE) involves several variables, such as temperature changing in time and space. The order is the highest derivative present.
Many solutions can obey one differential equation. Initial conditions describe the starting state; boundary conditions describe behaviour at the spatial edges. A second-order equation typically requires two independent conditions to determine its constants. In FEA, supports, loads and initial values help define the physical problem.`,`Consider dy/dt = −0.2y: the rate of decrease is proportional to the amount remaining.
Separate the variables: dy/y = −0.2 dt (for nonzero y).
Integrate: ln|y| = −0.2t+C. Exponentiate: y=Ae⁻⁰·²ᵗ (with zero also a solution).
Apply y(0)=10: A=10. Substitution back into the differential equation verifies the solution.`,`A signal starts at y=10 and decays with rate constant 0.2 s⁻¹.
At 5 s, y=10e⁻¹=3.68; at t=10 s, y=10e⁻²=1.35.
Differentiate the result: dy/dt = −2e⁻⁰·²ᵗ; at t=5 s this is −0.736 units/s, which equals −0.2×3.68.
The time constant is 1/0.2=5 s. A cooling or damped first-order response can exhibit a similar exponential trend under suitable assumptions.`,'Is a PDE merely a more difficult algebraic equation?','No. It relates an unknown function to partial derivatives in several independent variables; boundary and initial conditions matter.');
add('numerical','calculus units',`Many equations in engineering have no convenient closed-form solution. Numerical methods replace continuous quantities with finite samples or approximate functions, then solve a manageable system. More samples may improve accuracy, but the result is still conditional on the physical assumptions.
Distinguish approximation error (the numerical result versus an accepted reference), rounding error (finite precision), solver error (stopping before equations balance) and model-form error (wrong or simplified physics). Mesh convergence examines one source, not all of them.
Absolute error has the same units as the result. Relative error divides by a nonzero reference, so it can be expressed as a percentage. Use a sensible scale when the exact reference is zero or close to zero.`,`Define signed error e=Qapprox−Qref. Then |e| is the magnitude of the discrepancy.
Relative error=|Qapprox−Qref|/|Qref|; percentage=100×relative error.
If an asymptotic approximation has e≈Chᵖ, reduce step h to h/2. Then e_new≈C(h/2)ᵖ=e_old/2ᵖ.
This is a model of refinement behaviour, not a guarantee outside the asymptotic range.`,`A beam calculation gives 29.7 MPa versus a reference of 30 MPa. Signed error=−0.3 MPa.
Percentage error=100×0.3/30=1%.
Suppose halving the mesh size gives 29.925 MPa: error drops to 0.075 MPa, a factor of four.
An observed order near p=log(4)/log(2)=2 is compatible with second-order convergence for this quantity; further refinement and checks are needed.`,'Does a smaller numerical residual guarantee physical accuracy?','No. A solver may precisely satisfy the wrong model, material or boundary conditions.');
add('complex-numbers','vectors',`A complex number combines a real part a and an imaginary part b multiplied by i, where i²=−1. Picture a point on perpendicular real and imaginary axes: its distance from the origin is its magnitude, and its angle is its phase.
Rectangular form a+ib is convenient for addition. Polar form r(cosθ+i sinθ) describes magnitude and phase; multiplication then multiplies magnitudes and adds angles. Euler's identity links the polar representation to eⁱᶿ.
A phasor represents the amplitude and phase of a sinusoidal quantity at a fixed frequency. It makes sums of oscillating signals and impedances manageable; a complex phasor is not a second physically imaginary displacement.`,`The right triangle gives r²=a²+b². Use atan2(b,a) to get the correct quadrant.
From a=r cosθ and b=r sinθ, substitute into z=a+ib: z=r(cosθ+i sinθ)=reⁱᶿ.
Multiplying two exponential forms gives r₁r₂eⁱ⁽ᶿ¹⁺ᶿ²⁾, explaining phase addition.`,`For z=3+4i, r=√(9+16)=5.
θ=atan2(4,3)=53.13°.
Multiply by i (phase +90°): iz=3i+4i²=−4+3i.
The magnitude is still 5; the vector has rotated by +90°.`,'What does multiplying a complex number by i do geometrically?','It rotates the represented point by +90° about the origin, preserving magnitude.');
add('matrix-transform','vectors matrices',`A vector may be described in different coordinate systems. In an active rotation the object rotates relative to fixed axes; in a passive change of basis the object is unchanged and the axes rotate. Their matrices are inverses under the same signed angle.
An orthogonal rotation matrix maps unit coordinate directions to perpendicular unit directions, so it preserves vector lengths and dot products. The transpose interchanges rows and columns; for an orthogonal rotation R⁻¹=Rᵀ.
Tensors carry two directional indices, so transforming a tensor requires a transformation on both sides. Consistent local and global axes are crucial when interpreting stresses, loads or anisotropic material directions.`,`Rotate the x-axis unit vector by θ: it becomes (cosθ,sinθ); rotate the y-axis vector: (−sinθ,cosθ).
Use those transformed basis vectors as columns: R=[[cosθ,−sinθ],[sinθ,cosθ]].
For an active rotation v′=Rv. If A maps a vector to another vector, rotate both input and output: A′v′=RAv=RA Rᵀv′.
Hence A′=RARᵀ, using an orthogonal R and the stated active convention.`,`Take v=(3,4) and θ=+90°. R=[[0,−1],[1,0]].
Multiply row by column: v′=(−4,3).
Original and new magnitude are both √25=5. The rotation changes direction without changing length.
For a passive change of axes through +90°, use Rᵀ and obtain (4,−3) instead.`,'Why can the resulting components have different signs in different conventions?','Active rotation moves the object; passive rotation moves the axes. Their inverse transformations describe different operations.');
add('vector-calculus','gradients vectors',`A vector field attaches a vector to each point, such as fluid velocity. The divergence measures local net outward flow per unit volume. Positive divergence indicates local spreading, negative indicates convergence; zero does not mean the velocity itself is zero.
Curl measures local rotational tendency, expressed as a vector along the rotation axis. A flow can translate without rotating, or rotate with zero divergence. These quantities use spatial derivatives rather than point values alone.
The Laplacian of a scalar is the divergence of its gradient. It measures the sum of directional curvatures; in heat diffusion it relates spatial temperature shape to local temperature change.`,`Write ∇·u=∂ux/∂x+∂uy/∂y+∂uz/∂z by taking the dot product with the differential operator.
In 2D the z component of curl is ∂uy/∂x−∂ux/∂y.
For scalar T, ∇²T=∂²T/∂x²+∂²T/∂y²+∂²T/∂z², from applying divergence to ∇T.`,`Take u=(2x,−2y,0) in consistent units. Divergence = 2−2+0=0: stretching in x balances compression in y.
Curl z = ∂(−2y)/∂x−∂(2x)/∂y=0; this is stretching rather than local rigid-body rotation.
Now T=20+x²+y² (consistent units). ∇T=(2x,2y); ∇²T=2+2=4, positive everywhere.
A constant-property diffusion equation would give ∂T/∂t=α×4 in this ideal instantaneous field.`,'Can a flow have nonzero velocity but zero divergence?','Yes; a uniform translating field or an incompressible flow can have zero local net volumetric expansion.');
add('numerical-integration','calculus numerical',`Experimental values are often sampled at discrete times or distances rather than described by an exact formula. Numerical differentiation estimates a slope from nearby values; numerical integration estimates accumulated area from those samples.
A forward difference uses the point and the next sample. A centred difference uses samples on both sides and often gives a more accurate slope for a smooth function. Noisy data is troublesome because subtracting nearby readings and dividing by a small step amplifies noise.
The trapezoidal rule joins neighbouring points by straight lines and sums trapezoid areas. Smaller spacing generally improves the approximation for smooth functions, although accuracy also depends on the signal and sample quality.`,`Centred slope: rise f(x+h)−f(x−h), run 2h, giving f′≈rise/(2h).
A trapezoid over width h has area h(fᵢ+fᵢ₊₁)/2.
Sum over n intervals; interior samples occur twice, endpoints once. This gives h[(f₀+fₙ)/2+Σ interior fᵢ].`,`For f(x)=x², estimate slope at x=1 with h=0.1: [1.1²−0.9²]/0.2=(1.21−0.81)/0.2=2, matching 2x here.
Integrate samples (0,0),(1,1),(2,4): first trapezoid 0.5, second 2.5; total 3.
Analytical integral [x³/3]₀²=8/3≈2.667; error ≈0.333 or 12.5%.
The trapezoids overestimate the convex curve. Test finer spacing with the interactive calculator.`,'Why might taking smaller h make a derivative estimate noisier?','A small difference is divided by a small h; independent measurement errors can dominate that difference.');
add('transforms','calculus differential-equations complex-numbers',`A time signal can be described in the time domain (how it varies each moment) or frequency domain (which sinusoidal components it contains). Fourier analysis decomposes a signal into sinusoids; an FFT computes a discrete frequency representation efficiently. A frequency is cycles per second, while angular frequency is radians per second.
The Laplace transform maps a time-domain function to the complex variable s and can turn differentiation into multiplication by s plus initial-condition terms. This often makes linear differential equations algebraic before transforming back to time.
Do not confuse an FFT peak with a natural frequency without considering forcing, window length, sampling and boundary conditions. Transforms are mathematical representations; the physical system still determines the response.`,`For a first-order ODE y′+ay=0 with y(0)=y₀, take Laplace transforms.
sY−y₀+aY=0. Rearrange: (s+a)Y=y₀ → Y=y₀/(s+a).
Using the inverse transform of 1/(s+a), obtain y(t)=y₀e⁻ᵃᵗ.
This converts a differential equation into an algebraic one using the initial condition.`,`A measured sinusoid completes 50 cycles in 1 s. Its period T=1/50=0.02 s, f=50 Hz.
Angular frequency ω=2πf=314.16 rad/s.
A sample rate of 200 Hz provides four samples per cycle and Nyquist frequency 100 Hz; components above that can alias unless filtered.
A 2 s recording has ideal DFT bin spacing 1/2=0.5 Hz. Actual frequency estimation depends on windowing and signal conditions.`,'What does a 50 Hz peak mean?','A substantial component varies approximately 50 times per second; its cause could be forcing or a structural response.');
add('probability-statistics','units',`Measurements fluctuate because of physical variation and measurement error. A population is the underlying set of possible values; a sample is the subset observed. The mean describes the centre, standard deviation describes the spread, and variance is the squared standard deviation.
A probability distribution describes how likely different outcomes are. A normal distribution is symmetric and bell-shaped, but not every engineering dataset follows it. A z-score measures how many standard deviations a value lies from the mean.
Independence means information about one variable does not change the distribution of another. Adding independent uncertainties adds their variances, not their standard deviations. Correlation must be included when errors move together.`,`For n readings, sample mean x̄=Σxᵢ/n. Deviations are xᵢ−x̄.
Square deviations, add and divide by n−1 for the usual unbiased sample variance estimator; take the square root to obtain sample standard deviation.
To standardise a value subtract its mean and divide by the standard deviation: z=(x−μ)/s, using s as an estimate when appropriate.`,`Five thickness measurements are 9.98, 9.99, 10.00, 10.01, 10.02 mm. Mean=10.00 mm.
Sum of squared deviations=0.001 mm². Sample variance=0.001/4=0.00025 mm², s≈0.0158 mm.
For a reading 10.03 mm, z=(10.03−10)/0.0158≈1.90.
This describes distance from the estimated centre, not automatic acceptance. Compare the measurement to tolerances and uncertainty separately.`,'Are acceptance limits the same as standard deviations?','No. Tolerances are requirements; standard deviation describes observed or modelled variability.');
add('conditioning','matrices numerical',`A system Ax=b may be solvable yet sensitive to tiny perturbations. Conditioning measures how much the solution can change when inputs change. If rows of a matrix almost describe the same equation, a small change may produce a large change in the inferred unknowns.
The residual r=b−Ax measures how well a computed answer satisfies the supplied equations. A small residual is normally useful, but a poorly conditioned system may have substantial solution error despite a tiny residual.
The condition number compares how strongly the matrix can stretch versus compress vectors (in the 2-norm, the largest versus smallest singular values). A large value warns of potential sensitivity, which can occur with poor scaling, near mechanisms or almost redundant equations.`,`Let b change by δb while A is fixed. A(x+δx)=b+δb; subtract Ax=b: Aδx=δb.
If A is invertible, δx=A⁻¹δb. Thus ‖δx‖≤‖A⁻¹‖‖δb‖.
Using ‖b‖≤‖A‖‖x‖ gives relative solution sensitivity bounded by κ(A)=‖A‖‖A⁻¹‖ times relative right-hand-side perturbation for nonzero b,x.`,`Let A=diag(1,0.001), b=(1,0.001). Divide by diagonal entries: x=(1,1).
Now b₂ increases from 0.001 to 0.002; x₂ becomes 2. The change in b has norm 0.001, but change in x has norm 1.
The 2-norm condition number is 1/0.001=1000; this is an amplified direction.
A near-unrestrained FEA rigid-body displacement can cause similar sensitivity; review constraints and scaling rather than merely tightening the solver tolerance.`,'Does a condition number of 1 mean your model is physically correct?','No. It indicates favourable sensitivity of the specified linear system, not whether the engineering assumptions are right.');
// Engineering mechanics and solids
add('equilibrium','vectors units',`Forces cause acceleration; moments cause angular acceleration. A static body neither translates nor rotates, so its net force and net moment must both be zero. A moment depends on the force and its perpendicular distance from the chosen pivot, not simply the length of a lever.
Supports exert reaction forces or moments to prevent certain movements. A pin allows rotation, a roller allows movement along its surface, and an ideal fixed support prevents translation and rotation. A free-body diagram isolates the body so only external actions appear.
Choose positive directions and sign conventions before writing the equations. Solve the unknown reactions before moving on to internal stresses.`,`Newton's second law ΣF=ma becomes ΣF=0 for static equilibrium.
Rotational balance about a fixed point in statics is ΣM=0; a force moment M=r×F has magnitude Fd⊥.
For a force at distance L and angle θ to the beam, perpendicular distance is Lsinθ; M=FLsinθ.`,`A horizontal cantilever projects 0.4 m and supports a 250 N downward end force.
Vertical equilibrium: Ry−250=0, so Ry=250 N upward.
Moment equilibrium about the root: Mroot−250×0.4=0, so Mroot=100 N·m counterclockwise.
No horizontal load gives Rx=0. Check the FEA reaction force and moment against these values.`,'Can zero net force alone guarantee equilibrium?','No. Equal opposite forces at different locations can form a couple and cause rotation.');
add('energy','vectors calculus',`Work is energy transferred by a force through displacement. Only the component parallel to the motion contributes. A force can be large while doing no work, for example when a support does not move.
Kinetic energy is associated with motion and potential energy with position or elastic deformation. Power is the rate of doing work, measured in watts (joules per second). A rotating shaft transfers power through torque and angular velocity.
Energy balances offer a different way to analyse a system from force balance. Friction or damping converts organised mechanical energy into other forms; the total energy is conserved when all forms and transfers are included.`,`For constant force along motion, W=Fd; for variable force, add incremental work dW=F·dx.
Using F=ma and a=v dv/dx, ∫F dx=∫mv dv=½m(v₂²−v₁²).
For rotation, dW=τ dθ; divide by dt to get P=τω.`,`A 2 kg body starts at rest, pulled horizontally by 8 N for 3 m with negligible losses.
Work=8×3=24 J. Equate to ½mv²: v²=2W/m=24, so v=4.90 m/s.
If the force acts at that instantaneous speed, power=Fv=39.2 W.
A shaft producing 12 N·m at 50 rad/s transmits P=12×50=600 W.`,'Why does a fixed support reaction do no work in an ideal static model?','Its point of application does not move, so the force–displacement product is zero.');
add('free-body','equilibrium vectors',`A free-body diagram removes a component from its surroundings and replaces connections with the forces or moments they exert. Include weight, pressure resultants, applied loads and support reactions; do not include both an interacting component and its replaced forces.
A pin in a planar model may develop two force components; a frictionless roller develops one force normal to the surface; a fixed support can also develop a moment. Correct reactions depend on the actual idealisation.
Choose a moment centre through as many unknown forces as possible. Their moments vanish, making the remaining equations easier to solve. After reactions, a cut through the member can expose internal loading.`,`For a pin–roller beam of span L with point load P at distance a from the pin: ΣMpin=RB L−Pa=0.
Thus RB=Pa/L. ΣFy=RA+RB−P=0 → RA=P(1−a/L).
Check both conditions with signed reactions; negative reaction means the assumed direction was opposite.`,`A 2 m simply supported beam carries 600 N at 0.5 m from the left pin.
Taking moments about the pin: RB×2=600×0.5, so RB=150 N.
Vertical balance: RA=600−150=450 N; horizontal reaction is zero.
Check: 450+150−600=0 and 150×2−600×0.5=0. An off-centre load gives unequal reactions.`,'Why take moments about a pin support?','Unknown forces through that point have zero lever arm and drop out of the moment equation.');
add('stress-strain','units vectors equilibrium',`Stress describes internal force intensity, so the same force produces more average stress in a smaller section. Normal stress acts perpendicular to a cut surface; shear stress acts tangentially. Strain measures relative deformation rather than force: normal strain is the change in length divided by original length.
At a point inside a solid, the stress depends on the orientation of the plane imagined through that point. A stress tensor collects the three normal and shear components for perpendicular planes. Under ordinary static continuum mechanics without couple stresses, the stress tensor is symmetric.
Engineering shear strain γ is the small angular distortion, whereas the tensor shear component εxy is half of γxy. This factor of two matters when reading constitutive matrices or tensor output.`,`Uniform axial stress comes from force balance: F=∫A σ dA=σA → σ=F/A.
Engineering axial strain ε=(L−L₀)/L₀ is dimensionless, often reported as microstrain (×10⁻⁶).
For a small displacement field u, εxx=∂ux/∂x and γxy=∂ux/∂y+∂uy/∂x; εxy=γxy/2.`,`A bar of area 80 mm² carries 4,000 N, so nominal stress=4,000/80=50 MPa.
A 200 mm gauge length extends by 0.08 mm: ε=0.08/200=0.0004=400 microstrain.
If the small angular distortion is 0.002 rad, γxy=0.002 and tensor εxy=0.001.
These are different kinds of deformation; do not divide shear stress by E as if it were normal stress.`,'Does 50 MPa specify all stresses at a point?','No. It specifies a scalar component or equivalent measure; a general 3D stress state requires its tensor.');
add('elasticity','stress-strain units',`Elastic behaviour is recoverable: remove the load and an elastic specimen returns to its original shape. Linear elasticity also assumes a proportional stress–strain relationship, described by Young's modulus E. A high E means a stiffer material, not necessarily a higher yield strength.
Poisson's ratio ν describes lateral strain relative to axial tensile strain when the transverse sides are free. Shear modulus G relates shear stress to engineering shear strain; bulk modulus K relates pressure to volumetric compression.
For isotropic linear elastic materials, two independent elastic constants are enough to describe the small-strain response. They are material properties, whereas the stiffness of an entire component also depends on geometry and loading.`,`Hooke's law σ=Eε → ε=σ/E. Under free lateral faces, εtransverse=−νεaxial.
Shear: τ=Gγ; for isotropic elasticity G=E/[2(1+ν)].
Under equal normal tension σh, εx=σh(1−2ν)/E, so volumetric strain=3σh(1−2ν)/E and K=E/[3(1−2ν)].`,`Take E=200,000 MPa and ν=0.30; apply 100 MPa tension.
Axial strain=100/200,000=0.0005. A 100 mm length extends 0.05 mm.
Transverse strain=−0.30×0.0005=−0.00015; a 10 mm width contracts 0.0015 mm.
G=200,000/2.6=76,923 MPa. K=200,000/1.2=166,667 MPa.`,'Can two materials have equal modulus but different yield strengths?','Yes. Modulus is elastic slope; yield strength is the stress where significant permanent deformation begins.');
add('principal-stress','stress-strain matrices eigenvalues',`Normal and shear stress components change when we rotate the plane under consideration, even though the physical stress state stays the same. Principal stresses are the normal stresses on planes where shear traction vanishes. Mathematically they are the eigenvalues of the symmetric stress tensor; eigenvectors give principal directions.
Mohr's circle presents a 2D stress transformation as a circle: the centre is the average of the two normal stresses and the radius combines their difference with the shear stress. Values at either end of the horizontal diameter are the in-plane principal stresses.
The circle's angle changes twice as fast as the corresponding physical plane rotation. A full 3D stress state requires three principal stresses; in plane stress the third is zero.`,`For σ=[[σx,τxy],[τxy,σy]], solve det(σ−λI)=0.
Expand: (σx−λ)(σy−λ)−τxy²=0.
The quadratic formula gives λ=(σx+σy)/2 ± √[((σx−σy)/2)²+τxy²].
These are the circle centre C plus/minus radius R. Max in-plane shear magnitude=R; the principal angle satisfies tan(2θ)=2τxy/(σx−σy) with appropriate quadrant/sign convention.`,`For σx=80 MPa, σy=20 MPa, τxy=40 MPa, calculate C=(80+20)/2=50 MPa.
R=√(30²+40²)=50 MPa.
Principal stresses: σ₁=100 MPa, σ₂=0 MPa; in-plane max shear=50 MPa.
2θ=atan2(80,60)=53.13°, so θ≈26.57° under the stated plane-normal transformation convention. Principal stresses remain invariant under consistent coordinate rotation.`,'Why do principal stresses matter when the applied loading is multiaxial?','They describe normal stress extremes and shear-free directions independently of the original coordinate axes; failure criteria can use them.');
add('beam','equilibrium stress-strain elasticity calculus section-properties',`A beam is a slender member that primarily carries transverse loads by bending. Under bending, longitudinal fibres on opposite sides stretch and compress; the neutral axis has approximately zero longitudinal strain in simple bending. The bending moment changes along the span according to the load and support arrangement.
The second moment of area I measures how far cross-sectional area lies from the neutral axis; moving material away from that axis increases bending stiffness. The product EI is flexural rigidity. Bending stress is proportional to moment and distance from the neutral axis, while deflection depends on integrating curvature along the beam.
Euler–Bernoulli beam theory assumes small strains and rotations, a slender member, linear elasticity, and plane sections remaining plane. Near a fully fixed edge or load application, 3D local effects can deviate from nominal beam theory.`,`From plane sections, axial strain ε=−yκ where κ≈w″. Hooke's law gives σ=−Eyκ.
For σ=−Eyκ and the convention M=−∫A σy dA, substitute to get M=Eκ∫A y²dA=EIκ; thus |σ|=|My|/I.
For rectangular width b, depth h: I=∫₋h/₂ʰ/₂ by²dy=bh³/12.
For a cantilever with tip force F, take downward deflection magnitude positive: EI w″=F(L−x). Integrate: EI w′=F(Lx−x²/2)+C₁.
Fixed root: w(0)=w′(0)=0 gives both constants zero. Integrate again: EI w=F(Lx²/2−x³/6)=Fx²(3L−x)/6.
At x=L, δ=FL³/(3EI). This result depends on the supports and load case; it is not universal.`,`Use L=100 mm, b=20 mm, h=10 mm, E=210,000 MPa, F=100 N.
I=20×10³/12=1,666.67 mm⁴; outer-fibre distance c=h/2=5 mm.
At the root M=100×100=10,000 N·mm, so nominal bending stress magnitude=10,000×5/1,666.67=30 MPa.
At midspan x=50 mm the external moment is half as large, so nominal stress is 15 MPa.
Tip deflection=100×100³/(3×210,000×1,666.67)=0.095238 mm. Compare like stress components at interior stations, rather than a potentially singular root peak.`,'How would doubling beam depth affect its second moment of area at constant width?','I∝h³, so I increases eightfold. At fixed moment, outer-fibre stress falls by a factor of four because c also doubles.');
add('torsion','equilibrium elasticity section-properties',`Torsion occurs when a torque twists a member about its longitudinal axis. In an ideal circular shaft, shear strain is zero at the centre and increases with radius because the outer material travels farther for the same angle of twist. The polar second moment J describes the cross-section's torsional geometry.
Buckling is a different mechanism: a slender column under axial compression can become laterally unstable at a load below its material yield capacity. Elastic stiffness EI and end restraint determine the ideal Euler load.
Neither torsion nor buckling should be confused with axial stress alone. Noncircular torsion may involve warping, while real columns have imperfections and boundary effects.`,`For circular shaft twist θ over length L, shear strain γ=rθ/L. Hooke shear law gives τ=Grθ/L.
Torque T=∫A τr dA=(Gθ/L)J, where J=∫A r²dA. Rearrange θ=TL/(GJ), then τ=Tr/J.
For a solid circular shaft J=πd⁴/32. Euler ideal column result Pcr=π²EI/(KₑL)² comes from the first admissible lateral buckling mode.`,`A solid circular shaft d=20 mm carries T=50 N·m=50,000 N·mm. J=π×20⁴/32=15,708 mm⁴.
Max shear=50,000×10/15,708=31.83 MPa.
For L=200 mm and G=80,000 MPa, θ=50,000×200/(80,000×15,708)=0.00796 rad≈0.456°.
Separately, a pin-ended column with EI=1,000 N·m² and L=2 m has Pcr=π²×1,000/4=2,467 N.`,'Where is shear stress largest in an ideal solid circular shaft in torsion?','At the outer radius, where the shear strain is greatest.');
add('shear-diagrams','free-body beam',`A shear-force diagram tells us the internal transverse force needed to keep every cut segment in equilibrium. A bending-moment diagram tells us the corresponding internal moment. These are functions along the beam, not external applied forces.
A concentrated load causes a step in shear; a distributed load changes shear gradually. A concentrated applied moment causes a moment jump. Between such points, the slope of the moment diagram equals shear under a consistent sign convention.
The maximum bending moment often occurs where shear crosses zero or at a boundary. This helps identify locations of nominal stress before any mesh is generated.`,`Isolate a differential beam segment of length dx with downward distributed load w dx.
Vertical balance gives dV/dx=−w; moment balance gives dM/dx=V under the stated convention.
Consequently the change in moment between two stations equals the signed area under the shear diagram.`,`A simply supported 2 m beam has 600 N at centre. Reactions are +300 N each.
For 0<x<1 m the shear is +300 N. At the centre it drops by 600 N to −300 N.
Moment rises from zero at the left pin to 300×1=300 N·m at centre, then falls to zero at the right pin.
Maximum moment=FL/4=600×2/4=300 N·m. Combine with section modulus to compute nominal stress.`,'Can shear be nonzero where bending moment is zero?','Yes. A simple support can carry shear even though an ideal pin or roller cannot transmit a bending moment.');
add('section-properties','units calculus',`The centroid is the geometric balance point of an area. For a uniform material and simple bending about a centroidal axis, it locates the neutral axis. The first moment of area weights area by distance; the second moment weights by squared distance.
Second moment I has units length⁴, unlike mass moment of inertia. It measures resistance of a section's geometry to bending. Section modulus Z=I/c converts bending moment directly to extreme-fibre nominal stress.
The parallel-axis theorem lets us combine simpler shapes by shifting each centroidal I to a common axis. Keep the bending axis clear; rotating a rectangular section changes I substantially.`,`The centroid is ȳ=ΣAᵢyᵢ/ΣAᵢ. For a rectangle centred at y=0, dA=b dy.
Integrate I=b∫₋h/₂ʰ/₂ y²dy=b[h³/24−(−h³/24)]=bh³/12.
If shifting the axis by d, ∫(y+d)²dA=Icentroid+Ad² because ∫y dA=0.
Z=I/c; substituting in σ=Mc/I gives σ=M/Z.`,`A 20×10 mm rectangular section bent about the axis parallel to its 20 mm width has I=20×10³/12=1,666.7 mm⁴.
c=5 mm, Z=333.3 mm³. For M=10,000 N·mm, σ=30 MPa.
Rotate section through 90°: I=10×20³/12=6,666.7 mm⁴; c=10 mm; Z=666.7 mm³.
The same moment then produces 15 MPa; stiffness EI is four times greater for this orientation.`,'What happens to I if material is moved farther from the neutral axis without changing area?','It increases because distance is squared, improving bending rigidity for the same material modulus.');
add('axial-load','stress-strain elasticity equilibrium',`Axial force acts along a member's length, producing tension or compression. In an ideal straight prismatic bar with centred load, average stress is force divided by area. Elastic strain follows stress divided by Young's modulus.
Displacement is the accumulated strain along the bar. If the bar is uniform and strain constant, multiplying by its original length gives elongation. An axial bar therefore behaves as a spring with stiffness EA/L.
Compatibility means adjoining parts must fit together after deformation. For series bars the same axial force passes through each and elongations add; for parallel bars joined rigidly the elongation is shared, but forces may differ according to stiffness.`,`σ=N/A and ε=σ/E=N/(AE).
For a constant section and axial force, δ=εL=NL/(AE).
Rearrange N=(AE/L)δ, defining k=AE/L. For variable N,A,E integrate δ=∫N(x)/(A(x)E(x)) dx.`,`A bar L=200 mm, A=100 mm², E=200,000 MPa, N=1,000 N.
σ=10 MPa; ε=10/200,000=0.00005.
δ=εL=0.01 mm; stiffness=EA/L=100,000 N/mm.
If another identical bar is connected in series, total extension=0.02 mm and equivalent stiffness=50,000 N/mm.`,'Does doubling bar length double material stress for a fixed axial load and area?','No. The nominal stress is unchanged, but elastic elongation doubles.');
add('stress-invariants','principal-stress yield',`A general stress may be separated into an equal normal part in all directions (hydrostatic stress) and a remaining distortional or deviatoric part. Hydrostatic stress changes volume; deviatoric stress changes shape. The sign of hydrostatic pressure is opposite to mean tensile stress.
A stress invariant has the same value after rotating coordinates. The trace is the sum of principal stresses, and the second deviatoric invariant J₂ measures distortional stress intensity. Von Mises equivalent stress is based on J₂.
This distinction explains why a ductile metal can withstand substantial hydrostatic compression without yielding under a pressure-insensitive model, but cannot tolerate the same level of distortional stress indefinitely. Other materials and failure mechanisms may be pressure-sensitive.`,`Compute mean stress σ̄=(σ₁+σ₂+σ₃)/3 and deviatoric principal values sᵢ=σᵢ−σ̄.
By construction s₁+s₂+s₃=0. J₂=½(s₁²+s₂²+s₃²).
Von Mises σv=√(3J₂). Adding the same constant to every principal stress leaves all sᵢ unchanged.`,`For principal stresses (90,30,0) MPa, mean=120/3=40 MPa.
Deviatoric values=(50,−10,−40) MPa, sum=0.
J₂=(2500+100+1600)/2=2100 MPa²; σv=√6300=79.37 MPa.
Add 100 MPa to each principal stress: mean becomes 140 MPa but deviatoric values and von Mises stay the same.`,'Can a large hydrostatic tensile stress be harmless merely because von Mises is zero?','No. Von Mises does not address every failure mode; hydrostatic tension can affect damage, void growth and fracture.');
add('elastic-constants','elasticity stress-strain matrices',`Three-dimensional elasticity needs to relate multiple stress and strain components at once. The constitutive law is a mathematical material model: in linear elasticity stresses are linear combinations of strains. The tensor or matrix formulation accounts for Poisson contraction and shear coupling.
Isotropic means properties are independent of direction. Young's modulus, shear modulus and bulk modulus describe different deformation modes, but are linked through Poisson's ratio. A nearly incompressible elastic material has ν near 0.5 and a large bulk modulus relative to shear modulus.
The Lamé parameters λ and G are often used in tensor form. Engineering shear strains and tensor shear strains use different factors; match the constitutive convention of your solver.`,`For isotropic elasticity σ=2Gε+λ tr(ε)I, where tr(ε) is volumetric strain in the small-strain limit.
Under equal normal strains e, σh=(2G+3λ)e and volumetric strain=3e, giving K=λ+2G/3.
Use G=E/[2(1+ν)] and K=E/[3(1−2ν)]. Substitute λ=K−2G/3 to obtain Eν/[(1+ν)(1−2ν)].`,`For E=210 GPa, ν=0.30: G=210/2.6=80.77 GPa; K=210/1.2=175 GPa.
λ=175−2×80.77/3=121.15 GPa.
For a constrained uniaxial strain εx=0.001, εy=εz=0, σx=(2G+λ)εx≈282.69 MPa.
σy=σz=λεx≈121.15 MPa. This is not free-lateral uniaxial tension; restraint creates transverse stresses.`,'Why is σx not just Eεx in the constrained example?','Lateral strain is prevented, so additional lateral stresses and coupling alter the axial response.');
add('plane-states','stress-strain elasticity elastic-constants',`A full 3D solid model resolves variation in three directions. Some geometries allow a simpler 2D model. Plane stress assumes out-of-plane normal and shear stresses are negligible, as in thin plates with free faces loaded in their plane. Out-of-plane strain may still occur.
Plane strain assumes out-of-plane strains are negligible, as in an ideal long, restrained or uniform section far from its ends. Out-of-plane normal stress can be nonzero because lateral deformation is restricted.
Axisymmetry uses a meridian cross-section to model a body of revolution under axisymmetric geometry, material, loads and constraints. It still includes hoop strain and stress. An off-axis or localised load may break that symmetry.`,`For isotropic linear elasticity without thermal strain: εz=[σz−ν(σx+σy)]/E.
Plane stress sets σz=0, so εz=−ν(σx+σy)/E.
Plane strain sets εz=0, so σz=ν(σx+σy).
For axisymmetry, a radial displacement ur changes circumference 2πr; εθ≈(2πur)/(2πr)=ur/r.`,`Given σx=100 MPa, σy=20 MPa, E=200,000 MPa, ν=0.3.
Under plane stress, σz=0 and εz=−0.3×120/200,000=−0.00018.
Under plane strain, εz=0 and σz=0.3×120=36 MPa.
These two assumptions create different 3D stress states; compare model geometry and constraints before selecting one.`,'Does plane stress mean all three strain components outside the plane are zero?','No. The out-of-plane normal strain may be nonzero from Poisson contraction or expansion.');
add('strain-energy','energy elasticity calculus',`An elastic body stores energy as it deforms. For a spring, force rises from zero to the final value along a straight force–displacement line. The stored strain energy equals the work under that line, not simply the final force times displacement.
The same idea applies inside solids: stress performs work through strain, integrated across volume. Virtual work compares external and internal work for a small admissible imagined displacement; equilibrium is satisfied when these balance.
The weak form used by many finite element methods expresses equilibrium in integrated or virtual-work form, allowing approximate functions to be used without requiring pointwise satisfaction of every differential equation.`,`Linear spring F=kδ; U=∫₀ᵟkq dq=½kδ²=½Fδ=F²/(2k).
For linear elastic material, incremental energy density dU/dV=σ:dε. Loading proportionally from zero gives density ½σ:ε.
Integrate over the solid: U=½∫σ:ε dV. For an admissible virtual displacement δu, internal virtual work equals external virtual work at equilibrium.`,`A spring k=1,000 N/mm is displaced by 0.2 mm. Final F=200 N.
U=½×200×0.2=20 N·mm=0.02 J.
For a second spring with twice the stiffness under the same imposed displacement, F and U double.
Under the same force instead, displacement and energy halve: the loading condition matters.`,'Why is the strain-energy factor ½ present for a linear spring?','Force rises linearly from zero to its final value; the area under the force–displacement curve is triangular.');
add('stability-buckling','beam torsion eigenvalues',`A straight compressed column can carry axial force while remaining straight, but if a small lateral perturbation grows instead of being restored it is unstable. The ideal elastic buckling load marks the point where a nonzero lateral shape becomes possible without increasing the load.
The lowest ideal buckling load generally belongs to the weakest flexural axis and its first admissible mode. End restraints affect the effective length. Short or stocky members may yield before Euler buckling is relevant.
Linear eigenvalue buckling estimates a load multiplier and mode shape relative to a reference load pattern. It does not predict actual imperfection-sensitive capacity or postbuckling response. A realistic assessment may need nonlinear geometry, imperfections and material behaviour.`,`For an ideal pin-ended column with small lateral displacement w, linearised equilibrium is EI w″+Pw=0 (consistent sign).
Try w=C sin(πx/L), which obeys w(0)=w(L)=0. Then w″=−(π/L)²w.
Substitute: [P−EI(π/L)²]w=0. Nonzero w requires Pcr=π²EI/L².
Effective length KₑL generalises ideal restraint cases. FE linear buckling similarly solves a homogeneous stiffness-plus-geometric-stiffness eigenproblem.`,`Pin-ended EI=2,000 N·m² and L=2 m gives Pcr=π²×2,000/4=4,935 N.
Doubling length to 4 m gives 1,234 N, one quarter of the load.
If a teaching linear eigenvalue study uses a 1,000 N reference load, an ideal multiplier 4.935 corresponds to 4,935 N for this pattern.
Compare the shape and end conditions, not just the multiplier; the example is an ideal mathematical benchmark.`,'Does a linear buckling factor of 4 prove real capacity is four times the reference load?','No. Imperfections, nonlinear geometry, plasticity and loading details can alter actual capacity.');
// Materials science
add('materials-properties','stress-strain elasticity units',`Material stiffness describes resistance to elastic deformation; strength describes stress at which yielding or failure occurs. Ductility is the ability to undergo permanent deformation before fracture. Toughness measures energy absorption during fracture or deformation, while hardness measures resistance to local indentation.
Density describes mass per volume. In aerospace, carrying extra mass imposes penalties, so engineers often compare stiffness or strength per unit density. A low-density material is not automatically better: operating temperature, fatigue, creep, corrosion, manufacturability and inspection also matter.
Treat a material's test data as dependent on grade, product form, direction, temperature, heat treatment and loading rate. Design allowables are not interchangeable with handbook averages.`,`For equal volume V, mass=ρV. Elastic bar stiffness k=EA/L.
Dividing by mass gives k/m=E/(ρL²) for fixed length. This motivates specific modulus E/ρ for an axial stiffness-to-mass comparison.
Analogously, allowable axial force divided by mass scales with allowable stress/ρ at fixed length; bending and buckling have different geometry-dependent indices.`,`Illustrative material A: E=70 GPa, ρ=2,700 kg/m³; B: E=210 GPa, ρ=7,850 kg/m³.
E/ρ for A≈25.9×10⁶ m²/s², for B≈26.8×10⁶ m²/s².
B is three times as stiff per equal area, but their specific axial stiffnesses are similar.
Choosing a real component also needs strength, temperature, fatigue and geometry comparisons; no conclusion follows from E/ρ alone.`,'Is a high Young’s modulus the same as high strength?','No. Modulus is the elastic slope; strength is resistance to a specified failure or yielding criterion.');
add('microstructure','materials-properties plasticity',`Metals consist of atoms arranged in crystalline regions called grains. Different grains have different crystal orientations; their boundaries interrupt the regular lattice. Dislocations are lattice defects that allow plastic slip at lower stress than moving entire atomic planes together.
Strengthening works by making dislocation motion more difficult, for example through smaller grains, solute atoms, precipitates or prior plastic deformation. Heat treatment can change phases and precipitate size or distribution, altering strength and toughness.
Grain refinement can raise yield strength in the regime described by Hall–Petch. The relationship is empirical and should not be extrapolated to all grain sizes, temperatures or microstructures.`,`Hall–Petch: σy=σ₀+kᵧd⁻¹/², splitting base strength from a grain-size term.
If d₂=d₁/4, then 1/√d₂=2/√d₁; the strengthening contribution doubles, not necessarily total yield strength.
The coefficient kᵧ carries stress·√length units and requires consistent grain-size units.`,`Use a generic fit σ₀=150 MPa and kᵧ=500 MPa√μm.
At d=100 μm, term=500/10=50 MPa; predicted yield=200 MPa.
At d=25 μm, term=500/5=100 MPa; yield=250 MPa.
The contribution doubled, but total strength increased only 25%. A real material requires fitted values and process documentation.`,'Why might a component with the same chemical composition have different strength?','Different heat treatment, grain size, phases, cold work or texture can change microstructure and mechanical behaviour.');
add('stress-strain-curve','stress-strain elasticity materials-properties',`A tensile test records force and extension while slowly loading a specimen. Dividing by original area and length creates an engineering stress–strain curve. The initial slope is Young's modulus. After yield, permanent strain develops; work hardening may increase the force carried until necking localises deformation.
Engineering stress uses original area even as the specimen narrows. True stress uses current area, and true strain integrates incremental extension relative to current length. They differ appreciably at large deformation.
Ultimate tensile strength is the maximum engineering stress, not fracture toughness. Uniform conversion between engineering and true measures assumes approximately volume-preserving deformation before necking; after local necking, the simple conversion is unsuitable.`,`Engineering strain εe=(L−L₀)/L₀, so L/L₀=1+εe.
True strain εtrue=∫ₗ₀ᴸdL/L=ln(L/L₀)=ln(1+εe).
Assuming uniform constant volume A L=A₀ L₀, actual area A=A₀/(1+εe).
Then σtrue=F/A=(F/A₀)(1+εe)=σe(1+εe).`,`A tensile specimen has original length 50 mm and area 10 mm². Force=3,000 N and extension=5 mm during uniform deformation.
Engineering strain=5/50=0.10; engineering stress=3,000/10=300 MPa.
Approximate actual area=10/1.1=9.09 mm². True stress≈330 MPa and true strain=ln(1.1)=0.09531.
If necking has started, use measured local area and suitable interpretation rather than this uniform conversion.`,'Why may engineering stress decrease after necking even while true local stress rises?','Engineering stress divides by the unchanged original area; deformation and current area become localised.');
add('plasticity','stress-strain-curve elasticity yield',`Elastic strain is recovered on unloading; plastic strain remains. Yield marks the transition to significant irreversible deformation under the chosen yield criterion. In a monotonic tensile test, work hardening may raise the stress needed for further plastic deformation.
An elastic-plastic model needs a yield surface, flow rule and hardening description, not simply a lower modulus. A bilinear tensile curve approximates the elastic branch with slope E and the later branch with a much smaller tangent slope Et.
When unloading in a simple elastic-plastic model, the slope is normally the elastic modulus. Permanent set is found by subtracting recovered elastic strain from total strain. Multiaxial and cyclic responses need richer models.`,`At first yield εy=σy/E. For monotonic tensile strain ε≥εy, bilinear σ=σy+Et(ε−εy).
Additive small-strain decomposition: ε=εe+εp. Elastic strain=σ/E; rearrange εp=ε−σ/E.
On fully unloading to zero stress, recover σ/E while εp remains in this ideal model.`,`E=200,000 MPa, σy=250 MPa, Et=2,000 MPa, ε=0.005.
εy=250/200,000=0.00125.
Post-yield increment=0.005−0.00125=0.00375; σ=250+2,000×0.00375=257.5 MPa.
Elastic part=257.5/200,000=0.0012875; plastic part=0.0037125. A 100 mm gauge retains about 0.371 mm elongation on ideal unloading.`,'Is a strain of 0.005 in every steel necessarily plastic?','Not universally. Compare the material’s stress–strain response, yield strain, temperature and loading conditions.');
add('phase-diagrams','microstructure materials-properties',`A phase is a physically distinct region with a particular structure and composition. A binary phase diagram shows which phases are in equilibrium at combinations of overall composition and temperature. A single-phase field has one phase; in a two-phase field, both coexist.
At a fixed temperature, a horizontal tie line intersects the phase boundaries. Its endpoints give the compositions of the two phases, not their amounts. The lever rule uses mass balance to calculate their relative fractions.
Equilibrium diagrams do not specify how fast transformations occur. Cooling history, diffusion and metastable phases can prevent equilibrium from being reached; heat-treatment diagrams and metallography help establish actual condition.`,`Let fα+fβ=1 and overall composition C₀=fαCα+fβCβ.
Substitute fα=1−fβ: C₀=Cα+fβ(Cβ−Cα). Thus fβ=(C₀−Cα)/(Cβ−Cα).
Similarly fα=(Cβ−C₀)/(Cβ−Cα). Use the same composition basis (mass or mole) throughout.`,`At fixed temperature take Cα=20 wt%, Cβ=80 wt%, C₀=40 wt%.
fβ=(40−20)/(80−20)=1/3; fα=2/3.
Check mass balance: (2/3)×20+(1/3)×80=40 wt%.
A 300 g ideal equilibrium sample therefore contains 200 g α and 100 g β on the mass basis.`,'Does a composition halfway between tie-line endpoints mean equal phase fractions?','Yes, on the composition basis used by the lever rule and for the specified equilibrium temperature.');
add('diffusion','gradients calculus microstructure',`Diffusion is transport driven by spatial differences in concentration; atoms or molecules move randomly, but the net flow tends from high toward low concentration in a simple system. A concentration gradient is the change in concentration per unit distance.
The diffusion coefficient D measures how readily the species moves, with units m²/s. It often increases strongly with absolute temperature because atomic motion requires activation energy.
Diffusion controls processes such as heat treatment, oxidation and microstructural evolution. Characteristic distance grows roughly with the square root of time for constant diffusivity, so doubling time does not double penetration distance.`,`Fick's first law is J=−D dC/dx. Conservation with constant D gives ∂C/∂t=D∂²C/∂x².
Dimensional scaling equates C/t with DC/L², yielding L∼√(Dt); actual concentration profiles depend on conditions.
Arrhenius D=D₀exp(−Q/RT) gives ln D=ln D₀−(Q/R)(1/T).`,`For constant D=10⁻¹² m²/s over t=10,000 s, characteristic distance=√(10⁻⁸)=10⁻⁴ m=0.1 mm.
To double that distance in this scaling, time must quadruple to 40,000 s.
If concentration drops 0.02 kg/m³ over 0.001 m, dC/dx≈−20 kg/m⁴; J=2×10⁻¹¹ kg/(m²·s).
The actual penetration depth needs a chosen concentration threshold and boundary conditions.`,'Why must temperature be in kelvin for the Arrhenius expression?','The exponential depends on absolute thermal energy; Celsius offsets would give physically incorrect ratios.');
add('material-classes','materials-properties elasticity',`Metals generally combine good stiffness with useful ductility; ceramics often offer high temperature capability but may be brittle; polymers are lighter and sensitive to time and temperature; composites combine constituents to tailor properties.
A fibre composite gains stiffness along fibres because fibres and matrix share the longitudinal deformation. Transverse loading behaves differently, so the orientation and laminate stacking matter. The matrix transfers load and protects fibres, while interfaces can govern damage.
A rule of mixtures is a simplified estimate, not a substitute for measured or qualified composite allowables. It assumes adequate bonding and appropriate deformation sharing.`,`For longitudinal iso-strain loading εf=εm=ε. Total force F=EfεAf+EmεAm.
Divide by total area A to obtain σ=(VfEf+VmEm)ε for aligned uniform constituents.
Hence longitudinal modulus EL≈VfEf+VmEm with Vf+Vm=1.`,`Take 60% aligned fibre, Ef=70 GPa; matrix Em=3 GPa.
Vm=0.40, EL≈0.60×70+0.40×3=43.2 GPa.
At common elastic strain 0.001, average stress≈43.2 MPa, fibre stress=70 MPa and matrix stress=3 MPa.
The same mixture need not have this stiffness transverse to fibres; direction-specific data are required.`,'Why cannot a composite be represented by one Young’s modulus in every direction?','Its reinforcement and architecture create directional stiffness and potentially directional failure behaviour.');
add('anisotropy','elastic-constants material-classes matrix-transform',`Isotropic elasticity has identical properties in all material directions. Anisotropy means direction matters; orthotropy describes three mutually perpendicular material symmetry directions, often used for laminates or textured materials.
A constitutive compliance matrix S converts stress into strain. Its diagonal entries contain inverse elastic moduli and its off-diagonal entries describe coupled lateral responses. Reciprocal Poisson ratios differ when the two moduli differ, even though elastic energy symmetry imposes a relationship.
The material coordinate axes must be aligned with the actual layup, grain direction or manufacturing orientation. Then transform response appropriately to global coordinates; entering correct numbers under wrong axes can give an incorrect model.`,`Write ε₁=σ₁/E₁−ν₂₁σ₂/E₂ and ε₂=−ν₁₂σ₁/E₁+σ₂/E₂.
For reciprocal linear elasticity S₁₂=S₂₁, so ν₁₂/E₁=ν₂₁/E₂.
Rearrange ν₂₁=ν₁₂E₂/E₁. Positive-definite compliance is required for a stable elastic response.`,`E₁=100 GPa, E₂=10 GPa, ν₁₂=0.25.
ν₂₁=0.25×10/100=0.025.
Under 100 MPa in direction 1, ε₁=0.001, ε₂=−0.00025.
Under 100 MPa in direction 2, ε₂=0.01, ε₁=−0.025×0.01=−0.00025. The two loading responses differ but reciprocal coupling is consistent.`,'What happens if the local orthotropic axes are accidentally swapped?','The calculated stiffness, stress distribution and deformation may be wrong even if the global model geometry is correct.');
add('corrosion','materials-properties diffusion',`Corrosion is material degradation caused by interaction with its environment, often electrochemical for metals in an electrolyte. Oxidation can occur at elevated temperature; a protective scale may slow attack or crack and spall.
Uniform corrosion thins a section comparatively evenly, whereas pitting and crevice corrosion create local damage. Stress-corrosion cracking involves susceptible material, environment and tensile stress; fatigue and corrosion can also interact.
Mass loss can estimate an average uniform penetration but cannot reveal maximum pit depth. Inspection, chemistry, surface condition and exposure history are needed for realistic integrity assessment.`,`Lost volume ΔV=Δm/ρ. For uniform loss over exposed area A, ΔV=A×penetration.
Rearrange penetration=Δm/(ρA); divide by exposure duration for an average rate.
Do not infer local minimum wall thickness from this average without supporting inspection.`,`A coupon loses 0.785 g, density 7.85 g/cm³, exposed area 100 cm².
Lost volume=0.785/7.85=0.1 cm³.
Mean penetration=0.1/100=0.001 cm=0.01 mm.
If measured over 100 hours, average=0.0001 mm/h. Extrapolation assumes a constant mechanism/rate, which may not hold.`,'Does low average mass loss rule out dangerous local damage?','No. A narrow, deep pit can remove little total mass while causing a severe local stress concentration.');
// Mechanical integrity and failure
add('yield','stress-strain principal-stress elasticity',`Yielding is the onset of irreversible deformation under a defined material convention. In uniaxial tension the yield strength is read from the measured curve, often using an offset definition where no sharp yield point exists. Under general multiaxial loading one normal stress alone does not capture the tendency to yield.
Tresca uses maximum shear stress, calibrated to uniaxial yielding. Von Mises uses distortional energy, equivalent to differences between principal stresses. Both are pressure-insensitive criteria widely taught for isotropic ductile metals; they are not universal fracture criteria.
Equivalent stress is a scalar used to compare against a corresponding material resistance. It is not a physical normal stress acting on a particular plane. Select the criterion and allowable appropriate to the material and operating conditions.`,`Maximum shear τmax=(σmax−σmin)/2. Uniaxial yield at σy gives τmax=σy/2; Tresca equivalent is σmax−σmin.
Von Mises σv=√[( (σ₁−σ₂)²+(σ₂−σ₃)²+(σ₃−σ₁)² )/2].
For uniaxial stress (σ,0,0), both reduce to |σ|, explaining direct comparison with uniaxial yield data.`,`Principal stresses=(100,50,0) MPa. Differences=(50,50,−100) MPa.
σv=√[(2,500+2,500+10,000)/2]=86.60 MPa; Tresca equivalent=100 MPa.
For an illustrative resistance of 250 MPa, utilisations are 86.6/250=0.346 and 100/250=0.4.
Neither ratio establishes certification, life or fracture safety. Material resistance, uncertainty and other failure mechanisms are separate checks.`,'If all three principal stresses equal 100 MPa, what is von Mises stress?','Zero because all pairwise differences vanish; that does not make every damage mechanism impossible.');
add('fatigue','stress-strain-curve yield stress-concentration',`Fatigue is progressive damage under repeated loading. A component can develop cracks after many cycles even when nominal stress is below yield. A local notch, surface defect, material variability or residual stress can influence the initiation site.
Describe each stress cycle using maximum and minimum stress, amplitude, range, mean and stress ratio. A stress–life curve relates amplitude to cycles under specified test conditions. Strain–life is particularly useful when cyclic plastic strain matters.
Real service histories contain variable amplitudes, mean stresses and temperatures. Cycle counting, representative material data and validated damage models are needed; a simple Miner sum does not capture sequence or interaction effects.`,`Range Δσ=σmax−σmin; amplitude σa=Δσ/2; mean σm=(σmax+σmin)/2.
Rearrange: σmax=σm+σa and σmin=σm−σa. R=σmin/σmax for nonzero maximum.
Miner's linear damage contribution Di=ni/Ni; sum D=ΣDi. N must be obtained for the corresponding stress and conditions.`,`A stress cycles from 20 to 100 MPa. Range=80, amplitude=40, mean=60 MPa; R=0.2.
Suppose 1,000 cycles correspond to a test life of 10,000: D₁=0.10.
A second stress range experiences 2,000 cycles against 40,000 cycles test life: D₂=0.05; total D=0.15 in the model.
The damage sum is a model-based index, not a measured crack length or exact remaining-life prediction.`,'Can fatigue failure occur below the monotonic yield strength?','Yes. Repeated local cyclic damage can initiate and propagate cracks under sub-yield nominal stresses.');
add('fracture','stress-concentration stress-strain fracture-toughness',`Fracture mechanics starts with an existing crack or flaw rather than assuming a smooth, uncracked specimen. Stress close to a sufficiently sharp ideal crack is very high, and ordinary peak elastic stress depends on how close to the tip it is evaluated.
Linear elastic fracture mechanics characterises the amplitude of the near-tip field by stress intensity K. It depends on applied loading, crack size and geometry. Mode I opens the crack, mode II slides the faces in plane, and mode III tears out of plane.
A fracture toughness value measures resistance to crack extension under specified conditions. Cyclic crack growth is often described using stress-intensity range ΔK and fitted material data. Significant plasticity, crack closure or geometry effects can invalidate simple formulas.`,`In an ideal mode-I linear-elastic case Kᵢ=Yσ√(πa), where Y is a dimensionless geometry factor and a is the defined crack length.
For fixed geometry factor, ratio K₂/K₁=(σ₂/σ₁)√(a₂/a₁). Doubling crack length alone increases K by √2.
For an illustrative linear cycle ΔK=Kmax−Kmin=Y(σmax−σmin)√(πa) when Y and a are fixed.`,`For a generic teaching coupon Y=1, a=1 mm=0.001 m, remote tension 50 MPa.
√(πa)=√0.0031416=0.05605 √m; Kᵢ≈2.80 MPa√m.
If stress changes between 10 and 50 MPa, Δσ=40 MPa and ΔK≈2.24 MPa√m for the same ideal geometry.
The example illustrates the calculation only; toughness and growth assessment require validated geometry, data and applicability checks.`,'Why is stress intensity reported in MPa√m rather than MPa?','The crack-tip field amplitude incorporates a length scale; K is not an ordinary local stress.');
add('creep','materials-properties stress-strain-curve diffusion',`Creep is progressive deformation under sustained stress, particularly important at elevated homologous temperature (temperature relative to absolute melting temperature). Unlike immediate elastic strain, it depends on duration, stress, temperature and material microstructure.
A typical creep curve may show primary creep with decreasing rate, secondary creep with approximately steady rate, and tertiary creep with accelerating damage. Not every material or loading history exhibits all three stages clearly.
A Norton power-law fit describes steady creep in a limited regime. Temperature changes the fitted response strongly; extrapolating across mechanisms or to long durations can be unreliable. Creep rupture and strain limits are distinct checks.`,`For a fixed-temperature fit ε̇=Aσⁿ, compare two stresses at the same material condition.
ε̇₂/ε̇₁=(σ₂/σ₁)ⁿ. For constant steady rate, creep strain increment≈ε̇Δt.
Temperature-dependent fits may multiply by exp(−Q/RT); use absolute temperature and fitted constants with consistent stress units.`,`A generic fitted steady creep rate is 1×10⁻⁸ s⁻¹ at a reference stress with exponent n=3.
A stress 1.5 times higher gives rate ratio 1.5³=3.375, so rate≈3.375×10⁻⁸ s⁻¹.
If maintained for 10,000 s in the modelled regime, strain increment≈0.0003375 (0.03375%).
This toy relation omits primary/tertiary damage and is not a life prediction.`,'Why is a short room-temperature tensile test insufficient for high-temperature integrity?','It does not establish time-dependent creep strain, rupture or interactions with cyclic and environmental exposure.');
add('stress-concentration','stress-strain beam',`When a force travels through a component it produces an internal stress field. Holes, shoulders, sharp corners and other changes in geometry disturb that distribution, making local stresses larger than a representative nominal stress.
The elastic stress concentration factor Kt compares the local peak to a defined nominal stress for a specific geometry and loading. Nominal stress must be calculated using the same area convention as the reference factor. Kt is dimensionless.
A finite smooth notch can have a converged elastic local peak; a mathematically sharp corner, point load or ideal crack can instead produce a singular stress. Distinguish elastic Kt from fatigue notch factors or fracture stress intensity K.`,`Define Kt=σlocal/σnom; rearrange σlocal=Ktσnom.
For the ideal infinite flat plate with circular hole under remote uniaxial tension, elastic solution gives maximum boundary hoop stress=3σremote.
Thus Kt=3 for that ideal geometry and nominal stress convention; finite width, loading and material assumptions change it.`,`Apply nominal remote tension 10 MPa to an ideal infinite plate with a circular hole.
At the critical boundary location, σhoop=3×10=30 MPa.
If an illustrative finite-width FEA gives 32 MPa at the same location and component, deviation from infinite reference=100×2/30=6.67%.
Finite geometry and mesh effects must be separated before interpreting this as a numerical error.`,'Why refine the mesh near a smooth hole?','Stress varies rapidly there; a finer mesh can resolve the gradient and approach a converged stress for that finite geometry.');
add('failure-modes','yield fatigue fracture creep corrosion',`Failure means the component no longer fulfils a specified function or requirement. It may yield, buckle, fracture, deform too much, wear, corrode or develop fatigue/creep damage. More than one mechanism may contribute.
Begin by distinguishing observations from hypotheses. Crack location, orientation, service loading, temperature, material condition and evidence of deformation help identify candidate mechanisms. Do not equate every crack with fatigue or every hot component with creep.
A defensible assessment builds a chain from load history and material evidence to an appropriate analytical model, test or inspection. Communicate uncertainties and what evidence would discriminate between competing explanations.`,`There is no universal failure equation. Establish the demand S, the mechanism-specific resistance R and the conditions.
If a criterion is valid and same units are used, compare utilisation S/R or margin R−S.
For a crack, a fracture parameter may be relevant; for stable plastic deformation, a yield criterion may be relevant; for repeated cycles, use appropriate fatigue evidence.`,`Suppose a laboratory specimen develops a crack near a notch after repeated sub-yield nominal loading.
Identify candidate fatigue initiation, pre-existing defect, stress concentration and corrosion contributions; do not conclude mechanism from nominal stress alone.
Record cyclic loads, geometry, material condition, crack appearance and inspection results.
Choose a benchmark elastic stress analysis plus examination of the fracture surface and relevant cyclic test data; update the hypothesis as evidence emerges.`,'Why should FEA stress plots not be treated as proof of the failure mechanism?','They show a response to model assumptions, not the actual material history, damage mechanism or inspection evidence.');
add('stress-life','fatigue probability-statistics',`A stress–life or S–N curve plots a cyclic stress amplitude against the number of cycles to a specified failure outcome. Usually logarithmic cycle axes are used because fatigue lives span many orders of magnitude.
At higher stress amplitude the expected fatigue life generally falls, but measured results scatter. The curve depends on stress ratio, surface, geometry, environment, material condition and test definition. Some materials exhibit a practical plateau in certain regimes; do not assume all have an infinite endurance limit.
A fitted Basquin power law is a useful log-log representation over an appropriate range, not a universal model of every fatigue stage.`,`Use σa=A Nᵇ; take logs: logσa=logA+b logN.
For two points b=log(σ₂/σ₁)/log(N₂/N₁). Then A=σ₁/N₁ᵇ.
At an intermediate life, interpolate using the fitted law only within the tested regime; cycles versus reversals must be consistent.`,`Teaching data: 200 MPa at 10⁴ cycles and 100 MPa at 10⁶ cycles.
b=log₁₀(0.5)/log₁₀(100)=−0.1505.
At N=10⁵, logN is midway, so predicted amplitude=√(200×100)=141.4 MPa.
This is a fit through two idealised points; actual data scatter and conditions require appropriate treatment.`,'Why plot fatigue life on a logarithmic axis?','It makes orders-of-magnitude changes visible and often linearises empirical power-law fits.');
add('strain-life','fatigue plasticity stress-life',`When a component experiences cyclic plastic strain, nominal elastic stress alone may not represent the local damage. Strain–life methods relate cyclic total strain amplitude to life using elastic and plastic strain contributions.
The elastic term commonly dominates at long lives and the plastic term at short lives, depending on material parameters. The Coffin–Manson–Basquin expression combines these power laws. Nf is cycles to the defined failure and 2Nf is reversals.
These parameters come from cyclic fatigue tests. The cyclic stress–strain curve and mean-stress effects can differ from monotonic tensile behaviour, so simply using a static yield strength is insufficient.`,`Total strain range Δε=Δεelastic+Δεplastic; divide by two to form amplitude.
Elastic amplitude is represented by (σ′f/E)(2Nf)ᵇ; plastic amplitude by ε′f(2Nf)ᶜ.
Add them for the strain–life relationship. Given amplitude, solve the nonlinear life equation numerically using consistent fitted data.`,`A generic measured total strain range is 0.012, plastic range 0.008.
Elastic range=0.004. Divide all ranges by 2: total amplitude=0.006, plastic=0.004, elastic=0.002.
Plastic contributes 0.004/0.006=66.7% of the total amplitude.
That suggests plastic cyclic strain is important; cannot calculate life without applicable coefficients and failure definition.`,'Why does the formula use 2Nf?','Fatigue coefficients may be fitted against reversals; one complete cycle contains two reversals.');
add('mean-stress','fatigue stress-life',`Stress amplitude tells how far the stress swings; mean stress tells where that swing is centred. Two cycles with the same amplitude can have very different maximum levels and crack-opening behaviour. A tensile mean stress often lowers fatigue resistance relative to fully reversed loading for many ductile materials.
Stress ratio R is minimum divided by maximum when the latter is nonzero. Fully reversed stress has R=−1; zero-to-tension cycling has R=0. The sign and magnitude matter because the fatigue test curve must match, or be corrected using a justified model.
Mean-stress corrections such as Goodman are simplified engineering approximations with limitations; use applicable material/test guidance rather than assume a universal relation.`,`σa=(σmax−σmin)/2 and σm=(σmax+σmin)/2.
From these, σmax=σm+σa and σmin=σm−σa; thus R=(σm−σa)/(σm+σa).
If an explicitly applicable linear Goodman model uses Sₑ at a defined life and Sᵤ as ultimate strength, its ideal boundary is σa/Sₑ+σm/Sᵤ=1 (tensile mean region).`,`Cycle A=−100 to +100 MPa: amplitude 100, mean 0 MPa, R=−1.
Cycle B=+20 to +220 MPa: amplitude 100, mean 120 MPa, R=20/220=0.091.
Both amplitudes are equal but B has much higher tensile maximum and mean.
Use fatigue data at the relevant R or a justified mean-stress method; equal amplitude alone does not establish equal life.`,'Can R be calculated when maximum stress is zero?','Not as the ordinary ratio, because division by zero is undefined.');
add('fracture-toughness','fracture elasticity strain-energy',`Fracture toughness describes a material's resistance to crack extension under specified conditions. Under small-scale yielding in mode I, a suitable critical K value can characterise resistance. Plane-strain toughness KIC requires applicable test and constraint conditions.
Energy release rate G is the decrease in available potential energy per increment of crack area. Stress intensity K and G describe the same linear elastic crack driving force through a modulus relationship. G has units J/m².
When plastic deformation is significant, linear elastic K alone may not adequately characterise the crack tip. J-integral or crack-tip opening displacement approaches require appropriate assumptions and test data.`,`For homogeneous isotropic linear elastic mode I, G=K²/E′.
Plane stress E′=E; plane strain E′=E/(1−ν²). Thus Gplane strain=K²(1−ν²)/E.
Use K in Pa√m and E in Pa to obtain Pa·m=J/m².`,`Generic laboratory data E=200 GPa, ν=0.3, K=10 MPa√m.
E′=200×10⁹/(1−0.09)=219.78×10⁹ Pa.
G=(10×10⁶)²/(219.78×10⁹)=455 J/m².
Using plane stress instead gives 500 J/m². Constraint assumptions must match the comparison and test condition.`,'Is fracture toughness the same quantity as yield stress?','No. Yield stress measures onset of plasticity; fracture toughness measures resistance to crack extension under specified conditions.');
add('creep-fatigue','creep strain-life thermal-stress',`At elevated temperature, repeated thermal and mechanical cycles may cause both fatigue and creep. A heating transient can generate constrained expansion, a dwell can permit time-dependent strain and relaxation, and cooling may reverse stress. Damage mechanisms can interact.
Total strain may be decomposed into elastic, plastic, thermal and creep contributions in a suitable small-strain framework. If total strain is held fixed, growth of creep strain can reduce the elastic part, relaxing stress even though the component remains constrained.
The interaction depends on temperature, dwell times, oxidation, cyclic hardening and history. Simple independent fatigue and creep damage sums need validation; use representative data and suitable constitutive history.`,`Write εtotal=εelastic+εplastic+εthermal+εcreep for a uniaxial small-strain model.
For a fully restrained bar εtotal=0; initially purely elastic thermal loading gives εelastic=−αΔT and σ=−EαΔT.
During a compressive hot dwell, signed creep strain accumulates in compression; εelastic can become less compressive at fixed total strain, reducing stress magnitude.`,`A generic perfectly restrained teaching bar has α=10⁻⁵ K⁻¹, ΔT=100 K and E=100 GPa.
Free thermal strain=0.001; initial elastic stress=−100 MPa.
If compressive creep strain becomes −0.0004 at constant temperature with no plastic change, εelastic=−0.001+0.0004=−0.0006.
Stress relaxes to −60 MPa under the constant-E idealisation. Cooling alters the thermal strain and may introduce tensile stress; history is essential.`,'Why is a hot hold different from immediately cooling?','The dwell allows time-dependent creep and relaxation, changing the strain and stress path before the next cycle.');
add('probabilistic-integrity','yield probability-statistics uncertainty',`Structural demand and resistance are not perfectly known. Loads vary, dimensions have tolerances, material data scatter and numerical models have uncertainty. A deterministic margin compares selected values; probabilistic integrity considers distributions and dependencies.
A limit state g=R−S describes the boundary between safe and exceeded under one defined criterion. g>0 indicates positive resistance-minus-demand, g=0 the boundary, g<0 the criterion is exceeded. This is not a complete safety determination across all mechanisms.
Utilisation is demand divided by resistance. A positive nominal margin does not tell how likely exceedance is; confidence depends on data, uncertainty, assumptions and validated methodologies.`,`g=R−S. Divide by positive R to get g/R=1−S/R.
Utilisation=S/R (dimensionless); reserve factor=R/S for positive S.
Nominal relative margin=R/S−1. For random R,S, failure probability for this limit state is P(g≤0), requiring their joint distribution.`,`A teaching resistance R=250 MPa, demand S=100 MPa.
g=150 MPa; utilisation=0.4; reserve factor=2.5; nominal relative margin=1.5.
If demand becomes 200 MPa, g=50 MPa and utilisation=0.8.
Neither example supplies a probability because distributions, correlation and model uncertainty have not been established.`,'Can you infer a failure probability from utilisation alone?','No. You need justified distributions and dependencies for the demand, resistance and model, among other considerations.');
// Finite element analysis
add('fea-workflow','matrices equilibrium stress-strain elasticity',`FEA approximates how a continuous structure responds by breaking it into a finite number of connected elements. A node stores unknown quantities such as translations; the allowed independent unknowns are degrees of freedom. Shape functions interpolate displacement within each element.
For linear static structural analysis, element stiffness matrices relate nodal forces to nodal displacements. The solver assembles these into a global system and applies boundary conditions to constrain the motion. Displacements are primary unknowns; strain is computed from their spatial derivatives and stress from the material law.
A result is not automatically trustworthy because a solver converges. First establish a question of interest, geometry idealisation, appropriate material model, loading, restraints and units; then check equilibrium, mesh sensitivity, comparison with an analytical model or test, and limitations.`,`A single spring obeys F=ku. Multiple connected elements require simultaneous equilibrium equations.
Assembly combines shared nodal force contributions to form Ku=F. Constrain the appropriate known displacements; solve for free displacements, then compute reactions at constrained degrees of freedom.
Residual r=F−Ku is interpreted over free degrees of freedom with consistent loads; constrained rows give reactions. Small residual is not proof of correct modelling.`,`A 100 mm cantilever is assigned a transverse tip load of 100 N and fixed root. Choose N, mm and MPa.
A free-body calculation predicts an opposing reaction of 100 N and moment of 10,000 N·mm. Verify both before examining contours.
Select tip displacement and nominal longitudinal surface stress at fixed interior stations; compare to beam theory on several mesh sizes.
If results differ, inspect boundary conditions, load distribution, element choice and extraction method before interpreting material limits.`,'What variable is normally solved directly in displacement-based structural FEA?','Nodal displacement; strains and stresses are subsequently recovered from its spatial variation and the constitutive law.');
add('spring-assembly','matrices axial-load equilibrium',`A spring element connects two nodes. If both move equally there is no extension and therefore no spring force. If they move relative to one another the spring resists that difference. This generates a two-by-two matrix with opposite off-diagonal entries.
In a chain, elements share nodes. Global assembly means adding their force contributions into the same row and column when they involve the same degree of freedom. The entire chain can translate without extension if no node is restrained, so its stiffness matrix is singular.
Applying a known displacement removes the corresponding unknown from the reduced system. Once unknown displacements are found, recover reaction forces from the original assembled equilibrium equations.`,`For element displacement u₁,u₂, extension=u₂−u₁. Element nodal forces f₁=k(u₁−u₂), f₂=k(u₂−u₁).
Thus kₑ=k[[1,−1],[−1,1]]. For two springs assemble K=[[k₁,−k₁,0],[−k₁,k₁+k₂,−k₂],[0,−k₂,k₂]].
With u₁=0 and F at node 3, reduced equations (k₁+k₂)u₂−k₂u₃=0, −k₂u₂+k₂u₃=F.
Second equation gives u₃−u₂=F/k₂; substitute first to get u₂=F/k₁, u₃=F(1/k₁+1/k₂). Equivalent stiffness = k₁k₂/(k₁+k₂).`,`Let k₁=k₂=1,000 N/mm and F=100 N. Reduced matrix=[[2000,−1000],[−1000,1000]].
u₂=0.1 mm, u₃=0.2 mm. Each spring extension=0.1 mm; each internal force=100 N.
Reaction at node 1=k₁(u₁−u₂)=−100 N, balancing load. Equivalent stiffness=100/0.2=500 N/mm.
Substitute displacements in the matrix rows to check residual; adjust parameters in the interactive lab.`,'Why is the unconstrained spring chain’s stiffness singular?','Rigid translation extends no spring, giving a nonzero displacement direction with zero restoring force.');
add('mesh','fea-workflow numerical element-selection',`A mesh divides geometry into pieces where displacement or other fields are approximated. Element size h is a characteristic dimension, not necessarily every edge length. A coarser mesh has fewer unknowns but may miss local deformation gradients.
Refine systematically by a constant ratio while holding other model choices fixed. Check a meaningful quantity at the same physical location each time. Global displacement and nominal stress often settle sooner than a notch peak. For singular stress, a peak may continue to rise without a finite limit.
A 20% reduction in representative length is a convenient controlled sequence, not a rule. Local refinement can resolve gradients without unnecessarily increasing elements everywhere, especially on a memory-limited laptop.`,`Choose hnew=0.8hold. After n steps, hₙ=h₀×0.8ⁿ; refinement ratio r=1/0.8=1.25.
For a roughly uniform 3D mesh, element number scales with volume/h³. Each step may multiply count by r³≈1.95 (only approximate).
Track change =100|Qfine−Qcoarse|/|Qfine| for nonzero Qfine. A small change is evidence, not proof of exact accuracy.`,`Start at 5 mm maximum length. Iterate 4, 3.2, 2.56, 2.048 mm; maintain similar element formulation and quality.
Suppose matching tip displacements are 0.091, 0.0935, 0.0945, 0.0949, 0.0951 mm.
Last change=100×0.0002/0.0951≈0.21%. Compare to a 0.095238 mm analytical reference: discrepancy≈0.145%.
Examine stress at fixed interior stations too; convergence of tip displacement alone does not establish stress accuracy.`,'Why use the same physical station rather than the maximum nodal stress in every mesh?','The maximum may move, be averaged differently or be singular; comparing the same quantity and location is more meaningful.');
add('verification','fea-workflow numerical mesh',`Verification asks whether the equations of the chosen model have been solved correctly; validation asks whether those equations adequately describe the intended real-world behaviour. Analytical benchmarks, convergence studies and solver checks contribute to verification. Representative tests support validation.
A model can be numerically converged but physically wrong, for example if a free end is incorrectly fixed. Conversely, even a physically appropriate model may be inaccurate on a coarse mesh. Separate numerical error, uncertain inputs and model-form limitations.
Select comparison quantities with matching definitions, units, locations, loading and boundary conditions. A stress tensor component is not the same quantity as von Mises equivalent stress or a nodal-averaged peak.`,`Signed discrepancy d=Qmodel−Qref. Divide |d| by |Qref| for relative magnitude when reference is nonzero.
A result comparison alone does not indicate cause: vary mesh, extraction or model assumptions one at a time to investigate.
For tests, combine independent uncertainty sources appropriately; model disagreement outside the uncertainty needs investigation.`,`A nominal analytical stress at a chosen interior beam station is 30 MPa; matching model longitudinal stress is 29.7 MPa.
Discrepancy=−0.3 MPa; magnitude of relative discrepancy=1%.
Check reactions, boundary definition and element order; compare successive meshes. Do not compare 29.7 MPa normal stress with a differently located von Mises peak.
Document what was verified and what remains unvalidated (e.g. actual support compliance or measured material properties).`,'If FEA matches beam theory, is it validated for a real assembly?','No. It verifies agreement under shared idealisations; representative evidence is needed for the real assembly.');
add('fea-cantilever','beam mesh verification fea-workflow',`A cantilever is a useful first FEA benchmark because its nominal stress and elastic deflection have analytical expressions. Fix one end and apply a load perpendicular to the length at the other. The fixed support provides force and moment reactions.
The beam's outer-fibre stress varies linearly with bending moment along the length; its deflection follows a cubic profile under the ideal end force. Stress close to the ideal fixed face can be influenced by local constraint effects. A surface sampling line lets you compare the same nominal stress component to theory over the span.
Use a small linear static model with consistent materials and units. Treat the results as an independent educational benchmark, not analysis of approved aircraft hardware.`,`For a rectangular section I=bh³/12; M(x)=F(L−x).
Nominal bending stress magnitude=F(L−x)c/I, with sign chosen by which surface is sampled.
Integrating the small-slope curvature equation EI w″=F(L−x) with fixed-end w=w′=0 gives w=Fx²(3L−x)/(6EI). At x=L, w=FL³/(3EI).`,`Build a 100×20×10 mm rectangular beam with E=210,000 MPa and F=100 N. I=1,666.67 mm⁴.
Compute at x=25,50,75 mm: nominal stress magnitudes=22.5,15,7.5 MPa.
At x=50 mm, w=100×2,500×250/(6×210,000×1,666.67)≈0.02976 mm; tip≈0.09524 mm.
Create a series of meshes with consistent settings; plot extracted longitudinal stress along the same surface line and selected displacement against this curve. Report reaction check and mesh trend, not just a colour contour.`,'Why compare along a line in addition to the tip displacement?','It tests the spatial stress or deflection distribution, not just one global scalar, and avoids blindly trusting a root peak.');
add('fea-hole','stress-concentration mesh verification',`A plate with a circular hole demonstrates stress concentration and why local mesh density matters. Remote tensile load flows around the hole, producing higher circumferential stress at particular boundary locations. The ideal infinite-plate elastic result is a convenient reference.
A real FE model has finite width and length, actual restraints and loads, so its peak need not equal exactly three times the remote stress. Use enough surrounding plate to examine the ideal limit, and document whether nominal stress refers to gross or net section.
A smooth hole boundary should be represented accurately by geometry and sufficient element resolution. Stress extraction needs a consistent circumferential or Cartesian component at a stated location.`,`For the ideal infinite-plate uniaxial tension solution, the maximum hoop stress at the hole boundary equals 3σremote.
Define discrepancy against that ideal value as 100|σFE−3σremote|/|3σremote|.
Finite geometry effects and mesh discretisation both influence discrepancy; change one at a time.`,`Use a generic plate under remote nominal tension 10 MPa; ideal peak=30 MPa.
For hypothetical progressively refined results 25, 28.5, 29.7 MPa, the last two change by 100×1.2/29.7≈4.04%.
Last deviation from ideal reference=100×0.3/30=1%.
Plot the extracted matching stress along a line from the boundary toward the far field, explain symmetry/boundary assumptions and refine again if required.`,'Why must the load and nominal stress convention match the reference solution?','Stress concentration factors are defined against a particular geometry, loading and nominal stress area; unlike definitions are not directly comparable.');
add('element-formulation','matrices axial-load calculus strain-energy',`A finite element represents the displacement inside a small part using a limited set of nodal values. Shape functions are interpolation weights. In a straight two-node bar, one shape function is one at the left node and zero at the right, while the other does the reverse.
Differentiate the displacement interpolation to obtain strain. The strain–displacement matrix B contains these derivatives. The constitutive matrix D converts strain to stress. Integrating the contribution of the material stiffness across the element gives its stiffness matrix.
The weak form is an integral statement of equilibrium (or virtual work). It allows approximate displacement functions that are continuous between elements even if their derivatives are not continuous.`,`For a bar of length L, N₁=1−x/L and N₂=x/L. u=N₁u₁+N₂u₂, so u(0)=u₁, u(L)=u₂.
Differentiate: ε=du/dx=(u₂−u₁)/L=Bq with B=[−1/L,1/L], q=[u₁,u₂]ᵀ.
For linear elastic axial material D=E, σ=EBq. Virtual work yields kₑ=∫₀ᴸ Bᵀ E B A dx.
For constant E,A and B: kₑ=(EA/L)[[1,−1],[−1,1]]. This is the direct spring matrix derived from continuum interpolation.`,`L=100 mm, E=200,000 MPa, A=50 mm². EA/L=100,000 N/mm.
Set u₁=0 and u₂=0.1 mm. At x=25 mm, N₁=0.75, N₂=0.25, so u=0.025 mm.
Strain=(0.1−0)/100=0.001; stress=200 MPa; internal axial force=σA=10,000 N.
Multiply the matrix by [0,0.1]ᵀ to obtain [−10,000,+10,000] N. The element satisfies its nodal force balance.`,'What makes the two-node bar strain constant within the element?','The interpolated displacement is linear, so its first spatial derivative is constant.');
add('element-selection','element-formulation beam plane-states',`The element type determines which physical degrees of freedom and interpolation are represented. Beam elements idealise slender members along their centreline, shells represent thin or moderately thin surfaces with thickness, solids represent full 3D continua.
Linear interpolation approximates displacements with first-order functions; quadratic elements allow curved variation and can be better at representing bending with fewer elements, although performance depends on formulation and quality. Stress recovered from derivatives may be of lower interpolation order.
Choose a physical idealisation first. A solid mesh is not inherently more accurate if the support, material or thickness discretisation is wrong. Element counts and degrees of freedom are different measures of computational cost.`,`For a two-node linear bar u(x)=N₁u₁+N₂u₂, giving constant strain. A three-node quadratic interpolant permits changing strain.
h-refinement reduces characteristic element size. p-refinement increases polynomial order; both can improve approximation for smooth fields.
Beam and shell theory remove some spatial details by assumption. Verify the selected idealisation against the target quantity.`,`Consider a slender beam length 100 mm, section 20×10 mm. A beam model predicts nominal bending and displacement efficiently.
A shell model may suit a thin-walled panel when through-thickness normal stress is not critical.
A solid model resolves local 3D stresses at attachments, but needs adequate through-thickness resolution and quality.
Compare model stiffness, reactions and the particular stress component; do not compare a beam's nominal outer-fibre stress to an unrelated solid peak.`,'Does increasing interpolation order eliminate the need for convergence checks?','No. Element performance depends on geometry, solution regularity, formulation and mesh quality.');
add('mesh-quality','element-formulation mesh matrices',`FE elements are often described in a standard local coordinate system and mapped into the actual geometry. The Jacobian matrix expresses how a small change of local coordinates maps into physical position. Its determinant describes local area or volume scaling with orientation.
A badly distorted or inverted element may map coordinates poorly, giving incorrect derivatives or numerically unstable integration. Mesh quality measures include skewness, aspect ratio and Jacobian-related checks, with acceptable limits depending on element formulation and solver.
Stresses are normally evaluated at integration points. Extrapolation to nodes and averaging between elements can smooth discontinuities or conceal a sharp gradient. Report the stress recovery method consistently.`,`Coordinate mapping x=x(ξ). The Jacobian is J=∂x/∂ξ.
The chain rule transforms shape function derivatives between local and physical coordinates; volume integration includes |det J|. An oriented, valid standard map should not invert or degenerate.
Displacement is interpolated continuously; derivative-based strain ε=Bq can vary across adjacent elements, so unaveraged stress can differ.`,`A 1D element maps ξ∈[−1,1] to x=50(1+ξ) mm. dx/dξ=50 mm; physical length is ∫₋₁¹50 dξ=100 mm.
If mapping collapses to a point, derivative and determinant vanish, making the strain transformation undefined.
Suppose two elements recover 26 and 30 MPa at a common node. A simple average gives 28 MPa, but obscures the 4 MPa difference.
Inspect integration-point and averaged results alongside mesh refinement; consistency matters more than a smooth-looking contour.`,'Does a smoother nodal-averaged stress contour prove the mesh is accurate?','No. Averaging may hide jumps or local gradients; use convergence and physically appropriate stress extraction.');
add('mesh-convergence','mesh numerical verification',`Refinement aims to approach the result of the chosen continuum model. In an asymptotic range a selected result often behaves as Q(h)=Q*+Chᵖ, where Q* is the limiting value and p the observed convergence order.
Three meshes with a constant refinement ratio allow an estimate of p if the differences show a consistent monotonic trend. Richardson extrapolation then estimates the continuum result by cancelling the leading discretisation error. It is not automatically valid for oscillatory, noisy or singular results.
In a stress singularity the peak may increase with refinement rather than approach a finite number. Report a physically relevant nominal stress, stress linearisation or other appropriate parameter instead of arbitrary peak values.`,`Let h₂=rh₁, h₃=r²h₁ for r>1, Q₁ finest. Then Q₃−Q₂≈rᵖ(Q₂−Q₁).
Take absolute ratio and logs: p≈ln(|Q₃−Q₂|/|Q₂−Q₁|)/ln r.
From Q₂−Q₁≈Ch₁ᵖ(rᵖ−1), get Q*≈Q₁+(Q₁−Q₂)/(rᵖ−1).
Require consistent asymptotic behaviour and nonzero differences; the estimate does not remove modelling errors.`,`Mesh sizes 4,2,1 mm give displacement 0.090,0.098,0.100 mm. r=2.
Coarse-to-medium change=0.008, medium-to-fine=0.002; ratio=4.
p=ln(4)/ln(2)=2. Q*≈0.100+(0.100−0.098)/(4−1)=0.100667 mm.
Estimated fine difference≈0.000667 mm. Check another refinement and analytical or test evidence before relying on extrapolation.`,'Why does Richardson extrapolation fail for an unconverging singular stress peak?','The assumed finite limit and leading power-law discretisation error for the chosen quantity do not apply.');
add('fea-nonlinear','fea-workflow plasticity contact numerical',`Linear static analysis assumes stiffness is constant, deformation is small enough not to change equilibrium geometry, and the constitutive response is linear. Nonlinear behaviour arises when material yielding, large motion or changing contact alters the relation between forces and displacements.
A nonlinear solver usually applies loading in increments. At each increment it repeatedly calculates internal forces, compares them with external forces and updates the displacement using a local tangent stiffness.
Convergence measures whether the iterative equations have sufficiently balanced forces, displacements or energy. A converged increment may still be inaccurate if increments are too large, contact parameters are wrong or the solution follows an inappropriate equilibrium branch.`,`For residual r=Fext−Fint(u), locally approximate Fint(u+Δu)≈Fint(u)+Kt Δu.
Set updated residual≈0: Kt Δu=r. Solve for Δu; update u←u+Δu, recompute and repeat.
For scalar f(u)=u²−4, Newton's method solves f+f′Δu≈0 → u_next=u−f/f′.`,`Start u₀=3 for f=u²−4. f=5; f′=6; u₁=3−5/6=2.166667.
At u₁, f≈0.69444, f′≈4.33333; u₂≈2.006410.
Another iteration gives u₃≈2.000010. Residual drops toward zero.
Structural problems use a matrix tangent and physical convergence checks; this simple scalar illustration only explains iteration.`,'Why recompute tangent stiffness after a nonlinear update?','The force–displacement slope may change with material state, geometry or contact; the old slope may no longer be valid.');
add('contact','fea-workflow equilibrium fea-nonlinear',`Contact determines whether surfaces can transmit force when they touch and whether they separate or slide. An ideal frictionless contact can transmit compressive normal pressure but cannot sustain a tensile pull across an open gap.
A bonded constraint is different: it enforces relative motion restrictions and may transfer tension and shear. Frictional contact adds tangential traction, with sticking or sliding depending on a friction rule.
Contact is frequently nonlinear because the active contact area, gap and stiffness change with load. Poor contact setup can over-stiffen an assembly or permit unphysical motion. Interpret penetration tolerances and convergence in relation to the solver's contact formulation.`,`With compression-positive pressure p and separation-positive gap g: g≥0, p≥0 and gp=0.
If g>0 then p=0; if p>0 then g=0 in ideal hard contact. Both zero is also allowed.
For a Coulomb model, |τ|≤μp; sliding occurs at the limit under an applicable friction model.`,`Consider two generic blocks. Initially gap=0.1 mm and no adhesive force: p=0.
After movement closes the gap, ideal hard contact can carry a compressive pressure. At p=10 MPa and μ=0.2, tangential traction limit=2 MPa.
A demand of 1 MPa can be compatible with sticking; a demand exceeding 2 MPa cannot remain sticking under this simplified law.
Compare a bonded idealisation, which can suppress separation and relative sliding entirely.`,'Can an open frictionless joint transmit tensile normal force?','No, not under ideal unilateral nonadhesive contact. A bonded or cohesive model is different.');
add('thermoelastic-fea','thermal-stress heat-equation fea-workflow',`A thermal model predicts temperature across a component and through time. A structural model uses these temperatures as input because materials expand with temperature and their properties may change. Spatial gradients and restraints can create stresses even without external mechanical force.
Sequential coupling solves temperature first, then maps the temperature field to the structural mesh. It is appropriate when mechanical changes do not significantly affect heat transfer. Strong feedback may require a coupled analysis.
The stress-free reference temperature matters: thermal strain depends on the change from that state, not absolute temperature alone. Check temperature units, interpolation, time alignment, material expansion data and constraints before interpreting the result.`,`For constant isotropic α, εthermal=α(T−Tref)I. Small-strain decomposition εtotal=εmechanical+εthermal.
Rearrange εmechanical=εtotal−εthermal. With linear elasticity, σ=Dεmechanical.
For fully restrained uniaxial bar with free lateral faces, εtotal=0 so σx=−EαΔT. For free uniform expansion εtotal=εthermal, so σ≈0.`,`Generic uniform bar L=100 mm, α=12×10⁻⁶ K⁻¹, reference 20°C, mapped 60°C.
ΔT=40 K; free strain=0.00048 and extension=0.048 mm. Free stress≈0 away from incidental constraints.
Restrain axial extension: with E=200,000 MPa, σx=−96 MPa. Confirm compression sign.
For nonuniform temperatures, plot mapping values and compare the structural response to expected hot/cold regions; do not simply apply the fully restrained formula everywhere.`,'What is one reason a warm freely expanding body can still show stress in FEA?','Nonuniform temperature, mismatched expansion, geometric restraint, or unintended support constraints may create incompatible strain.');
add('fea-thermal-lab','thermoelastic-fea thermal-stress verification',`A uniform heated bar is a simple benchmark for thermal–structural FEA because the free-expansion and axially restrained cases have opposite expected stress responses. It checks expansion coefficient, temperature reference, material stiffness and boundary conditions before complex temperature mapping.
The free case must still prevent rigid-body movement without suppressing the physical axial expansion. The restrained case fixes the axial displacement at both ends while allowing appropriate lateral deformation; a fully fixed 3D face introduces additional local constraints.
A correct comparison uses interior nominal axial stress and end displacement, not a singular or locally triaxial stress at the restraint.`,`For uniform temperature rise ΔT, free strain εth=αΔT; integrate over constant L to obtain δ=αLΔT.
Axial restraint gives εtotal=0=σ/E+αΔT → σ=−EαΔT.
With A constant, restrained axial reaction magnitude=|σ|A. This formula assumes uniaxial stress and linear elasticity.`,`Use L=100 mm, E=200,000 MPa, α=12×10⁻⁶ K⁻¹, ΔT=40 K, illustrative A=100 mm².
Free δ=0.048 mm with negligible interior axial stress. Fully restrained δ≈0 and interior σx=−96 MPa.
Expected restraint force magnitude=96×100=9,600 N at each end, opposite directions.
Compare both models with identical mesh/material/temperature, document restraint idealisation and reconcile any local end effects.`,'Why run the free-expansion case before the restrained case?','It independently checks temperature change and expansion coefficient without confusing those with restraint forces.');
add('fea-reporting','verification mesh-convergence fea-cantilever',`A technical FEA report should allow another engineer to reproduce the reasoning: what question was answered, what geometry and assumptions were used, how loads and supports were applied, how the mesh was refined, and how the output was verified.
Show a quantity with context: component, coordinate system, location, load case, units and whether values are averaged. A plot is evidence only when its extraction and scale are described. A table of mesh sizes, element counts and quantities of interest makes the convergence argument transparent.
Separate results, interpretation and limitations. State whether a comparison is an analytical benchmark or an experimental validation. Treat educational examples as such, not evidence that a specific real aircraft component is safe.`,`For nonzero Qref, discrepancy=100|QFE−Qref|/|Qref|.
Also report signed difference and units. Use change between meshes separately from discrepancy against the reference.
Define acceptance criteria before judging results; criteria should be justified for the intended purpose and quantity.`,`Analytical cantilever tip displacement=0.095238 mm, hypothetical FEA=0.0947 mm.
Signed difference=−0.000538 mm; relative discrepancy≈0.565%.
Report mesh definition, element order, reaction checks, fixed interior stress stations and refined results; compare each with matching analytical quantities.
Conclude only what is supported: this hypothetical displacement agrees within about 0.57% for the chosen ideal benchmark. It does not establish real-component validation.`,'Why record a signed difference as well as an absolute percentage?','It identifies whether the model predicts a higher or lower response, useful for identifying systematic modelling bias.');
// Thermodynamics and heat transfer
add('first-law','energy units',`Thermodynamics studies how energy is stored and transferred. A closed system exchanges heat and work but not mass; a control volume allows mass to flow through its boundary. Internal energy represents microscopic energy, while kinetic and potential energy describe bulk motion and position.
Heat is energy transfer caused by temperature difference. Work is other organised energy transfer, such as a moving piston or shaft. Enthalpy h=u+pv includes internal energy and the flow-work term needed to push fluid through a control surface.
The first law expresses energy conservation. Always state sign conventions: here Q into the system is positive and W done by the system is positive.`,`Closed system: ΔU+ΔKE+ΔPE=Q−W. If motion/elevation changes are negligible, ΔU=Q−W.
Steady single-stream flow, per unit mass: q−wₛ=(h₂−h₁)+(V₂²−V₁²)/2+g(z₂−z₁).
Neglect change in KE and PE only when justified; then compressor work input raises fluid enthalpy in an adiabatic idealisation.`,`Closed system receives 500 J heat and does 200 J work; ΔU=500−200=300 J.
For a generic steady heater, no shaft work, negligible changes in speed/elevation; q=40 kJ/kg implies h₂−h₁=40 kJ/kg.
At mass flow 2 kg/s, energy input rate=2×40=80 kW.
The enthalpy rise is not necessarily equal to internal energy change; flow work may differ.`,'Can temperature change without heat entering a system?','Yes. Work transfer, mass flow or conversion of energy can change temperature, for example adiabatic compression.');
add('ideal-gas','first-law units',`An equation of state relates pressure, temperature and density. For an ideal gas p=ρRT, where pressure is absolute, temperature is in kelvin and R is the specific gas constant. Density changes when pressure or temperature changes.
A compressible flow has appreciable density variation; an incompressible assumption simplifies equations when such changes are negligible. Gas flow through a compressor can have large changes in both temperature and pressure.
Isentropic means constant entropy. For a perfect gas with constant specific heats undergoing reversible adiabatic compression or expansion, pressure and temperature are linked by a power law. Real machinery is irreversible, so the ideal relation is a reference rather than the actual outcome.`,`From pV=mRT, divide volume to obtain p=ρRT. Rearrange ρ=p/(RT).
For a calorically perfect gas, ds=cp dT/T−R dp/p. Isentropic ds=0; integrate cp ln(T₂/T₁)=R ln(p₂/p₁).
Using R/cp=(γ−1)/γ gives T₂/T₁=(p₂/p₁)^((γ−1)/γ).`,`Air at p=101325 Pa, T=288 K, R=287 J/(kg·K): ρ=101325/(287×288)≈1.226 kg/m³.
For a generic ideal gas with γ=1.4, an isentropic pressure ratio of 2 gives temperature ratio 2^(0.4/1.4)=1.219.
Starting at 288 K, T₂≈351 K. The real temperature depends on losses and other assumptions.
Use kelvin and absolute pressure; gauge or Celsius values cannot be inserted into these ratios.`,'Why is the ideal isentropic temperature relation not an actual compressor map?','It assumes reversible adiabatic behaviour, constant properties and a simplified state relation; real machines have losses and operating characteristics.');
add('entropy','first-law ideal-gas',`The first law balances energy but does not tell which processes can occur spontaneously. The second law establishes direction: heat tends from hot to cold, friction dissipates mechanical energy, and a real process generates entropy.
Entropy is a thermodynamic state property. Reversible heat transfer at temperature T satisfies dS=δQrev/T. Actual entropy change also includes entropy generated by irreversibility. A system can lose entropy through heat transfer or mass flow, but total entropy generation cannot be negative.
Carnot efficiency is the maximum ideal efficiency of a heat engine between two reservoir temperatures. It is not the efficiency of every reversible-looking individual process, nor an actual engine performance prediction.`,`A reversible cycle absorbs QH from TH and rejects QC to TC. Net entropy change of the cycle is zero, so QH/TH=QC/TC (positive magnitudes).
First-law cycle balance Wnet=QH−QC.
Efficiency η=Wnet/QH=1−QC/QH=1−TC/TH. Temperatures must be absolute.`,`For reservoirs TH=600 K, TC=300 K, ηCarnot=0.5 or 50%.
If an ideal reversible engine absorbs 1,000 J, it rejects 500 J and produces 500 J work.
For an actual illustrative cycle rejecting 650 J for the same heat input, η=35%.
Reservoir entropy generation=650/300−1000/600=0.5 J/K, consistent with irreversibility.`,'Does an adiabatic process always preserve entropy?','No. It exchanges no heat, but irreversibility can still generate entropy.');
add('gas-processes','first-law ideal-gas calculus',`A thermodynamic process is the path from an initial state to a final state. Isobaric means constant pressure; isochoric means constant volume; isothermal means constant temperature; adiabatic means no heat crosses the boundary. None of these terms alone determines all other variables.
A p–V diagram shows pressure versus volume. During a quasi-static piston expansion boundary work is the area under the curve; compression reverses the sign. Internal energy is a state property, whereas heat and work depend on the path.
For an ideal gas at constant temperature internal energy is unchanged (assuming ideal gas internal energy depends on temperature), so heat supplied during a quasi-static isothermal expansion equals work done under negligible bulk energy changes.`,`A piston force=pA, displacement dx, and dV=A dx. Incremental quasi-static boundary work pA dx=p dV.
For constant p, W=p(V₂−V₁). For ideal isothermal gas p=mRT/V, so W=mRT∫dV/V=mRT ln(V₂/V₁).
For constant volume dV=0, boundary work is zero even if pressure rises.`,`Generic piston expands from 0.01 to 0.02 m³ at constant 100 kPa absolute pressure.
W=100,000×0.01=1,000 J, positive for expansion.
If pressure instead varied linearly from 100 to 50 kPa over the same volume interval, average p=75 kPa, W=750 J.
Different paths give different work despite identical volume change; other end-state properties may differ too.`,'Is a constant-temperature process necessarily adiabatic?','No. Maintaining temperature during expansion may require heat transfer to balance work.');
add('specific-heats','first-law ideal-gas',`Specific heat measures the energy change per unit mass for a temperature change under a defined condition. For an ideal gas cv describes internal energy change with temperature, and cp describes enthalpy change with temperature.
Heating an ideal gas at constant pressure includes expansion flow-work effects, so cp exceeds cv. Their ratio γ influences compressible flow relations. For real gases or large temperature ranges, properties may vary with temperature and composition.
Always distinguish specific (per mass) quantities from total energy and rate. Multiplying specific enthalpy change by mass flow gives an energy transfer rate in an appropriate steady-flow balance.`,`For an ideal gas h=u+pv=u+RT. Differentiate by temperature: dh/dT=du/dT+R.
Using cp=dh/dT and cv=du/dT gives cp−cv=R. Therefore γ=cp/cv.
If cp is constant, integrate dh=cp dT to obtain Δh=cpΔT; otherwise integrate cp(T). `,`Generic air cp=1.005 kJ/(kg·K), R=0.287 kJ/(kg·K); cv=0.718.
γ=1.005/0.718≈1.400. For heating by 50 K, Δh=50.25 kJ/kg and Δu=35.9 kJ/kg.
At 0.5 kg/s mass flow, enthalpy change rate=25.125 kW.
This assumes constant heat capacities and no chemical composition change.`,'Why is cp larger than cv for an ideal gas?','The enthalpy change includes pv flow work in addition to internal energy; cp−cv=R.');
add('cycle-concepts','first-law entropy gas-processes',`A thermodynamic cycle returns its working fluid to its initial state. Its total internal energy change is zero, but it can transfer net heat and work. A heat engine converts part of heat input to useful work and rejects the remaining heat.
A refrigerator consumes work to move heat from cold to warm surroundings. A heat pump uses the same principle but values heat delivered to the warm side. Their coefficient of performance (COP) is a ratio of heat moved to work supplied, not an engine efficiency.
Ideal Brayton, Rankine and vapour-compression cycles model different systems and assumptions. Real cycles include components with losses, finite temperature differences and pressure drops.`,`Engine cycle: Wnet=Qin−Qout (magnitudes); η=Wnet/Qin=1−Qout/Qin.
Refrigerator: QH=QL+Win, so COPR=QL/Win.
Heat pump COPHP=QH/Win=(QL+Win)/Win=COPR+1 for the same cycle.`,`Heat engine takes 500 kJ and rejects 350 kJ; work=150 kJ and η=30%.
A generic refrigerator removes 200 kJ using 50 kJ work; COPR=4.
It delivers 250 kJ to the warm side; COPHP=5.
COP above one is possible because it measures transferred heat divided by work, not conversion of work into a larger net amount of energy.`,'Why can a heat pump have COP greater than one without violating energy conservation?','Its heat output includes both work input and heat absorbed from the cold source.');
add('exergy','entropy first-law',`Energy is conserved, but energy quality can be degraded by irreversibility. Exergy measures the maximum useful work obtainable as a system comes into equilibrium with a chosen environment. It depends on reference temperature and pressure.
Heat at a temperature near the environment has relatively little capacity to produce work; heat at a high temperature has greater potential. Friction, mixing and other irreversible processes destroy exergy even though total energy is conserved.
Exergy analysis helps identify where a process loses useful-work potential, not merely where energy leaves. Use a consistent system boundary and environmental reference.`,`From the Gouy–Stodola relation, exergy destroyed Xdest=T₀Sgen (specified environment).
For reversible transfer of heat Q at constant boundary temperature T, the maximum work fraction relative to T₀ is 1−T₀/T.
Hence XQ=(1−T₀/T)Q. This is not a general formula for arbitrary nonuniform boundary temperature; integrate when needed.`,`At T₀=300 K, a process generates 0.02 kJ/K entropy.
Exergy destruction=300×0.02=6 kJ.
An illustrative heat input of 100 kJ at T=600 K has transfer exergy=(1−300/600)×100=50 kJ.
The same heat at 330 K has≈9.09 kJ transfer exergy. Energy is equal but work potential differs.`,'Is exergy conserved in an irreversible process?','No. Irreversibility destroys exergy in proportion to entropy generated at the chosen environment temperature.');
add('conduction','gradients first-law',`Conduction is heat transfer through a material caused by temperature gradients. Heat flux is heat rate per unit area (W/m²); heat rate is the total power (W) crossing a surface. Thermal conductivity k measures how easily the material conducts.
In a steady, one-dimensional, constant-property wall without generation, heat rate is the same at each cross-section and the temperature varies linearly. A larger area or conductivity increases heat flow; greater thickness reduces it.
Thermal resistance is analogous to electrical resistance: temperature difference drives heat flow as voltage drives current. This model is useful for layers and interfaces, but assumes a suitable steady heat path.`,`Fourier law q″=−k dT/dx. For hot left and cold right with constant properties, dT/dx=(Tc−Th)/L.
Multiply heat flux by constant A: Q̇=kA(Th−Tc)/L.
Rearrange ΔT/Q̇=L/(kA)=Rth in K/W.`,`Wall thickness 0.05 m, area 1 m², k=2 W/(m·K), hot side 50°C, cold side 20°C.
Gradient=(20−50)/0.05=−600 K/m; q″=−2×(−600)=1,200 W/m².
Total Q̇=1,200×1=1,200 W. Resistance=0.05/(2×1)=0.025 K/W; 30/0.025=1,200 W.
Doubling thickness halves the heat rate for fixed boundary temperatures.`,'Why is there a minus sign in Fourier’s law?','Heat flows toward decreasing temperature, opposite to the temperature gradient.');
add('convection','conduction first-law',`Convection is heat transfer between a surface and a moving fluid. The coefficient h lumps the effects of velocity, fluid properties, geometry and thermal boundary layer into a heat-rate relationship. It is not a fixed property of the solid alone.
Radiation is electromagnetic energy transfer and requires no material medium. Net exchange between a small grey surface and large isothermal surroundings depends on absolute temperature to the fourth power and surface emissivity.
Convection and radiation can occur simultaneously with conduction through the solid. For realistic thermal boundaries, identify the appropriate fluid state, environment geometry and coefficients rather than adopting arbitrary values.`,`Newton cooling law Q̇conv=hA(Ts−T∞). Divide by area for q″=hΔT.
Grey-surface net radiation under stated assumptions: Q̇rad=εσSB A(Ts⁴−Tsur⁴).
The temperature difference in Newton cooling may be in K or °C difference, whereas radiation requires absolute kelvin. Linearised radiation coefficient hrad=εσSB(Ts+Tsur)(Ts²+Tsur²).`,`Surface area 0.2 m² at 350 K, surroundings/fluid 300 K, specified h=25 W/(m²·K), ε=0.8.
Convection=25×0.2×50=250 W.
Radiation≈0.8×5.67×10⁻⁸×0.2×(350⁴−300⁴)=62.7 W.
Total outward heat rate≈312.7 W if these exchanges share the stated surfaces and independent assumptions.`,'Is doubling the convection coefficient the same as doubling the thermal conductivity?','No. h describes surface-fluid transfer; k describes conduction within a material.');
add('thermal-stress','elasticity axial-load conduction',`Most solids expand when heated. The coefficient of linear thermal expansion α gives strain per degree of temperature change. With constant α and uniform temperature rise a free bar length increases without developing stress in an ideal stress-free expansion.
Stress appears when thermal expansion is prevented or incompatible with neighbouring material. A fully restrained bar cannot extend; the mechanical strain must cancel the free thermal strain. Heating therefore produces compressive axial stress under the uniaxial idealisation.
Nonuniform temperature can cause different regions to expand unequally, resulting in bending and internal stresses even without external restraint. Material properties and α can vary with temperature, and time-dependent deformation may matter when hot.`,`Free thermal strain εth=αΔT, so ΔL=αLΔT.
Small-strain total ε=σ/E+αΔT for uniaxial linear elasticity.
For full axial restraint ε=0: σ/E=−αΔT → σ=−EαΔT. For free expansion σ=0.`,`Steel teaching bar: E=200,000 MPa, α=12×10⁻⁶ K⁻¹, L=100 mm, ΔT=40 K.
εth=0.00048; free extension=0.048 mm.
Fully restrained σ=−200,000×0.00048=−96 MPa, compressive.
If partially restrained, solve compatibility with support stiffness rather than assume either limiting case.`,'Does heating alone necessarily create stress?','No. Uniform free expansion can be stress-free; incompatibility or restraint creates stress.');
add('heat-equation','conduction gradients vector-calculus differential-equations',`Steady conduction ignores energy stored in a material; transient conduction accounts for temperature changing over time. A local region heats when heat entering exceeds heat leaving (or internal heat is generated). Density and specific heat govern how much energy is stored for a given temperature rise.
Thermal diffusivity αth=k/(ρcp) compares conduction capability with thermal storage. High diffusivity allows spatial temperature variations to spread faster. The heat equation relates the time derivative of temperature to its spatial curvature.
Initial temperature and boundary conditions (prescribed temperature, heat flux or convection) are required to solve a transient problem. The Fourier number compares elapsed time with the diffusion time scale.`,`Energy balance for a small volume: ρcp ∂T/∂t=−∇·q+qgen.
Use q=−k∇T for constant isotropic conductivity with no generation: ρcp ∂T/∂t=k∇²T.
Divide by ρcp: ∂T/∂t=αth∇²T. Dimensional scaling gives tdiff∼L²/αth and Fo=αth t/L².`,`Generic k=10 W/(m·K), ρ=2000 kg/m³, cp=500 J/(kg·K).
αth=10/(2000×500)=10⁻⁵ m²/s.
For characteristic depth L=0.02 m, tdiff≈0.0004/10⁻⁵=40 s.
At t=10 s, Fo=0.25. This gives a diffusion time-scale comparison, not a local temperature without solving the specific conditions.`,'Which term in the heat equation represents thermal storage?','ρcp ∂T/∂t; density and heat capacity multiply the local temperature change rate.');
add('lumped-capacitance','convection heat-equation differential-equations',`If a small body conducts heat internally much faster than it loses heat across its surface, its interior can be approximated as a single almost-uniform temperature. This lumped model replaces a spatial PDE with a first-order ODE.
The Biot number compares internal conduction resistance to external convection resistance. A common teaching guideline is Bi well below 0.1 using Lc=V/As, though actual accuracy depends on geometry and requirements.
The time constant describes how quickly the object's temperature approaches the surrounding fluid. After one time constant, the original temperature difference has decreased to about 36.8% of its initial value.`,`Energy balance ρcpV dT/dt=−hAs(T−T∞) for constant properties and surroundings.
Set θ=T−T∞; then dθ/dt=−θ/τ with τ=ρcpV/(hAs).
Integrate and apply θ(0)=Ti−T∞: θ(t)=(Ti−T∞)exp(−t/τ). Add T∞ to obtain T(t).`,`Body starts at Ti=80°C, surroundings T∞=20°C, time constant τ=10 s.
After 10 s: difference=60e⁻¹=22.07 K, so T=42.07°C.
After 20 s: T=20+60e⁻²=28.12°C.
For a real component first check Bi=hLc/k and the constancy of h and properties; temperature gradients may invalidate lumping.`,'What assumption allows a lumped model to use one temperature rather than a field?','Internal temperature differences are sufficiently small relative to the body-to-fluid difference.');
add('thermal-network','conduction convection',`Thermal resistance networks simplify steady heat flow into nodes (representative temperatures) connected by resistances. Series resistances carry the same heat rate; parallel paths carry portions that add up.
A wall may have conductive layers, contact resistance and convective films. Temperature drop across any series resistance is Q̇R. The largest resistance often dominates the total drop and is a useful diagnostic.
Contact resistance depends on interface conditions; conductance may change with contact pressure, gap, surface roughness and temperature. A network represents an assumed heat path and cannot capture detailed spatial gradients without refinement or a field model.`,`For conduction R=L/(kA), convection R=1/(hA).
For series paths ΔT=ΣΔTᵢ=Q̇ΣRᵢ → Q̇=ΔT/ΣRᵢ.
Parallel paths share ΔT; Q̇total=ΔTΣ(1/Rᵢ), so equivalent reciprocal resistance is the sum of reciprocals.`,`Hot reservoir 50°C, cold 20°C, wall R=0.4 K/W, cold convection R=0.1 K/W.
Rtotal=0.5 K/W; Q̇=30/0.5=60 W.
Wall drop=60×0.4=24 K, so interface=26°C. Cold film drops remaining 6 K.
If cold film resistance doubled, total=0.6 K/W and heat rate falls to 50 W.`,'Why is there more temperature drop across a larger series resistance?','The same heat rate passes through each resistance and ΔT=Q̇R.');
add('heat-transfer-coeff','convection flow-regimes heat-equation',`Convection depends on how quickly fluid moves heat and momentum near a surface. The Reynolds number compares inertial and viscous effects; the Prandtl number compares momentum and thermal diffusivity; the Nusselt number compares convective transfer with conduction across a characteristic fluid length.
Engineers often obtain h using empirical or theoretical correlations of Nu against Re, Pr and geometry. Such correlations have ranges of validity, boundary conditions and characteristic lengths; using a pipe correlation for an unrelated surface can be inappropriate.
These dimensionless numbers help organise experiments and similarity, rather than magically determine coefficients without the underlying flow problem.`,`Nu=hL/kf, so h=Nu kf/L. Re=ρVL/μ=VL/ν.
Pr=ν/αth; with ν=μ/ρ and αth=kf/(ρcp), Pr=μcp/kf.
For an applicable correlation Nu=f(Re,Pr,geometry), calculate these inputs first, then obtain h.`,`A documented generic correlation gives Nu=10 for L=0.1 m and kf=0.025 W/(m·K).
h=10×0.025/0.1=2.5 W/(m²·K).
With A=0.4 m² and ΔT=30 K, Q̇conv=2.5×0.4×30=30 W.
If fluid speed changes, the correlation must be reevaluated; h cannot generally be assumed constant across flow regimes.`,'Does a high Reynolds number automatically give a known h?','No. The correlation also depends on geometry, fluid properties, thermal boundary conditions and regime.');
// Fluid mechanics, aerodynamics and civil propulsion
add('continuity','first-law units',`Fluid flow transports mass and energy. Mass flow rate is mass passing a section per second; volumetric flow rate is volume per second. Density connects the two. For a steady stream with no leaks or branches, the mass passing every section each second must be equal.
Bernoulli's equation relates static pressure, kinetic energy per volume and gravitational potential per volume along a streamline in a steady inviscid incompressible flow with suitable assumptions. Faster flow may have lower static pressure if other terms and total head are fixed.
Pumps, turbines, friction, compressibility and height changes can change the balance. Do not treat Bernoulli as a universal pressure-versus-speed rule in real engine stages.`,`In time dt, volume passing area A at uniform normal velocity V is A V dt. Mass=ρAV dt, so ṁ=ρAV.
Continuity for a steady single stream: ρ₁A₁V₁=ρ₂A₂V₂. For constant density V₂=V₁A₁/A₂.
Integrating the inviscid steady streamline momentum balance dp/ρ+V dV+g dz=0 at constant density yields p+½ρV²+ρgz=constant.`,`Water ρ=1000 kg/m³ passes A₁=0.1 m² at V₁=2 m/s.
Volume flow=0.2 m³/s, mass flow=200 kg/s.
At A₂=0.05 m², V₂=4 m/s. At equal height in ideal Bernoulli flow, p₁−p₂=½×1000×(16−4)=6000 Pa.
Real losses can produce additional pressure change; this is an ideal streamline calculation.`,'Why is mass flow conserved even when a gas changes density?','Mass conservation still holds; density, area and velocity can all vary to preserve mass flow.');
add('flow-regimes','units gradients',`Viscosity measures resistance to relative fluid motion. A Newtonian fluid has shear stress proportional to the velocity gradient, so fluid layers moving differently transmit shear. Dynamic viscosity μ has units Pa·s; kinematic viscosity ν=μ/ρ.
Laminar flow is orderly, while turbulent flow has fluctuating, mixing motion across a range of scales. Reynolds number compares inertial and viscous effects; geometry and disturbances influence transition.
A value considered laminar in one configuration may not apply to another. In smooth circular pipes the conventional transition range depends on conditions; CFD turbulence models must suit the actual flow and near-wall treatment.`,`A velocity gradient du/dy has units s⁻¹. Newtonian shear τ=μ du/dy has units Pa.
Re=ρVL/μ=VL/ν; dimensional balance compares characteristic inertia ρV²/L with viscosity μV/L².
For constant fluid and length, doubling V doubles Re.`,`Water ρ=1000 kg/m³, μ=0.001 Pa·s, V=0.1 m/s, circular D=0.01 m.
Re=1000×0.1×0.01/0.001=1000, compatible with laminar fully developed pipe flow under ordinary conditions.
If velocity rises to 0.3 m/s, Re=3000, a transition-sensitive region in this geometry.
For a separate simple shear gradient 200 s⁻¹, τ=0.001×200=0.2 Pa.`,'Why cannot Reynolds number alone predict the exact onset of turbulence?','Geometry, inlet disturbances, roughness and flow history also influence transition.');
add('total-static','continuity ideal-gas first-law',`Static pressure is the local thermodynamic pressure of the moving fluid. Dynamic pressure q=½ρV² is a kinetic-energy density. Stagnation pressure is the pressure obtained by bringing the flow to rest isentropically, an important distinction in compressible flow.
For low-speed incompressible flow, stagnation pressure exceeds static pressure by dynamic pressure. At significant Mach number density changes matter, so p₀−p is not generally equal to q. Mach is speed divided by local sound speed.
Stagnation temperature represents the ideal adiabatic conversion of bulk kinetic energy to enthalpy; total quantities are useful for energy and loss analysis in turbomachinery. Total pressure can decrease through irreversible losses even when total temperature is unchanged in adiabatic no-work flow.`,`In incompressible Bernoulli at equal height, stagnation velocity is zero: p₀=p+½ρV².
For a calorically perfect gas adiabatic no-work deceleration, cpT₀=cpT+V²/2. With a²=γRT and cp=γR/(γ−1), T₀/T=1+(γ−1)M²/2.
Isentropic ideal-gas relation: p₀/p=(T₀/T)^(γ/(γ−1)).`,`At ρ=1.2 kg/m³ and V=30 m/s, dynamic pressure=0.5×1.2×900=540 Pa.
In the incompressible approximation with p=101325 Pa, stagnation pressure≈101865 Pa.
For an illustrative perfect gas at M=0.8, γ=1.4, T₀/T=1+0.2×0.64=1.128 and p₀/p=1.128³·⁵≈1.524.
Use appropriate compressible relations rather than automatically adding q to p at substantial Mach number.`,'Is stagnation pressure the same as dynamic pressure?','No. Stagnation pressure includes the thermodynamic static pressure and the appropriate conversion of flow kinetic energy.');
add('fluid-momentum','continuity equilibrium vectors',`A control volume is a chosen region through which fluid flows. Momentum is mass times velocity, a vector. When fluid enters and leaves with different velocity vectors, the change in momentum flux requires a net force.
The force balance includes pressure acting on control surfaces, forces from walls or supports, gravity and other body forces. Momentum direction matters even when speed is unchanged, for example in a pipe bend.
The force exerted by the fluid on a component is opposite the force that component exerts on the fluid. Keep the chosen body and sign convention explicit to avoid reversing the predicted load.`,`Newton's law for a material system is force=rate of momentum change.
For a steady single-inlet/outlet control volume with uniform velocities and equal mass flow, accumulation is zero; ΣF=ṁ(Vout−Vin).
Resolve the vector equation component by component and separately include pressure, body and support forces.`,`Generic jet has ṁ=2 kg/s, Vin=(3,0) m/s, Vout=(1,0) m/s.
Net external force on fluid=2[(1,0)−(3,0)]=(−4,0) N.
If all other force contributions are zero or accounted for, fluid exerts +4 N on the slowing component.
For a 90° turn from (3,0) to (0,3) m/s, net fluid force=(−6,+6) N, magnitude 8.49 N.`,'Can a flow with equal inlet and outlet speeds require a net force?','Yes. Changing direction changes the velocity vector and therefore momentum.');
add('pipe-losses','continuity flow-regimes',`Real fluid flow dissipates mechanical energy through viscosity, turbulence and fittings. In a straight pipe the pressure loss drives the flow against wall resistance. A pump may supply the required pressure rise.
The Darcy friction factor fD depends on Reynolds number and relative roughness under relevant conditions. It differs by a factor of four from the Fanning friction factor. Fully developed circular laminar flow gives fD=64/Re.
A Darcy–Weisbach major loss accounts for straight length; bends, entries and valves add minor losses using appropriate loss coefficients. Compressible, developing or non-Newtonian flows may require modified treatments.`,`Darcy–Weisbach pressure loss Δp=fD(L/D)(ρV²/2), using mean velocity.
In fully developed laminar circular pipe flow fD=64/Re; substitute Re=ρVD/μ to get Δp=32μVL/D².
The pumping power transferred to incompressible fluid for this loss is Δp times volumetric flow.`,`Given L=5 m, D=0.05 m, V=0.5 m/s, ρ=1000 kg/m³ and specified fD=0.03.
L/D=100; dynamic pressure=125 Pa. Δp=0.03×100×125=375 Pa.
Area=πD²/4≈0.0019635 m²; flow≈0.00098175 m³/s.
Ideal power for this loss≈375×0.00098175=0.368 W, excluding other losses and pump inefficiency.`,'Why specify whether a friction factor is Darcy or Fanning?','They differ by a factor of four, so mixing conventions creates a fourfold pressure-loss error.');
add('aero-forces','total-static fluid-momentum',`Lift and drag are components of the aerodynamic force relative to incoming flow. Lift acts perpendicular to the freestream and drag parallel/opposite relative motion. Pressure distribution and surface shear combine to produce these forces.
Coefficients of lift and drag nondimensionalise force using dynamic pressure and a chosen reference area. They depend on shape, angle of attack, Reynolds number, Mach number and configuration. Angle of attack is the angle between a defined reference line and relative flow, not simply pitch attitude.
A coefficient measured under one set of flow conditions cannot automatically be used in another. Lift–drag balance and local pressure loads are different levels of aerodynamic information; a structural model needs the appropriate load representation.`,`Dynamic pressure q=½ρV². Define CL=L/(qS), CD=D/(qS).
Rearrange to L=qSCL and D=qSCD. At fixed density, area and coefficients, forces scale as V².
Lift-to-drag ratio L/D=CL/CD for the same q and reference area.`,`ρ=1.2 kg/m³, V=30 m/s, S=1 m², CL=0.5, CD=0.04.
q=540 Pa; lift=270 N, drag=21.6 N. Lift-to-drag ratio=12.5.
At 60 m/s with unchanged coefficients, q=2160 Pa and forces quadruple.
In reality coefficients can change with Mach, Reynolds number and incidence, so the fixed-coefficient prediction is conditional.`,'Does zero angle of attack guarantee zero lift?','No. A cambered section or other configuration can produce lift at zero geometric incidence.');
add('gas-turbines','first-law ideal-gas entropy cycle-concepts total-static',`A gas turbine is a continuous-flow energy conversion machine. Air is compressed, fuel energy is added through combustion, and hot gas expands through turbine stages. Turbines provide shaft work to compressors and other loads. In a civil turbofan the fan also drives a bypass stream.
The ideal Brayton cycle abstracts the core as isentropic compression, constant-pressure heat addition, isentropic expansion and constant-pressure heat rejection. It provides thermodynamic intuition, not an actual engine performance prediction.
A turbofan can produce thrust by changing the momentum of core and bypass streams. Bypass ratio compares bypass mass flow to core air flow; it does not by itself determine overall fuel consumption or efficiency. Real component losses and operating conditions are essential.`,`For an ideal air-standard Brayton cycle with fixed properties and equal pressure ratios, define rT=rp^((γ−1)/γ).
Isentropic relations give T₂/T₁=T₃/T₄=rT. Constant-pressure heat input qin=cp(T₃−T₂); rejected heat qout=cp(T₄−T₁).
Since T₃−T₂=rT(T₄−T₁), ηideal=1−qout/qin=1−1/rT.
Bypass ratio BPR=ṁbypass/ṁcore, a separate mass-flow definition.`,`For a generic air-standard teaching cycle with rp=4 and γ=1.4, rT=4^(0.4/1.4)≈1.486.
Ideal cycle efficiency=1−1/1.486≈32.7%, subject to ideal assumptions.
For illustrative bypass air 18 kg/s and core air 3 kg/s, BPR=6; total inlet air=21 kg/s.
A real civil engine needs measured/component performance data and defined flight/operating conditions to obtain realistic thrust and TSFC.`,'Why should ideal Brayton efficiency not be equated to an actual turbofan’s overall efficiency?','It omits component losses, varying properties, bypass and nozzle behaviour, propulsion effectiveness and operating conditions.');
add('civil-turbofan','gas-turbines total-static continuity',`A turbofan contains a fan ahead of two main flow paths. Part of the air enters the core for compression, combustion and turbine expansion; the remaining air follows a bypass duct. The fan and core compressors are mechanically driven by turbine shafts or spools.
A station is a defined plane where quantities may be reported; station numbers vary with convention. Each station may have static and total pressure/temperature, mass flow and velocity. Static and stagnation quantities are not interchangeable.
For structural analysis, a gas-path solution may provide pressure loads and thermal boundaries. A pressure/temperature field must be mapped with the correct location, reference and time; gas temperature is not automatically metal temperature.`,`Neglecting bleed and added fuel in the inlet split, ṁin=ṁcore+ṁbypass.
BPR=ṁbypass/ṁcore, so ṁcore=ṁin/(1+BPR) and ṁbypass=BPR×ṁcore.
Total pressure and total temperature ratios are defined as downstream total state divided by upstream total state, with clearly specified stations.`,`Conceptual teaching split: inlet air 24 kg/s and BPR=5. Core air=24/6=4 kg/s, bypass=20 kg/s.
Check total=4+20=24 kg/s. This only describes mass split.
Trace core flow through compressor, combustor and turbine, and bypass flow through fan/duct; both paths may have distinct exit states.
For a structural component, identify its actual local pressure and temperature boundary conditions rather than use one bulk engine value.`,'Is gas-path total temperature the same as the component metal temperature?','No. Metal temperature results from heat transfer, conduction, cooling and time-dependent thermal boundary conditions.');
add('civil-components','gas-turbines first-law entropy heat-transfer-coeff',`Compressors add shaft work to the flow, raising total enthalpy and generally total pressure. The combustor adds chemical energy, raising gas temperature with pressure loss in a real system. Turbines extract flow energy as shaft work, and nozzles convert suitable pressure/enthalpy potential into directed kinetic energy.
Real components generate entropy through viscous effects, mixing and other irreversibilities. Total-pressure loss and deviation from ideal state change reflect these losses. Static pressure changes also depend on velocity and area, so interpret station quantities carefully.
From a mechanical-integrity perspective, different components face differing centrifugal, thermal, pressure and vibratory loads. Materials and inspection requirements depend on actual qualified conditions, not generic temperature ranges.`,`For a generic adiabatic compressor with negligible external potential effects, input shaft work per mass≈h₀out−h₀in.
For a turbine extracting work, output work per mass≈h₀in−h₀out. These follow from steady-flow energy balance using total enthalpy.
With constant cp, Δh₀=cpΔT₀. Actual component efficiencies compare specified real and isentropic states; do not assume equality.`,`Generic teaching compressor air has cp≈1 kJ/(kg·K) and total temperature rises by 50 K.
Approximate enthalpy increase=50 kJ/kg; at 2 kg/s, power transferred to fluid≈100 kW under the stated assumptions.
A separate ideal teaching turbine with same mass rate and enthalpy drop 50 kJ/kg supplies≈100 kW fluid-to-shaft before any mechanical losses.
This is a simple energy accounting example, not a component map or realistic matched-engine calculation.`,'Why can static temperature change while total temperature stays constant in an adiabatic no-work flow?','Kinetic energy and static enthalpy can exchange while total enthalpy remains constant.');
// Structural dynamics
add('vibration','differential-equations energy elasticity',`Vibration is motion oscillating about an equilibrium position. A simple mass–spring–damper model separates inertia (mass), restoring force (stiffness) and energy dissipation (damping). One independent displacement is one degree of freedom.
Free vibration follows a disturbance when no ongoing external force acts. Natural frequency depends on how quickly stiffness pulls inertia back toward equilibrium. Forced vibration follows an applied time-dependent load; resonance occurs when forcing is near a natural frequency, with damping affecting amplitude.
Angular frequency ω is radians per second and ordinary frequency f is cycles per second. Damping ratio ζ compares actual viscous damping with critical damping; the response and transient decay depend on this ratio.`,`Newton: m ẍ=F(t)−c ẋ−kx → m ẍ+c ẋ+kx=F(t).
For undamped free vibration, assume x=A cos(ωt); ẍ=−ω²x. Substitute: (k−mω²)x=0 → ωn=√(k/m).
Critical damping ccrit=2√(km) for the linear viscous oscillator; ζ=c/ccrit. Convert f=ω/(2π).`,`m=1 kg, k=100 N/m, c=2 N·s/m.
ωn=√100=10 rad/s, fn=10/(2π)=1.59 Hz; period≈0.628 s.
ccrit=2√100=20 N·s/m; ζ=2/20=0.1 (underdamped).
Damped free angular frequency=ωn√(1−ζ²)≈9.95 rad/s. Forced response still depends on excitation amplitude and frequency.`,'What happens to natural frequency if mass quadruples at fixed stiffness?','ωn falls by half because ωn scales as 1/√m.');
add('modal','eigenvalues vibration matrices',`A multi-degree-of-freedom structure can oscillate in different characteristic patterns. Each natural mode has a frequency and a mode shape, describing relative movement of its degrees of freedom. A mode shape is not the displacement amplitude under actual forcing.
The mass matrix describes inertia and the stiffness matrix restoring forces. For an undamped conservative linear system, solving the generalised eigenvalue equation gives frequencies and shapes. Constraints determine whether rigid-body modes appear.
Modes with close frequencies may need careful interpretation. Actual operating vibration depends on forcing distribution, damping and participation; a mode plotted at exaggerated scale is only a relative shape.`,`For no forcing/damping, M ü+Ku=0. Assume u=φ cosωt; ü=−ω²φ cosωt.
Substitute: (K−ω²M)φ=0. For nonzero φ solve the generalised eigenvalue equation.
If eigenvalue λ=ω²≥0, frequency f=√λ/(2π). Normalise φ as specified; multiplying it by any nonzero scalar leaves the eigenproblem valid.`,`Two teaching equal masses m=1 kg have K=[[200,−100],[−100,200]] N/m and M=I kg.
Shape [1,1]ᵀ gives Kφ=[100,100]ᵀ, so ω₁²=100 s⁻² and f₁=1.59 Hz.
Shape [1,−1]ᵀ gives [300,−300]ᵀ, so ω₂²=300 s⁻² and f₂=√300/(2π)=2.76 Hz.
The first mode has same-direction motion and the second opposite motion; the actual contribution under forcing depends on excitation and damping.`,'Does a modal plot with 1 mm maximum show the real operating vibration amplitude?','No. Mode scaling is arbitrary or normalised; forced response determines physical amplitude.');
add('frequency-response','vibration complex-numbers',`Harmonic excitation repeats sinusoidally. A linear oscillator in steady state responds at the forcing frequency, with amplitude and phase depending on the relation between forcing and natural frequency. At low frequencies it approaches the static displacement; at high frequencies inertia limits motion.
Near resonance, restoring and inertial forces can partly cancel, causing large response for modest forcing if damping is small. Damping dissipates energy and limits the resonance peak. Frequency response is a measure of output relative to specified input.
The familiar displacement magnification curve assumes a single-degree-of-freedom viscously damped oscillator driven by a harmonic force. Base excitation, acceleration response and multiaxial structures have different expressions.`,`For m ẍ+c ẋ+kx=F₀ cosωt, use complex steady amplitude X with x=Re(X eⁱʷᵗ).
Then (k−mω²+icω)X=F₀. Magnitude=F₀/√[(k−mω²)²+(cω)²].
Divide by static deflection F₀/k; r=ω/ωn and ζ=c/(2√km) give magnification 1/√[(1−r²)²+(2ζr)²].`,`At ζ=0.1 and r=1, magnification=1/(2×0.1)=5.
If static deflection for force amplitude is 0.02 mm, steady amplitude≈0.10 mm.
At r=0, magnification=1. At r=2, denominator=√(9+0.16)=3.027, magnification≈0.33.
This assumes a linear harmonic force and steady state, not start-up transients or nonlinear contact.`,'What does increasing damping do near resonance?','It limits the response amplitude and usually broadens the resonance response in this oscillator model.');
add('modal-superposition','modal matrices frequency-response',`A complex vibration response can be represented as a combination of natural mode shapes. Instead of solving directly for every physical displacement, modal superposition uses modal coordinates that describe how much of each shape contributes.
For symmetric conservative mass and stiffness and a suitable complete mode basis, distinct modes can be orthogonal with respect to mass and stiffness. The modal transformation diagonalises these matrices. Mass normalisation chooses scale so that each modal mass equals one; other normalisations are possible.
Participation depends on the forcing pattern and the mode shape. Truncating the basis can be efficient but may omit important high-frequency or local responses. Damping must be treated consistently; general non-proportional damping need not fully decouple.`,`Collect mode shapes as columns of Φ. Represent physical displacement u=Φq.
Substitute in Mü+Ku=F, pre-multiply by Φᵀ: (ΦᵀMΦ)q̈+(ΦᵀKΦ)q=ΦᵀF.
Under mass-normalised orthogonal modes, modal mass I and modal stiffness diag(ωᵢ²) give independent undamped modal equations.`,`At a point, two mode components are φ₁=1 and φ₂=−0.5 under a chosen dimensionless scaling.
At one instant q₁=2 mm, q₂=1 mm, so u=1×2−0.5×1=1.5 mm.
If q₂ later changes sign, u=2.5 mm; modal contributions can reinforce or cancel.
Check convergence by adding modes and comparing the actual quantity of interest, not just modal frequency coverage.`,'Does every mode respond equally to a given point force?','No. Its generalized modal force depends on the applied spatial force pattern and mode shape.');
add('time-integration','vibration numerical-integration modal',`A transient analysis follows the response through time, including start-up, changing loads and initial conditions. Time integration estimates displacements, velocities and accelerations at successive steps; the time step must resolve the relevant dynamics.
Explicit methods update from known current and previous states, often with a conditional stability limit. Implicit methods solve equations involving the next state; some schemes are unconditionally stable for ideal linear problems, but stability does not guarantee accurate phase or amplitude.
High natural frequencies, element size, contact changes and rapid load transients can dictate a small step. Compare solutions with finer steps using the same physical time history and quantity.`,`For a linear undamped oscillator ẍ+ω²x=0, central difference gives ẍₙ≈(xₙ₊₁−2xₙ+xₙ₋₁)/Δt².
Rearrange xₙ₊₁=(2−ω²Δt²)xₙ−xₙ₋₁.
The ideal undamped stability restriction is ωΔt≤2 (avoid the marginal limit in practice). In a linear multi-mode explicit model, largest relevant model frequency controls this condition.`,`Oscillator ω=100 rad/s, period=2π/100≈0.0628 s.
Ideal explicit stability limit Δt≤0.02 s, but 0.02 s gives only about 3 samples/cycle, unsuitable for accurate waveform.
Choose an illustrative Δt=0.002 s (about 31 samples/cycle), then compare to 0.001 s.
Inspect amplitude, phase and energy behaviour. Real nonlinear solver limits and criteria require their own checks.`,'Does a stable time integration necessarily resolve every transient?','No. It may remain bounded but under-resolve fast events or have unacceptable phase/amplitude error.');
// Other disciplines
add('cfd-method','continuity fluid-momentum numerical mesh',`CFD approximates fluid equations on discrete cells or elements. The mass balance prevents fluid appearing or disappearing; momentum relates pressure, viscosity, inertia and other forces; energy is important when compressibility or thermal effects matter.
In a finite-volume method, fluxes through each control-volume face are balanced. A pressure–velocity coupling procedure may iteratively adjust fields. Turbulence modelling represents unresolved turbulent effects and is a distinct source of modelling uncertainty.
Check residuals, conservation, grid sensitivity, boundary conditions and relevant engineering outputs such as pressure loss or mass flow. A smooth velocity plot alone is not validation.`,`Integral mass conservation: rate of mass stored + net outward mass flux=0.
For steady inlet/outlet with no source, ṁout−ṁin=0. In a discrete model, compare the imbalance to a nonzero reference inflow.
Refine the mesh and monitor a relevant output, while keeping model and boundary assumptions consistent.`,`A steady generic duct model reports 0.100 kg/s inlet and 0.098 kg/s outlet.
Mass discrepancy=0.002 kg/s, or 2% of inlet.
After iterations it reports 0.0999 kg/s out: imbalance=0.0001 kg/s=0.1%.
This improves conservation evidence but cannot prove accurate velocity, pressure or turbulence predictions.`,'Why check mass flow when residuals are already low?','Residual definitions alone may not reveal the engineering significance of a global imbalance.');
add('manufacturing','units measurement',`CAD is a representation of intended geometry; a drawing communicates dimensions, allowable variation, datums and inspection requirements. Real manufacturing cannot create exact nominal dimensions. A tolerance specifies the acceptable range under the drawing’s convention.
Dimensional tolerances control size; geometric tolerances control form, orientation and location relative to appropriate datums. Surface finish, material condition and manufacturing process can also affect function.
A simulation nominal geometry may omit manufacturing variation. If clearance, preload or stress concentration is sensitive to small dimensions, explore permissible variations and uncertainty using the actual requirements and inspectability.`,`For nominal dimension D±t, upper=D+t, lower=D−t; total size band=2t.
Clearance for hole H and shaft S is H−S. Worst-case minimum clearance=Hmin−Smax; maximum=Hmax−Smin.
Positive clearance indicates gap, negative indicates interference under a simple size comparison; geometric variation and thermal effects can matter too.`,`Generic hole 20.10±0.05 mm: limits 20.05–20.15 mm. Shaft 20.00±0.03 mm: limits 19.97–20.03 mm.
Minimum clearance=20.05−20.03=0.02 mm; maximum=20.15−19.97=0.18 mm.
Nominal clearance=0.10 mm. Do not treat it as the guaranteed smallest value.
For an actual assembly use the approved drawing, datum and inspection scheme.`,'Can a feature have correct diameter yet be unacceptable?','Yes. Its form, orientation, location or other specified qualities may be outside tolerance.');
add('circuits','units energy',`Voltage is energy per unit charge, current is charge flow per second, and resistance measures opposition to current. Ohm's law relates them for an ideal ohmic device at a specified condition.
A circuit needs a closed path for sustained current. Kirchhoff's current law expresses conservation of charge at a node; Kirchhoff's voltage law expresses the sum of potential changes around a circuit under lumped circuit assumptions.
Electrical power is the rate of energy transfer. Resistors dissipate power, often as heat; sensors convert a physical quantity into an electrical signal. Real instruments have input impedance, calibration and operating limits, and safe aircraft work follows approved procedures.`,`V=IR gives I=V/R and R=V/I for nonzero denominators.
Power P=VI. Substitute V=IR to obtain P=I²R, or I=V/R to obtain P=V²/R.
For resistors in series, same I passes through each and voltage drops add, giving Rtotal=R₁+R₂.`,`A generic 12 V teaching source supplies 4 Ω and 2 Ω in series.
Rtotal=6 Ω; I=12/6=2 A. Drops=8 V and 4 V, sum=12 V.
Power in first=2²×4=16 W, second=8 W, total=24 W=12×2.
Real resistors need adequate power ratings, and actual test equipment usage follows appropriate safety instructions.`,'Why does an ideal voltmeter draw very little current?','It has high input resistance, minimising disturbance to the measured circuit.');
add('feedback','differential-equations transforms',`A control system regulates an output such as position, speed or temperature. Open-loop control commands an action without measuring its output; closed-loop control compares a measured output with a reference, then adjusts the input according to the error.
Negative feedback can reduce steady error and sensitivity to disturbances by correcting deviation, but it does not guarantee stability. Dynamic elements introduce lag, poles and phase changes; too much gain can cause oscillation or instability.
A transfer function describes a linear time-invariant input–output relation in the Laplace domain under specified initial conditions. The closed-loop denominator helps determine stability, while actuator limits and nonlinearities require further investigation.`,`For standard negative feedback, E=R−HY and output Y=GE.
Substitute Y=G(R−HY) → Y+GHY=GR.
Rearrange Y/R=G/(1+GH). Unity feedback sets H=1. In dynamic systems G,H may be functions of s.`,`A generic static plant/controller gain G=2, H=1, reference r=3 units.
Closed-loop gain=2/(1+2)=2/3. Output y=2 units; error e=3−2=1.
Check y=G e=2×1=2. Increasing ideal static gain to 9 gives y=2.7 and error=0.3.
This static exercise says nothing about dynamic stability, time response or real actuator saturation.`,'Why does negative feedback not always improve dynamic behaviour?','Plant dynamics, delays and excess loop gain can produce phase lag and instability.');
add('aircraft-systems','first-law circuits feedback',`An aircraft system performs a required function through a chain of energy, commands, actuators, sensors and feedback. Hydraulics, pneumatics, electrical and mechanical systems convert energy in different forms and interact through defined interfaces.
A hydraulic actuator converts pressure difference across piston areas to force and flow to motion. Electrical systems supply power and signals, while control logic and mechanical linkages translate commands into the required response.
Assurance is as important as function: failure detection, isolation, redundancy, inspection and configuration control support intended operation. Generic principles do not replace applicable approved maintenance instructions or aircraft-specific system data.`,`A uniform fluid pressure acting on effective piston area gives ideal force F=pA. With opposing pressure, use signed forces on both sides.
Volume displacement dV=A dx; differentiating gives Q=A v for ideal incompressible flow.
Ideal hydraulic power pQ=pAv=Fv, connecting fluid and mechanical energy transfer.`,`Generic bench actuator effective area=100 mm²=10⁻⁴ m², pressure difference=100 kPa (100,000 Pa).
Ideal force=100,000×10⁻⁴=10 N.
If flow=2×10⁻⁶ m³/s, speed=Q/A=0.02 m/s; power=pQ=0.2 W, equal to Fv.
Actual losses, seal friction, return pressure and control architecture alter response. Use approved data for aircraft-specific work.`,'What distinguishes input command from feedback?','The command requests the desired state; feedback measures actual output so the controller can compare them.');
add('orbits','vectors energy calculus',`An orbit is continuous free-fall around a gravitating body. In a circular orbit gravity provides the inward centripetal acceleration needed to turn the velocity vector. The speed is constant in magnitude even though its direction changes.
The gravitational parameter μ=GM combines Newton's gravitational constant and central mass. Radius r is measured from the central body's centre, not altitude above its surface. Orbital energy includes kinetic energy and gravitational potential per unit mass.
Circular formulas assume an ideal two-body gravitational field. Eccentric orbits, perturbations, drag and operational trajectory work need additional models; the equations here only illustrate basic mechanics.`,`For circular motion inward acceleration v²/r equals gravitational acceleration μ/r².
Set v²/r=μ/r² → v=√(μ/r).
Specific energy ε=v²/2−μ/r; substitute circular v²=μ/r to get ε=−μ/(2r).
Period follows T=2πr/v=2π√(r³/μ).`,`Compare two ideal circular orbit radii r and 4r around the same central mass.
Speed ratio v₂/v₁=√(r/4r)=1/2.
Period ratio T₂/T₁=(4r/r)^(3/2)=8.
Specific energy ratio ε₂/ε₁=1/4: the larger circular orbit has less negative (higher) specific energy despite lower speed.`,'Why does a circular orbit at larger radius have lower speed yet higher energy?','Its gravitational potential energy is less negative; the combined kinetic and potential energy is higher.');
add('systems-requirements','measurement uncertainty',`A need describes an objective; a requirement makes a specific behaviour or constraint measurable. Design is the chosen solution, and an interface describes how parts exchange loads, energy, data or services. Verification provides evidence that a requirement has been met.
Validation asks whether the system meets the intended stakeholder need, not just whether it matches its written specification. Traceability links requirements to design decisions, tests and supporting analysis so changes can be assessed.
A good engineering requirement states the object, measurable property, limit, relevant conditions and verification method. Avoid ambiguous terms such as accurate, robust or reliable without defined criteria.`,`Translate a qualitative need into measurable acceptance: define measured quantity Q, required target/limit, condition and evidence.
If a tolerance is symmetric around target Q₀, acceptance by value alone is Q₀−t≤Q≤Q₀+t.
Measurement uncertainty and decision rules must be addressed; numerical closeness to a limit does not by itself establish confidence.`,`Need: measure a generic laboratory reference displacement accurately.
Example requirement: indicated displacement shall be within ±0.10 mm of a traceable reference over 0–10 mm under stated ambient conditions.
Verification: compare indications at documented points, record calibration and uncertainty, then use an agreed acceptance decision rule.
Trace design or sensor changes to this requirement and repeat affected verification evidence as needed.`,'Why should verification method be planned while writing requirements?','It ensures the requirement is measurable and prevents ambiguity about what evidence establishes compliance.');
add('reliability','probability-statistics systems-requirements',`Reliability is the probability an item performs its intended function without failure over stated time and conditions. It differs from availability (whether the item is ready when needed) and maintainability (how readily service can be restored).
A failure-rate or hazard function describes instantaneous failure tendency conditional on survival. A constant hazard yields an exponential survival model, often useful for a simplified random-failure interval but not generally valid for wear-out or early defects.
System reliability also depends on architecture, dependencies and common causes. Independent redundant paths cannot be assumed without evidence; safety assessment requires consideration of failure consequences as well as probability.`,`With constant hazard λ, the fraction surviving obeys dR/dt=−λR and R(0)=1.
Separate dR/R=−λ dt; integrate ln R=−λt; therefore R=e⁻λᵗ.
Failure probability by time t is 1−R(t). For independent series items all must survive, so Rseries=R₁R₂.`,`For an illustrative constant λ=0.0001 h⁻¹ over 1,000 h, λt=0.1.
R=e⁻⁰·¹=0.9048; failure probability by that time≈0.0952 under the model.
Two independent identical series items give Rseries=0.9048²≈0.8187.
Real failure data, conditions, dependence and consequence assessment must support any practical analysis.`,'Is a failure rate of 0.0001 per hour the same as a 0.0001 probability over every lifetime?','No. The survival probability depends on duration and the hazard model.');
add('measurement','units probability-statistics',`An instrument reports an estimate of a physical quantity, not its exact true value. Repeatability describes variation under repeated conditions; reproducibility concerns changed conditions such as operators or instruments. Accuracy is closeness to a reference, while precision is closeness among repeated values.
Calibration compares indications with a reference, establishing corrections and uncertainty; it does not necessarily adjust the instrument. Resolution is the smallest indicated increment and is only one part of uncertainty.
Compute mean and standard deviation to summarise repeated readings. Separate random scatter from systematic offsets, and record measurement conditions, units and traceability.`,`Mean x̄=Σxᵢ/n. For an unbiased sample variance estimate under standard assumptions, s²=Σ(xᵢ−x̄)²/(n−1).
Standard deviation s=√s². For independent repeated readings, standard uncertainty of mean due to repeatability is s/√n (other uncertainties remain).
A known calibration correction may change the indicated mean; its uncertainty also contributes.`,`Readings 9.9,10.0,10.1 mm. Mean=10.0 mm.
Sum squared deviations=0.01+0+0.01=0.02 mm². s=√(0.02/2)=0.1 mm.
Repeatability standard uncertainty of mean=0.1/√3=0.0577 mm if independent.
An instrument bias or reference uncertainty is not removed by simply averaging more readings.`,'Can a very precise instrument be inaccurate?','Yes. Readings may agree closely but have a systematic offset from a reference.');
add('uncertainty','probability-statistics gradients measurement',`Measurement uncertainty quantifies doubt about a reported estimate. Sources may include repeatability, calibration, resolution, environmental effects and model assumptions. A standard uncertainty is expressed in standard-deviation-equivalent units.
A calculated result y=f(x₁,x₂,...) depends on uncertain input quantities. Sensitivity coefficients tell how much y changes when one input changes. For independent small uncertainties, combine the squared sensitivity-weighted standard uncertainties and take the square root.
Correlated inputs require covariance terms. Nonlinear effects, large uncertainty or non-normal distributions may require more complete methods. Expanded uncertainty uses an explicitly stated coverage factor and assumptions.`,`Linearise y around estimates: δy≈Σ(∂f/∂xᵢ)δxᵢ.
For independent, zero-centred input errors, variance of sum is sum of variances. Thus uᵧ²≈Σ(∂f/∂xᵢ)²uᵢ².
If correlated, add 2Σᵢ<ⱼ(∂f/∂xᵢ)(∂f/∂xⱼ)cov(xᵢ,xⱼ). Expanded U=k uᵧ under a stated coverage convention.`,`For y=x₁+x₂ with standard uncertainties u₁=0.3, u₂=0.4 units and independence, both sensitivities=1.
uᵧ=√(0.09+0.16)=0.5 units.
For y=2x₁+x₂, sensitivities=(2,1): uᵧ=√[(2×0.3)²+0.4²]=0.721 units.
If using k=2, expanded uncertainty ≈1.44 units for the second model; coverage interpretation requires appropriate distribution assumptions.`,'Why not add independent standard uncertainties directly?','Independent random contributions combine through variance; direct addition represents a different conservative bound, not standard variance propagation.');
add('model-correlation','uncertainty verification measurement',`Test–analysis correlation compares an analytical or computational prediction with measured behaviour. A fair comparison uses matching boundary conditions, loading, coordinate system, material state, sensors and physical quantity.
A single difference can arise from test uncertainty, numerical error, uncertain model inputs or wrong physics. An uncertainty budget describes important contributions. Compare differences with uncertainty and across several observables; adjusting a parameter merely to fit one result can conceal model inadequacy.
Verification of the numerical method and calibration of measurement systems should precede validation conclusions. Record what the test actually represents, whether it is independent of model fitting, and the domain where evidence supports the model.`,`Define d=Qsim−Qtest. For independent standard uncertainties in the two values, ud²=usim²+utest².
If covariance exists, ud²=usim²+utest²−2cov(Qsim,Qtest).
A normalized discrepancy |d|/ud (ud>0) gives scale relative to stated standard uncertainty, not an automatic universal acceptance rule.`,`Generic test Qtest=10.0±0.2 units and simulation Qsim=10.3±0.1 units, both standard uncertainties, independent.
d=0.3 units; ud=√(0.2²+0.1²)=0.2236.
Normalized difference≈1.34. Under assumptions, this is about 1.34 combined standard uncertainties.
Inspect boundary and measurement details and other results; do not conclude validation solely from one arbitrary threshold.`,'Why reserve independent test evidence after calibrating model parameters?','A model can fit the calibration data without predicting new conditions correctly; independent evidence assesses predictive capability.');
window.EA_FOUNDATIONS=lessons;
window.EA_REFERENCES.push(
 ["MIT OpenCourseWare · Linear Algebra — eigenvalues and eigenvectors","https://www.ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/eigenvalues-and-eigenvectors/","mathematics,dynamics"],
 ["MIT OpenCourseWare · Engineering Dynamics — modal analysis","https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/","dynamics,mathematics"],
 ["MIT OpenCourseWare · Thermal Energy — thermodynamics, cycles and heat transfer","https://ocw.mit.edu/courses/16-050-thermal-energy-fall-2002/pages/lecture-notes/","thermo,heat,propulsion"],
 ["MIT OpenCourseWare · Compressible Fluid Dynamics — lecture notes","https://ocw.mit.edu/courses/2-26-compressible-fluid-dynamics-spring-2004/pages/lecture-notes/","fluids,aero,propulsion"]);
})();
