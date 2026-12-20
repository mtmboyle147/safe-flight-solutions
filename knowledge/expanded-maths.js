/* Original expanded undergraduate refresher lessons. Private course materials are not included. */
window.SFS_CHAPTERS.push(...[
 {
  "id": "math:complex-arithmetic",
  "section": "Maths",
  "topic": "Complex numbers",
  "title": "Complex numbers, conjugates and the Argand plane",
  "aliases": [
   "imaginary number",
   " complex arithmetic",
   " modulus",
   " complex conjugate"
  ],
  "prerequisites": [
   "math:algebra",
   "math:vector-algebra"
  ],
  "related": [
   "eng:complex-numbers",
   "math:complex-polar",
   "phys:quantum-states"
  ],
  "demo": "complex-plane",
  "terms": [
   [
    "Imaginary unit",
    "The number i satisfying i²=−1."
   ],
   [
    "Complex conjugate",
    "Reflection of a complex number across the real axis: a+ib becomes a−ib."
   ],
   [
    "Argand plane",
    "Coordinate representation of complex numbers with real and imaginary axes."
   ],
   [
    "Modulus",
    "Nonnegative distance of a complex number from the origin."
   ]
  ],
  "equations": [
   [
    "Complex multiplication",
    "(a+ib)(c+id)=(ac−bd)+i(ad+bc)",
    "a,b,c,d real.",
    "Combines rotation and scaling."
   ],
   [
    "Modulus squared",
    "‖z‖²=zz*=a²+b²",
    "z=a+ib.",
    "A nonnegative real magnitude."
   ],
   [
    "Complex division",
    "z/w=zw*/‖w‖²",
    "w≠0.",
    "Eliminates the imaginary denominator."
   ]
  ],
  "sections": [
   [
    "Why introduce i?",
    [
     "No real number has square −1. Adjoining i with i²=−1 allows equations such as x²+4=0 to have roots ±2i. This is not a new measured dimension of length: it is an algebraic structure. A complex number z=a+ib has real coordinates a,b, represented by an arrow from the origin of the Argand plane."
    ]
   ],
   [
    "Arithmetic as geometry",
    [
     "Addition is componentwise, just as adding plane vectors. Multiplication is different: expand (a+ib)(c+id)=(ac−bd)+i(ad+bc). Multiplying by i sends (a,b) to (−b,a), a quarter turn counterclockwise. Complex numbers form a field: every nonzero number has a multiplicative inverse."
    ]
   ],
   [
    "Conjugate and modulus",
    [
     "Reflecting z across the real axis gives z*=a−ib. Their product is a²+b², hence the length of the arrow is √(zz*). Division by w=c+id≠0 uses zw*/(ww*). For example (3+4i)/(1−2i)=(−5+10i)/5=−1+2i. Unlike vector dot products, multiplication returns another complex number."
    ]
   ],
   [
    "Physical interpretation",
    [
     "A sinusoidal voltage can be described by a complex amplitude containing magnitude and phase; the measurable waveform is a real projection. Quantum amplitudes are complex, and probabilities are squared moduli, not imaginary measurements. A negative real number is not less than a complex number: there is no ordering compatible with the full field operations."
    ]
   ]
  ],
  "exercises": [
   [
    "Find the inverse of 1+i.",
    "(1−i)/2."
   ]
  ],
  "description": "Extend real arithmetic to a two-dimensional number system in which multiplication includes rotation, not just scaling.",
  "exercise": [
   "Multiply (2+i)(3−i).",
   "7+i."
  ]
 },
 {
  "id": "math:complex-polar",
  "section": "Maths",
  "topic": "Complex numbers",
  "title": "Polar form, Euler's formula and phasors",
  "aliases": [
   "Euler identity",
   "argument",
   "phasor",
   "complex exponential"
  ],
  "prerequisites": [
   "math:complex-arithmetic",
   "math:trigonometry",
   "math:exponentials"
  ],
  "related": [
   "math:complex-roots",
   "eng:complex-numbers",
   "phys:circuits-ac",
   "phys:wave-propagation"
  ],
  "demo": "phasor",
  "terms": [
   [
    "Argument",
    "Angle of a nonzero complex number, defined modulo 2π."
   ],
   [
    "Polar form",
    "Representation of a complex number by its modulus and argument."
   ],
   [
    "Phasor",
    "Complex amplitude encoding sinusoidal magnitude and phase at a specified frequency."
   ]
  ],
  "equations": [
   [
    "Euler formula",
    "e^(iθ)=cos θ+i sin θ",
    "θ real, radians.",
    "Connects oscillation to complex exponentials."
   ],
   [
    "Polar multiplication",
    "r₁e^(iθ₁)r₂e^(iθ₂)=r₁r₂e^(i(θ₁+θ₂))",
    "r₁,r₂ nonnegative.",
    "Scales magnitude and adds phase."
   ],
   [
    "Sinusoidal differentiation",
    "d[Ae^(iωt)]/dt=iωAe^(iωt)",
    "Constant A, angular frequency ω.",
    "Derivative advances the phase by π/2 for ω>0."
   ]
  ],
  "sections": [
   [
    "From coordinates to magnitude and angle",
    [
     "Write z=r(cos θ+i sin θ) with r≥0 and θ an argument. For nonzero z, θ is determined only modulo 2π; atan2(b,a) chooses a quadrant correctly. The argument of zero is undefined. Multiplication multiplies magnitudes and adds arguments, so division subtracts angles."
    ]
   ],
   [
    "Why Euler's formula works",
    [
     "Expand e^(iθ) using its convergent power series. Even powers of i alternate ±1 and odd powers alternate ±i, giving cos θ+i sin θ. In particular e^(iπ)+1=0. Differentiating gives i e^(iθ): the instantaneous velocity of the unit complex arrow is perpendicular to it."
    ]
   ],
   [
    "Real wave from complex rotation",
    [
     "For z(t)=A e^(i(ωt+φ)), its real part is A cos(ωt+φ). Differentiation multiplies complex amplitudes by iω, turning a differential equation for a sinusoid into algebra. The imaginary part provides the quadrature component. Phasors usually omit the common time factor and use peak or RMS amplitudes consistently."
    ]
   ],
   [
    "Application and signs",
    [
     "For linear AC impedance Z=R+iX, I=V/Z: the current magnitude scales by 1/|Z| and phase changes by −arg Z. The convention e^(−iωt) reverses reactance signs, but measurable results agree when used consistently. Phasor algebra assumes a shared frequency and sinusoidal steady state; transients require time-domain equations."
    ]
   ]
  ],
  "exercises": [
   [
    "What is e^(iπ/2) times e^(iπ/3)?",
    "e^(i5π/6)."
   ]
  ],
  "description": "See how complex multiplication adds angles and how rotating amplitudes encode real oscillations.",
  "exercise": [
   "Convert −1+i to polar form.",
   "√2 e^(i3π/4), modulo 2π."
  ]
 },
 {
  "id": "math:complex-roots",
  "section": "Maths",
  "topic": "Complex numbers",
  "title": "De Moivre, complex roots and polynomial factorisation",
  "aliases": [
   "nth roots",
   "roots of unity",
   "fundamental theorem of algebra"
  ],
  "prerequisites": [
   "math:complex-polar",
   "math:equation-solving"
  ],
  "related": [
   "math:complex-functions",
   "math:ode-second-order",
   "eng:complex-numbers"
  ],
  "demo": "roots",
  "terms": [
   [
    "De Moivre's theorem",
    "Integer power rule relating trigonometric complex polar form to multiplied angles."
   ],
   [
    "Root of unity",
    "Complex solution of w^n=1."
   ],
   [
    "Multiplicity",
    "Number of repeated factors corresponding to a polynomial root."
   ]
  ],
  "equations": [
   [
    "De Moivre formula",
    "[r(cos θ+i sin θ)]^n=r^n(cos nθ+i sin nθ)",
    "Integer n; z≠0 for negative n.",
    "Powers multiply phase."
   ],
   [
    "Complex nth roots",
    "wₖ=r^(1/n)e^(i(θ+2πk)/n)",
    "n positive integer, k=0,…,n−1, r>0.",
    "All distinct roots form a polygon."
   ],
   [
    "Root sum",
    "Σ roots=−aₙ₋₁/aₙ",
    "Polynomial degree n, counting multiplicity.",
    "Compare coefficients of factored polynomial."
   ]
  ],
  "sections": [
   [
    "Integer powers",
    [
     "From Euler's formula, [cos θ+i sin θ]^n=cos nθ+i sin nθ for integer n. For negative n the base must be nonzero. Expanding (cos θ+i sin θ)^3 and comparing real parts gives cos 3θ=4 cos³θ−3 cos θ."
    ]
   ],
   [
    "All roots, not just one",
    [
     "To solve w^n=z=r e^(iθ) with r>0, require magnitude r^(1/n) and angle (θ+2πk)/n for k=0,…,n−1. These form a regular polygon. The complex cube roots of 8 are 2, −1+i√3 and −1−i√3. For z=0 the only distinct root is zero."
    ]
   ],
   [
    "Polynomial implications",
    [
     "The fundamental theorem of algebra states every nonconstant complex polynomial has a root; a degree n polynomial has n roots counted with multiplicity. For real coefficients non-real roots come in conjugate pairs. Example x²+2x+5=(x+1−2i)(x+1+2i)."
    ]
   ],
   [
    "Roots and modes",
    [
     "A real second-order ODE with characteristic roots −γ±iω has real solutions e^(−γt)(A cos ωt+B sin ωt). The real part sets growth or decay and the imaginary part sets oscillation. Distinct simple roots give independent modes; repeated roots need additional polynomial factors in t."
    ]
   ]
  ],
  "exercises": [
   [
    "Factor z²+9 over ℂ.",
    "(z−3i)(z+3i)."
   ]
  ],
  "description": "Interpret powers and roots as angle multiplication and equally distributed points, rather than a single inverse operation.",
  "exercise": [
   "Find the fourth roots of 16.",
   "2, 2i, −2, −2i."
  ]
 },
 {
  "id": "math:complex-functions",
  "section": "Maths",
  "topic": "Complex numbers",
  "title": "Hyperbolic functions, complex exponential and logarithm",
  "aliases": [
   "sinh",
   "cosh",
   "tanh",
   "complex logarithm",
   "principal branch"
  ],
  "prerequisites": [
   "math:complex-polar",
   "math:transcendental-derivatives"
  ],
  "related": [
   "math:analytic-functions",
   "math:complex-contours",
   "phys:relativistic-spacetime",
   "eng:complex-numbers"
  ],
  "demo": "hyperbolic",
  "terms": [
   [
    "Hyperbolic function",
    "Function constructed from real or complex exponentials, related to hyperbola geometry."
   ],
   [
    "Branch",
    "Single-valued selection of a multivalued function on an appropriate domain."
   ],
   [
    "Principal logarithm",
    "Log z=ln‖z‖+i Arg z with a specified principal argument interval."
   ]
  ],
  "equations": [
   [
    "Hyperbolic identity",
    "cosh²x−sinh²x=1",
    "x real or complex.",
    "Contrasts with circular trigonometry."
   ],
   [
    "Complex logarithm",
    "log z=ln r+i(θ+2πk)",
    "r>0, integer k; branches differ.",
    "Exponential is not one-to-one."
   ],
   [
    "Hyperbolic derivatives",
    "sinh′x=cosh x; cosh′x=sinh x",
    "Real or complex argument.",
    "Supports exponential ODE solutions."
   ]
  ],
  "sections": [
   [
    "Hyperbolic geometry",
    [
     "Define sinh x=(eˣ−e⁻ˣ)/2 and cosh x=(eˣ+e⁻ˣ)/2. Subtract their squares to get cosh²x−sinh²x=1. Hence (cosh x,sinh x) parametrises a unit hyperbola. Derivatives swap sinh and cosh, unlike sin and cos whose second derivatives change sign."
    ]
   ],
   [
    "Complex exponential",
    [
     "For z=x+iy, e^z=eˣ(cos y+i sin y). The magnitude is eˣ and phase y. This makes the complex exponential periodic in imaginary direction and never zero. cos(iz)=cosh z and sin(iz)=i sinh z follow directly from the exponential definitions."
    ]
   ],
   [
    "Logarithm is multivalued",
    [
     "If e^w=z=re^(iθ), then w=ln r+i(θ+2πk). Choosing a principal argument (for example −π<θ<π) gives a single-valued logarithm away from the nonpositive real axis. No continuous single-valued logarithm exists on all punctured ℂ: a circuit around zero increases the argument by 2π."
    ]
   ],
   [
    "Powers and applications",
    [
     "Define z^α=e^(α Log z) for a specified branch. Different branches can change results for noninteger α. Hyperbolic functions model evanescent and static solutions: solving y″=a²y gives cosh ax and sinh ax. In relativity rapidity χ uses v/c=tanh χ; boosts compose by addition of collinear rapidities."
    ]
   ]
  ],
  "exercises": [
   [
    "Compute cosh 0 and sinh 0.",
    "1 and 0."
   ]
  ],
  "description": "Extend elementary functions carefully to complex inputs and understand the ambiguity of logarithms and fractional powers.",
  "exercise": [
   "Find all logarithms of i.",
   "i(π/2+2πk), k integer."
  ]
 },
 {
  "id": "math:matrix-operations",
  "section": "Maths",
  "topic": "Linear algebra",
  "title": "Matrices as linear maps and compositions",
  "aliases": [
   "matrix multiplication",
   "transpose",
   "identity",
   "linear transformation"
  ],
  "prerequisites": [
   "math:vector-algebra",
   "math:algebra"
  ],
  "related": [
   "eng:matrices",
   "eng:matrix-transform",
   "math:linear-systems",
   "math:tensor-transform"
  ],
  "demo": "matrix-map",
  "terms": [
   [
    "Matrix",
    "Rectangular array representing coefficients or a linear map in chosen bases."
   ],
   [
    "Determinant",
    "Signed volume scaling of a square real linear map; zero exactly when singular."
   ],
   [
    "Transpose",
    "Matrix obtained by exchanging row and column indices."
   ]
  ],
  "equations": [
   [
    "Matrix multiplication",
    "(AB)ᵢⱼ=Σₖ AᵢₖBₖⱼ",
    "Inner dimensions must agree.",
    "Composition, rightmost map first."
   ],
   [
    "Two-dimensional determinant",
    "det A=ad−bc",
    "A=[[a,b],[c,d]].",
    "Oriented area scaling."
   ],
   [
    "Matrix inverse",
    "A⁻¹=(1/(ad−bc))[[d,−b],[−c,a]]",
    "det A≠0.",
    "Reverses the map."
   ]
  ],
  "sections": [
   [
    "Transform a basis",
    [
     "An m×n matrix maps n input components to m output components. Each column is the image of a coordinate unit vector. For x=(x₁,x₂), A=[[2,1],[0,1]] gives Ax=(2x₁+x₂,x₂); the unit square becomes a parallelogram. A rectangular matrix can change dimension."
    ]
   ],
   [
    "Matrix algebra",
    [
     "Sum equal-sized arrays entrywise. Multiplication follows (AB)ᵢⱼ=ΣₖAᵢₖBₖⱼ, so B acts first on column vectors. Generally AB≠BA. The identity I leaves coordinates unchanged. The transpose interchanges row and column; (AB)ᵀ=BᵀAᵀ reverses the order."
    ]
   ],
   [
    "Determinant and inverse",
    [
     "In two dimensions det A=ad−bc gives oriented area scale. A zero determinant collapses a direction, making reversal impossible. A⁻¹=(1/det A)[[d,−b],[−c,a]] when det A≠0. Orthonormal rotations have A⁻¹=Aᵀ and det +1."
    ]
   ],
   [
    "Engineering meaning",
    [
     "Maps connect loads and displacements, coordinates and sensor readings. A passive change of basis is not the same physical action as deforming a vector. The dimensions of entries must be compatible with the input/output units. Large finite element matrices are typically sparse; solving with factorisation is preferable to constructing a dense inverse."
    ]
   ]
  ],
  "exercises": [
   [
    "What is the determinant of [[2,1],[4,2]]?",
    "0; rows are dependent."
   ]
  ],
  "description": "Interpret a matrix as a transformation, its columns as transformed basis vectors and multiplication as composition.",
  "exercise": [
   "Apply [[2,1],[0,1]] to (2,3).",
   "(7,3)."
  ]
 },
 {
  "id": "math:linear-systems",
  "section": "Maths",
  "topic": "Linear algebra",
  "title": "Gaussian elimination, determinants and conditioning",
  "aliases": [
   "row reduction",
   "linear system",
   "inverse",
   "LU",
   "condition number"
  ],
  "prerequisites": [
   "math:matrix-operations"
  ],
  "related": [
   "eng:conditioning",
   "eng:spring-assembly",
   "math:vector-spaces",
   "math:numerical-errors"
  ],
  "demo": "matrix-map",
  "terms": [
   [
    "Pivot",
    "Leading independent coefficient used to eliminate an unknown."
   ],
   [
    "Rank",
    "Dimension of the column space, equal to dimension of row space."
   ],
   [
    "Residual",
    "Difference between observed right-hand side and predicted Ax̂."
   ]
  ],
  "equations": [
   [
    "Consistency criterion",
    "rank A=rank[A b]",
    "Linear system Ax=b.",
    "Equivalent to existence of a solution."
   ],
   [
    "LU factorisation",
    "PA=LU",
    "Pivoted square system where factorisation exists.",
    "Reuses elimination for multiple loads."
   ],
   [
    "Condition number",
    "κ(A)=∥A∥∥A⁻¹∥",
    "Invertible square A, compatible induced norm.",
    "Measures worst-case relative sensitivity."
   ]
  ],
  "sections": [
   [
    "Equations as geometry",
    [
     "Ax=b is a collection of hyperplanes. A unique solution arises when enough independent equations constrain every unknown. For x+y=5 and 2x−y=1, add equations to obtain 3x=6; x=2,y=3. If the second equation were twice the first, it would provide no independent constraint."
    ]
   ],
   [
    "Elimination and rank",
    [
     "Elementary row operations swap rows, scale a row by a nonzero factor or add a multiple of another. Applied to the augmented matrix [A b], these preserve solutions. Row echelon form identifies pivots and free variables. rank A=rank[A b] is consistency; if this rank equals number of unknowns the solution is unique."
    ]
   ],
   [
    "Factorisations",
    [
     "In Gaussian elimination, multipliers can be stored in lower triangular L and remaining upper triangular U, with a permutation P for pivoting: PA=LU. New right-hand sides then require triangular substitutions. The 2×2 determinant can solve tiny systems, but direct determinant expansion scales poorly."
    ]
   ],
   [
    "Conditioning is not residual",
    [
     "A small residual b−A x̂ does not always imply small error. For invertible A, the condition number κ(A)=∥A∥∥A⁻¹∥ bounds relative sensitivity to perturbations; near-dependent equations amplify noise. Pivoting improves arithmetic reliability but cannot remove intrinsic physical ill-conditioning."
    ]
   ]
  ],
  "exercises": [
   [
    "Does x+y=2, 2x+2y=5 have a solution?",
    "No; the augmented matrix has larger rank."
   ]
  ],
  "description": "Solve linear equations by preserving their solution set and distinguish algebraic singularity from numerical sensitivity.",
  "exercise": [
   "Solve x+2y=7, x−y=1.",
   "y=2,x=3."
  ]
 },
 {
  "id": "math:vector-spaces",
  "section": "Maths",
  "topic": "Linear algebra",
  "title": "Vector spaces, bases, rank and orthogonal projection",
  "aliases": [
   "span",
   "basis",
   "null space",
   "linear independence",
   "Gram Schmidt",
   "least squares"
  ],
  "prerequisites": [
   "math:matrix-operations",
   "math:dot-product",
   "math:linear-systems"
  ],
  "related": [
   "math:eigenvalues",
   "math:hilbert-operators",
   "eng:modal-superposition",
   "eng:conditioning"
  ],
  "demo": "projection",
  "terms": [
   [
    "Basis",
    "Linearly independent spanning set of a vector space."
   ],
   [
    "Null space",
    "Set of all vectors mapped to zero by a linear map."
   ],
   [
    "Orthogonal projection",
    "Closest vector in a subspace under the specified inner product."
   ]
  ],
  "equations": [
   [
    "Rank-nullity theorem",
    "rank A+nullity A=n",
    "Linear map with n-dimensional domain.",
    "Independent outputs plus lost directions equals input dimension."
   ],
   [
    "Projection",
    "projᵤv=(u·v)/(u·u) u",
    "Real inner product, u≠0.",
    "Residual perpendicular to u."
   ],
   [
    "Least-squares normal equations",
    "AᵀA x=Aᵀb",
    "Real linear least squares.",
    "Stationarity of squared residual."
   ]
  ],
  "sections": [
   [
    "Closure and span",
    [
     "A vector space is closed under addition and scalar multiplication with the usual algebraic axioms. The span of vectors is all their linear combinations. Independent vectors have no nontrivial combination equal to zero; an independent spanning list is a basis. Polynomials of degree at most two have basis 1,x,x²."
    ]
   ],
   [
    "Fundamental subspaces",
    [
     "The image of A is the span of its columns. Its kernel is all x with Ax=0. For a map from n-dimensional space, rank plus nullity equals n. A physical structure with unconstrained rigid motion may have a nontrivial stiffness null space."
    ]
   ],
   [
    "Orthogonality and projection",
    [
     "For nonzero u, projection of v onto span u is u(u·v)/(u·u). Gram–Schmidt subtracts projections onto earlier orthonormal vectors, then normalises the residual; a zero residual signals dependence. In complex spaces the inner product conjugates the first factor, ensuring positive squared length."
    ]
   ],
   [
    "Least squares",
    [
     "When Ax=b is inconsistent, minimise ∥Ax−b∥². At an unconstrained minimum, Aᵀ(Ax−b)=0; the residual is orthogonal to the column space. QR factorisation solves least squares more stably than explicitly forming AᵀA, which squares the two-norm condition number. Data fitting and modal expansion use this geometry."
    ]
   ]
  ],
  "exercises": [
   [
    "Project (3,1) onto (1,1).",
    "(2,2); residual (1,−1)."
   ]
  ],
  "description": "Generalise vectors to functions and other objects; distinguish a coordinate description from the space itself.",
  "exercise": [
   "Are (1,2) and (2,4) a basis of ℝ²?",
   "No, linearly dependent."
  ]
 },
 {
  "id": "math:spectral-decomposition",
  "section": "Maths",
  "topic": "Linear algebra",
  "title": "Diagonalisation, symmetric matrices and singular values",
  "aliases": [
   "eigenbasis",
   "spectral theorem",
   "SVD",
   "diagonalisation"
  ],
  "prerequisites": [
   "math:vector-spaces",
   "math:eigenvalues"
  ],
  "related": [
   "eng:principal-stress",
   "eng:modal",
   "phys:normal-modes",
   "math:hilbert-operators"
  ],
  "demo": "eigen",
  "terms": [
   [
    "Spectral theorem",
    "For real symmetric or complex Hermitian matrices, orthonormal eigenbasis and real eigenvalues exist."
   ],
   [
    "Singular value",
    "Nonnegative stretch factor of a linear map along a right singular direction."
   ],
   [
    "Similarity transformation",
    "Representing the same linear map in another basis as P⁻¹AP."
   ]
  ],
  "equations": [
   [
    "Diagonalisation",
    "A=PDP⁻¹",
    "n independent eigenvectors in P.",
    "Separates eigenmodes."
   ],
   [
    "Symmetric spectral decomposition",
    "A=QDQᵀ",
    "A=Aᵀ; QᵀQ=I.",
    "Orthogonal principal directions."
   ],
   [
    "Singular value decomposition",
    "A=UΣVᵀ",
    "Real matrix; singular values σᵢ≥0.",
    "Separates input/output directions and scaling."
   ]
  ],
  "sections": [
   [
    "Eigenvalues and similarity",
    [
     "If Av=λv, the characteristic equation det(A−λI)=0 finds eigenvalues. If n independent eigenvectors form P, then A=PDP⁻¹. A change to this basis turns coupled multiplication into separate scaling. A repeated eigenvalue does not guarantee independent eigenvectors."
    ]
   ],
   [
    "Spectral theorem",
    [
     "Real symmetric matrices have orthonormal eigenvectors and real eigenvalues; A=QDQᵀ. This follows from symmetry of the inner product: eigenvectors for distinct eigenvalues have (λ−μ)u·v=0. In degenerate eigenspaces an orthogonal basis can be chosen. Principal stress directions use this structure."
    ]
   ],
   [
    "Singular values",
    [
     "Any real m×n A has A=UΣVᵀ with orthonormal columns and nonnegative singular values, square roots of eigenvalues of AᵀA. The unit sphere maps to an ellipsoid with these semiaxis lengths. Small singular values identify poorly observable directions, unlike eigenvalues of nonsymmetric matrices."
    ]
   ],
   [
    "Modes and numerical meaning",
    [
     "For ẋ=Ax, an eigenmode behaves like e^(λt). For conservative elastic motion Kφ=ω²Mφ, positive definite M allows a mass-weighted symmetric problem. General matrices can be defective; complex eigenvalues and non-normal transient amplification need care. Truncated SVD is a controlled approximation, not recovery of missing information."
    ]
   ]
  ],
  "exercises": [
   [
    "Find singular values of diag(3,−2).",
    "3 and 2."
   ]
  ],
  "description": "Connect eigenvectors, independent modes and matrix factorisations to stability, measurement and continuum problems.",
  "exercise": [
   "Is [[1,1],[0,1]] diagonalisable?",
   "No; only one independent eigenvector for λ=1."
  ]
 },
 {
  "id": "math:numerical-quadrature",
  "section": "Maths",
  "topic": "Numerical methods",
  "title": "Trapezoid, Simpson and numerical quadrature",
  "aliases": [
   "quadrature",
   "Simpson rule",
   "trapezoid rule",
   "Richardson extrapolation"
  ],
  "prerequisites": [
   "math:definite-integration",
   "math:linear-approximation"
  ],
  "related": [
   "eng:numerical-integration",
   "eng:mesh-convergence",
   "math:numerical-errors"
  ],
  "demo": "quadrature",
  "terms": [
   [
    "Quadrature",
    "Numerical approximation of a definite integral by weighted function samples."
   ],
   [
    "Discretisation error",
    "Difference between a continuous model's result and its finite numerical approximation."
   ],
   [
    "Convergence order",
    "Exponent governing leading error as step size decreases."
   ]
  ],
  "equations": [
   [
    "Composite trapezoid",
    "T=h[f₀/2+Σ fᵢ+fₙ/2]",
    "Uniform h; interior sum i=1,…,n−1.",
    "Integrates piecewise linear interpolation."
   ],
   [
    "Composite Simpson",
    "S=(h/3)[f₀+4Σodd fᵢ+2Σeven fᵢ+fₙ]",
    "Uniform mesh with even n; interior sums.",
    "Integrates quadratic panels."
   ],
   [
    "Richardson estimate",
    "I≈Q(h/2)+(Q(h/2)−Q(h))/(2ᵖ−1)",
    "Leading error proportional to hᵖ.",
    "Cancels leading discretisation error."
   ]
  ],
  "sections": [
   [
    "Trapezoidal approximation",
    [
     "Split [a,b] into n equal intervals h=(b−a)/n. Integrating a line between neighbouring values gives h(fᵢ+fᵢ₊₁)/2. The method is exact for linear f. For smooth f the global error is O(h²); convex functions yield an overestimate."
    ]
   ],
   [
    "Simpson approximation",
    [
     "On pairs of equal intervals use a quadratic interpolant; integrating it gives h(f₀+4f₁+f₂)/3. The composite rule requires even n, and is exact for cubic polynomials on uniform panels. With bounded fourth derivative the global error is O(h⁴)."
    ]
   ],
   [
    "Work an example",
    [
     "Integrate x⁴ from 0 to 1, exactly 1/5. With n=2,h=0.5, trapezoid gives 0.28125; Simpson gives (1/6)(0+4/16+1)=0.208333. Refinement reduces both errors, Simpson much faster for sufficiently smooth functions. A nonsmooth integrand can spoil the expected order."
    ]
   ],
   [
    "Estimate and verify",
    [
     "If Q(h)=I+Chᵖ+…, then I≈Q(h/2)+[Q(h/2)−Q(h)]/(2ᵖ−1). This is Richardson extrapolation, valid in the asymptotic regime. In experimental data, noise and nonuniform spacing need other methods. Check units, endpoint singularities and integrand resolution before accepting numerical agreement."
    ]
   ]
  ],
  "exercises": [
   [
    "What happens to leading Simpson error when h halves?",
    "Approximately divided by 16 for a smooth integrand."
   ]
  ],
  "description": "Approximate integrals by replacing a curve locally with simpler polynomials and measure the remaining discretisation error.",
  "exercise": [
   "Apply the trapezoid rule to f=x on [0,2] with one interval.",
   "2, exact."
  ]
 },
 {
  "id": "math:numerical-roots",
  "section": "Maths",
  "topic": "Numerical methods",
  "title": "Root finding, iteration and convergence",
  "aliases": [
   "Newton Raphson",
   "bisection",
   "fixed point",
   "secant method"
  ],
  "prerequisites": [
   "math:linear-approximation",
   "math:curve-sketching"
  ],
  "related": [
   "eng:numerical",
   "eng:conditioning",
   "math:numerical-errors"
  ],
  "demo": "newton",
  "terms": [
   [
    "Root bracket",
    "Interval enclosing a root via a sign change of a continuous function."
   ],
   [
    "Fixed point",
    "Value x satisfying g(x)=x."
   ],
   [
    "Quadratic convergence",
    "Error approximately proportional to square of previous error near a solution."
   ]
  ],
  "equations": [
   [
    "Bisection width",
    "wₙ=(b−a)/2ⁿ",
    "After n bracket halvings.",
    "Guaranteed bracket reduction."
   ],
   [
    "Newton iteration",
    "xₙ₊₁=xₙ−f(xₙ)/f′(xₙ)",
    "f′ nonzero at iterate.",
    "Tangent intersection."
   ],
   [
    "Secant iteration",
    "xₙ₊₁=xₙ−f(xₙ)(xₙ−xₙ₋₁)/(f(xₙ)−f(xₙ₋₁))",
    "Distinct function values.",
    "Derivative-free local approximation."
   ]
  ],
  "sections": [
   [
    "Bracketing",
    [
     "If continuous f has opposite signs at a,b, a zero lies between them. Bisection evaluates the midpoint and retains a sign-changing half. Each step halves the bracket; it cannot detect every even-multiplicity root or discontinuity masquerading as a sign change."
    ]
   ],
   [
    "Newton iteration",
    [
     "Use tangent approximation f(x+h)≈f(x)+f′(x)h, set zero and find h=−f/f′. For x²−2, x₀=1.5 gives x₁=1.416667; x₂≈1.414216. Near a simple smooth root convergence is quadratic, but f′ near zero or a poor initial guess can cause divergence."
    ]
   ],
   [
    "Secant and fixed points",
    [
     "Secant replaces derivative by divided difference over two iterates. If x=g(x) has a fixed point and |g′|<1 locally, iteration xₙ₊₁=g(xₙ) contracts local errors. For sqrt 2, averaging x and 2/x gives a stable positive iteration near the root."
    ]
   ],
   [
    "Stopping and reliability",
    [
     "Check both residual and step size; small f can indicate a flat function rather than accurate root. Scale quantities and impose iteration limits. A safeguarded combination of bracketing and Newton steps can retain reliability and speed. Root finding appears in equilibrium, heat balances and nonlinear material constitutive updates."
    ]
   ]
  ],
  "exercises": [
   [
    "Can bisection guarantee a root of x² on [−1,1] via opposite signs?",
    "No; both endpoints have positive sign, though zero is inside."
   ]
  ],
  "description": "Understand root-finding algorithms as competing ways to extract solutions from a function and diagnose nonconvergence.",
  "exercise": [
   "Starting x=2, take one Newton step for x²−3.",
   "2−1/4=1.75."
  ]
 },
 {
  "id": "math:numerical-errors",
  "section": "Maths",
  "topic": "Numerical methods",
  "title": "Interpolation, finite differences and numerical error",
  "aliases": [
   "Lagrange interpolation",
   "central difference",
   "roundoff",
   "truncation",
   "convergence"
  ],
  "prerequisites": [
   "math:derivatives",
   "math:numerical-quadrature"
  ],
  "related": [
   "eng:numerical",
   "eng:mesh-convergence",
   "eng:conditioning",
   "math:ode-numerical"
  ],
  "demo": "finite-difference",
  "terms": [
   [
    "Interpolation",
    "Constructing an approximating function through specified sample points."
   ],
   [
    "Truncation error",
    "Error from omitting terms in an infinite process or expansion."
   ],
   [
    "Roundoff error",
    "Error from finite numerical representation and arithmetic."
   ]
  ],
  "equations": [
   [
    "Lagrange interpolation",
    "p(x)=Σᵢ fᵢℓᵢ(x)",
    "Distinct nodes xᵢ, basis ℓᵢ.",
    "Reproduces sample values."
   ],
   [
    "Central derivative",
    "f′(x)≈[f(x+h)−f(x−h)]/(2h)",
    "Smooth f, h>0.",
    "Leading error O(h²)."
   ],
   [
    "Central second derivative",
    "f″(x)≈[f(x+h)−2f(x)+f(x−h)]/h²",
    "Smooth f, uniform h.",
    "Approximates curvature."
   ]
  ],
  "sections": [
   [
    "Interpolation",
    [
     "A unique polynomial of degree at most n goes through n+1 distinct samples. Lagrange basis ℓᵢ(x)=∏ⱼ≠ᵢ(x−xⱼ)/(xᵢ−xⱼ) equals one at its own node and zero at others. High-degree equally spaced interpolation can oscillate near ends; local piecewise polynomials or suitable nodes are often safer."
    ]
   ],
   [
    "Numerical derivatives",
    [
     "Taylor expanding f(x±h) gives forward difference [f(x+h)−f(x)]/h with O(h) error and central difference [f(x+h)−f(x−h)]/(2h) with O(h²) error. Adding instead of subtracting gives the second derivative [f(x+h)−2f(x)+f(x−h)]/h²."
    ]
   ],
   [
    "Error competition",
    [
     "Small h decreases truncation error until cancellation and finite precision dominate. Noise in data is amplified by 1/h in first differences and 1/h² in second differences. Exact formulas on a floating-point machine are not necessarily exact calculations. Plot error over a range of h rather than assuming finer is always better."
    ]
   ],
   [
    "Model verification",
    [
     "Distinguish discretisation, iterative error, rounding, input uncertainty and model-form error. Interpolation reconstructs between data only under assumptions, extrapolation beyond data is much riskier. Finite differences underpin PDE solvers and can be verified against manufactured smooth solutions; mesh refinement is evidence of numerical convergence, not physical validation."
    ]
   ]
  ],
  "exercises": [
   [
    "Why can reducing h increase derivative error?",
    "Subtraction of nearly equal rounded or noisy values amplifies errors by division by h."
   ]
  ],
  "description": "Separate approximating a function from approximating its derivatives and recognise the trade-off between truncation and rounding.",
  "exercise": [
   "Use central difference on x² at x=2 with h=0.1.",
   "(4.41−3.61)/0.2=4, exact."
  ]
 },
 {
  "id": "math:ode-first-order",
  "section": "Maths",
  "topic": "Ordinary differential equations",
  "title": "First-order ODEs: separation, linear equations and integrating factors",
  "aliases": [
   "ordinary differential equation",
   "separable",
   "integrating factor",
   "homogeneous first order",
   "reduction formula"
  ],
  "prerequisites": [
   "math:integration-substitution",
   "math:integration-parts"
  ],
  "related": [
   "eng:differential-equations",
   "eng:lumped-capacitance",
   "math:ode-second-order",
   "phys:circuits-ac"
  ],
  "demo": "decay-ode",
  "terms": [
   [
    "Ordinary differential equation",
    "Equation involving derivatives of a dependent variable with respect to one independent variable."
   ],
   [
    "Integrating factor",
    "Multiplier converting a first-order linear ODE's left side to a product derivative."
   ],
   [
    "Equilibrium solution",
    "Constant solution for which the autonomous rate vanishes."
   ]
  ],
  "equations": [
   [
    "Separable ODE",
    "∫dy/h(y)=∫g(t)dt+C",
    "y′=g(t)h(y); h nonzero on interval.",
    "Integrate linked changes; check equilibria separately."
   ],
   [
    "Integrating factor",
    "μ=e^(∫p dt); y=(∫μq dt+C)/μ",
    "y′+py=q, p,q continuous.",
    "Product rule integrates linear ODE."
   ],
   [
    "Exponential relaxation",
    "y=y∞+(y₀−y∞)e^(−kt)",
    "y′=−k(y−y∞), k>0.",
    "Rate decreases as equilibrium approached."
   ]
  ],
  "sections": [
   [
    "From rate to model",
    [
     "An ODE contains derivatives with respect to one independent variable. Order is the highest derivative, not its power. If y′=ky, then y=Ce^(kt); k has inverse-time units. Initial value y(0)=y₀ selects C. Different initial values produce a family of solutions rather than different laws."
    ]
   ],
   [
    "Separation and equilibria",
    [
     "For y′=g(t)h(y), divide by h(y) where nonzero and integrate dy/h(y)=g(t)dt. Check h(y)=0 separately because division may discard equilibria. For cooling θ′=−kθ, θ=T−T_env, this yields θ=θ₀e^(−kt), including the equilibrium θ=0. Variable separation is not valid for arbitrary sums of t and y."
    ]
   ],
   [
    "Integrating factor",
    [
     "For y′+p(t)y=q(t), multiply by μ=e^(∫p dt). The product rule gives (μy)′=μq, so y=(∫μq dt+C)/μ. In y′+2y=6, the solution is y=3+Ce^(−2t). For y(0)=1, C=−2. A homogeneous first-order equation of form y′=F(y/t) can instead use v=y/t, reducing to t v′=F(v)−v."
    ]
   ],
   [
    "Structure, integration tables and limitations",
    [
     "Integration identities can simplify solutions; for Iₙ=∫xⁿeˣdx, parts gives Iₙ=xⁿeˣ−n Iₙ₋₁. Always differentiate the proposed solution and check its initial value, domain, and any singular points. Physical linearisation may hold only near an operating point. Existence and uniqueness depend on continuity and local Lipschitz conditions in y, not simply counting constants."
    ]
   ]
  ],
  "exercises": [
   [
    "Solve y′+y=2, y(0)=0.",
    "y=2(1−e^(−t))."
   ]
  ],
  "description": "Interpret an equation for a rate as a family of entire trajectories, then use an initial condition to select one.",
  "exercise": [
   "Solve y′=−3y, y(0)=4.",
   "y=4e^(−3t)."
  ]
 },
 {
  "id": "math:ode-second-order",
  "section": "Maths",
  "topic": "Ordinary differential equations",
  "title": "Second-order ODEs, damping and forcing",
  "aliases": [
   "characteristic equation",
   "complementary solution",
   "particular integral",
   "resonance",
   "critical damping"
  ],
  "prerequisites": [
   "math:ode-first-order",
   "math:complex-roots"
  ],
  "related": [
   "eng:vibration",
   "eng:frequency-response",
   "phys:oscillators",
   "math:ode-systems"
  ],
  "demo": "damping",
  "terms": [
   [
    "Complementary solution",
    "Solution of the associated homogeneous linear differential equation."
   ],
   [
    "Particular solution",
    "Any one solution of the forced differential equation."
   ],
   [
    "Damping ratio",
    "Dimensionless damping relative to critical damping in a linear second-order oscillator."
   ]
  ],
  "equations": [
   [
    "Characteristic equation",
    "ar²+br+c=0",
    "Constant coefficients, a≠0.",
    "Determines exponential homogeneous modes."
   ],
   [
    "Damping ratio",
    "ζ=c/(2√(mk))",
    "m,k>0; viscous damping c≥0.",
    "Separates under-, critical and overdamping."
   ],
   [
    "Forced displacement amplitude",
    "X=F₀/√[(k−mω²)²+(cω)²]",
    "Steady harmonic response; denominator nonzero.",
    "Predicts resonant amplification and phase dependence."
   ]
  ],
  "sections": [
   [
    "Linear superposition",
    [
     "For a y″+b y′+c y=f(t), solutions are y=y_h+y_p. The homogeneous solution satisfies zero forcing, and any particular solution satisfies full forcing. Exponential trial e^(rt) gives characteristic polynomial ar²+br+c. Initial displacement and velocity determine two constants when a≠0."
    ]
   ],
   [
    "Root cases",
    [
     "For distinct roots r₁,r₂, y_h=C₁e^(r₁t)+C₂e^(r₂t). A repeated root gives (C₁+C₂t)e^(rt); substitution verifies the extra t. A conjugate pair α±iβ yields real e^(αt)(A cos βt+B sin βt). Thus complex numbers encode oscillation of real systems."
    ]
   ],
   [
    "Mechanical response",
    [
     "m x″+c x′+k x=F(t) gives undamped natural frequency ω₀=√(k/m), damping ratio ζ=c/(2√mk). ζ<1 with nonnegative damping oscillates at ω₀√(1−ζ²); ζ=1 decays without oscillation at critical damping; ζ>1 has two negative real rates. For F₀ cos ωt, complex trial gives amplitude F₀/√[(k−mω²)²+c²ω²]."
    ]
   ],
   [
    "Particular solutions and checks",
    [
     "For sinusoidal or exponential inputs, a matching trial often works, but if the trial lies in the homogeneous space it must be multiplied by enough powers of t. An undamped exact resonance has secular growth rather than a bounded steady amplitude. Initial conditions and forcing determine amplitude; the roots alone describe natural behaviour. Use linear assumptions only within the model's valid range."
    ]
   ]
  ],
  "exercises": [
   [
    "Classify x″+4x′+4x=0.",
    "Repeated root −2, critically damped."
   ]
  ],
  "description": "Derive natural motion and forced response from characteristic roots, including the critical-damping boundary.",
  "exercise": [
   "Solve y″+4y=0 with y(0)=1,y′(0)=0.",
   "cos 2t."
  ]
 },
 {
  "id": "math:ode-systems",
  "section": "Maths",
  "topic": "Ordinary differential equations",
  "title": "Coupled ODEs, phase space and stability",
  "aliases": [
   "state space",
   "matrix exponential",
   "phase portrait",
   "fixed point",
   "boundary value problem"
  ],
  "prerequisites": [
   "math:ode-second-order",
   "math:spectral-decomposition"
  ],
  "related": [
   "phys:normal-modes",
   "eng:feedback",
   "eng:modal",
   "math:ode-numerical"
  ],
  "demo": "phase-system",
  "terms": [
   [
    "State space",
    "Space of variables sufficient to describe the instantaneous model state."
   ],
   [
    "Phase portrait",
    "Family of trajectories in state space."
   ],
   [
    "Jacobian",
    "Array of first derivatives of output components with respect to input coordinates."
   ]
  ],
  "equations": [
   [
    "First-order state system",
    "x′=Ax",
    "Constant square A.",
    "Coupled linear evolution."
   ],
   [
    "Matrix exponential",
    "e^(At)=Σₙ₌₀∞(At)ⁿ/n!",
    "Finite square matrix.",
    "Exact constant-coefficient propagation."
   ],
   [
    "Local linearisation",
    "δx′≈J(x*)δx",
    "Differentiable autonomous system near equilibrium.",
    "Approximates nearby dynamics."
   ]
  ],
  "sections": [
   [
    "State variables",
    [
     "Choose x₁=x and x₂=x′, so an oscillator becomes x₁′=x₂, x₂′=−ω₀²x₁−2ζω₀x₂. The state contains enough information to determine future evolution for the chosen law. A phase portrait plots trajectories in state space rather than physical space."
    ]
   ],
   [
    "Linear solution",
    [
     "For x′=Ax, matrix exponential x=e^(At)x₀ solves the IVP. If A=PDP⁻¹ then e^(At)=P e^(Dt)P⁻¹. A real negative eigenvalue gives decay, positive gives growth, and conjugate eigenvalues give spirals if their real parts are nonzero. A saddle has stable and unstable directions."
    ]
   ],
   [
    "Nonlinear equilibrium",
    [
     "A nonlinear system x′=f(x) has equilibria f(x*)=0. Linearise near x*: δx′≈J(x*)δx, with Jacobian J. Negative real parts imply local asymptotic stability for smooth autonomous systems; positive real part implies instability. Zero real parts make linear analysis inconclusive."
    ]
   ],
   [
    "Initial versus boundary data",
    [
     "An initial value problem specifies state at one time. A boundary value problem may constrain positions at two ends, as in beam deflection. Boundary values may give no solution or multiple solutions. Stable mathematical integration does not guarantee a good physical model; verify with conservation laws and constraints."
    ]
   ]
  ],
  "exercises": [
   [
    "Why need x and x′ for a second-order oscillator?",
    "Position alone does not determine future trajectory; velocity specifies the second initial condition."
   ]
  ],
  "description": "Rewrite higher-order differential equations as first-order systems and use eigenstructure to interpret trajectories.",
  "exercise": [
   "Eigenvalues −2 and +1: classify the equilibrium.",
   "Saddle, unstable."
  ]
 },
 {
  "id": "math:ode-numerical",
  "section": "Maths",
  "topic": "Ordinary differential equations",
  "title": "Numerical ODEs: Euler, Runge–Kutta and stability",
  "aliases": [
   "time stepping",
   "Euler method",
   "RK4",
   "stiffness",
   "local error"
  ],
  "prerequisites": [
   "math:ode-first-order",
   "math:numerical-errors"
  ],
  "related": [
   "eng:time-integration",
   "eng:verification",
   "math:pde-numerical",
   "phys:computational-physics"
  ],
  "demo": "ode-step",
  "terms": [
   [
    "Time step",
    "Increment in independent time used for numerical integration."
   ],
   [
    "Stiffness",
    "Presence of time scales requiring particularly restrictive steps for explicit methods."
   ],
   [
    "Stability region",
    "Set of scaled test-equation eigenvalues for which a time step does not amplify decay modes."
   ]
  ],
  "equations": [
   [
    "Explicit Euler",
    "yₙ₊₁=yₙ+h f(tₙ,yₙ)",
    "Initial value problem, h>0.",
    "First-order time stepping."
   ],
   [
    "RK4 update",
    "yₙ₊₁=yₙ+h(k₁+2k₂+2k₃+k₄)/6",
    "Four slopes as described in lesson.",
    "Fourth-order global method for smooth solutions."
   ],
   [
    "Euler stability",
    "‖1+hλ‖<1",
    "Scalar linear decay test, λ complex.",
    "Discrete decay criterion."
   ]
  ],
  "sections": [
   [
    "Euler step",
    [
     "For y′=f(t,y), take yₙ₊₁=yₙ+h f(tₙ,yₙ). This is the tangent approximation over a finite time step. Smooth problems have local O(h²) and global O(h) errors under appropriate stability conditions. For y′=−y starting at 1,h=0.5, Euler gives 0.5 at t=0.5, versus e^(−0.5)≈0.6065."
    ]
   ],
   [
    "Improved steps",
    [
     "The midpoint method estimates a half-step state and uses slope there, producing second-order accuracy. Classical RK4 uses four slopes k₁=f(t,y), k₂=f(t+h/2,y+hk₁/2), k₃=f(t+h/2,y+hk₂/2), k₄=f(t+h,y+hk₃); update with h(k₁+2k₂+2k₃+k₄)/6. Global error is fourth order for smooth nonstiff solutions."
    ]
   ],
   [
    "Stability and stiffness",
    [
     "For y′=λy, explicit Euler amplifies by 1+hλ each step. A negative real λ requires 0<h<2/|λ| for decay; larger h gives artificial oscillation or growth. Implicit Euler uses yₙ₊₁=yₙ+h f(tₙ₊₁,yₙ₊₁); solving algebraic equations costs more but can tolerate stiff decaying modes."
    ]
   ],
   [
    "Verification",
    [
     "Repeat simulations with refined h and compare with an analytical reference, conserved energy or independently verified benchmark. Adaptive methods estimate local error and choose steps, not automatically globally certify accuracy. For long-time Hamiltonian dynamics, structure-preserving integrators can outperform generic high-order methods in conserved quantities."
    ]
   ]
  ],
  "exercises": [
   [
    "One Euler step y′=2y,y(0)=3,h=0.1?",
    "3.6."
   ]
  ],
  "description": "Translate a differential rate into discrete steps, compare accuracy and distinguish numerical instability from physical instability.",
  "exercise": [
   "For y′=−4y, is explicit Euler h=0.6 stable?",
   "No: amplification 1−2.4=−1.4."
  ]
 },
 {
  "id": "math:partial-total",
  "section": "Maths",
  "topic": "Multivariable calculus and expansions",
  "title": "Partial derivatives, total differentials and Jacobians",
  "aliases": [
   "partial derivative",
   "total differential",
   "multivariate chain rule",
   "Jacobian matrix"
  ],
  "prerequisites": [
   "math:implicit-differentiation",
   "math:linear-approximation"
  ],
  "related": [
   "deep:partial-derivatives",
   "eng:gradients",
   "math:multiple-integrals",
   "math:vector-fields"
  ],
  "demo": "gradient",
  "terms": [
   [
    "Partial derivative",
    "Derivative with respect to an independent variable holding other independent variables fixed."
   ],
   [
    "Total differential",
    "Linear approximation to the change of a differentiable multivariable function."
   ],
   [
    "Jacobian matrix",
    "Linear derivative of a vector-valued map with entries ∂fᵢ/∂xⱼ."
   ]
  ],
  "equations": [
   [
    "Total differential",
    "df=Σᵢ (∂f/∂xᵢ)dxᵢ",
    "Differentiable scalar f.",
    "First-order sensitivity."
   ],
   [
    "Directional derivative",
    "Dₙf=∇f·n",
    "Unit direction n, Cartesian coordinates.",
    "Rate per distance along n."
   ],
   [
    "Chain rule for maps",
    "J_(f∘g)=J_f(g)J_g",
    "Dimensions compatible, differentiable maps.",
    "Composition of local linear maps."
   ]
  ],
  "sections": [
   [
    "Hold the right variables fixed",
    [
     "For f(x,y)=x²y+3y, fₓ=2xy and fᵧ=x²+3. Partial derivative means hold the other independent coordinate fixed. At (2,1) the slopes are 4 and 7. A moving point with x′,y′ generally changes both inputs."
    ]
   ],
   [
    "Total differential and chain rule",
    [
     "df=fₓ dx+fᵧ dy is the first-order linear approximation, not the entire finite change. Along x(t),y(t), df/dt=fₓ x′+fᵧ y′. If x=2+t,y=1+2t at t=0, rate is 4+14=18. A vector-valued function has Jacobian matrix Jᵢⱼ=∂fᵢ/∂xⱼ."
    ]
   ],
   [
    "Second derivatives and implicit dependencies",
    [
     "For continuous second partial derivatives, fₓᵧ=fᵧₓ. An implicit relation F(x,y,z)=0 with F_z≠0 gives zₓ=−Fₓ/F_z; it defines a local graph. Mixed partial symmetry may fail without regularity. Physical thermodynamics specifies what is held fixed, e.g. (∂p/∂V)_T differs from an adiabatic rate."
    ]
   ],
   [
    "Sensitivity and direction",
    [
     "The gradient is the vector of first partials in Cartesian orthonormal coordinates. A unit direction n has directional derivative ∇f·n, largest in gradient direction. A zero gradient means no first-order change in any direction, not necessarily a minimum. This framework leads to Hessians, tensors, uncertainty and optimisation."
    ]
   ]
  ],
  "exercises": [
   [
    "If x=t,y=t²,f=xy, find df/dt.",
    "3t²."
   ]
  ],
  "description": "Separate independent coordinate changes from constrained paths and interpret the derivative as a linear map.",
  "exercise": [
   "f=x²+y² at (1,2), direction (1,0).",
   "Directional derivative 2."
  ]
 },
 {
  "id": "math:taylor-series",
  "section": "Maths",
  "topic": "Multivariable calculus and expansions",
  "title": "Taylor and Maclaurin series, convergence and remainder",
  "aliases": [
   "power series",
   "Taylor theorem",
   "Maclaurin",
   "ratio test",
   "reduction formula"
  ],
  "prerequisites": [
   "math:linear-approximation",
   "math:binomial"
  ],
  "related": [
   "math:complex-functions",
   "math:laurent-residues",
   "eng:numerical",
   "math:multivariable-extrema"
  ],
  "demo": "taylor",
  "terms": [
   [
    "Taylor polynomial",
    "Finite polynomial matching derivatives of a function about a specified centre."
   ],
   [
    "Radius of convergence",
    "Radius within which a power series converges absolutely."
   ],
   [
    "Maclaurin series",
    "Taylor series centred at zero."
   ]
  ],
  "equations": [
   [
    "Taylor polynomial",
    "P_N(x)=Σₙ₌₀ᴺ f^(n)(a)(x−a)ⁿ/n!",
    "Derivatives up to N at a.",
    "Local approximation by matched derivatives."
   ],
   [
    "Lagrange remainder",
    "R_N=f^(N+1)(ξ)(x−a)^(N+1)/(N+1)!",
    "Appropriate smoothness on segment.",
    "Quantifies neglected terms."
   ],
   [
    "Power-series radius",
    "R=lim ‖aₙ/aₙ₊₁‖",
    "When ratio limit exists and terms nonzero eventually.",
    "Convergence inside radius; test endpoints separately."
   ]
  ],
  "sections": [
   [
    "Polynomial matching",
    [
     "If f is sufficiently smooth near a, match value and derivatives through order N: P_N=Σₙ₌₀ᴺ f^(n)(a)(x−a)ⁿ/n!. At a=0 this is a Maclaurin polynomial. The factorial compensates for differentiating a power n times. A finite polynomial needs only finitely many derivatives; infinite smoothness alone does not ensure equality with an infinite Taylor series."
    ]
   ],
   [
    "Common expansions",
    [
     "eˣ=1+x+x²/2!+… and sin x=x−x³/3!+… converge for all real x. For 1/(1−x) the geometric series Σxⁿ converges only |x|<1. Derive ln(1+x) by integrating 1/(1+x)=1−x+x²−… within |x|<1. Endpoints require separate tests."
    ]
   ],
   [
    "Remainder and tests",
    [
     "Taylor's theorem gives R_N=f^(N+1)(ξ)(x−a)^(N+1)/(N+1)! under suitable smoothness. Bound the derivative over the interval to bound truncation. For a power series ratio test uses lim |aₙ/aₙ₊₁| for radius when the limit exists, with endpoints analysed independently."
    ]
   ],
   [
    "Implications",
    [
     "Small-angle sin θ≈θ assumes radians and small θ, with leading error −θ³/6. Near equilibrium higher-order terms quantify nonlinear effects; expansions may fail near singularities. For complex analytic functions the nearest complex singularity can limit the radius even when the real function appears smooth, as for 1/(1+x²)."
    ]
   ]
  ],
  "exercises": [
   [
    "Does Σ xⁿ converge at x=−1?",
    "No ordinary convergence; partial sums alternate 1 and 0."
   ]
  ],
  "description": "Approximate nonlinear functions with polynomial derivatives while distinguishing convergence and truncation error.",
  "exercise": [
   "Approximate cos 0.2 with quadratic Taylor polynomial.",
   "1−0.2²/2=0.98."
  ]
 },
 {
  "id": "math:multivariable-extrema",
  "section": "Maths",
  "topic": "Multivariable calculus and expansions",
  "title": "Hessians, constrained extrema and Lagrange multipliers",
  "aliases": [
   "Hessian",
   "positive definite",
   "critical point",
   "Lagrange multiplier"
  ],
  "prerequisites": [
   "math:partial-total",
   "math:optimisation",
   "math:spectral-decomposition"
  ],
  "related": [
   "eng:stability-buckling",
   "eng:fea-nonlinear",
   "math:variational-principle"
  ],
  "demo": "hessian",
  "terms": [
   [
    "Hessian",
    "Symmetric matrix of second partial derivatives for a sufficiently smooth scalar function."
   ],
   [
    "Saddle point",
    "Stationary point with both locally increasing and decreasing directions."
   ],
   [
    "Lagrange multiplier",
    "Coefficient relating objective gradient to active constraint gradients at a regular stationary point."
   ]
  ],
  "equations": [
   [
    "Multivariable Taylor expansion",
    "f(a+h)≈f(a)+∇f(a)·h+½hᵀHh",
    "Twice differentiable local model.",
    "Separates slope and curvature."
   ],
   [
    "Hessian discriminant",
    "D=fₓₓ fᵧᵧ−fₓᵧ²",
    "At stationary point, twice continuously differentiable f(x,y).",
    "D<0 saddle; D>0 classify with fₓₓ sign."
   ],
   [
    "Lagrange condition",
    "∇f=λ∇g; g=c",
    "Regular equality constraint.",
    "No first-order feasible ascent or descent."
   ]
  ],
  "sections": [
   [
    "Stationary surfaces",
    [
     "At an interior differentiable extremum ∇f=0. With twice continuous derivatives, f(a+h)≈f(a)+∇f(a)·h+½hᵀHh, where H contains second partials. At a stationary point the quadratic term determines local change when nondegenerate."
    ]
   ],
   [
    "Classify with eigenvalues",
    [
     "A positive definite Hessian gives a strict local minimum; negative definite gives a maximum; mixed signs give a saddle. Zero eigenvalues leave the second-order test inconclusive. For f=x²−y², H=diag(2,−2), so opposite directions have opposite changes. In two dimensions use D=fₓₓfᵧᵧ−fₓᵧ² and sign of fₓₓ."
    ]
   ],
   [
    "Constraints",
    [
     "For differentiable f subject to g(x)=c with ∇g≠0, feasible tangent variations satisfy ∇g·h=0. At an interior constrained extremum ∇f=λ∇g. On x²+y²=1, maximise x+y: gradients (1,1)=λ(2x,2y) give x=y=±1/√2, yielding ±√2 after comparison."
    ]
   ],
   [
    "Interpretation",
    [
     "A stationary point is not automatically feasible or global. Check boundaries, nonregular constraints and inequalities separately. Lagrange multiplier λ is sensitivity of optimum value to constraint level under regularity. Constrained structural stability, least-energy states and thermodynamic equilibria use related variational ideas."
    ]
   ]
  ],
  "exercises": [
   [
    "Maximise xy on x²+y²=2.",
    "1 at (1,1) and (−1,−1); minimum −1."
   ]
  ],
  "description": "Use local curvature and feasible tangent directions to classify surfaces and solve constrained optimisation.",
  "exercise": [
   "Classify f=3x²+y² at origin.",
   "Strict minimum; Hessian eigenvalues 6 and 2."
  ]
 },
 {
  "id": "math:multiple-integrals",
  "section": "Maths",
  "topic": "Multivariable calculus and expansions",
  "title": "Multiple integrals, coordinate transformations and Jacobian determinants",
  "aliases": [
   "double integral",
   "triple integral",
   "change variables",
   "polar Jacobian",
   "Fubini"
  ],
  "prerequisites": [
   "math:area-between-curves",
   "math:partial-total",
   "math:matrix-operations"
  ],
  "related": [
   "eng:section-properties",
   "eng:mesh-quality",
   "math:surface-volume-integrals",
   "phys:electrostatics"
  ],
  "demo": "jacobian",
  "terms": [
   [
    "Jacobian determinant",
    "Local signed volume scaling of a square differentiable coordinate map."
   ],
   [
    "Double integral",
    "Accumulation of scalar values over a two-dimensional region."
   ],
   [
    "Spherical coordinates",
    "Radius, polar angle and azimuth specifying spatial position."
   ]
  ],
  "equations": [
   [
    "Change of variables",
    "∫∫_D f(x,y)dA=∫∫_U f(x(u,v),y(u,v))‖det J‖du dv",
    "Appropriate differentiable one-to-one map (apart from negligible sets).",
    "Accounts for changing area measure."
   ],
   [
    "Polar area element",
    "dA=r dr dθ",
    "r≥0, angle radians.",
    "Circumferential scale grows with radius."
   ],
   [
    "Spherical volume element",
    "dV=r² sinθ dr dθ dφ",
    "θ polar angle 0…π; φ azimuth.",
    "Radial and angular scale factors."
   ]
  ],
  "sections": [
   [
    "Repeated integration",
    [
     "A double integral accumulates f(x,y) over a plane region. On rectangle [0,2]×[0,1], ∫∫xy dy dx=(∫₀² x dx)(∫₀¹ y dy)=1. On a nonrectangular domain, inner bounds depend on the outer variable. Fubini permits reversing order for integrable functions under appropriate hypotheses; draw the region first."
    ]
   ],
   [
    "Jacobian determinant",
    [
     "A small coordinate rectangle in (u,v) maps approximately to a parallelogram spanned by the partial derivative columns of J. Its area is ‖det J‖ du dv. For x=r cosθ,y=r sinθ, J columns are radial unit and tangential length r; det J=r. Thus dA=r dr dθ, not dr dθ."
    ]
   ],
   [
    "Polar and spherical examples",
    [
     "A unit disk has area ∫₀²π∫₀¹ r dr dθ=π. Cylindrical coordinates give dV=r dr dθ dz. Spherical coordinates with polar angle θ from +z and azimuth φ give dV=r² sinθ dr dθ dφ. Integrating a ball gives 4πR³/3. Coordinate singularities at origin/poles do not represent physical singularities."
    ]
   ],
   [
    "Physics and boundary conditions",
    [
     "Integrating density yields mass, and weighting by position yields moments. In finite element mappings, a small or negative element Jacobian indicates distortion or orientation issues; absolute determinant is used for physical measure but invalid inverted elements need attention. Transformations should be one-to-one almost everywhere on chosen region to avoid double counting."
    ]
   ]
  ],
  "exercises": [
   [
    "Why does a polar cell at larger r cover more area?",
    "Arc length r dθ grows with radius."
   ]
  ],
  "description": "Integrate over regions and volumes by slicing, and understand why transforming coordinates changes the area or volume element.",
  "exercise": [
   "Integrate 1 over disk radius 2 in polar coordinates.",
   "4π."
  ]
 },
 {
  "id": "math:vector-fields",
  "section": "Maths",
  "topic": "Vector calculus",
  "title": "Scalar/vector fields, gradient, divergence and curl",
  "aliases": [
   "scalar field",
   "vector field",
   "gradient",
   "divergence",
   "curl",
   "Laplacian"
  ],
  "prerequisites": [
   "math:partial-total",
   "math:cross-product"
  ],
  "related": [
   "eng:vector-calculus",
   "eng:fluid-momentum",
   "phys:maxwell",
   "math:surface-volume-integrals"
  ],
  "demo": "vector-field",
  "terms": [
   [
    "Divergence",
    "Local net outward flux density of a vector field."
   ],
   [
    "Curl",
    "Vector of oriented infinitesimal circulation density of a field."
   ],
   [
    "Laplacian",
    "Divergence of the gradient of a scalar, a second-order differential operator."
   ]
  ],
  "equations": [
   [
    "Gradient",
    "∇f=(fₓ,fᵧ,f_z)",
    "Cartesian orthonormal coordinates.",
    "Maximum increase direction."
   ],
   [
    "Divergence",
    "∇·u=∂ₓuₓ+∂ᵧuᵧ+∂_z u_z",
    "Cartesian coordinates.",
    "Local net source density."
   ],
   [
    "Curl",
    "∇×u=(∂ᵧu_z−∂_z uᵧ, ∂_z uₓ−∂ₓu_z, ∂ₓuᵧ−∂ᵧuₓ)",
    "Cartesian coordinates.",
    "Local circulation direction and magnitude."
   ],
   [
    "Scalar Laplacian",
    "∇²f=∂ₓₓf+∂ᵧᵧf+∂_zz f",
    "Cartesian coordinates.",
    "Curvature sum."
   ]
  ],
  "sections": [
   [
    "Fields assign values everywhere",
    [
     "Temperature T(x,y,z) is scalar; velocity u(x,y,z) assigns a vector at each point. ∇T gives direction of maximum increase; heat flux in isotropic conduction is −k∇T. The minus sign expresses spontaneous flow down a temperature gradient, not a negative conductivity."
    ]
   ],
   [
    "Divergence",
    [
     "For Cartesian u=(uₓ,uᵧ,u_z), ∇·u=∂uₓ/∂x+∂uᵧ/∂y+∂u_z/∂z. This is net outward flux per volume in a shrinking region. For u=(ax,ay,az), divergence 3a, positive for expansion. Incompressible flow satisfies ∇·u=0 under the appropriate density constraint."
    ]
   ],
   [
    "Curl and Laplacian",
    [
     "Curl ∇×u measures oriented infinitesimal circulation, not speed. For u=(−Ωy,Ωx,0), curl=(0,0,2Ω), a solid rotation. Laplacian ∇²T=∇·∇T indicates local curvature relative to neighbours; in heat diffusion it governs temperature change. For smooth fields curl grad=0 and div curl=0."
    ]
   ],
   [
    "Distinguish the derivatives",
    [
     "A vector field can have zero divergence but nonzero curl, or both zero in a region. A constant field has both zero yet may transport material. Global topology matters: zero curl locally does not ensure a single-valued global potential around a hole. Cartesian derivative formulas change in curvilinear coordinates."
    ]
   ]
  ],
  "exercises": [
   [
    "Find curl of (−y,x,0).",
    "(0,0,2)."
   ]
  ],
  "description": "Interpret local field derivatives as slope, net outflow, circulation and curvature, not merely symbol manipulations.",
  "exercise": [
   "Find divergence and curl of (x,y,0).",
   "Divergence 2, curl zero."
  ]
 },
 {
  "id": "math:surface-volume-integrals",
  "section": "Maths",
  "topic": "Vector calculus",
  "title": "Line, surface and volume integrals; Green, Gauss and Stokes",
  "aliases": [
   "line integral",
   "flux",
   "circulation",
   "Green theorem",
   "Gauss divergence theorem",
   "Stokes theorem"
  ],
  "prerequisites": [
   "math:vector-fields",
   "math:multiple-integrals",
   "math:arc-length"
  ],
  "related": [
   "eng:fluid-momentum",
   "phys:electrostatics",
   "phys:maxwell",
   "math:complex-contours"
  ],
  "demo": "flux",
  "terms": [
   [
    "Flux",
    "Signed integral of a field's normal component through a surface."
   ],
   [
    "Circulation",
    "Oriented line integral of a vector field around a closed path."
   ],
   [
    "Divergence theorem",
    "Equality of outward closed-surface flux and enclosed divergence integral."
   ]
  ],
  "equations": [
   [
    "Line integral",
    "∫_C F·dr=∫ F(r(t))·r′(t)dt",
    "Oriented piecewise smooth path.",
    "Tangential accumulation."
   ],
   [
    "Divergence theorem",
    "∮_∂V F·n dS=∫_V ∇·F dV",
    "Smooth field and regular closed boundary, outward normal.",
    "Local sources equal net flux."
   ],
   [
    "Stokes theorem",
    "∮_∂S F·dr=∫_S(∇×F)·n dS",
    "Oriented surface, compatible boundary.",
    "Curl integrates to circulation."
   ],
   [
    "Green theorem",
    "∮(P dx+Q dy)=∫∫(Qₓ−Pᵧ)dA",
    "Positive boundary orientation, smooth field.",
    "Planar circulation form."
   ]
  ],
  "sections": [
   [
    "Integrating along paths",
    [
     "With curve r(t), dr=r′dt. Scalar line integral ∫f ds weights length; vector line integral ∫F·dr weights oriented tangent, e.g. mechanical work. If F=∇φ, ∫F·dr=φ(end)−φ(start), so closed-loop work vanishes in a single-valued potential domain."
    ]
   ],
   [
    "Surface flux",
    [
     "Parametrise a surface r(u,v); oriented area vector is (r_u×r_v)du dv. Flux ∫∫F·n dS measures signed passage, not total magnitude. A uniform field through a plane gives F A cosθ. Reverse the normal and the sign reverses."
    ]
   ],
   [
    "Integral theorems",
    [
     "Divergence theorem ∮∂V F·n dS=∫_V ∇·F dV relates volume sources to outward boundary flux. Stokes ∮∂S F·dr=∫_S(∇×F)·n dS relates circulation to curl, with right-hand boundary orientation. In 2D Green's circulation form is ∮(P dx+Q dy)=∫∫(Qₓ−Pᵧ)dA. They require appropriate smoothness and oriented regular domains."
    ]
   ],
   [
    "Worked link and assumptions",
    [
     "For F=(x,y,z) over sphere radius R, outward F·n=R so flux=4πR³; divergence=3 times volume gives same result. For singular fields, exclude singularities or handle distributions explicitly. Maxwell and fluid conservation laws turn integral balances into local equations precisely through such theorems, not by arbitrary differentiation."
    ]
   ]
  ],
  "exercises": [
   [
    "What is closed-loop line integral of grad φ when φ is single valued?",
    "Zero."
   ]
  ],
  "description": "Connect local derivatives to global circulation and flux, with boundary orientation and topology made explicit.",
  "exercise": [
   "What is flux of uniform F=(0,0,3) through horizontal area 2 with upward normal?",
   "6."
  ]
 },
 {
  "id": "math:curvilinear-calculus",
  "section": "Maths",
  "topic": "Vector calculus",
  "title": "Curvilinear coordinates, scale factors and differential operators",
  "aliases": [
   "cylindrical coordinates",
   "spherical gradient",
   "metric scale factors",
   "orthogonal coordinates"
  ],
  "prerequisites": [
   "math:multiple-integrals",
   "math:vector-fields"
  ],
  "related": [
   "math:tensor-transform",
   "phys:gravitation",
   "eng:vector-calculus"
  ],
  "demo": "jacobian",
  "terms": [
   [
    "Scale factor",
    "Physical distance per unit change of an orthogonal coordinate."
   ],
   [
    "Coordinate singularity",
    "Breakdown of a coordinate chart even when physical geometry may be regular."
   ],
   [
    "Axisymmetry",
    "Invariance under rotation around an axis."
   ]
  ],
  "equations": [
   [
    "Orthogonal gradient",
    "∇f=Σᵢ eᵢ (1/hᵢ)∂ᵢf",
    "Orthogonal coordinates with scale factors hᵢ.",
    "Converts coordinate derivative to physical slope."
   ],
   [
    "Cylindrical radial divergence",
    "∇·F=(1/r)d(rF_r)/dr",
    "Pure radial axisymmetric field, r>0.",
    "Accounts for increasing circumference."
   ],
   [
    "Spherical radial Laplacian",
    "∇²f=(1/r²)d(r² df/dr)/dr",
    "Radial scalar, r>0.",
    "Accounts for increasing sphere area."
   ]
  ],
  "sections": [
   [
    "Position-dependent bases",
    [
     "In cylindrical coordinates e_r=(cosφ,sinφ,0), e_φ=(−sinφ,cosφ,0); they rotate with φ. Displacement dr=e_r dr+e_φ r dφ+e_z dz. The scale factors hᵣ=1,h_φ=r,h_z=1 convert coordinate increments to distances. Spherical factors for (r,θ,φ) are 1,r,r sinθ."
    ]
   ],
   [
    "Gradient from physical distance",
    [
     "df=Σ ∂ᵢf dqᵢ, but the physical distance along coordinate i is hᵢdqᵢ. Thus in an orthogonal coordinate system ∇f=Σ eᵢ(1/hᵢ)∂ᵢf. For cylindrical axisymmetric T(r), ∇T=T′e_r; a purely angular derivative needs division by r."
    ]
   ],
   [
    "Conservation and basis changes",
    [
     "The divergence in orthogonal coordinates is (1/(h₁h₂h₃)) Σᵢ∂ᵢ[(h₁h₂h₃/hᵢ)Fᵢ], with physical orthonormal components. For radial cylinder flux F_r=C/r, divergence=(1/r)d(rF_r)/dr=0 away from r=0; the shrinking circumference compensates rising field strength. Curl similarly must include changing basis and scale factors."
    ]
   ],
   [
    "Symmetry and singularities",
    [
     "For radial scalar f in spherical geometry, ∇²f=(1/r²)d(r²f′)/dr. The potential 1/r has zero Laplacian for r>0 but singularity at origin. Coordinate formulas are invalid at some axes or poles; choose another chart or limits. General nonorthogonal coordinates require a metric and covariant differentiation."
    ]
   ]
  ],
  "exercises": [
   [
    "Why is angular gradient not simply ∂φ f?",
    "Angular increments correspond to physical arc distance r dφ."
   ]
  ],
  "description": "Recognise that coordinate components, physical distances and varying basis directions differ away from Cartesian coordinates.",
  "exercise": [
   "For radial f=r² in 3D find Laplacian.",
   "6."
  ]
 },
 {
  "id": "math:analytic-functions",
  "section": "Maths",
  "topic": "Complex analysis",
  "title": "Complex differentiability, Cauchy–Riemann and harmonic functions",
  "aliases": [
   "analytic",
   "holomorphic",
   "Cauchy Riemann",
   "harmonic conjugate",
   "conformal"
  ],
  "prerequisites": [
   "math:complex-functions",
   "math:partial-total"
  ],
  "related": [
   "math:complex-contours",
   "math:laurent-residues",
   "phys:fluid-dynamics"
  ],
  "demo": "complex-map",
  "terms": [
   [
    "Holomorphic function",
    "Complex differentiable at every point of an open domain."
   ],
   [
    "Cauchy–Riemann equations",
    "Relations connecting real and imaginary partial derivatives of a complex differentiable function."
   ],
   [
    "Conformal map",
    "Locally angle-preserving map at regular points."
   ]
  ],
  "equations": [
   [
    "Cauchy–Riemann equations",
    "uₓ=vᵧ; uᵧ=−vₓ",
    "f=u+iv; continuous partials suffice with these conditions.",
    "Direction-independent complex derivative."
   ],
   [
    "Harmonic parts",
    "∇²u=∇²v=0",
    "Holomorphic f on open domain.",
    "Potential fields satisfy Laplace equation."
   ]
  ],
  "sections": [
   [
    "A direction-independent derivative",
    [
     "Let f(z)=u(x,y)+iv(x,y). The quotient [f(z+h)−f(z)]/h must approach the same limit for all complex increments h→0, not just horizontal increments. Along real h it tends to uₓ+ivₓ; along imaginary h to vᵧ−iuᵧ. Equality gives uₓ=vᵧ and uᵧ=−vₓ."
    ]
   ],
   [
    "Cauchy–Riemann test",
    [
     "Continuous first partials near a point satisfying those equations imply complex differentiability there. Analytic (holomorphic) means differentiable throughout an open neighbourhood. For f=z², u=x²−y²,v=2xy; relations hold, derivative 2z. For conjugation f=z*, horizontal derivative 1 and vertical −1, so it is nowhere complex differentiable."
    ]
   ],
   [
    "Consequences",
    [
     "Differentiate the Cauchy–Riemann equations and use equal mixed partials: ∇²u=∇²v=0. Thus real and imaginary parts are harmonic. Harmonic conjugates describe potential and stream functions in planar irrotational incompressible flow. Local angles are preserved where derivative is nonzero, because the linearised complex multiplication rotates and scales all directions equally."
    ]
   ],
   [
    "Domain matters",
    [
     "An analytic function need not be analytic everywhere. The logarithm requires a branch and excludes zero; 1/z is analytic wherever z≠0. Differentiability at one point alone is not holomorphicity. A conformal map may help solve a two-dimensional potential problem, but boundary geometry and physical scales must be transformed correctly."
    ]
   ]
  ],
  "exercises": [
   [
    "Find f′ for f(z)=z³.",
    "3z²."
   ]
  ],
  "description": "Understand why differentiability in the complex plane is much stronger than differentiability along one real coordinate.",
  "exercise": [
   "Is f(z)=z* analytic?",
   "No, Cauchy–Riemann fails everywhere."
  ]
 },
 {
  "id": "math:complex-contours",
  "section": "Maths",
  "topic": "Complex analysis",
  "title": "Complex line integrals and Cauchy's theorems",
  "aliases": [
   "contour integral",
   "Cauchy theorem",
   "Cauchy formula",
   "winding number"
  ],
  "prerequisites": [
   "math:analytic-functions",
   "math:surface-volume-integrals"
  ],
  "related": [
   "math:laurent-residues",
   "math:residue-integrals"
  ],
  "demo": "contour",
  "terms": [
   [
    "Contour",
    "Oriented piecewise smooth path in the complex plane."
   ],
   [
    "Winding number",
    "Signed integer number of turns of a closed curve around a point outside the curve."
   ],
   [
    "Cauchy integral formula",
    "Represents analytic function values via a surrounding contour integral."
   ]
  ],
  "equations": [
   [
    "Complex contour integral",
    "∫_C f(z)dz=∫ f(z(t))z′(t)dt",
    "Piecewise differentiable parametrisation.",
    "Integrates complex tangent increments."
   ],
   [
    "Cauchy theorem",
    "∮_C f(z)dz=0",
    "Holomorphic f on simply connected domain containing contour.",
    "Closed integral vanishes."
   ],
   [
    "Cauchy formula",
    "f(a)=(1/(2πi))∮ f(z)/(z−a) dz",
    "Positive simple closed contour, a interior, f analytic on and inside.",
    "Determines interior value from boundary."
   ]
  ],
  "sections": [
   [
    "Parametrise the contour",
    [
     "For z(t), ∫_C f(z)dz=∫ f(z(t))z′(t)dt. For f(z)=z on path 0 to 1+i, primitive z²/2 gives i, independent of path. Orientation reversal changes sign. Complex integrals involve tangent dz, not positive arc length."
    ]
   ],
   [
    "Cauchy's theorem",
    [
     "If f is holomorphic throughout a simply connected region, its integral around every closed contour there vanishes. Simply connected means loops can contract without leaving the domain. For f=1/z, circle z=R e^(it), dz=iR e^(it)dt, giving ∮dz/z=2πi. The excluded origin prevents contraction."
    ]
   ],
   [
    "Cauchy integral formula",
    [
     "For a positively oriented simple closed contour enclosing a, if f analytic on and inside, f(a)=(1/2πi)∮f(z)/(z−a)dz. Differentiating with respect to a gives derivatives n!/(2πi)∮ f(z)/(z−a)^(n+1) dz. Boundary information constrains all interior derivatives."
    ]
   ],
   [
    "Physical and analytical significance",
    [
     "Holomorphicity imposes remarkable rigidity; local data and domain topology control global behaviour. Deforming contours without crossing singularities preserves integrals. These results underlie transform inversion, potential flow and frequency response analysis. A pole on a contour cannot be handled by the ordinary formula without a specified limiting prescription."
    ]
   ]
  ],
  "exercises": [
   [
    "Compute ∮z² dz on any closed contour.",
    "0, entire function."
   ]
  ],
  "description": "Understand when a complex integral depends on the path and how a closed boundary determines an analytic function inside it.",
  "exercise": [
   "Compute ∮dz/z on a clockwise unit circle.",
   "−2πi."
  ]
 },
 {
  "id": "math:laurent-residues",
  "section": "Maths",
  "topic": "Complex analysis",
  "title": "Taylor, Laurent series, singularities and residues",
  "aliases": [
   "Laurent series",
   "pole",
   "essential singularity",
   "removable singularity",
   "residue"
  ],
  "prerequisites": [
   "math:analytic-functions",
   "math:taylor-series",
   "math:complex-contours"
  ],
  "related": [
   "math:residue-integrals",
   "math:fourier-transform"
  ],
  "demo": "contour",
  "terms": [
   [
    "Laurent series",
    "Power series allowing positive and negative integer powers, valid on an annulus."
   ],
   [
    "Pole",
    "Isolated singularity with a finite nonzero principal part."
   ],
   [
    "Residue",
    "Coefficient of (z−a)^−1 in Laurent expansion."
   ]
  ],
  "equations": [
   [
    "Laurent expansion",
    "f(z)=Σₙ₌₋∞∞ cₙ(z−a)ⁿ",
    "Annulus of analyticity.",
    "Includes singular terms."
   ],
   [
    "Simple pole residue",
    "Res(g/h,a)=g(a)/h′(a)",
    "h(a)=0, h′(a)≠0, regular g,h.",
    "Coefficient from local factorisation."
   ],
   [
    "Residue theorem",
    "∮f(z)dz=2πiΣ Res(f,aⱼ)",
    "Positive simple contour; isolated poles/singularities inside, none on boundary.",
    "Closed integral determined by enclosed residues."
   ]
  ],
  "sections": [
   [
    "Expansions on disks and annuli",
    [
     "Analytic f near a has a convergent Taylor series Σaₙ(z−a)ⁿ. When f is analytic only on an annulus r<|z−a|<R, a Laurent series includes negative powers. For 1/(z−1) about zero, inside |z|<1 use −Σzⁿ; outside |z|>1 use Σz^(−n−1). Same function, different domains."
    ]
   ],
   [
    "Isolated singularities",
    [
     "A removable singularity has no negative coefficients after expansion; sin z/z extends to 1 at zero. A pole of order m has finitely many negative powers ending at (z−a)^−m. An essential singularity has infinitely many negative terms, as e^(1/z) at zero. Branch points are not isolated poles."
    ]
   ],
   [
    "Residue",
    [
     "The coefficient c₋₁ of (z−a)^−1 is the residue. Integrating other powers around a circle gives zero; this one gives 2πi c₋₁. For simple pole f=g/h where h(a)=0,h′(a)≠0, residue=g(a)/h′(a). At higher pole m, differentiate (z−a)^m f m−1 times and divide by (m−1)!."
    ]
   ],
   [
    "Residue theorem",
    [
     "For isolated singularities aⱼ inside positively oriented contour, ∮f dz=2πi Σ Res(f,aⱼ). A contour avoiding all singularities is required. Example f=1/(z²+1), residue at i is 1/(2i); enclosing i only gives π. Enclosing both poles cancels residues and gives zero."
    ]
   ]
  ],
  "exercises": [
   [
    "Find residue of e^z/z at zero.",
    "1."
   ]
  ],
  "description": "Classify isolated singularities by the negative powers of a Laurent expansion and extract the coefficient controlling contour integrals.",
  "exercise": [
   "Classify 1/z³ at zero.",
   "Pole of order three; residue zero."
  ]
 },
 {
  "id": "math:residue-integrals",
  "section": "Maths",
  "topic": "Complex analysis",
  "title": "Real integrals by complex residues and transform poles",
  "aliases": [
   "semicircle contour",
   "Jordan lemma",
   "principal value",
   "pole of transfer function"
  ],
  "prerequisites": [
   "math:laurent-residues",
   "math:improper-integrals"
  ],
  "related": [
   "math:laplace-transform",
   "eng:frequency-response",
   "math:fourier-transform"
  ],
  "demo": "contour",
  "terms": [
   [
    "Principal value",
    "Symmetric limiting integral around a singularity or infinite bounds, distinct from ordinary convergence."
   ],
   [
    "Contour closure",
    "Adding a path to form a closed contour whose extra integrals must be accounted for."
   ],
   [
    "Transform pole",
    "Singularity of a frequency-domain function associated with a mode in suitable inverse transforms."
   ]
  ],
  "equations": [
   [
    "Semicircle estimate",
    "‖∫_arc f(z)dz‖≤πR max_arc ‖f(z)‖",
    "Upper or lower semicircle radius R.",
    "Sufficient vanishing-arc check."
   ],
   [
    "Real rational integral",
    "∫₋∞∞ dx/(x²+a²)=π/a",
    "a>0; residues at ±ia.",
    "Upper contour encloses ia."
   ]
  ],
  "sections": [
   [
    "Construct an integral",
    [
     "For ∫₋∞∞ dx/(1+x²), close the real interval [−R,R] with an upper semicircle oriented counterclockwise. The only enclosed pole for R>1 is i. Its residue is 1/(2i); closed integral equals π. On the arc the denominator magnitude is at least R²−1, while length is πR, so arc contribution tends to zero."
    ]
   ],
   [
    "Choose the contour",
    [
     "For oscillatory e^(ikz), magnitude in the upper half plane is e^(−k Im z). For k>0 upper closure suppresses it; for k<0 choose lower closure (clockwise sign). Jordan-type estimates need hypotheses on the remaining rational factor; exponential suppression alone does not establish arc convergence."
    ]
   ],
   [
    "Real poles and branch cuts",
    [
     "A real-axis pole can make the ordinary integral divergent. A Cauchy principal value takes symmetric exclusions and may exist even when the ordinary improper integral does not. Branch cuts require integrating contributions on both sides; do not treat them as point residues. Specify the contour and limiting operation before evaluating."
    ]
   ],
   [
    "Connection to systems",
    [
     "A rational transform with a simple pole contributes an exponential mode under inverse Laplace transform. Pole location, multiplicity, branch cuts and regions of convergence govern response. This parallels the characteristic-root method in ODEs; residues set modal weights. Complex analysis is a way to interpret real measurements through a mathematical extension, not a physical imaginary coordinate."
    ]
   ]
  ],
  "exercises": [
   [
    "Compute ∫₋∞∞ dx/(x²+4).",
    "π/2."
   ]
  ],
  "description": "Use contours to evaluate real integrals only when the added arc contribution can be controlled.",
  "exercise": [
   "Why is integral of 1/x across zero not ordinarily convergent?",
   "Two one-sided integrals diverge; symmetric principal value is zero but different."
  ]
 },
 {
  "id": "math:fourier-series",
  "section": "Maths",
  "topic": "Fourier analysis and transforms",
  "title": "Fourier series, orthogonality and harmonic coefficients",
  "aliases": [
   "Fourier coefficients",
   "orthogonality",
   "periodic function",
   "harmonics"
  ],
  "prerequisites": [
   "math:waves",
   "math:definite-integration",
   "math:vector-spaces"
  ],
  "related": [
   "eng:transforms",
   "math:fourier-convergence",
   "phys:wave-propagation"
  ],
  "demo": "fourier",
  "terms": [
   [
    "Harmonic",
    "Sinusoidal component at integer multiple of a fundamental frequency."
   ],
   [
    "Fourier coefficient",
    "Projection of a periodic function onto a Fourier basis function."
   ],
   [
    "Orthogonality",
    "Zero inner product between distinct basis functions."
   ]
  ],
  "equations": [
   [
    "Real Fourier series",
    "f(x)~a₀/2+Σₙ≥1[aₙcos(nπx/L)+bₙsin(nπx/L)]",
    "Period 2L, suitable integrability/convergence.",
    "Expands in periodic modes."
   ],
   [
    "Cosine coefficient",
    "aₙ=(1/L)∫₋Lᴸ f(x)cos(nπx/L)dx",
    "n≥0.",
    "Projection onto cosine."
   ],
   [
    "Sine coefficient",
    "bₙ=(1/L)∫₋Lᴸ f(x)sin(nπx/L)dx",
    "n≥1.",
    "Projection onto sine."
   ]
  ],
  "sections": [
   [
    "Why Fourier basis",
    [
     "A periodic waveform can be represented by harmonics of fundamental ω₀=2π/T. Over one full period different integer-frequency sine and cosine components are orthogonal. Their integrals of products vanish except identical frequencies; this is the function-space analogue of perpendicular vectors."
    ]
   ],
   [
    "Coefficients",
    [
     "For period 2L, f(x)≈a₀/2+Σₙ≥1[aₙcos(nπx/L)+bₙsin(nπx/L)]. Multiply by a basis function and integrate over [−L,L]. Orthogonality eliminates other terms, giving aₙ=(1/L)∫f cos, bₙ=(1/L)∫f sin; a₀=(1/L)∫f. Even f has sine coefficients zero, odd f has cosine and constant zero."
    ]
   ],
   [
    "Square-wave example",
    [
     "For f(x)=sign(sin x) on (−π,π), odd symmetry gives bₙ=(2/π)∫₀π sin(nx)dx=2(1−(−1)^n)/(π n). Thus only odd harmonics survive, amplitudes 4/(π n). Increasing N adds sharper features at jumps rather than changing the fundamental period."
    ]
   ],
   [
    "Applications",
    [
     "Spectra reveal frequency content in vibration, acoustics, signals and periodic forcing. Linear systems respond independently to each frequency under time-invariant assumptions. A Fourier series represents a periodic extension: when measured samples do not repeat smoothly, artificial discontinuities and leakage may appear. Use correct units and sampling."
    ]
   ]
  ],
  "exercises": [
   [
    "Fundamental of period 0.02 s?",
    "50 Hz or 100π rad/s."
   ]
  ],
  "description": "Decompose periodic functions into orthogonal sinusoidal modes, understanding coefficients as projections.",
  "exercise": [
   "What coefficients vanish for an even function?",
   "All bₙ."
  ]
 },
 {
  "id": "math:fourier-convergence",
  "section": "Maths",
  "topic": "Fourier analysis and transforms",
  "title": "Complex Fourier coefficients, half-range expansions and Gibbs phenomenon",
  "aliases": [
   "complex Fourier series",
   "Gibbs phenomenon",
   "Parseval",
   "half range",
   "mean square"
  ],
  "prerequisites": [
   "math:fourier-series",
   "math:complex-polar"
  ],
  "related": [
   "math:fourier-transform",
   "math:pde-separation",
   "eng:transforms"
  ],
  "demo": "fourier",
  "terms": [
   [
    "Gibbs phenomenon",
    "Persistent local overshoot of Fourier partial sums near a jump, narrowing as terms increase."
   ],
   [
    "Parseval identity",
    "Equality between squared norm of a function and sum of squared Fourier coefficients under chosen normalization."
   ],
   [
    "Half-range expansion",
    "Sine or cosine series obtained from odd or even extension of a function on half a period."
   ]
  ],
  "equations": [
   [
    "Complex Fourier coefficient",
    "cₙ=(1/T)∫₀ᵀ f(t)e^(−inω₀t)dt",
    "ω₀=2π/T; n integer.",
    "Complex harmonic projection."
   ],
   [
    "Parseval for series",
    "(1/T)∫₀ᵀ ‖f‖²dt=Σₙ₌₋∞∞ ‖cₙ‖²",
    "Square-integrable periodic f.",
    "Mean-square energy accounting."
   ]
  ],
  "sections": [
   [
    "Complex basis",
    [
     "For period T, e^(inω₀t) spans integer harmonics n∈ℤ. cₙ=(1/T)∫₀ᵀ f(t)e^(−inω₀t)dt. For real f, c₋ₙ=cₙ*, making the reconstructed signal real. The negative frequencies are mathematical partners, not necessarily independently propagating waves."
    ]
   ],
   [
    "Half-range expansions",
    [
     "A function on (0,L) can be extended oddly to use sines or evenly to use cosines. Sines vanish at both ends and suit fixed-value homogeneous boundaries; cosine modes have zero derivative at ends and include a constant. For f(x)=1 on (0,L), sine coefficients are 2(1−(−1)^n)/(nπ)."
    ]
   ],
   [
    "Convergence and Gibbs",
    [
     "For piecewise smooth periodic f, at a jump the Fourier series converges to the average of one-sided limits. Partial sums overshoot near discontinuities; peak overshoot approaches about 9% of jump height while region narrows. Adding terms does not remove peak overshoot. Mean-square convergence can coexist with poor pointwise approximation at jumps."
    ]
   ],
   [
    "Energy and modelling",
    [
     "Parseval gives average squared magnitude =Σ|cₙ|² when f is square-integrable. Truncation error in mean square equals omitted coefficient energy. Filtering or windowing trades sharp edges for smoother approximations. In a bounded-domain PDE, the basis choice encodes boundary conditions rather than merely convenience."
    ]
   ]
  ],
  "exercises": [
   [
    "Which extension uses cosine only?",
    "Even extension."
   ]
  ],
  "description": "Interpret convergence pointwise and in energy, and use half-range sine or cosine bases to enforce endpoint conditions.",
  "exercise": [
   "What is Fourier series value at jump from 2 to 6?",
   "4 under piecewise smooth conditions."
  ]
 },
 {
  "id": "math:fourier-transform",
  "section": "Maths",
  "topic": "Fourier analysis and transforms",
  "title": "Fourier transforms, convolution, sampling and spectral energy",
  "aliases": [
   "continuous Fourier transform",
   "inverse transform",
   "convolution",
   "delta",
   "Nyquist",
   "DFT"
  ],
  "prerequisites": [
   "math:fourier-convergence",
   "math:improper-integrals"
  ],
  "related": [
   "eng:transforms",
   "phys:diffraction",
   "phys:quantum-states",
   "math:laplace-transform"
  ],
  "demo": "spectrum",
  "terms": [
   [
    "Convolution",
    "Integral combining shifted functions, representing response to distributed input."
   ],
   [
    "Dirac delta",
    "Distribution that samples a test function at a specified point."
   ],
   [
    "Aliasing",
    "Indistinguishability of different frequencies after sampling."
   ]
  ],
  "equations": [
   [
    "Fourier transform",
    "F(ω)=∫₋∞∞ f(t)e^(−iωt)dt",
    "Angular frequency ω and stated convention.",
    "Frequency-domain representation."
   ],
   [
    "Convolution theorem",
    "ℱ(f*g)=FG",
    "Suitable integrable functions under stated convention.",
    "Turns convolution into multiplication."
   ],
   [
    "Rectangular pulse transform",
    "F(ω)=2 sin(ωT/2)/ω",
    "Unit pulse duration T>0, centered at zero; F(0)=T.",
    "Reciprocal width and spectral zeros."
   ],
   [
    "Nyquist sampling condition",
    "f_s>2B",
    "Ideal bandlimited signal B Hz.",
    "Avoids spectral overlap."
   ]
  ],
  "sections": [
   [
    "Convention",
    [
     "Use F(ω)=∫₋∞∞f(t)e^(−iωt)dt, f(t)=(1/2π)∫F(ω)e^(iωt)dω when inversion holds. Other conventions distribute factors of 2π differently. For a rectangular pulse f=1 on [−T/2,T/2], integrate exponential to obtain F=2 sin(ωT/2)/ω, with limiting value T at zero."
    ]
   ],
   [
    "Localisation and convolution",
    [
     "Shorter pulses have broader spectra, reflecting the reciprocal transform scales. Convolution (f*g)(t)=∫f(τ)g(t−τ)dτ describes linear time-invariant response to a kernel. Interchanging integrals under suitable conditions gives ℱ(f*g)=FG. Differentiation transforms to iωF when boundary terms vanish; this simplifies PDEs and signal models."
    ]
   ],
   [
    "Energy and distributions",
    [
     "Plancherel identity ∫|f|²dt=(1/2π)∫|F|²dω for square-integrable functions. The Dirac delta is a distribution with ∫δ(t−a)g(t)dt=g(a), not a finite-height ordinary function. Its transform is e^(−iωa), so impulse responses characterise linear systems."
    ]
   ],
   [
    "Discrete signals",
    [
     "A sampled signal bandlimited to B Hz requires sampling above 2B under ideal reconstruction assumptions. Frequencies separated by sample rate produce identical samples, called aliasing. DFT maps N samples to bins f_k=k f_s/N; finite windows cause leakage. An FFT computes DFT efficiently, not an exact continuous transform of arbitrary short data."
    ]
   ]
  ],
  "exercises": [
   [
    "First positive spectral zero for pulse duration T=2 s?",
    "ω=π rad/s."
   ]
  ],
  "description": "Extend discrete harmonics to continuous spectra and understand time/frequency duality, filtering and sampling.",
  "exercise": [
   "Transform of δ(t−2)?",
   "e^(−2iω)."
  ]
 },
 {
  "id": "math:laplace-transform",
  "section": "Maths",
  "topic": "Fourier analysis and transforms",
  "title": "Laplace transforms, transfer functions and inverse responses",
  "aliases": [
   "Laplace",
   "region of convergence",
   "initial value",
   "transfer function",
   "poles"
  ],
  "prerequisites": [
   "math:ode-second-order",
   "math:complex-functions",
   "math:residue-integrals"
  ],
  "related": [
   "eng:transforms",
   "eng:feedback",
   "phys:circuits-ac"
  ],
  "demo": "laplace",
  "terms": [
   [
    "Laplace transform",
    "Integral of causal signal against complex exponential e^(−st)."
   ],
   [
    "Region of convergence",
    "Set of complex s where the transform integral exists."
   ],
   [
    "Transfer function",
    "Ratio of output to input transforms for a linear time-invariant system with zero initial conditions."
   ]
  ],
  "equations": [
   [
    "Unilateral Laplace transform",
    "F(s)=∫₀∞ f(t)e^(−st)dt",
    "Convergent for chosen complex s.",
    "Weights and encodes causal evolution."
   ],
   [
    "Derivative transform",
    "ℒ(f′)=sF(s)−f(0⁺)",
    "Appropriate growth and continuity.",
    "Includes initial condition."
   ],
   [
    "First-order transfer function",
    "H(s)=1/(τs+1)",
    "τ>0, unit-gain first-order model.",
    "Pole −1/τ determines relaxation."
   ]
  ],
  "sections": [
   [
    "Exponential weighting",
    [
     "For t≥0 define F(s)=∫₀∞ f(t)e^(−st)dt, complex s in region of convergence. e^(at) transforms to 1/(s−a) for Re s>a. Unlike Fourier transformation of undamped exponentials, positive real weighting can ensure convergence."
    ]
   ],
   [
    "Initial conditions",
    [
     "Integration by parts gives ℒ(f′)=sF−f(0⁺) if boundary term at infinity vanishes; ℒ(f″)=s²F−s f(0⁺)−f′(0⁺). Solve y′+2y=1, y(0)=0: (s+2)Y=1/s, so Y=1/[s(s+2)]=½(1/s−1/(s+2)), inverse y=½(1−e^(−2t))."
    ]
   ],
   [
    "Transfer functions",
    [
     "With zero initial conditions, output transform Y=H(s)U. For a linear oscillator H=1/(ms²+cs+k). Poles match characteristic roots; simple stable poles yield decaying exponentials and repeated poles polynomial factors. Evaluating H(iω) gives harmonic response when this is appropriate and stable."
    ]
   ],
   [
    "Interpretation and limitations",
    [
     "Laplace convolution on t≥0 becomes product, making impulse and step responses natural. The initial-value and final-value theorems need limits and stability conditions; a pole on imaginary axis can prevent a final value. A cancelled transfer-function pole can hide an internal mode, so input-output stability is not necessarily internal stability."
    ]
   ]
  ],
  "exercises": [
   [
    "Invert 1/(s+3).",
    "e^(−3t) for causal time t≥0."
   ]
  ],
  "description": "Turn time derivatives into algebra while retaining initial conditions and distinguish poles from physical responses.",
  "exercise": [
   "Transform of 1 for Re s>0?",
   "1/s."
  ]
 },
 {
  "id": "math:pde-classification",
  "section": "Maths",
  "topic": "Partial differential equations",
  "title": "PDEs, classification and physical conservation",
  "aliases": [
   "partial differential equation",
   "elliptic",
   "parabolic",
   "hyperbolic",
   "characteristics"
  ],
  "prerequisites": [
   "math:vector-fields",
   "math:partial-total"
  ],
  "related": [
   "deep:partial-differential-equations",
   "eng:heat-equation",
   "math:pde-separation"
  ],
  "demo": "heat-wave",
  "terms": [
   [
    "Elliptic PDE",
    "Second-order spatial equation with definite principal symbol, e.g. Laplace."
   ],
   [
    "Parabolic PDE",
    "Equation with degenerate principal part in space-time, e.g. diffusion."
   ],
   [
    "Hyperbolic PDE",
    "Equation with characteristic propagation directions, e.g. wave."
   ]
  ],
  "equations": [
   [
    "Discriminant",
    "B²−AC",
    "Auₓₓ+2Buₓᵧ+Cuᵧᵧ; sign as described.",
    "Classifies two-variable second-order principal part."
   ],
   [
    "Heat equation",
    "u_t=α∇²u",
    "Constant positive diffusivity, source-free.",
    "Smooths spatial gradients."
   ],
   [
    "Wave equation",
    "u_tt=c²∇²u",
    "Ideal linear nondispersive medium.",
    "Finite-speed disturbance propagation."
   ],
   [
    "Laplace equation",
    "∇²u=0",
    "Source-free steady homogeneous model.",
    "Harmonic spatial field."
   ]
  ],
  "sections": [
   [
    "Classifying a second-order PDE",
    [
     "For Auₓₓ+2Buₓᵧ+Cuᵧᵧ plus lower-order terms, discriminate B²−AC: negative elliptic, zero parabolic, positive hyperbolic for nondegenerate principal parts with real coefficients. This corresponds to eigenvalues of the symmetric principal matrix. Coordinate changes can align principal axes locally."
    ]
   ],
   [
    "Three archetypes",
    [
     "Heat u_t=αuₓₓ diffuses gradients with α>0 in m²/s. Laplace uₓₓ+uᵧᵧ=0 describes steady source-free potential fields. Wave u_tt=c²uₓₓ propagates disturbances with finite speed c. Different time derivative order and signs give different physical behaviour: smoothing versus propagation versus static constraint."
    ]
   ],
   [
    "Conservation derivation",
    [
     "For heat conduction with constant properties, energy balance ρc_p T_t=−∇·q and Fourier law q=−k∇T give T_t=α∇²T, α=k/(ρc_p). For a tensioned string, transverse force balance yields u_tt=(Tension/linear density)uₓₓ in the small-slope approximation."
    ]
   ],
   [
    "Initial and boundary conditions",
    [
     "A finite heat rod typically needs initial temperature and boundary temperature or flux; a wave string needs displacement and velocity initially plus end conditions. Elliptic problems specify spatial boundary data. Dirichlet fixes values; Neumann fixes normal derivative; Robin combines them. Pure Neumann Laplace requires compatible flux and solution only up to constant."
    ]
   ]
  ],
  "exercises": [
   [
    "What initial data does a wave displacement equation need?",
    "Displacement and velocity."
   ]
  ],
  "description": "Recognise the structure of spatial differential equations and choose appropriate boundary and initial data.",
  "exercise": [
   "Classify uₓₓ−uᵧᵧ=0.",
   "Hyperbolic: B²−AC=1."
  ]
 },
 {
  "id": "math:pde-separation",
  "section": "Maths",
  "topic": "Partial differential equations",
  "title": "Separation of variables, eigenfunctions and boundary conditions",
  "aliases": [
   "separation constant",
   "standing wave",
   "heat modes",
   "Fourier expansion",
   "Laplace boundary value"
  ],
  "prerequisites": [
   "math:pde-classification",
   "math:fourier-convergence",
   "math:ode-second-order"
  ],
  "related": [
   "deep:partial-differential-equations",
   "phys:energy-eigenstates",
   "eng:modal"
  ],
  "demo": "heat-wave",
  "terms": [
   [
    "Separation constant",
    "Shared constant introduced when independently variable expressions are equated."
   ],
   [
    "Eigenfunction",
    "Nonzero function scaled by a linear operator, satisfying its domain/boundary conditions."
   ],
   [
    "Dirichlet boundary condition",
    "Specified value of dependent field at boundary."
   ]
  ],
  "equations": [
   [
    "Fixed-end heat modes",
    "uₙ=Aₙ sin(nπx/L)e^(−α(nπ/L)²t)",
    "L>0, zero values at ends, α>0.",
    "Spatial modes decay at different rates."
   ],
   [
    "Fixed-end wave frequency",
    "ωₙ=nπc/L",
    "Uniform string, fixed ends, n≥1.",
    "Discrete standing waves."
   ],
   [
    "Separation of Laplace equation",
    "X″+λX=0; Y″−λY=0",
    "u=XY on rectangle.",
    "Sines and hyperbolic functions paired."
   ]
  ],
  "sections": [
   [
    "Separate heat equation",
    [
     "For u_t=αuₓₓ on 0<x<L with u=0 at ends, try X(x)T(t). Division by αXT gives T′/(αT)=X″/X=−λ. Separation constant is shared because one side depends only on t and other x. Nonzero fixed-end solutions X=sin(nπx/L), λ=(nπ/L)²; T=e^(−αλt)."
    ]
   ],
   [
    "Superposition and initial profile",
    [
     "Sum modes u=Σbₙ sin(nπx/L)e^(−α(nπ/L)²t), coefficients from initial profile via sine projections. High n modes decay faster, smoothing sharp variations. Nonzero boundary values may be removed by subtracting a steady solution. Separation does not generally solve nonlinear equations."
    ]
   ],
   [
    "Wave and Laplace solutions",
    [
     "For the fixed-end wave problem spatial modes are the same, but T″+c²λT=0, so coefficients oscillate. Given initial displacement f and velocity g, sine coefficients determine cos and sin time amplitudes. Laplace on rectangle uses X″+λX=0,Y″−λY=0; hyperbolic functions enforce remaining boundaries."
    ]
   ],
   [
    "Significance",
    [
     "Spatial eigenfunctions are allowed shapes, just as matrix eigenvectors are allowed patterns. Heat, wave, Schrödinger and structural eigenproblems differ in time law and interpretation, but share orthogonality and boundary conditions. Exact rectangular cases are teaching models; arbitrary geometry needs numerical or specialised analytic methods."
    ]
   ]
  ],
  "exercises": [
   [
    "For fixed string L=2,c=4, fundamental angular frequency?",
    "2π rad/s."
   ]
  ],
  "description": "Solve linear boundary-value problems through independent spatial modes and time-dependent coefficients.",
  "exercise": [
   "Which heat mode decays faster, n=1 or n=3?",
   "n=3 has nine times decay rate."
  ]
 },
 {
  "id": "math:pde-numerical",
  "section": "Maths",
  "topic": "Partial differential equations",
  "title": "Finite difference PDEs, stability and verification",
  "aliases": [
   "finite difference stencil",
   "Courant condition",
   "diffusion number",
   "method of lines",
   "boundary grid"
  ],
  "prerequisites": [
   "math:pde-classification",
   "math:ode-numerical",
   "math:numerical-errors"
  ],
  "related": [
   "eng:cfd-method",
   "eng:mesh-convergence",
   "eng:element-formulation",
   "phys:computational-physics"
  ],
  "demo": "heat-step",
  "terms": [
   [
    "Stencil",
    "Neighbouring grid samples used by a discrete operator."
   ],
   [
    "Diffusion number",
    "Dimensionless αΔt/Δx² in a simple explicit heat step."
   ],
   [
    "Courant number",
    "Ratio cΔt/Δx of physical wave travel per step to grid spacing."
   ]
  ],
  "equations": [
   [
    "Explicit heat scheme",
    "uᵢⁿ⁺¹=uᵢⁿ+r(uᵢ₊₁ⁿ−2uᵢⁿ+uᵢ₋₁ⁿ)",
    "1D uniform grid, r=αΔt/Δx².",
    "Discrete local diffusion."
   ],
   [
    "Heat stability condition",
    "0≤r≤1/2",
    "Forward time centred space in 1D.",
    "Bounds Fourier amplification magnitude."
   ],
   [
    "Wave Courant condition",
    "cΔt/Δx≤1",
    "Ideal 1D centred explicit wave scheme; c>0.",
    "Numerical propagation domain must encompass physical one."
   ]
  ],
  "sections": [
   [
    "Discretise heat",
    [
     "For u_t=αuₓₓ use forward time and centred space: uᵢⁿ⁺¹=uᵢⁿ+r(uᵢ₊₁ⁿ−2uᵢⁿ+uᵢ₋₁ⁿ), r=αΔt/Δx². At r≤1/2 in 1D, update is convex combination of neighbours, so no new extrema arise. Values at boundaries require specified conditions."
    ]
   ],
   [
    "Stability derivation",
    [
     "Insert Fourier grid mode e^(iκiΔx) into the update. Amplification G=1−4r sin²(κΔx/2), which has |G|≤1 for all resolvable κ if 0≤r≤1/2. At larger r, the highest frequency grows with alternating sign even though physical diffusion decays. Implicit schemes can relax restrictions but not eliminate temporal accuracy needs."
    ]
   ],
   [
    "Wave and method of lines",
    [
     "Centred wave step uᵢⁿ⁺¹=2uᵢⁿ−uᵢⁿ⁻¹+C²(uᵢ₊₁ⁿ−2uᵢⁿ+uᵢ₋₁ⁿ), C=cΔt/Δx. In ideal 1D this explicit scheme needs |C|≤1. Method of lines discretises space first to obtain a coupled ODE system; finite elements instead use weak-form approximations."
    ]
   ],
   [
    "Checks",
    [
     "Compare against a separation-of-variables solution; refine space and time independently. Check boundary treatment, conservation, convergence rate and positivity where physically required. Numerical stability is a property of the discretisation, not proof of correct material inputs or validity of equations for reality."
    ]
   ]
  ],
  "exercises": [
   [
    "Does stability imply numerical accuracy?",
    "No; convergence and model verification remain necessary."
   ]
  ],
  "description": "Approximate field evolution on a grid and distinguish physical diffusion from artificial numerical growth.",
  "exercise": [
   "For α=1, Δx=0.1, maximum stable heat Δt?",
   "0.005."
  ]
 },
 {
  "id": "math:descriptive-data",
  "section": "Maths",
  "topic": "Probability and statistics",
  "title": "Data, descriptive statistics and measurement distributions",
  "aliases": [
   "mean",
   "median",
   "variance",
   "histogram",
   "quartile",
   "sample"
  ],
  "prerequisites": [
   "math:algebra",
   "math:uncertainty-calculus"
  ],
  "related": [
   "eng:measurement",
   "eng:probability-statistics",
   "math:probability-bayes",
   "phys:experimental-physics"
  ],
  "demo": "statistics",
  "terms": [
   [
    "Sample mean",
    "Sum of sample observations divided by sample size."
   ],
   [
    "Sample variance",
    "Sum of squared deviations from sample mean divided by n−1 for usual unbiased variance estimator."
   ],
   [
    "Frequency density",
    "Frequency divided by bin width, so histogram area represents frequency."
   ]
  ],
  "equations": [
   [
    "Sample mean",
    "x̄=Σᵢxᵢ/n",
    "n>0.",
    "Arithmetic centre."
   ],
   [
    "Sample variance",
    "s²=Σᵢ(xᵢ−x̄)²/(n−1)",
    "n>1.",
    "Estimates population variance under IID sampling."
   ],
   [
    "Standard deviation",
    "s=√s²",
    "Variance nonnegative.",
    "Spread in original units."
   ]
  ],
  "sections": [
   [
    "Data and design",
    [
     "Categorical data encode labels; quantitative data may be discrete counts or continuous readings. A population is the target collection and a sample is observed subset. Sampling design, missingness and instrument calibration matter before computation. A histogram with unequal bin widths should use frequency density so area represents count or proportion."
    ]
   ],
   [
    "Centre and spread",
    [
     "Mean x̄=Σxᵢ/n responds to every value; median is middle ordered position, more robust to outliers. Range is max−min; interquartile range Q₃−Q₁ measures central spread. For 1,2,3,4,10, mean=4 but median=3. Neither describes a multimodal distribution fully."
    ]
   ],
   [
    "Variance and units",
    [
     "Sample variance s²=Σ(xᵢ−x̄)²/(n−1) estimates population variance without bias under independent identically distributed sampling with finite variance. Standard deviation s uses original units. Division by n instead describes the observed empirical population. For 1,2,3, x̄=2, s²=1."
    ]
   ],
   [
    "Interpretation",
    [
     "Summaries can hide trends, groups and outliers, so inspect raw data and plots. Systematic error shifts a mean without necessarily increasing scatter. Repetition may reduce random uncertainty in the mean but not remove bias. Distinguish variability of individual readings from uncertainty in an estimated property."
    ]
   ]
  ],
  "exercises": [
   [
    "Does a small standard deviation establish absence of bias?",
    "No; observations can cluster around the wrong value."
   ]
  ],
  "description": "Characterise observations with numerical summaries and visual distributions, distinguishing variation from measurement bias.",
  "exercise": [
   "Mean and median of 2,3,10?",
   "Mean 5, median 3."
  ]
 },
 {
  "id": "math:probability-bayes",
  "section": "Maths",
  "topic": "Probability and statistics",
  "title": "Probability axioms, conditional probability and Bayes' theorem",
  "aliases": [
   "sample space",
   "conditional",
   "independence",
   "counting",
   "Bayes"
  ],
  "prerequisites": [
   "math:sets-notation",
   "math:binomial"
  ],
  "related": [
   "eng:reliability",
   "eng:probability-statistics",
   "math:random-variables",
   "phys:quantum-states"
  ],
  "demo": "bayes",
  "terms": [
   [
    "Event",
    "Subset of possible outcomes in a probability space."
   ],
   [
    "Conditional probability",
    "Probability of one event restricted to occurrence of another."
   ],
   [
    "Independence",
    "Joint probability factors into product of marginal probabilities."
   ]
  ],
  "equations": [
   [
    "Inclusion-exclusion",
    "P(A∪B)=P(A)+P(B)−P(A∩B)",
    "Any two events.",
    "Avoids double count."
   ],
   [
    "Conditional probability",
    "P(A given B)=P(A∩B)/P(B)",
    "P(B)>0.",
    "Restricts sample space."
   ],
   [
    "Bayes theorem",
    "P(A given B)=P(B given A)P(A)/P(B)",
    "P(B)>0.",
    "Reverses conditioning using prior and evidence."
   ]
  ],
  "sections": [
   [
    "Events and counting",
    [
     "Probability assigns numbers in [0,1] to events, with P(Ω)=1 and additivity over disjoint events. P(A∪B)=P(A)+P(B)−P(A∩B); overlapping outcomes must not be double counted. Equally likely finite outcomes support counting via combinations C(n,k)=n!/[k!(n−k)!]."
    ]
   ],
   [
    "Conditioning",
    [
     "P(A|B)=P(A∩B)/P(B) when P(B)>0. Independence means P(A∩B)=P(A)P(B), not mutual exclusion. Two independent coin flips have P(two heads)=1/4. Mutually exclusive events of nonzero probability cannot be independent."
    ]
   ],
   [
    "Bayes reasoning",
    [
     "P(A|B)=P(B|A)P(A)/P(B). Suppose 1% of manufactured units have a fault, an indicator flags 90% of faulty and 5% of healthy units. P(flag)=.9(.01)+.05(.99)=.0585, so P(fault|flag)=.009/.0585≈15.38%. Base rates matter; a high sensitivity is not a high posterior probability by itself."
    ]
   ],
   [
    "Models and limitations",
    [
     "Probability calculations condition on stated information and assumptions. Independence may fail for components exposed to common environments; reliability estimates based on products then underestimate or overestimate risk. Use representative data and explicit uncertainty, not raw conditional probabilities as causal conclusions."
    ]
   ]
  ],
  "exercises": [
   [
    "Independent events P(A)=0.2,P(B)=0.3; joint?",
    "0.06."
   ]
  ],
  "description": "Distinguish conditional information from causation and calculate probabilities using explicit sample spaces.",
  "exercise": [
   "Fair die: P(even given >3)?",
   "2/3 (4 and 6 among 4,5,6)."
  ]
 },
 {
  "id": "math:random-variables",
  "section": "Maths",
  "topic": "Probability and statistics",
  "title": "Random variables, expectation, common distributions and CLT",
  "aliases": [
   "PMF",
   "PDF",
   "CDF",
   "binomial",
   "Poisson",
   "normal",
   "exponential",
   "central limit theorem"
  ],
  "prerequisites": [
   "math:probability-bayes",
   "math:definite-integration"
  ],
  "related": [
   "eng:reliability",
   "eng:probability-statistics",
   "math:statistical-inference",
   "phys:statistical-mechanics"
  ],
  "demo": "distributions",
  "terms": [
   [
    "Probability density",
    "Nonnegative function whose integral over an interval gives probability."
   ],
   [
    "Expectation",
    "Probability-weighted average of a random variable."
   ],
   [
    "Central limit theorem",
    "Under suitable conditions, standardised sums or means approach a normal distribution."
   ]
  ],
  "equations": [
   [
    "Expectation and variance",
    "Var(X)=E[X²]−(E[X])²",
    "Finite second moment.",
    "Spread around predicted average."
   ],
   [
    "Binomial mass",
    "P(X=k)=C(n,k)p^k(1−p)^(n−k)",
    "n IID Bernoulli trials.",
    "Probability of k successes."
   ],
   [
    "Poisson mass",
    "P(X=k)=e^(−λ)λ^k/k!",
    "λ>0, integer k≥0.",
    "Count model with mean λ."
   ],
   [
    "Normal density",
    "f(x)=e^(−(x−μ)²/(2σ²))/(σ√(2π))",
    "σ>0.",
    "Gaussian probability per unit x."
   ]
  ],
  "sections": [
   [
    "Discrete versus continuous",
    [
     "A discrete random variable has probability mass p(x), sum 1. A continuous density f(x) integrates to 1; f(x) alone is not probability at a point and can exceed 1. F(x)=P(X≤x) is the cumulative distribution. Expectation E[X]=Σxp(x) or ∫xf(x)dx; variance E[X²]−E[X]² when moments exist."
    ]
   ],
   [
    "Counting models",
    [
     "Binomial(n,p) counts successes in n independent identical Bernoulli trials: P(X=k)=C(n,k)p^k(1−p)^(n−k), mean np, variance np(1−p). Poisson(λ) counts events under a suitable constant-rate independent increment model: P(k)=e⁻λ λ^k/k!, mean/variance λ. Correlated events invalidate these simple assumptions."
    ]
   ],
   [
    "Continuous models",
    [
     "Normal(μ,σ²) has bell-shaped density exp[−(x−μ)²/(2σ²)]/(σ√(2π)). Exponential(rate λ) density λe^(−λt) on t≥0 yields survival e^(−λt), memoryless waiting only for constant hazard. Uniform(a,b) density 1/(b−a) on interval. Not every physical process is Gaussian or exponential."
    ]
   ],
   [
    "Central limit theorem",
    [
     "For independent identically distributed variables with finite nonzero variance, the standardised sample mean approaches normal distribution as n grows. Mean variance σ²/n. This does not imply individual readings become normal or that dependent heavy-tailed observations obey the same approximation. Covariance determines variance of sums of correlated inputs."
    ]
   ]
  ],
  "exercises": [
   [
    "For exponential rate 0.5 per second, survival to 2 s?",
    "e⁻¹≈0.3679."
   ]
  ],
  "description": "Model uncertainty as a probability law, derive expectation and variance, and choose distributions from their assumptions.",
  "exercise": [
   "Binomial n=10,p=0.2 mean and variance?",
   "2 and 1.6."
  ]
 },
 {
  "id": "math:statistical-inference",
  "section": "Maths",
  "topic": "Probability and statistics",
  "title": "Sampling, confidence intervals, hypothesis tests and regression",
  "aliases": [
   "standard error",
   "t test",
   "chi square",
   "p value",
   "correlation",
   "linear regression"
  ],
  "prerequisites": [
   "math:descriptive-data",
   "math:random-variables",
   "math:vector-spaces"
  ],
  "related": [
   "eng:model-correlation",
   "eng:probability-statistics",
   "phys:experimental-physics"
  ],
  "demo": "regression",
  "terms": [
   [
    "Confidence interval",
    "Interval from a procedure with specified long-run coverage under a model."
   ],
   [
    "P-value",
    "Tail probability of test statistic under null hypothesis and stated alternative extremeness."
   ],
   [
    "Least-squares regression",
    "Fit minimising sum of squared residuals in response variable."
   ]
  ],
  "equations": [
   [
    "Standard error of mean",
    "SE=s/√n",
    "IID sample, variance estimated by s².",
    "Sampling uncertainty in mean."
   ],
   [
    "t confidence interval",
    "x̄±t_(n−1,1−α/2)s/√n",
    "IID normal sample, unknown variance.",
    "Two-sided confidence procedure."
   ],
   [
    "Pearson chi-square",
    "χ²=Σ(Oᵢ−Eᵢ)²/Eᵢ",
    "Positive expected counts; suitable approximation and degrees of freedom.",
    "Goodness-of-fit discrepancy."
   ],
   [
    "OLS slope",
    "b=Sxy/Sxx; a=ȳ−b x̄",
    "Sxx>0, intercept model.",
    "Minimises squared residuals."
   ]
  ],
  "sections": [
   [
    "Sampling uncertainty",
    [
     "Under IID finite variance, standard error of sample mean is σ/√n, estimated by s/√n. For normally distributed observations with unknown σ, (x̄−μ)/(s/√n) follows Student t with n−1 degrees of freedom. A 95% confidence procedure covers true μ in 95% of repeated samples under assumptions; it is not a posterior probability of this particular interval."
    ]
   ],
   [
    "Hypothesis testing",
    [
     "Specify null and alternative, test statistic and significance level before data. The p-value is probability under the null of a statistic at least as extreme as observed, not probability the null is true. Type I error rejects true null; type II fails to reject false null. For categorical goodness of fit, χ²=Σ(O−E)²/E with appropriate degrees of freedom and sufficiently large expected counts."
    ]
   ],
   [
    "Covariance and fitting",
    [
     "Pearson r=Σ(x−x̄)(y−ȳ)/√[Σ(x−x̄)²Σ(y−ȳ)²]. Least squares slope b=Sxy/Sxx; intercept a=ȳ−b x̄. Residuals reveal patterns and heteroskedasticity. Correlation is not causation; a high r can conceal curvature, confounding or shared trends."
    ]
   ],
   [
    "Worked example",
    [
     "For points (0,1),(1,3),(2,5), x̄=1,ȳ=3,Sxx=2,Sxy=4, so slope 2 and intercept 1. If n=25 and s=5 units, estimated SE=1 unit. With independent normal samples a 95% t interval uses t₍24,.975₎≈2.064, giving x̄±2.064. Report data, assumptions, effect size and uncertainty."
    ]
   ]
  ],
  "exercises": [
   [
    "If sample size increases fourfold with same scatter, how changes SE?",
    "Halves."
   ]
  ],
  "description": "Make defensible inferences from finite noisy data, distinguishing estimated association, sampling uncertainty and assumptions.",
  "exercise": [
   "Does p=0.03 mean 3% probability null true?",
   "No; it is a null-model tail probability."
  ]
 },
 {
  "id": "math:tensor-components",
  "section": "Maths",
  "topic": "Tensors and differential geometry",
  "title": "Tensor components, index notation and contractions",
  "aliases": [
   "Einstein summation",
   "Kronecker delta",
   "tensor product",
   "contraction",
   "rank"
  ],
  "prerequisites": [
   "math:vector-spaces",
   "math:matrix-operations"
  ],
  "related": [
   "eng:stress-strain",
   "eng:elastic-constants",
   "math:tensor-transform",
   "phys:relativistic-spacetime"
  ],
  "demo": "tensor",
  "terms": [
   [
    "Tensor",
    "Multilinear geometric object whose components transform according to its tensor type."
   ],
   [
    "Einstein summation",
    "Convention summing repeated paired indices."
   ],
   [
    "Contraction",
    "Summing a covariant and contravariant index pair, reducing tensor order."
   ]
  ],
  "equations": [
   [
    "Tensor product",
    "(a⊗b)ᵢⱼ=aᵢbⱼ",
    "Cartesian components.",
    "Constructs second-order object."
   ],
   [
    "Cauchy traction",
    "tᵢ=σᵢⱼnⱼ",
    "Unit plane normal n, Cauchy stress.",
    "Local force per area on plane."
   ],
   [
    "Linear elastic constitutive law",
    "σᵢⱼ=Cᵢⱼₖₗεₖₗ",
    "Small-strain linear elasticity.",
    "Fourth-order material mapping."
   ]
  ],
  "sections": [
   [
    "Why vectors are not enough",
    [
     "A scalar has one value, a vector has direction and magnitude, and a second-order stress tensor maps a plane normal n to traction t=σ n. Different directions can give different tractions; a single force vector cannot encode the full local stress state. Tensors specify multilinear relationships whose components change predictably under basis change."
    ]
   ],
   [
    "Index notation",
    [
     "In Cartesian orthonormal coordinates use Einstein summation over repeated indices: tᵢ=σᵢⱼ nⱼ means sum j. Free index i determines output component. Kronecker δᵢⱼ equals one if i=j otherwise zero, acting as identity. Tensor product a⊗b has entries aᵢbⱼ; contraction sums a pair of indices."
    ]
   ],
   [
    "Order and invariants",
    [
     "A second-order tensor has two slots/indices in components; a fourth-order elasticity tensor maps second-order strain to stress σᵢⱼ=Cᵢⱼₖₗεₖₗ. Tensor order is not matrix rank. Trace σᵢᵢ is scalar under orthonormal basis transformations. Symmetric tensors admit orthogonal principal directions; antisymmetric part represents a different geometric structure."
    ]
   ],
   [
    "Engineering meaning and caveat",
    [
     "Stress in a classical nonpolar continuum is symmetric by angular momentum balance under standard assumptions. In coordinates it looks like a matrix, but not every array is a tensor of a specified type. Components alone have meaning only with basis and transformation law. Tensor invariants help compare physical states independently of observer orientation."
    ]
   ]
  ],
  "exercises": [
   [
    "Does a 3×3 tensor with one nonzero entry have tensor order one?",
    "No; order two, possible matrix rank one."
   ]
  ],
  "description": "Recognise tensors as coordinate-independent multilinear objects and distinguish tensor order from matrix rank.",
  "exercise": [
   "Find trace of diag(3,−1,2).",
   "4."
  ]
 },
 {
  "id": "math:tensor-transform",
  "section": "Maths",
  "topic": "Tensors and differential geometry",
  "title": "Covariant and contravariant components, stress transformation and invariants",
  "aliases": [
   "covariance",
   "contravariance",
   "dual basis",
   "Mohr circle",
   "principal axes"
  ],
  "prerequisites": [
   "math:tensor-components",
   "math:spectral-decomposition",
   "math:partial-total"
  ],
  "related": [
   "eng:stress-strain",
   "eng:principal-stress",
   "eng:stress-invariants",
   "math:metric-curvature",
   "phys:relativistic-spacetime"
  ],
  "demo": "tensor",
  "terms": [
   [
    "Contravariant component",
    "Vector component transforming with coordinate Jacobian."
   ],
   [
    "Covariant component",
    "Covector component transforming with inverse coordinate Jacobian."
   ],
   [
    "Principal stress",
    "Eigenvalue of symmetric stress tensor, normal traction in its principal direction."
   ]
  ],
  "equations": [
   [
    "Vector transformation",
    "V′ᵃ=(∂x′ᵃ/∂xᵇ)Vᵇ",
    "Smooth invertible coordinate change.",
    "Contravariant component law."
   ],
   [
    "Covector transformation",
    "ω′_a=(∂xᵇ/∂x′ᵃ)ω_b",
    "Dual to vector transformation.",
    "Preserves scalar pairing."
   ],
   [
    "Passive stress rotation",
    "σ′=QᵀσQ",
    "Q orthogonal, columns new axes in old frame.",
    "Same tensor in new Cartesian basis."
   ],
   [
    "Von Mises equivalent stress",
    "σ_vm=√(3sᵢⱼsᵢⱼ/2)",
    "3D symmetric stress, deviator s.",
    "Invariant distortional measure."
   ]
  ],
  "sections": [
   [
    "Coordinate map and duality",
    [
     "For coordinate change x→x′(x), vector components transform V′ᵃ=(∂x′ᵃ/∂xᵇ)Vᵇ. A covector, such as differential of a scalar, transforms ω′_a=(∂xᵇ/∂x′ᵃ)ω_b. The two Jacobians cancel in pairing ω_a Vᵃ, leaving a scalar independent of coordinates."
    ]
   ],
   [
    "Cartesian rotation",
    [
     "Let columns of Q be new orthonormal basis vectors in old coordinates; vector components v′=Qᵀv. For a linear stress map σ′=QᵀσQ. Take σ=diag(10,2) MPa; rotate axes 45° with Q=[[cos,−sin],[sin,cos]]. Then σ′=[[6,−4],[−4,6]] MPa. Trace 12 and principal stresses 10,2 are unchanged; shear appears in rotated coordinates."
    ]
   ],
   [
    "Invariants and principal stress",
    [
     "For symmetric stress, eigenvalues are principal normal stresses; on eigenvector planes t∥n. I₁=trσ, I₂=½[(trσ)²−tr(σ²)], I₃=detσ invariant under orthogonal change. Deviator s=σ−I₁I/3 removes hydrostatic component. The von Mises equivalent stress √(3/2 s:s) is basis-independent under Euclidean contraction, not a directional normal stress."
    ]
   ],
   [
    "Curved coordinates need care",
    [
     "In nonorthogonal charts the metric converts contravariant vectors to covectors; simply swapping upper/lower indices without metric is invalid. The same array formula QᵀσQ is only for orthonormal frames and specified convention. Use active rotations versus passive basis changes consistently, and verify physical traction and invariants."
    ]
   ]
  ],
  "exercises": [
   [
    "Why do σ components change but eigenvalues not?",
    "Orthogonal similarity preserves the characteristic polynomial."
   ]
  ],
  "description": "Change basis without changing physical quantities; explore why upper and lower indices transform oppositely.",
  "exercise": [
   "Rotate isotropic stress pI. What changes?",
   "Nothing: QᵀpIQ=pI."
  ]
 },
 {
  "id": "math:metric-curvature",
  "section": "Maths",
  "topic": "Tensors and differential geometry",
  "title": "Metrics, connections, geodesics and curvature",
  "aliases": [
   "metric tensor",
   "Christoffel symbols",
   "covariant derivative",
   "Riemann curvature",
   "geodesic"
  ],
  "prerequisites": [
   "math:tensor-transform",
   "math:curvilinear-calculus"
  ],
  "related": [
   "phys:general-relativity",
   "math:variational-principle"
  ],
  "demo": "metric",
  "terms": [
   [
    "Metric tensor",
    "Bilinear form assigning inner products of tangent vectors at each point."
   ],
   [
    "Connection",
    "Rule for comparing vectors at neighbouring points and differentiating them covariantly."
   ],
   [
    "Geodesic",
    "Curve whose tangent is parallel transported along it."
   ],
   [
    "Curvature",
    "Intrinsic measure of noncommutativity of covariant derivatives or parallel transport around loops."
   ]
  ],
  "equations": [
   [
    "Metric line element",
    "ds²=gᵢⱼdqⁱdqʲ",
    "Positive definite metric for spatial length.",
    "Encodes local distances."
   ],
   [
    "Levi-Civita connection",
    "Γⁱⱼₖ=½gⁱˡ(∂ⱼgₗₖ+∂ₖgₗⱼ−∂ₗgⱼₖ)",
    "Inverse metric gⁱˡ; smooth coordinates.",
    "Metric-compatible, torsion-free connection."
   ],
   [
    "Geodesic equation",
    "q̈ⁱ+Γⁱⱼₖq̇ʲq̇ᵏ=0",
    "Affine parameter.",
    "Tangent parallel transported."
   ]
  ],
  "sections": [
   [
    "Metric and length",
    [
     "A metric gᵢⱼ gives ds²=gᵢⱼdqⁱdqʲ in Riemannian geometry. In plane polar coordinates ds²=dr²+r²dθ², metric diag(1,r²), even though plane curvature is zero. It lowers indices Vᵢ=gᵢⱼVʲ and enables inner products. Determinant gives volume element √det g in positive definite metric."
    ]
   ],
   [
    "Connection and covariant derivative",
    [
     "Basis vectors vary from point to point. To compare vectors consistently, ∇ⱼVⁱ=∂ⱼVⁱ+ΓⁱⱼₖVᵏ, where Levi-Civita connection is determined by metric and torsion-free compatibility. Polar Γʳ_θθ=−r, Γ^θ_rθ=1/r (also θ_θr). Nonzero connection coefficients alone do not prove curvature."
    ]
   ],
   [
    "Geodesics",
    [
     "A geodesic parallel-transports its tangent along itself: d²qⁱ/dλ²+Γⁱⱼₖ dqʲ/dλ dqᵏ/dλ=0 for affine parameter. On a sphere, great circles are geodesics; on a plane they are straight lines even in polar coordinates. They locally extremise length, not necessarily globally shortest on long paths."
    ]
   ],
   [
    "Intrinsic curvature",
    [
     "Riemann curvature describes failure of successive covariant derivatives to commute; parallel transport around a small loop can rotate a vector. The curvature tensor is a geometric object whose components transform tensorially, unlike connection coefficients. A sphere of radius R has Gaussian curvature 1/R². In relativity a Lorentzian spacetime metric with one sign opposite the other three gives causal structure; its geometry requires a separate sign convention, not copying Euclidean distance formulas."
    ]
   ]
  ],
  "exercises": [
   [
    "What is metric's θθ component in plane polar coordinates?",
    "r²."
   ]
  ],
  "description": "Understand how geometry is encoded in local distances, why ordinary derivatives of vectors may fail, and what curvature really means.",
  "exercise": [
   "Is the plane curved because polar Γ are nonzero?",
   "No; coordinate basis varies but intrinsic curvature vanishes."
  ]
 },
 {
  "id": "math:variational-principle",
  "section": "Maths",
  "topic": "Variational methods and special functions",
  "title": "Functionals, Euler–Lagrange equations and stationary action",
  "aliases": [
   "functional",
   "variation",
   "Euler Lagrange",
   "stationary action",
   "weak form"
  ],
  "prerequisites": [
   "math:multivariable-extrema",
   "math:ode-second-order"
  ],
  "related": [
   "phys:lagrangian-mechanics",
   "eng:element-formulation",
   "eng:strain-energy",
   "math:sturm-liouville"
  ],
  "demo": "variation",
  "terms": [
   [
    "Functional",
    "Mapping from a function or field to a scalar."
   ],
   [
    "First variation",
    "First-order change of functional under admissible perturbation."
   ],
   [
    "Euler–Lagrange equation",
    "Differential stationarity condition obtained through integration by parts."
   ]
  ],
  "equations": [
   [
    "First variation",
    "δJ=∫(L_yη+L_y′η′)dx",
    "J=∫L dx, admissible η.",
    "Functional directional derivative."
   ],
   [
    "Euler–Lagrange",
    "L_y−d(L_y′)/dx=0",
    "Fixed endpoints, smooth regular functional.",
    "Stationarity for arbitrary perturbation."
   ],
   [
    "Action",
    "S=∫(T−V)dt",
    "Conservative classical mechanics with suitable generalised coordinates.",
    "Stationary paths satisfy equations of motion."
   ]
  ],
  "sections": [
   [
    "Functional versus function",
    [
     "A functional takes an entire function y(x) to a number, e.g. J[y]=∫ₐᵇ L(x,y,y′)dx. Perturb y→y+εη with η(a)=η(b)=0. Stationarity means derivative of J with respect to ε vanishes at ε=0 for all smooth admissible η, not merely one trial parameter."
    ]
   ],
   [
    "Derivation",
    [
     "Differentiate inside integral: δJ=∫(L_yη+L_y′η′)dx. Integrate second term by parts; boundary term [L_y′η] vanishes for fixed endpoints. Since η arbitrary, fundamental lemma gives L_y−d(L_y′)/dx=0. If endpoint free, remaining boundary variation gives natural boundary conditions."
    ]
   ],
   [
    "Worked example",
    [
     "For minimum length in plane, simpler quadratic functional J=∫½(y′)²dx with fixed endpoints yields y″=0, straight line. The length functional ∫√(1+y′²)dx similarly gives constant y′/√(1+y′²), hence straight line where graph regular. Stationarity is weaker than minimum; compare second variation and admissible domain."
    ]
   ],
   [
    "Engineering and physics",
    [
     "Action S=∫(T−V)dt with endpoints fixed yields Lagrange's equations; virtual work and energy principles generate weak forms for finite elements. Trial functions approximating admissible fields create discrete linear systems. Constraints use multipliers or restricted variations. Check boundary terms, differentiability, stability and model assumptions."
    ]
   ]
  ],
  "exercises": [
   [
    "Does δJ=0 imply a minimum?",
    "No; maximum or saddle also possible."
   ]
  ],
  "description": "Optimise a whole function rather than a finite list of variables and derive a governing differential equation from an integral.",
  "exercise": [
   "For J=∫(y′²+y²)/2 dx, find Euler–Lagrange.",
   "y−y″=0."
  ]
 },
 {
  "id": "math:sturm-liouville",
  "section": "Maths",
  "topic": "Variational methods and special functions",
  "title": "Sturm–Liouville problems and orthogonal eigenfunctions",
  "aliases": [
   "self-adjoint operator",
   "weight function",
   "orthogonality",
   "boundary eigenvalue"
  ],
  "prerequisites": [
   "math:ode-second-order",
   "math:vector-spaces",
   "math:pde-separation"
  ],
  "related": [
   "phys:energy-eigenstates",
   "math:special-functions",
   "eng:modal"
  ],
  "demo": "heat-wave",
  "terms": [
   [
    "Sturm–Liouville problem",
    "Weighted second-order self-adjoint differential eigenvalue problem with specified boundary conditions."
   ],
   [
    "Weighted inner product",
    "Integral of product (conjugating first complex factor) multiplied by positive weight."
   ],
   [
    "Self-adjoint operator",
    "Operator equal to its adjoint including appropriate domain conditions."
   ]
  ],
  "equations": [
   [
    "Sturm–Liouville form",
    "−(p y′)′+q y=λ w y",
    "Regular real coefficients p,w>0, suitable boundary conditions.",
    "Differential eigenproblem."
   ],
   [
    "Orthogonality relation",
    "∫w y_m y_n dx=0",
    "Distinct eigenvalues, real eigenfunctions of self-adjoint problem.",
    "Modes independent in weighted inner product."
   ]
  ],
  "sections": [
   [
    "Operator form",
    [
     "A regular Sturm–Liouville problem is −(p y′)′+q y=λ w y on a finite interval, with p,w positive, real coefficients and suitable self-adjoint separated boundary conditions. It is an eigenproblem in a weighted function space, not a polynomial equation in a finite matrix."
    ]
   ],
   [
    "Orthogonality proof",
    [
     "For solutions y_m,y_n, multiply one equation by the other solution and subtract. Integration by parts leaves boundary term p(y_n y_m′−y_m y_n′) evaluated at endpoints. Self-adjoint boundary conditions make it zero; thus (λ_n−λ_m)∫w y_m y_n dx=0. Distinct eigenvalues imply weighted orthogonality."
    ]
   ],
   [
    "Worked fixed-end case",
    [
     "With p=w=1,q=0 on [0,L] and y(0)=y(L)=0, equation y″+λy=0 gives λ_n=(nπ/L)², y_n=sin(nπx/L). Their norm squared L/2 yields initial profile coefficients b_n=(2/L)∫f sin. Zero or negative λ gives only trivial solution under these conditions."
    ]
   ],
   [
    "Significance",
    [
     "Self-adjointness is about both expression and domain. Its spectral consequences explain standing waves, normal modes and quantum energy eigenstates. Weight and boundary conditions may change orthogonality. Singular endpoints, continuous spectra and non-self-adjoint operators require more care; not every ODE has a complete discrete mode expansion."
    ]
   ]
  ],
  "exercises": [
   [
    "Why do boundary conditions matter to self-adjointness?",
    "Integration-by-parts boundary term must vanish on operator domain."
   ]
  ],
  "description": "Generalise matrix spectral methods to differential operators where boundary conditions determine orthogonal modes.",
  "exercise": [
   "Are fixed-end sine modes n=1 and n=2 orthogonal?",
   "Yes on [0,L] with weight 1."
  ]
 },
 {
  "id": "math:special-functions",
  "section": "Maths",
  "topic": "Variational methods and special functions",
  "title": "Special functions: Bessel, Legendre, Hermite and Laguerre",
  "aliases": [
   "Bessel function",
   "Legendre polynomial",
   "Hermite",
   "Laguerre",
   "special functions"
  ],
  "prerequisites": [
   "math:sturm-liouville",
   "math:taylor-series",
   "math:curvilinear-calculus"
  ],
  "related": [
   "phys:atomic-structure",
   "phys:quantum-potentials",
   "eng:vector-calculus"
  ],
  "demo": "special",
  "terms": [
   [
    "Bessel function",
    "Solution of Bessel differential equation, common in cylindrical wave and diffusion problems."
   ],
   [
    "Legendre polynomial",
    "Polynomial solution of Legendre equation for nonnegative integer degree."
   ],
   [
    "Hermite polynomial",
    "Polynomial solution associated with Gaussian-weight orthogonality and oscillator states."
   ],
   [
    "Laguerre polynomial",
    "Polynomial solution with exponential-weight orthogonality on positive half-line."
   ]
  ],
  "equations": [
   [
    "Bessel equation",
    "x²y″+xy′+(x²−ν²)y=0",
    "Ordinary Bessel functions, order ν.",
    "Appears from radial cylindrical separation."
   ],
   [
    "Legendre equation",
    "(1−x²)y″−2xy′+ℓ(ℓ+1)y=0",
    "ℓ nonnegative integer for P_ℓ.",
    "Angular spherical modes."
   ],
   [
    "Hermite equation",
    "y″−2xy′+2ny=0",
    "Physicists' Hermite polynomials, n integer≥0.",
    "Oscillator polynomial factor."
   ],
   [
    "Laguerre equation",
    "xy″+(1−x)y′+ny=0",
    "Ordinary Laguerre L_n.",
    "Radial exponential-weight problems."
   ]
  ],
  "sections": [
   [
    "Bessel and cylindrical geometry",
    [
     "Separating Helmholtz equation in cylinder yields r²R″+rR′+(k²r²−m²)R=0. With ξ=kr this is Bessel equation. J_m and Y_m are independent solutions under usual conditions; regularity at origin selects J_m for integer m≥0. Boundary radius may select zeros of J_m. J₀(0)=1 and J₀ oscillates with decreasing envelope."
    ]
   ],
   [
    "Legendre and angular geometry",
    [
     "Spherical angular separation with axial symmetry leads to (1−x²)y″−2xy′+ℓ(ℓ+1)y=0, x=cosθ. Regular polynomial solutions P_ℓ have P₀=1,P₁=x,P₂=(3x²−1)/2. They are orthogonal on [−1,1] with weight 1. Associated Legendre functions handle azimuthal variation in spherical harmonics."
    ]
   ],
   [
    "Hermite and Laguerre",
    [
     "Quantum harmonic oscillator reduces after extracting a Gaussian to H″−2xH′+2nH=0, with Hermite polynomials H_n. Radial hydrogen-type problems yield associated Laguerre polynomials; ordinary Laguerre L_n obey xL″+(1−x)L′+nL=0. Orthogonality weights e^(−x²) and e^(−x) respectively reflect the transformed problem."
    ]
   ],
   [
    "How to use",
    [
     "Instead of memorising tables, identify differential equation, scaling of independent variable, permitted domain, boundary behaviour and normalisation. Series or recurrence relations evaluate functions; numerical routines must handle large orders and arguments carefully. Eigenvalues can be determined by zeros or polynomial degree."
    ]
   ]
  ],
  "exercises": [
   [
    "Why may Y_m be excluded at a cylinder's centre?",
    "It is singular at origin for nonnegative integer order, incompatible with regular field."
   ]
  ],
  "description": "See special functions as standardised solutions of recurrent differential equations rather than arbitrary new notation.",
  "exercise": [
   "What are P₀ and P₁?",
   "1 and x."
  ]
 },
 {
  "id": "math:hilbert-operators",
  "section": "Maths",
  "topic": "Abstract linear algebra and symmetry",
  "title": "Complex inner products, Hilbert spaces and operators",
  "aliases": [
   "Hilbert space",
   "bra ket",
   "Hermitian",
   "unitary",
   "commutator",
   "operator"
  ],
  "prerequisites": [
   "math:vector-spaces",
   "math:complex-arithmetic",
   "math:spectral-decomposition"
  ],
  "related": [
   "phys:quantum-states",
   "phys:quantum-spin",
   "math:groups-symmetry"
  ],
  "demo": "operator",
  "terms": [
   [
    "Hilbert space",
    "Complete inner-product vector space."
   ],
   [
    "Adjoint",
    "Operator defined by inner-product relation with reversed action."
   ],
   [
    "Unitary operator",
    "Preserves complex inner products; inverse equals adjoint."
   ],
   [
    "Commutator",
    "Difference AB−BA comparing operation order."
   ]
  ],
  "equations": [
   [
    "Complex inner product",
    "⟨u,v⟩=Σuᵢ* vᵢ",
    "Finite complex Euclidean space.",
    "Norm and projection."
   ],
   [
    "Hermitian condition",
    "A†=A",
    "Finite matrix, conjugate transpose.",
    "Real eigenvalues."
   ],
   [
    "Unitary condition",
    "U†U=I",
    "Square finite matrix.",
    "Preserves norm and probabilities."
   ],
   [
    "Commutator",
    "[A,B]=AB−BA",
    "Compatible linear maps.",
    "Measures failure to commute."
   ]
  ],
  "sections": [
   [
    "Inner product",
    [
     "A complex inner product ⟨u,v⟩=Σuᵢ* vᵢ (physics convention) is conjugate-linear in first and linear in second. Norm √⟨v,v⟩ is real nonnegative. Hilbert space is a complete inner-product space; quantum wavefunctions use square-integrable functions modulo equality almost everywhere with ⟨ψ,φ⟩=∫ψ*φ."
    ]
   ],
   [
    "Adjoint and Hermitian operators",
    [
     "Adjoint A† satisfies ⟨u,Av⟩=⟨A†u,v⟩. Hermitian matrices A=A† have real eigenvalues and orthonormal eigenbasis. For differential operators self-adjointness includes domain and boundary conditions. Quantum observables use self-adjoint operators; expectation ⟨ψ,Aψ⟩ is real for normalised states in domain."
    ]
   ],
   [
    "Unitary and commutation",
    [
     "U†U=I preserves inner products and norms. Time evolution generated by a self-adjoint Hamiltonian is unitary for closed systems. Commutator [A,B]=AB−BA measures order dependence. For compatible finite-dimensional Hermitian commuting matrices one can choose simultaneous eigenvectors; noncommuting observables need not share a basis."
    ]
   ],
   [
    "Measurement versus coordinates",
    [
     "Changing basis rewrites the state, not an actual time evolution or measurement. Amplitudes in an orthonormal basis are projections; squared moduli sum to one. In infinite dimensions, unbounded operators and continuous spectra require proper domains, generalized eigenstates and spectral measures. Finite matrices provide useful illustrative models, not the whole theory."
    ]
   ]
  ],
  "exercises": [
   [
    "Is [[1,i],[−i,2]] Hermitian?",
    "Yes; off-diagonal entries conjugate."
   ]
  ],
  "description": "Extend vector geometry to complex state spaces and explain why Hermitian and unitary operations matter.",
  "exercise": [
   "Is diag(1,i) unitary?",
   "Yes; diagonal entries have unit modulus."
  ]
 },
 {
  "id": "math:groups-symmetry",
  "section": "Maths",
  "topic": "Abstract linear algebra and symmetry",
  "title": "Groups, rotations, representations and conserved quantities",
  "aliases": [
   "group",
   "representation",
   "Lie group",
   "symmetry",
   "Noether"
  ],
  "prerequisites": [
   "math:matrix-operations",
   "math:hilbert-operators",
   "math:variational-principle"
  ],
  "related": [
   "phys:lagrangian-mechanics",
   "phys:particle-physics",
   "phys:quantum-spin"
  ],
  "demo": "phasor",
  "terms": [
   [
    "Group",
    "Set with closed associative operation, identity and inverses."
   ],
   [
    "Representation",
    "Structure-preserving mapping from group to invertible linear operators."
   ],
   [
    "Generator",
    "Infinitesimal operator whose exponential produces continuous transformations."
   ]
  ],
  "equations": [
   [
    "Representation law",
    "D(g₁g₂)=D(g₁)D(g₂)",
    "Group representation.",
    "Transformation composition preserved."
   ],
   [
    "Planar rotation exponential",
    "e^(θJ)=I cosθ+J sinθ",
    "J²=−I.",
    "Connects rotation group and complex numbers."
   ],
   [
    "Noether charge for cyclic coordinate",
    "p_q=∂L/∂q̇=constant",
    "L independent of q, Euler–Lagrange holds.",
    "Continuous translation symmetry in q."
   ]
  ],
  "sections": [
   [
    "Abstract group",
    [
     "A group has associative operation, identity and inverses; closure is required. Rotations around a fixed axis form a group with angles added modulo 2π. All spatial rotations SO(3) form a group of real orthogonal 3×3 matrices of determinant +1, generally noncommutative. Reflection has determinant −1 and is not in SO(3)."
    ]
   ],
   [
    "Representation",
    [
     "A representation assigns linear operators D(g) to group elements preserving D(g₁g₂)=D(g₁)D(g₂). A plane rotation can be represented as 2×2 matrix or multiplication by e^(iθ). Different representations describe how physical objects change under same symmetry; spinors transform differently from ordinary vectors."
    ]
   ],
   [
    "Continuous symmetry",
    [
     "An infinitesimal transformation can be generated by a matrix or operator; finite transformation is its exponential. For plane rotation generator J=[[0,−1],[1,0]], J²=−I, so e^(θJ)=I cosθ+J sinθ. In quantum mechanics symmetry transformations are often unitary, angular momentum generators appear in e^(−iθJ_z/ℏ)."
    ]
   ],
   [
    "Noether connection",
    [
     "For differentiable action with continuous symmetry, Noether's theorem associates a conserved quantity under appropriate assumptions. Time translation leads to energy conservation, spatial translation to momentum, rotational symmetry to angular momentum. Discrete symmetry does not directly produce this continuous conserved charge. Physical laws may be symmetric even when a particular solution is not."
    ]
   ]
  ],
  "exercises": [
   [
    "What conserved quantity follows from rotational symmetry of isolated action?",
    "Angular momentum."
   ]
  ],
  "description": "Interpret symmetry as composable transformations and connect invariance to conservation rather than just visual repetition.",
  "exercise": [
   "Are rotations about x and y axes generally commutative?",
   "No."
  ]
 }
]);
