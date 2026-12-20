/* Original practical interpretation bridges and contextual vocabulary for all Academy lessons. */
window.EA_INTERPRETATION = {
 "units": {
  "links": [
   "math:algebra",
   "math:uncertainty-calculus",
   "phys:kinematics-dynamics"
  ],
  "mechanism": "Units tell us what a measured or computed number actually describes. A dimension is an underlying physical type, such as length, mass or time; a unit is a chosen scale for that type. Suppose CAD gives a cross-section in square millimetres and a test machine supplies load in newtons. Dividing the two gives a stress in N/mm², not N/m². A solver may accept both numbers without knowing they belong to inconsistent systems.",
  "implication": "Before entering numbers, identify the input dimensions, choose a coherent unit system and convert every input to it. Then independently estimate the scale of the output. A 1,000-fold length error can propagate as a million-fold area error; a dimensionally consistent result can still be wrong if the inputs or governing model are wrong.",
  "visual": "Follow the same physical cross-section and force through both unit systems in the diagram; the stress is invariant even though the numerical values change.",
  "terms": [
   {
    "term": "Dimensional consistency",
    "definition": "Both sides of a physical equation have the same dimensions."
   },
   {
    "term": "Coherent unit system",
    "definition": "Set of base and derived units that satisfy physical equations without extra conversion factors."
   },
   {
    "term": "Scale factor",
    "definition": "Number multiplying a quantity when changing between unit sizes."
   },
   {
    "term": "Order of magnitude",
    "definition": "Approximate size expressed as a power of ten."
   }
  ]
 },
 "vectors": {
  "links": [
   "math:vector-algebra",
   "math:dot-product",
   "math:cross-product",
   "math:tensor-components",
   "phys:kinematics-dynamics",
   "phys:rotation"
  ],
  "mechanism": "Imagine marking a bolt centre before and after a bracket deflects. Its displacement is the arrow from the first position to the second. Its x, y and z components are signed distances along chosen axes. A single physical displacement can have different component values when the axes rotate, without the bracket moving again. A force vector works the same way, but its units are newtons.",
  "implication": "When a force acts on a bracket, the component perpendicular to its lever arm produces a moment; the component parallel to motion does work. Stress is different: ask which plane inside the material you cut, then which direction traction acts on that plane. A stress tensor maps the plane's unit normal to a traction vector. This is why a tensor needs two directional indices and why changing coordinates does not change the material state.",
  "visual": "Change the force direction in the vector exploration and watch its projections. Compare the arrow, its components, and the moment calculated about a fixed reference.",
  "terms": [
   {
    "term": "Displacement vector",
    "definition": "Change in position from a reference configuration."
   },
   {
    "term": "Displacement component",
    "definition": "Signed projection of displacement onto a chosen coordinate direction."
   },
   {
    "term": "Reference frame",
    "definition": "Origin and coordinate directions used to describe a physical quantity."
   },
   {
    "term": "Unit normal",
    "definition": "Vector of length one perpendicular to a surface."
   },
   {
    "term": "Traction vector",
    "definition": "Force per unit area acting across a specified plane."
   }
  ]
 },
 "calculus": {
  "links": [
   "math:derivatives",
   "math:definite-integration",
   "math:integration-parts",
   "phys:kinematics-dynamics",
   "phys:mechanical-energy"
  ],
  "mechanism": "An engineering drawing is a snapshot, but motion, loading and temperature often vary through space or time. A plotted displacement curve tells us position, while its slope tells us velocity. The slope of velocity tells us acceleration. The second derivative of a beam's small transverse deflection with respect to distance instead represents approximate curvature; it is not acceleration because the independent variable is distance, not time.",
  "implication": "Integration reverses this information loss only after known conditions identify a particular curve. A cantilever has a fixed root displacement and rotation, so integrating moment divided by flexural rigidity twice can recover a unique elastic deflection. In a force–distance graph, the area is work, but in a force–time graph it is impulse. The units of the axes explain which physical accumulation is being computed.",
  "visual": "Compare the slope at the selected point with the shaded accumulated area; ask which physical units result from each operation.",
  "terms": [
   {
    "term": "Independent variable",
    "definition": "Quantity with respect to which another quantity changes."
   },
   {
    "term": "Instantaneous rate",
    "definition": "Derivative of a quantity at a specific point."
   },
   {
    "term": "Integration constant",
    "definition": "Unknown additive term determined by a known value or condition."
   },
   {
    "term": "Flexural rigidity",
    "definition": "Product EI controlling resistance to bending curvature."
   },
   {
    "term": "Impulse",
    "definition": "Integral of force over time, equal to momentum change."
   }
  ]
 },
 "gradients": {
  "links": [
   "math:partial-total",
   "math:vector-fields",
   "math:curvilinear-calculus",
   "phys:heat-transport"
  ],
  "mechanism": "A temperature field assigns a temperature to every point of a body. Moving along x while holding y and z fixed measures one directional slope; moving along y measures another. These slopes form the gradient, which points towards the fastest increase in temperature and has units kelvins per metre. The temperature itself is not a vector: the gradient describes the variation of that scalar.",
  "implication": "In a conducting solid, energy transfers towards lower temperature. If its conductivity is isotropic, the heat-flux vector is proportional to the negative gradient; near a steep gradient the flux may be large even if the absolute temperature is modest. A component heated uniformly can expand without a heat flux inside it. In a constrained assembly, uneven expansion may also create stress, so knowing the field and its derivatives is more useful than one average thermometer reading.",
  "visual": "Trace the temperature surface along two coordinate directions and compare their slopes; the direction of heat flux is opposite the gradient, not necessarily along either axis.",
  "terms": [
   {
    "term": "Scalar field",
    "definition": "Scalar value assigned at every position."
   },
   {
    "term": "Directional derivative",
    "definition": "Rate of change along a selected unit direction."
   },
   {
    "term": "Heat flux",
    "definition": "Thermal energy transfer rate per area, with direction."
   },
   {
    "term": "Isotropic conductivity",
    "definition": "Thermal conductivity that is the same in every direction."
   },
   {
    "term": "Temperature gradient",
    "definition": "Vector of spatial temperature slopes."
   }
  ]
 },
 "matrices": {
  "links": [
   "math:matrix-operations",
   "math:linear-systems",
   "math:vector-spaces",
   "phys:kinematics-dynamics",
   "phys:oscillators"
  ],
  "mechanism": "Think of a structure as a collection of points (nodes). A node can translate left or right, up or down, and out of the page; some element types also describe rotation. Each independent permitted coordinate is a degree of freedom. If node 2 moves horizontally 2 mm and vertically −1 mm, these two signed values are its displacement components. Stack the unknown components at all nodes into a displacement vector u. Stack the externally applied forces corresponding to those coordinates into a force vector F. An entry Kᵢⱼ of the stiffness matrix is the force response in coordinate i per unit displacement in coordinate j, holding the other displacement coordinates fixed. Off-diagonal entries therefore tell us that a displacement of one coordinate affects the force needed to hold another coordinate; that is coupling.",
  "implication": "Consider two guided points on a line, each attached to a fixed support by a 10 N/mm spring, with a 10 N/mm spring between them. Move point 1 by 1 mm while point 2 is held still: force reactions in the two coordinates are +20 N and −10 N. The connecting spring stretches or compresses according to the difference in displacement, so both forces depend on both positions. The assembled matrix has diagonal entries 20 and off-diagonal entries −10 N/mm. Apply [30,0] N instead and let both points move: solving the two simultaneous force equations gives u₁=2 mm, u₂=1 mm. The second point moves even with no applied load because the connecting spring transmits force. Multiplying K by u recovers F; that residual check is more meaningful than merely obtaining numbers. If no springs connect the points to a fixed reference, rigid translation is possible and a unique solution may not exist.",
  "visual": "In the new spring diagram, vary the connecting stiffness and the first applied force. Compare the force needed at a coordinate with the actual displacement of both points. Then use the original multiplication visual to see why each row produces a separate force equation.",
  "terms": [
   {
    "term": "Node",
    "definition": "Reference location in a discretised model where unknown coordinates are represented."
   },
   {
    "term": "Degree of freedom",
    "definition": "Independent displacement or rotation coordinate of a model."
   },
   {
    "term": "Displacement component",
    "definition": "Signed movement of one coordinate relative to the reference state."
   },
   {
    "term": "Force component",
    "definition": "Signed force corresponding to a translational coordinate."
   },
   {
    "term": "Component coupling",
    "definition": "Dependence of one force equation on movement in another coordinate."
   },
   {
    "term": "Off-diagonal stiffness",
    "definition": "Matrix entry relating two different displacement and force coordinates."
   },
   {
    "term": "Support constraint",
    "definition": "Prescribed displacement or rotation that removes or restricts a degree of freedom."
   },
   {
    "term": "Residual",
    "definition": "Difference between applied forces and forces predicted by the model."
   }
  ]
 },
 "eigenvalues": {
  "links": [
   "math:eigenvalues",
   "math:spectral-decomposition",
   "math:ode-systems",
   "phys:normal-modes",
   "phys:energy-eigenstates"
  ],
  "mechanism": "In a vibrating structure each free coordinate has its own displacement. At an arbitrary instant the displacement vector can point in any combination of coordinate directions. A normal mode is a special pattern in which all participating coordinates oscillate at the same frequency with fixed relative amplitudes and phase relationships. The numerical size of a mode vector is arbitrary until a normalisation is chosen; its ratios are what describe the shape.",
  "implication": "The balance of inertial force and elastic restoring force gives a generalised eigenproblem: stiffness times the mode equals angular frequency squared times mass times the mode. The eigenvalue is therefore not a displacement or a frequency in hertz; it is squared angular frequency for this physical model. A lower stiffness or higher inertia tends to lower frequency. A measured forcing frequency near an eigenfrequency matters only if the force actually projects onto that mode and damping allows response. The same eigenvector mathematics also identifies principal stresses, but those eigenvalues are stresses, not frequencies.",
  "visual": "Compare an arbitrary vector direction with a preserved eigenvector in the transformation plot, then follow the two-mass normal-modes link to connect the algebra to motion.",
  "terms": [
   {
    "term": "Generalised eigenproblem",
    "definition": "Equation involving two matrices, such as Kφ=ω²Mφ."
   },
   {
    "term": "Inertia force",
    "definition": "Mass times acceleration, appearing in a dynamic force balance."
   },
   {
    "term": "Mode normalisation",
    "definition": "Chosen scale of an eigenvector without changing its relative shape."
   },
   {
    "term": "Modal participation",
    "definition": "Extent to which a loading or initial state excites a mode."
   },
   {
    "term": "Angular frequency",
    "definition": "Oscillation rate in radians per second."
   }
  ]
 },
 "differential-equations": {
  "links": [
   "math:ode-first-order",
   "math:ode-second-order",
   "math:pde-classification",
   "phys:oscillators",
   "phys:heat-transport"
  ],
  "mechanism": "A differential equation expresses a physical rule about rates rather than listing every possible value. For a mass on a spring, acceleration changes because the restoring force depends on displacement. For a cooling body, the rate depends on excess temperature. The unknown is an entire function of time or space, not just a single number. Initial conditions specify its starting state; boundary conditions specify how it interacts with its surroundings.",
  "implication": "A model of free vibration uses inertia, stiffness and damping in one balance. Without initial displacement and velocity, many motions satisfy that same balance. A heat diffusion model additionally needs conditions at spatial boundaries because heat can enter and leave through them. The numerical method finds an approximation to the function satisfying the equation and these conditions. Choosing an inappropriate condition can change the physical solution even if the mathematics is solved exactly.",
  "visual": "Alter the rate constant and observe how the response approaches equilibrium at different speeds, with its initial state and final equilibrium distinguished.",
  "terms": [
   {
    "term": "Governing equation",
    "definition": "Physical balance written as a mathematical relationship governing unknown fields."
   },
   {
    "term": "State variable",
    "definition": "Quantity describing the current state, such as displacement, velocity or temperature."
   },
   {
    "term": "Initial condition",
    "definition": "Specified state at starting time."
   },
   {
    "term": "Boundary condition",
    "definition": "Specified value or flux at a model boundary."
   },
   {
    "term": "Equilibrium state",
    "definition": "State that does not change under the specified governing law."
   }
  ]
 },
 "numerical": {
  "links": [
   "math:numerical-errors",
   "math:ode-numerical",
   "math:numerical-quadrature",
   "phys:computational-physics"
  ],
  "mechanism": "A continuous structure has infinitely many possible displacement values, so a computer approximates the field using a finite collection of unknowns and operations. The discretisation error is the difference caused by that replacement; rounding error comes from representing numbers with finite precision. Neither is the same as the model error caused by idealising a real bracket as a perfectly elastic solid.",
  "implication": "For a beam deflection study, compare displacement at the same physical point on successively finer meshes. If values settle towards a limit, that supports numerical convergence for that quantity. It does not show that the assumed supports and material are representative. If the peak stress at a sharp re-entrant corner keeps rising, it may be a mathematical singularity rather than simply a coarse mesh. Track the physical quantity, solver tolerance and mesh changes separately.",
  "visual": "Inspect the trend with mesh size. A smaller numerical difference between adjacent results is evidence of refinement, not a guarantee of closeness to experiment.",
  "terms": [
   {
    "term": "Discretisation",
    "definition": "Replacement of a continuous problem by a finite numerical representation."
   },
   {
    "term": "Truncation error",
    "definition": "Error introduced by omitting higher-order terms in an approximation."
   },
   {
    "term": "Round-off error",
    "definition": "Error due to finite numerical precision."
   },
   {
    "term": "Convergence",
    "definition": "Approach of a calculated quantity towards a limiting value."
   },
   {
    "term": "Model-form error",
    "definition": "Discrepancy caused by simplifying the physics."
   }
  ]
 },
 "complex-numbers": {
  "links": [
   "math:complex-arithmetic",
   "math:complex-polar",
   "math:complex-functions",
   "phys:circuits-ac",
   "phys:wave-propagation"
  ],
  "mechanism": "A phasor stores the amplitude and phase of a sinusoidal signal using a complex number. It is not a literally imaginary voltage. The real measurable voltage is obtained by taking the real projection of the rotating complex representation. Phase indicates where a signal is in its cycle relative to a reference; two signals can have the same frequency and amplitude but reach their peaks at different times.",
  "implication": "In a sinusoidal steady-state circuit, multiplication by a complex impedance changes amplitude and phase. A pure resistor has no current phase shift, while an inductor and capacitor give different phase relationships. Engineers can solve the resulting equations with complex algebra instead of tracking a differential equation for every component at every time. The method is tied to linear sinusoidal steady state; switching transients or nonlinear behaviour need a more general approach.",
  "visual": "Move the angle through a cycle in the phasor laboratory and compare its horizontal projection with the sinusoid; adding phasors is adding their directional components.",
  "terms": [
   {
    "term": "Phasor",
    "definition": "Complex amplitude of a single-frequency sinusoidal quantity."
   },
   {
    "term": "Phase reference",
    "definition": "Chosen zero angle or timing origin."
   },
   {
    "term": "Impedance",
    "definition": "Complex voltage-to-current ratio at a specified frequency."
   },
   {
    "term": "Steady state",
    "definition": "Response after transient behaviour has decayed."
   },
   {
    "term": "Real projection",
    "definition": "Real-axis component of a complex representation."
   }
  ]
 },
 "matrix-transform": {
  "links": [
   "math:vector-algebra",
   "math:matrix-operations",
   "math:tensor-transform",
   "phys:rotation",
   "phys:relativistic-spacetime"
  ],
  "mechanism": "Coordinates are labels, not physical objects. A point on a component may be expressed relative to the component's local axes or a machine's global axes. An active rotation moves the physical vector while keeping the axes; a passive transformation keeps the physical vector fixed and changes its components because the axes change. Mixing these conventions reverses signs or uses the wrong matrix transpose.",
  "implication": "An accelerometer or strain gauge measures along its own sensitive axis. To compare it with a structural model, express its measurement direction and the predicted vector or tensor in a consistent reference frame. For an orthonormal rotation, the transpose undoes the rotation. For stress, two directional indices must transform, not just one. Verify the sign convention with an easy test vector along a known axis before interpreting a complex model.",
  "visual": "Compare the rotated arrow with the fixed original axes; for a passive interpretation instead imagine moving the axes while keeping the arrow fixed.",
  "terms": [
   {
    "term": "Local coordinates",
    "definition": "Components expressed in axes attached to an object or region."
   },
   {
    "term": "Global coordinates",
    "definition": "Components expressed in a common model reference frame."
   },
   {
    "term": "Active rotation",
    "definition": "Physical vector or object rotated with axes fixed."
   },
   {
    "term": "Passive transformation",
    "definition": "Change of component representation with physical quantity fixed."
   },
   {
    "term": "Orthonormal basis",
    "definition": "Mutually perpendicular unit basis vectors."
   }
  ]
 },
 "vector-calculus": {
  "links": [
   "math:vector-fields",
   "math:surface-volume-integrals",
   "math:curvilinear-calculus",
   "phys:fluid-dynamics",
   "phys:maxwell",
   "phys:heat-transport"
  ],
  "mechanism": "A vector field supplies an arrow at every position, for example local fluid velocity. Divergence measures whether an infinitesimal region has net outward flow relative to its volume. Curl measures the field's local tendency to circulate; it is not simply whether a visible stream path is curved. The Laplacian of a scalar compares its value with surrounding values, combining second spatial derivatives.",
  "implication": "Mass conservation constrains velocity in incompressible flow: zero divergence means an infinitesimal fluid volume does not expand, not that velocity is zero everywhere. The curl of velocity is vorticity and identifies local rotational behaviour. In heat conduction a temperature peak has negative Laplacian in a simple smooth local maximum, tending to cool relative to its surroundings. These derivatives give local descriptions that can be integrated to check entire regions.",
  "visual": "Compare expansion, rotation and uniform flow fields: notice that the visual arrow patterns can differ while one derivative vanishes.",
  "terms": [
   {
    "term": "Vector field",
    "definition": "Vector assigned to each position."
   },
   {
    "term": "Divergence",
    "definition": "Local net outward flux per volume of a vector field."
   },
   {
    "term": "Curl",
    "definition": "Vector measuring local circulation per area of a vector field."
   },
   {
    "term": "Vorticity",
    "definition": "Curl of fluid velocity."
   },
   {
    "term": "Laplacian",
    "definition": "Divergence of a scalar field's gradient."
   }
  ]
 },
 "numerical-integration": {
  "links": [
   "math:numerical-quadrature",
   "math:numerical-errors",
   "math:definite-integration",
   "phys:experimental-physics",
   "phys:computational-physics"
  ],
  "mechanism": "A data logger measures temperature at discrete instants rather than providing a smooth analytic formula. A finite difference estimates the slope between nearby readings; a quadrature rule estimates the area by approximating the curve between observations. These operations have opposite sensitivities: differentiation tends to amplify rapidly varying noise, whereas integration often smooths it while accumulating systematic offsets.",
  "implication": "If force is recorded against extension during a material test, the integral is mechanical work; if extension is plotted against time instead, its derivative is velocity. A central difference uses neighbouring points on both sides and has different edge behaviour from a forward difference. Reducing the step is helpful until limited by noise or finite precision. Choose the numerical method according to the data spacing and quantity sought, and check against an easily integrated benchmark.",
  "visual": "Compare trapezoid and Simpson approximations as the number of subintervals changes; the shape of the curve and sample spacing determine the error.",
  "terms": [
   {
    "term": "Sampling interval",
    "definition": "Distance in time or space between observations."
   },
   {
    "term": "Finite difference",
    "definition": "Derivative approximation formed from values at nearby points."
   },
   {
    "term": "Quadrature",
    "definition": "Numerical approximation of a definite integral."
   },
   {
    "term": "Central difference",
    "definition": "Difference using points on both sides of the target."
   },
   {
    "term": "Systematic offset",
    "definition": "Persistent bias affecting measurements in the same direction."
   }
  ]
 },
 "transforms": {
  "links": [
   "math:fourier-series",
   "math:fourier-transform",
   "math:laplace-transform",
   "phys:wave-propagation",
   "phys:oscillators",
   "phys:circuits-ac"
  ],
  "mechanism": "A vibration record in the time domain describes how motion varies from instant to instant. A frequency representation identifies how much of each oscillatory component contributes to that record. For a repeating signal, Fourier series uses discrete harmonics; a Fourier transform describes a spectrum more generally. The Laplace transform introduces a complex variable that accounts for growth or decay as well as oscillation and can simplify linear initial-value equations.",
  "implication": "A machine housing can show a large acceleration peak because a periodic disturbance lies near a structural mode. A spectrum helps separate frequencies, while a time record still preserves when a transient occurred. Finite recording duration limits frequency resolution; limited sample rate can misrepresent high frequencies through aliasing. A transfer function is a model of input-to-output behaviour, not just a frequency plot.",
  "visual": "Compare the time-domain components in the visual, then explore Fourier harmonics and spectra in the linked Maths models. More samples or longer recording have different effects.",
  "terms": [
   {
    "term": "Time domain",
    "definition": "Description of a signal as a function of time."
   },
   {
    "term": "Frequency spectrum",
    "definition": "Representation of signal content versus frequency."
   },
   {
    "term": "Harmonic",
    "definition": "Integer multiple of a fundamental frequency."
   },
   {
    "term": "Aliasing",
    "definition": "Misrepresentation of a frequency when sampled insufficiently."
   },
   {
    "term": "Transfer function",
    "definition": "Ratio of transformed output to input for a linear system with zero initial conditions."
   }
  ]
 },
 "probability-statistics": {
  "links": [
   "math:descriptive-data",
   "math:random-variables",
   "math:statistical-inference",
   "phys:experimental-physics"
  ],
  "mechanism": "Repeated measurements are not identical, even if the object is unchanged. The distribution describes the possible values and their relative likelihood; the mean describes location and standard deviation describes spread. A measured mean is itself uncertain when estimated from a finite sample. Variability among parts and uncertainty about the measurements are not the same source of variation.",
  "implication": "When comparing manufactured thicknesses with a target, a mean close to target does not ensure every part lies within tolerance. The spread, shape and tail of the distribution matter. A probability model should be supported by observations and assumptions about independence; using a Gaussian approximation automatically can misuse small or asymmetric data sets. Report estimates with sample size and uncertainty rather than treating a rounded mean as exact.",
  "visual": "Compare distributions of different spread and observe how the area over a specified interval changes; density height alone is not a probability.",
  "terms": [
   {
    "term": "Population",
    "definition": "Collection or probability distribution of all outcomes of interest."
   },
   {
    "term": "Sample",
    "definition": "Subset of observations used to infer population properties."
   },
   {
    "term": "Random variable",
    "definition": "Numerical quantity whose possible outcomes have a probability distribution."
   },
   {
    "term": "Standard deviation",
    "definition": "Measure of spread around the mean in the same units as the observations."
   },
   {
    "term": "Standard error",
    "definition": "Estimated spread of an estimator across repeated samples."
   }
  ]
 },
 "conditioning": {
  "links": [
   "math:linear-systems",
   "math:spectral-decomposition",
   "math:numerical-errors",
   "phys:computational-physics"
  ],
  "mechanism": "A system may have an exact unique solution but be sensitive to tiny perturbations. Imagine two nearly parallel straight lines: their intersection can shift far along them if one line moves slightly. In a matrix problem this is poor conditioning. It describes the sensitivity of the mathematical problem, not necessarily a failure of a particular algorithm.",
  "implication": "A nearly free structural motion, badly scaled variables or almost redundant equations can produce a high condition number. A solver may report a tiny force residual while displacement is inaccurate because the system does not strongly constrain some direction. Inspect the physical supports, matrix scaling and independent checks before changing solver tolerances. A different, stable factorisation can reduce algorithmic error but does not restore missing physical constraints.",
  "visual": "Make the weak diagonal coefficient smaller and perturb one input. Note how the response along one direction becomes large relative to the other.",
  "terms": [
   {
    "term": "Condition number",
    "definition": "Measure of sensitivity of a mathematical problem to relative changes in inputs."
   },
   {
    "term": "Ill-conditioned system",
    "definition": "System whose solution may be strongly affected by small input perturbations."
   },
   {
    "term": "Residual",
    "definition": "Difference between equation's left and right sides for a computed solution."
   },
   {
    "term": "Rank deficiency",
    "definition": "Loss of independent equations or constrained directions."
   },
   {
    "term": "Scaling",
    "definition": "Choice of variable or equation magnitudes used to improve numerical representation."
   }
  ]
 },
 "equilibrium": {
  "links": [
   "math:vector-algebra",
   "math:cross-product",
   "math:linear-systems",
   "phys:kinematics-dynamics",
   "phys:rotation"
  ],
  "mechanism": "Equilibrium does not mean there are no forces. It means the vector sum of forces is zero and the sum of moments about a point is zero, so a rigid object has no linear or angular acceleration. A loaded bracket can have large internal forces while remaining stationary because its supports supply reactions. Forces applied at different locations can cancel translations but still form a turning couple.",
  "implication": "To find reactions, isolate the object, choose axes and include every external load and support action. Choose a moment centre that simplifies the unknowns; its choice does not change physical equilibrium if the equations are consistent. A statically determinate arrangement can be solved from equilibrium alone; extra constraints may require deformation compatibility and material stiffness. Balancing all signed quantities is a basic independent check of a structural calculation.",
  "visual": "Read the force arrows and distances in the free-body diagram; identify which support supplies each reaction and which forces create moments around the selected point.",
  "terms": [
   {
    "term": "Free-body diagram",
    "definition": "Isolated body with external forces and moments shown."
   },
   {
    "term": "Reaction force",
    "definition": "Force exerted by a support or connection on the body."
   },
   {
    "term": "Moment arm",
    "definition": "Perpendicular distance from reference axis to force line of action."
   },
   {
    "term": "Force couple",
    "definition": "Two equal opposite parallel forces with nonzero separation producing a pure moment."
   },
   {
    "term": "Static equilibrium",
    "definition": "Zero resultant force and moment for a body at rest."
   }
  ]
 },
 "energy": {
  "links": [
   "math:dot-product",
   "math:definite-integration",
   "math:derivatives",
   "phys:mechanical-energy",
   "phys:rotation"
  ],
  "mechanism": "Work is energy transferred by a force acting through displacement. A force perpendicular to the instantaneous displacement does no work at that instant, even if it changes the direction of motion. Kinetic energy depends on speed squared; potential or strain energy describes energy associated with configuration. Power measures energy transfer per time, so equal work performed more quickly requires higher average power.",
  "implication": "For a simple lifting mechanism, mechanical input work changes gravitational potential energy and possibly kinetic energy. Friction or irreversible deformation converts part of the transfer to other forms such as heat. Energy accounting can predict the endpoint speed or total work without following every instant of force balance, but it does not by itself give the time history or peak force. In rotating machinery torque times angular speed gives shaft power; torque by itself is not power.",
  "visual": "Examine the area under force versus displacement. If force increases linearly, work is triangular area rather than final force times full distance.",
  "terms": [
   {
    "term": "Work",
    "definition": "Energy transferred through displacement by a force."
   },
   {
    "term": "Kinetic energy",
    "definition": "Energy associated with motion."
   },
   {
    "term": "Potential energy",
    "definition": "Energy associated with position or configuration in a conservative field."
   },
   {
    "term": "Power",
    "definition": "Rate of energy transfer."
   },
   {
    "term": "Conservative force",
    "definition": "Force for which work depends only on endpoints in the relevant domain."
   }
  ]
 },
 "free-body": {
  "links": [
   "math:cross-product",
   "math:linear-systems",
   "phys:kinematics-dynamics",
   "phys:rotation"
  ],
  "mechanism": "A free-body diagram replaces the surroundings of a chosen object with their mechanical interactions. A pin in a two-dimensional idealisation may prevent two translations but allow rotation, so it supplies two force reactions and no ideal reaction moment. A roller ideally supplies a reaction normal to its supporting surface. A fixed support can prevent translation and rotation and therefore supply both forces and a moment.",
  "implication": "The support assumptions matter more than the neatness of the diagram. A beam with an eccentric downward load has unequal vertical reactions because one support has a longer moment arm to the load. Move the load towards one end and the nearby support carries a larger share. A real connection may also deform or transmit load differently from an ideal pin. Label your assumed constraints and check both force and moment balances before interpreting stresses inside the structure.",
  "visual": "Move the load position conceptually from centre towards a support. Follow the moment arms and compare how the reactions redistribute while their sum remains equal to the vertical load.",
  "terms": [
   {
    "term": "Pin support",
    "definition": "Ideal support restraining translations but allowing rotation."
   },
   {
    "term": "Roller support",
    "definition": "Ideal support restraining motion normal to its contact surface."
   },
   {
    "term": "Fixed support",
    "definition": "Ideal support preventing specified translations and rotations."
   },
   {
    "term": "Reaction moment",
    "definition": "Moment supplied by a rotational constraint."
   },
   {
    "term": "Line of action",
    "definition": "Infinite line along which a force vector acts."
   }
  ]
 },
 "stress-strain": {
  "links": [
   "math:tensor-components",
   "math:tensor-transform",
   "math:vector-algebra",
   "phys:kinematics-dynamics"
  ],
  "mechanism": "Imagine making an imaginary cut through a loaded solid. The material on one side exerts force across that cut. Divide the force by the cut area in the limit of a small patch to obtain traction. Its component perpendicular to the plane is normal stress; the tangential components are shear stress. Stress is therefore a local description of transmission of force, not simply the external force on the entire object. A different cut through the same point gives a different traction.",
  "implication": "Strain describes a change of geometry rather than a force. A bar extending 0.1 mm over a reference length of 100 mm has a dimensionless engineering strain of 0.001. Shear strain describes angular distortion between originally orthogonal material lines. A material law relates these strains to the local stress, but geometry, temperature, constraints and load history also determine the distribution. Engineering shear strain is twice the off-diagonal small-strain tensor component; use the convention required by the constitutive matrix.",
  "visual": "Look at stresses acting on faces of the element, distinguishing each face's normal from the force direction. Follow the tensor rotation model to see components change while the state remains fixed.",
  "terms": [
   {
    "term": "Imaginary cut",
    "definition": "Conceptual plane used to expose internal force transmission."
   },
   {
    "term": "Reference length",
    "definition": "Initial length used to define relative extension."
   },
   {
    "term": "Normal strain",
    "definition": "Fractional change of length along a material line."
   },
   {
    "term": "Shear strain",
    "definition": "Measure of angular distortion of material lines."
   },
   {
    "term": "Stress state",
    "definition": "Tensor specifying traction on all planes through a point."
   }
  ]
 },
 "elasticity": {
  "links": [
   "math:matrix-operations",
   "math:linear-systems",
   "math:tensor-components",
   "phys:mechanical-energy"
  ],
  "mechanism": "An elastic material returns to its original configuration when the load is removed, provided it has not undergone permanent changes. Linear elasticity further assumes stress changes proportionally to strain. Young's modulus is the slope of a uniaxial stress–strain relationship, not the load at which failure occurs. Poisson's ratio describes lateral deformation accompanying axial deformation under uniaxial stress.",
  "implication": "Two bars made from identical material can have different structural stiffness because their length and area differ. Conversely, a stiff material need not have high strength. In a constrained component, lateral movement can be blocked and stresses develop in directions that would have contracted freely. The full constitutive model includes shear and volume-changing response; a single uniaxial formula is insufficient for a general three-dimensional state.",
  "visual": "Compare slopes of the elastic stress–strain lines: a steeper slope means more stress is needed to produce the same strain, not automatically a greater failure load.",
  "terms": [
   {
    "term": "Elastic deformation",
    "definition": "Recoverable deformation upon unloading."
   },
   {
    "term": "Young's modulus",
    "definition": "Uniaxial elastic stress-to-strain slope."
   },
   {
    "term": "Structural stiffness",
    "definition": "Force needed per unit displacement of a structure in a specified direction."
   },
   {
    "term": "Poisson contraction",
    "definition": "Lateral deformation accompanying axial loading."
   },
   {
    "term": "Bulk modulus",
    "definition": "Resistance to volumetric compression in linear elasticity."
   }
  ]
 },
 "principal-stress": {
  "links": [
   "math:eigenvalues",
   "math:spectral-decomposition",
   "math:tensor-transform",
   "phys:rotation"
  ],
  "mechanism": "At a point inside a stressed solid, rotating an imagined cut changes the normal and shear components acting on it. Some orientations have zero shear traction: their surface normals are eigenvectors of the symmetric stress tensor, and their normal stresses are principal values. Nothing has happened to the solid by choosing a new plane; only its component description changes. Mohr's circle plots that transformation for a two-dimensional stress state.",
  "implication": "Principal stresses help identify the most tensile or compressive local normal stress and provide invariant inputs for certain material failure models. The maximum in-plane shear is the radius of Mohr's circle, but the maximum three-dimensional shear also depends on the third principal stress. A crack's loading depends on its actual orientation, not simply the greatest displayed normal stress. Keep the tensor and physical plane orientation conventions explicit.",
  "visual": "Rotate the element in the Mohr laboratory and follow the corresponding doubled-angle position on the circle. At the horizontal intercepts shear vanishes; compare to the numerical principal values.",
  "terms": [
   {
    "term": "Principal direction",
    "definition": "Plane normal with traction parallel to the normal."
   },
   {
    "term": "Principal stress",
    "definition": "Eigenvalue of a symmetric stress tensor."
   },
   {
    "term": "Maximum shear stress",
    "definition": "Half the difference between largest and smallest relevant principal stresses."
   },
   {
    "term": "Mohr's circle",
    "definition": "Graphical representation of plane-stress transformation."
   },
   {
    "term": "Plane stress",
    "definition": "Approximation with out-of-plane stresses negligible."
   }
  ]
 },
 "beam": {
  "links": [
   "math:derivatives",
   "math:antiderivatives",
   "math:partial-total",
   "math:multiple-integrals",
   "phys:rotation",
   "phys:mechanical-energy"
  ],
  "mechanism": "A transverse force on a slender beam causes internal shear force and bending moment along its length. Imagine slicing the beam: the remaining portion must transmit both a force and a couple to remain in equilibrium. Bending creates compression on one side of the cross-section and tension on the other. The neutral axis is the line of zero axial strain in elementary homogeneous bending; the second moment of area weights how far material lies from it.",
  "implication": "The bending moment controls curvature through EI. The deflection is an accumulated consequence of curvature along the beam and its supports, rather than a local stress multiplied by a length. A long cantilever is much more flexible than a short one of equal section because deflection scales with length cubed under a fixed tip load. Stress and displacement can therefore govern different design checks. Deep beams, large rotations and complex attachments may require a richer model.",
  "visual": "Read the undeformed and exaggerated deflected centrelines, locate the high-moment root and compare the resulting stress versus the displacement at the free end.",
  "terms": [
   {
    "term": "Internal shear force",
    "definition": "Resultant transverse force transmitted across a beam cut."
   },
   {
    "term": "Bending moment",
    "definition": "Internal couple transmitted across a beam cut."
   },
   {
    "term": "Neutral axis",
    "definition": "Line of zero longitudinal strain in elementary pure bending."
   },
   {
    "term": "Second moment of area",
    "definition": "Integral of squared distance from an axis over a cross-section."
   },
   {
    "term": "Deflection",
    "definition": "Transverse displacement of the beam centreline."
   }
  ]
 },
 "torsion": {
  "links": [
   "math:cross-product",
   "math:multiple-integrals",
   "math:eigenvalues",
   "phys:rotation"
  ],
  "mechanism": "Torque is a moment about a shaft's longitudinal axis. When a circular elastic shaft twists, cross-sections rotate relative to one another; points farther from the axis travel farther circumferentially for the same rotation, creating larger shear strain. The polar second moment of area weights material by radius squared. For a solid or hollow circular shaft it connects twist to the applied torque through the shear modulus.",
  "implication": "Buckling is a distinct mechanism: an axially compressed slender member can lose stability through lateral deflection before reaching its material yield stress. Its critical ideal load depends on flexural stiffness and the effective restrained length. A shaft checked only for torsional shear can still have other governing modes of deformation or failure. Identify the governing load and cross-sectional shape instead of treating torsion and buckling as interchangeable formulas.",
  "visual": "Follow the radius from centre to surface in the torsion stress diagram; shear grows with radius in elastic circular torsion. For buckling, compare effective length in the separate stability lesson.",
  "terms": [
   {
    "term": "Torque",
    "definition": "Moment about a specified axis."
   },
   {
    "term": "Angle of twist",
    "definition": "Relative rotation of shaft cross-sections along its length."
   },
   {
    "term": "Polar second moment",
    "definition": "Area integral of squared radial distance about an axis."
   },
   {
    "term": "Shear modulus",
    "definition": "Elastic resistance to shear strain."
   },
   {
    "term": "Elastic buckling",
    "definition": "Loss of stability of an elastic equilibrium configuration."
   }
  ]
 },
 "shear-diagrams": {
  "links": [
   "math:derivatives",
   "math:definite-integration",
   "math:area-between-curves",
   "phys:rotation"
  ],
  "mechanism": "Shear-force and bending-moment diagrams do not show deflection. They show the internal resultants needed to equilibrate the portion of a beam to one side of each cut. A distributed transverse load changes shear as the cut moves; a concentrated load causes a jump. Shear in turn controls the slope of the bending moment diagram under a chosen sign convention. A concentrated applied couple can produce a jump in moment.",
  "implication": "Use reactions from the entire free-body diagram first, then move cut by cut. The bending moment diagram identifies stations where nominal bending stress may be largest, but changes in section modulus may shift the location of peak stress. The accumulated curvature gives slope and displacement only after boundary conditions are imposed. A useful check is that an ideal simply supported beam without applied end couples has zero end moments.",
  "visual": "Change the central loading in the laboratory and compare the load diagram, shear jump and piecewise-linear moment; the slopes and areas connect them.",
  "terms": [
   {
    "term": "Distributed load",
    "definition": "Force distributed per unit beam length."
   },
   {
    "term": "Point load",
    "definition": "Ideal concentrated force acting at one beam station."
   },
   {
    "term": "Shear diagram",
    "definition": "Internal transverse force plotted versus beam position."
   },
   {
    "term": "Moment diagram",
    "definition": "Internal bending moment plotted versus beam position."
   },
   {
    "term": "Sign convention",
    "definition": "Consistent positive directions for loads and internal resultants."
   }
  ]
 },
 "section-properties": {
  "links": [
   "math:multiple-integrals",
   "math:area-between-curves",
   "math:matrix-operations",
   "phys:rotation"
  ],
  "mechanism": "The centroid describes where the area of a cross-section is geometrically balanced. The second moment of area describes how far that area is distributed from a chosen axis. Two sections can have equal area and mass per length but very different bending stiffness because material placed farther from the neutral axis contributes disproportionately. Section modulus divides the second moment by the distance to the relevant extreme fibre.",
  "implication": "Turn a rectangular cross-section through 90 degrees: its area and mass remain unchanged, but its strong- and weak-axis stiffness exchange because the dimension perpendicular to bending appears cubed. This explains why depth can be more effective than width for a particular bending direction. The parallel-axis theorem allows contributions from separated parts to be referred to a common centroidal axis; do not simply add individual centroidal moments without shifting their axes.",
  "visual": "Watch the cross-section and neutral axis while changing orientation or dimensions. Compare area, distance to extreme fibre, I and the resulting stress separately.",
  "terms": [
   {
    "term": "Centroid",
    "definition": "Area-weighted centre of a cross-section."
   },
   {
    "term": "Extreme fibre",
    "definition": "Material point farthest from the neutral axis on the relevant side."
   },
   {
    "term": "Section modulus",
    "definition": "Second moment of area divided by extreme-fibre distance."
   },
   {
    "term": "Parallel-axis theorem",
    "definition": "Relation shifting an area moment between parallel axes."
   },
   {
    "term": "Strong axis",
    "definition": "Axis about which the section has larger bending stiffness for the stated material."
   }
  ]
 },
 "axial-load": {
  "links": [
   "math:linear-systems",
   "math:definite-integration",
   "phys:mechanical-energy"
  ],
  "mechanism": "An axial load acts along a member's reference axis. For a straight uniform bar under centric force, average normal stress is force divided by cross-sectional area. Extension is strain integrated along the length; for uniform linear elastic stress, the result is proportional to length and inversely proportional to EA. A sign distinguishes extension from shortening.",
  "implication": "Joined members must satisfy equilibrium and compatibility. In series the same axial force passes through each member unless an intermediate load is applied, while their extensions add. In parallel joined to rigid end plates the members have a common displacement and share force according to stiffness. This explains why adding a second load path does not necessarily divide force equally. Eccentric force, variable sections and buckling require separate consideration.",
  "visual": "Compare load, axial displacement and the series-bar extension. Identify which quantity is shared and which quantities add in the model.",
  "terms": [
   {
    "term": "Axial force",
    "definition": "Internal force directed along a member axis."
   },
   {
    "term": "Centric loading",
    "definition": "Force whose line of action passes through the relevant centroidal axis."
   },
   {
    "term": "Axial rigidity",
    "definition": "Product EA controlling direct extension."
   },
   {
    "term": "Compatibility",
    "definition": "Requirement that connected deformations fit together geometrically."
   },
   {
    "term": "Load path",
    "definition": "Sequence of components transmitting forces to supports."
   }
  ]
 },
 "stress-invariants": {
  "links": [
   "math:tensor-components",
   "math:tensor-transform",
   "math:eigenvalues",
   "phys:fluid-statics"
  ],
  "mechanism": "The three-dimensional stress tensor separates into an isotropic mean normal stress and a deviatoric part. The isotropic part acts equally on every plane normal and contributes no shear traction. The deviator describes departures from that equal stress; it can distort shape. This decomposition is physically useful because some ductile yielding models depend mainly on distortional stress rather than pressure.",
  "implication": "Adding the same normal tension to all three principal stresses changes their mean but not their differences. Von Mises equivalent stress therefore remains unchanged in an ideal pressure-insensitive model. The real material may behave differently under large hydrostatic compression or tension, especially porous materials and pressure-sensitive failure. Invariants are quantities independent of an orthonormal coordinate rotation, not quantities independent of loading.",
  "visual": "Compare the displayed hydrostatic and deviatoric parts; change the equal normal contribution and observe what does and does not change in the equivalent stress.",
  "terms": [
   {
    "term": "Hydrostatic stress",
    "definition": "Equal normal stress in every direction of a three-dimensional state."
   },
   {
    "term": "Mean normal stress",
    "definition": "One third of the trace of the stress tensor."
   },
   {
    "term": "Deviatoric stress",
    "definition": "Stress tensor after subtracting its isotropic mean part."
   },
   {
    "term": "Invariant",
    "definition": "Scalar property unchanged under the specified coordinate transformation."
   },
   {
    "term": "Distortional response",
    "definition": "Change of shape rather than pure volume change."
   }
  ]
 },
 "elastic-constants": {
  "links": [
   "math:matrix-operations",
   "math:tensor-components",
   "math:linear-systems",
   "phys:mechanical-energy"
  ],
  "mechanism": "A constitutive law maps strain components to stress components for a stated material model. In three-dimensional isotropic linear elasticity, two independent elastic constants suffice because response does not depend on direction. Applying axial strain with lateral strains fixed differs from applying axial stress with lateral faces free; the constitutive law supplies the corresponding coupled stresses.",
  "implication": "A matrix representation often stores three normal and three shear components in a six-entry vector. The off-diagonal terms can produce lateral stresses from an imposed normal strain. Be explicit whether the shear entries are engineering shear strain or tensor shear strain; the stiffness coefficients depend on that convention. A nearly incompressible material has a high bulk stiffness relative to shear stiffness and may require an appropriate numerical formulation rather than an arbitrary Poisson ratio.",
  "visual": "Follow the component mapping: input a normal strain pattern, inspect the predicted normal and shear stress components, and distinguish free lateral strain from lateral constraint.",
  "terms": [
   {
    "term": "Constitutive matrix",
    "definition": "Matrix mapping strain representation to stress representation for a material law."
   },
   {
    "term": "Isotropy",
    "definition": "Material properties invariant under rotation of material axes."
   },
   {
    "term": "Compliance matrix",
    "definition": "Inverse elastic stiffness mapping stress to strain where defined."
   },
   {
    "term": "Engineering shear strain",
    "definition": "Small angular distortion equal to twice the tensor shear component."
   },
   {
    "term": "Near incompressibility",
    "definition": "Very small elastic volume change under typical loading."
   }
  ]
 },
 "plane-states": {
  "links": [
   "math:tensor-components",
   "math:linear-systems",
   "math:curvilinear-calculus",
   "phys:mechanical-energy"
  ],
  "mechanism": "Plane stress assumes out-of-plane normal and shear stresses negligible, as can be reasonable for a thin traction-free sheet loaded in its plane. Its thickness can still change. Plane strain assumes out-of-plane strains negligible, as in a long uniform constrained region, so out-of-plane stress may develop. These are reductions of a three-dimensional constitutive law, not interchangeable mesh settings.",
  "implication": "Axisymmetry is another reduction: the geometry, material, loading and response must be independent of angle about the axis. Circumferential strain and stress can still be present, for example when a cylindrical wall expands radially. Selecting the wrong simplification changes mechanical constraint and predicted stress even if the computational mesh converges. Compare the actual structure and its expected deformation before choosing the model.",
  "visual": "Compare the diagrams of thin free surfaces and constrained long regions; inspect the out-of-plane quantity that is set to zero versus the one that remains possible.",
  "terms": [
   {
    "term": "Out-of-plane direction",
    "definition": "Direction perpendicular to the chosen two-dimensional plane."
   },
   {
    "term": "Plane strain",
    "definition": "Approximation in which out-of-plane strain components vanish."
   },
   {
    "term": "Axisymmetry",
    "definition": "Invariance of the modeled fields under rotation about an axis."
   },
   {
    "term": "Hoop strain",
    "definition": "Circumferential relative deformation around an axis."
   },
   {
    "term": "Model idealisation",
    "definition": "Deliberate simplification of physical geometry or behaviour."
   }
  ]
 },
 "strain-energy": {
  "links": [
   "math:definite-integration",
   "math:variational-principle",
   "math:partial-total",
   "phys:mechanical-energy",
   "phys:lagrangian-mechanics"
  ],
  "mechanism": "When a spring is gradually loaded, the external force performs work as the spring extends. Under quasistatic elastic loading without losses that work becomes stored strain energy. For linear response the force increases from zero to its final value, so the area under force–displacement is one half of final force times displacement. Energy depends on the loading constraint: at fixed force a softer spring extends more, whereas at fixed displacement a stiffer spring stores more.",
  "implication": "Virtual work compares internal and external work under an imagined infinitesimal admissible displacement, not an actual extra movement of the component. It provides an equilibrium statement convenient for finite elements because each trial displacement is built from shape functions. Energy methods can predict a displacement or equilibrium condition, but stability and applicability require the stated material and load assumptions.",
  "visual": "Read the area beneath the force–displacement curve when stiffness or motion changes. Compare fixed-load and fixed-displacement interpretations rather than comparing final heights alone.",
  "terms": [
   {
    "term": "Strain energy",
    "definition": "Recoverable energy stored in elastic deformation."
   },
   {
    "term": "Quasistatic loading",
    "definition": "Loading slow enough that inertia is negligible in the model."
   },
   {
    "term": "Virtual displacement",
    "definition": "Imagined infinitesimal displacement consistent with kinematic constraints."
   },
   {
    "term": "Virtual work",
    "definition": "Work of forces through a virtual displacement."
   },
   {
    "term": "Admissible field",
    "definition": "Trial displacement that satisfies essential kinematic conditions."
   }
  ]
 },
 "stability-buckling": {
  "links": [
   "math:eigenvalues",
   "math:spectral-decomposition",
   "math:ode-second-order",
   "phys:mechanical-energy"
  ],
  "mechanism": "A compressed slender member may remain nearly straight at low load. Beyond an ideal critical load, a slightly deflected shape can become an alternative equilibrium because compressive force acting through sideways displacement adds destabilising moment. This is a geometric loss of stiffness, distinct from material yielding. The buckling eigenmode gives a possible infinitesimal deformation pattern, not its final amplitude.",
  "implication": "For a simple ideal column, doubling effective length quarters the Euler critical load. Effective length describes the influence of end restraint rather than just physical span. Real members have imperfections, nonlinear material response and load eccentricity, so ideal eigenvalue buckling is an introductory stability indicator, not sufficient strength evidence. Compare with physical restraint and other failure modes rather than treating one eigenvalue as a permissible load.",
  "visual": "Vary the ideal effective length and compare the load trend; the displayed shape is normalised and does not predict actual post-buckling deflection.",
  "terms": [
   {
    "term": "Stability",
    "definition": "Tendency of a small disturbance to remain bounded or return towards an equilibrium."
   },
   {
    "term": "Geometric stiffness",
    "definition": "Stiffness contribution associated with existing force and changing geometry."
   },
   {
    "term": "Critical load",
    "definition": "Model load at onset of a specified instability."
   },
   {
    "term": "Effective length",
    "definition": "Equivalent ideal column length accounting for end restraint."
   },
   {
    "term": "Imperfection",
    "definition": "Deviation from nominal geometry or loading symmetry."
   }
  ]
 },
 "materials-properties": {
  "links": [
   "math:algebra",
   "math:probability-bayes",
   "phys:condensed-matter",
   "phys:mechanical-energy"
  ],
  "mechanism": "Material selection involves different properties, each answering a different question. Density determines mass for a given volume. Stiffness controls elastic deformation; strength describes a stress associated with yielding or failure under specified conditions; toughness relates to resistance to fracture or energy absorption depending on the test. A property is not automatically transferable between temperatures, loading rates, or material orientations.",
  "implication": "For a weight-constrained tension member, specific stiffness E/ρ or specific strength can be useful comparison metrics. For bending, changing cross-section also changes the structural efficiency; a metric suitable for an axial bar may not rank materials correctly for a beam. Manufacturing, joining, environmental exposure and inspection capability constrain the choice. Start with the functional requirement and geometry, then compare appropriate material evidence rather than picking the highest value in a property table.",
  "visual": "Compare stiffness, strength and density independently, then form a performance metric appropriate to the illustrated loading requirement.",
  "terms": [
   {
    "term": "Specific stiffness",
    "definition": "Elastic modulus divided by density."
   },
   {
    "term": "Specific strength",
    "definition": "Specified strength divided by density."
   },
   {
    "term": "Material allowables",
    "definition": "Property values established for a defined engineering application by appropriate evidence and authority."
   },
   {
    "term": "Toughness",
    "definition": "Resistance to fracture or energy absorption, depending on the defined test."
   },
   {
    "term": "Performance index",
    "definition": "Combination of properties relevant to an assumed design objective and constraint."
   }
  ]
 },
 "microstructure": {
  "links": [
   "math:functions",
   "math:numerical-errors",
   "phys:condensed-matter",
   "phys:atomic-structure"
  ],
  "mechanism": "A crystalline metal is made of grains, each with a crystal orientation. Dislocations are line defects that allow atomic planes to slip without breaking every bond simultaneously. Grain boundaries and other obstacles can impede slip, requiring more stress to produce permanent deformation. This gives a microstructural explanation for changes in macroscopic yield behaviour.",
  "implication": "Thermomechanical processing can refine grain size, alter dislocation density or create strengthening precipitates. These changes can increase strength but may affect ductility, high-temperature stability or toughness. The Hall–Petch relation is an empirical trend within applicable grain-size and material ranges, not a universal rule at every size. Compare microstructure and mechanical test evidence for the actual processing condition rather than assuming nominal alloy composition defines all properties.",
  "visual": "Observe the normalised strength trend as grain size decreases. The graph illustrates the fit, not a prediction extending outside its applicable range.",
  "terms": [
   {
    "term": "Grain",
    "definition": "Region of material with a common crystal orientation."
   },
   {
    "term": "Grain boundary",
    "definition": "Interface between neighbouring grains of different orientation."
   },
   {
    "term": "Dislocation",
    "definition": "Line defect in a crystal associated with slip."
   },
   {
    "term": "Precipitate",
    "definition": "Distinct small phase formed within a material."
   },
   {
    "term": "Ductility",
    "definition": "Ability to undergo plastic deformation before fracture under specified conditions."
   }
  ]
 },
 "stress-strain-curve": {
  "links": [
   "math:derivatives",
   "math:definite-integration",
   "phys:mechanical-energy",
   "phys:condensed-matter"
  ],
  "mechanism": "A tensile test records force and extension while loading a specimen. Dividing force by original area and extension by original gauge length produces engineering stress and strain. True stress uses current area; true logarithmic strain accumulates incremental changes in current length. These descriptions differ substantially once deformation becomes large; they must not be mixed without an appropriate transformation and assumptions.",
  "implication": "The initial straight part of a tensile curve estimates elastic modulus. Yield marks onset of significant permanent deformation by the chosen definition; ultimate engineering tensile strength is the maximum engineering stress, not necessarily the true local fracture stress. After necking the area becomes nonuniform, so simple conversion assuming uniform volume-conserving deformation loses validity. A finite element plasticity input usually requires the specific stress and plastic-strain convention expected by the solver, backed by representative material tests.",
  "visual": "Compare the elastic, plastic and necking regions of the illustrative curve. Observe that slope, maximum value and area refer to different material characteristics.",
  "terms": [
   {
    "term": "Gauge length",
    "definition": "Initial measurement span used to determine strain in a test."
   },
   {
    "term": "Engineering stress",
    "definition": "Force divided by original cross-sectional area."
   },
   {
    "term": "True stress",
    "definition": "Force divided by current load-bearing area under the relevant uniaxial interpretation."
   },
   {
    "term": "Logarithmic strain",
    "definition": "Natural logarithm of stretch ratio in uniaxial deformation."
   },
   {
    "term": "Necking",
    "definition": "Localised reduction of cross-section during tensile deformation."
   }
  ]
 },
 "plasticity": {
  "links": [
   "math:tensor-components",
   "math:derivatives",
   "math:linear-approximation",
   "phys:condensed-matter",
   "phys:mechanical-energy"
  ],
  "mechanism": "Total strain can include a recoverable elastic part and a permanent plastic part in a small-strain model. Beyond yield the response depends on prior deformation, so unloading follows a different path than continued loading. Hardening describes the evolution of resistance to further plastic flow; it is not the same as the initial elastic modulus. Plastic flow in metals often occurs with approximately unchanged volume under suitable conditions.",
  "implication": "A locally yielded region can redistribute stress to neighbouring regions. That redistribution may be important, but it does not automatically imply a structure remains acceptable. Cyclic loading can cause accumulated plastic strain or changed yield behaviour that a simple monotonic bilinear curve misses. Numerical plasticity updates internal state variables incrementally and checks the yield condition and equilibrium; material calibration and model assumptions matter as much as mesh size.",
  "visual": "Compare the loading and unloading lines. Where the unloaded line meets zero stress, the remaining strain illustrates permanent deformation.",
  "terms": [
   {
    "term": "Plastic strain",
    "definition": "Permanent deformation measure remaining after elastic unloading."
   },
   {
    "term": "Yield surface",
    "definition": "Boundary of the elastic region in stress space for a plasticity model."
   },
   {
    "term": "Hardening",
    "definition": "Evolution of yield resistance with plastic deformation."
   },
   {
    "term": "Tangent modulus",
    "definition": "Local slope of the material stress–strain curve."
   },
   {
    "term": "Load history",
    "definition": "Sequence of previous imposed loads or deformations affecting current state."
   }
  ]
 },
 "phase-diagrams": {
  "links": [
   "math:linear-systems",
   "math:area-between-curves",
   "phys:thermodynamic-laws",
   "phys:condensed-matter"
  ],
  "mechanism": "A phase is a region of material with a distinct physical or chemical state, such as a solid solution or liquid. A binary equilibrium phase diagram shows which phases minimise the appropriate thermodynamic potential at a given temperature and composition under its assumptions. In a two-phase region the tie line identifies the equilibrium composition of each phase; overall composition is their weighted average.",
  "implication": "The lever rule therefore follows conservation of composition, not directly the distance a specimen has travelled during processing. Heating and cooling paths can cross phase boundaries and change equilibrium fractions. Actual transformations also depend on diffusion and kinetics; rapid cooling can retain metastable states not represented by equilibrium fractions alone. Use the diagram to establish possible equilibrium states and then consider the time-dependent processing history.",
  "visual": "Move along a tie line and compare the distances to the two endpoints; the fraction of a phase is associated with the opposite segment.",
  "terms": [
   {
    "term": "Phase",
    "definition": "Region with a distinct thermodynamic state and composition."
   },
   {
    "term": "Solid solution",
    "definition": "Solid phase in which another species is incorporated into the crystal structure."
   },
   {
    "term": "Tie line",
    "definition": "Line joining equilibrium phase compositions at fixed temperature."
   },
   {
    "term": "Lever rule",
    "definition": "Material balance relating overall composition to phase fractions."
   },
   {
    "term": "Metastable state",
    "definition": "State persisting despite a lower-energy equilibrium being possible."
   }
  ]
 },
 "diffusion": {
  "links": [
   "math:vector-fields",
   "math:pde-classification",
   "math:pde-separation",
   "phys:heat-transport",
   "phys:statistical-mechanics"
  ],
  "mechanism": "Atoms in a solid move through thermally activated mechanisms; the net flux in a concentration gradient gives diffusion. In a simple isotropic Fickian model particles move on average from higher towards lower concentration. The diffusion coefficient sets the rate scale and has dimensions of area per time. Individual atomic trajectories are random, but their aggregate distribution can follow a predictable field equation.",
  "implication": "Diffusion depth scales approximately with the square root of time for a fixed coefficient in a simple geometry, so doubling penetration generally requires much more than doubling duration. Temperature can change diffusivity strongly through an Arrhenius-like dependence. Surface conditions, species, microstructure and variable diffusivity affect the prediction. This matters when interpreting case-treatment, oxidation or concentration profiles; a heat-transfer analogy helps but the physical transported quantity is different.",
  "visual": "Compare diffusion-distance curves with time and note their square-root character. Use the linked heat diffusion model to see a field smooth through space.",
  "terms": [
   {
    "term": "Concentration field",
    "definition": "Amount or fraction of a species as a function of position."
   },
   {
    "term": "Diffusion flux",
    "definition": "Net transfer rate of a species per unit area."
   },
   {
    "term": "Diffusivity",
    "definition": "Coefficient connecting flux to a concentration gradient in a Fickian model."
   },
   {
    "term": "Activation energy",
    "definition": "Energy scale controlling the temperature dependence of a thermally activated process."
   },
   {
    "term": "Diffusion length",
    "definition": "Characteristic distance over which a profile changes over a stated time."
   }
  ]
 },
 "material-classes": {
  "links": [
   "math:linear-systems",
   "math:tensor-components",
   "phys:condensed-matter",
   "phys:mechanical-energy"
  ],
  "mechanism": "Material classes differ because their bonding, microstructure and deformation mechanisms differ. Metals can often plastically deform by dislocation motion; ceramics often have limited room-temperature plasticity and are sensitive to flaws; polymers may depend strongly on time and temperature. A composite combines constituents arranged so that their roles complement one another. In fibre composites the matrix transfers load between fibres, while fibres often carry substantial axial load.",
  "implication": "A simple aligned two-constituent longitudinal rule of mixtures assumes compatible strain in the constituents and ideal bonding. The load fraction follows their stiffness and area fractions; equal strain does not mean equal constituent stress. Transverse loading, interfaces, lay-up directions and damage can require different models. To compare materials, match the loading, geometry, environment and manufacturing process to relevant evidence rather than generalising from one property.",
  "visual": "Vary constituent fraction and compare the ideal longitudinal modulus trend. Distinguish the composite's material matrix from a mathematical matrix.",
  "terms": [
   {
    "term": "Constituent",
    "definition": "Individual material forming part of a composite."
   },
   {
    "term": "Matrix material",
    "definition": "Continuous phase surrounding reinforcement in a composite."
   },
   {
    "term": "Reinforcement",
    "definition": "Constituent intended to contribute useful strength or stiffness."
   },
   {
    "term": "Volume fraction",
    "definition": "Volume of a constituent divided by total composite volume."
   },
   {
    "term": "Iso-strain idealisation",
    "definition": "Model in which constituents undergo the same prescribed strain in a direction."
   }
  ]
 },
 "anisotropy": {
  "links": [
   "math:tensor-transform",
   "math:matrix-operations",
   "math:linear-systems",
   "phys:condensed-matter"
  ],
  "mechanism": "Anisotropy means properties depend on material direction. A unidirectional composite, for example, may resist extension strongly along fibres but differently across them. Orthotropy is a particular symmetry with three mutually perpendicular material directions. These axes need not coincide with global coordinates or mesh edges. A stress–strain law expressed in one set of material axes cannot be applied unchanged after rotating the material relative to loads.",
  "implication": "A component loaded off-axis can develop coupled normal and shear deformation. To predict that response, define the material's directional elastic constants, orientation and appropriate transformations. Reciprocity relationships ensure consistency of a linear elastic compliance under its assumptions; arbitrary independent Poisson ratios may violate energy symmetry. Experiments in only one direction do not establish the full constitutive response.",
  "visual": "Compare stiffness along the labelled material directions and then relate a rotated load to those axes; the principal material directions and geometric axes are separate concepts.",
  "terms": [
   {
    "term": "Anisotropy",
    "definition": "Dependence of material response on direction."
   },
   {
    "term": "Orthotropy",
    "definition": "Material symmetry with three orthogonal symmetry directions."
   },
   {
    "term": "Material axes",
    "definition": "Directions used to define directional properties of a material."
   },
   {
    "term": "Off-axis loading",
    "definition": "Loading not aligned with the specified material directions."
   },
   {
    "term": "Reciprocity",
    "definition": "Symmetry relationship between elastic coupled responses under appropriate assumptions."
   }
  ]
 },
 "corrosion": {
  "links": [
   "math:derivatives",
   "math:uncertainty-calculus",
   "phys:electrostatics",
   "phys:condensed-matter",
   "phys:thermodynamic-laws"
  ],
  "mechanism": "Corrosion is material degradation associated with chemical or electrochemical interaction with its environment. In many metallic aqueous systems oxidation releases electrons at anodic regions while reduction consumes them at cathodic regions; ionic transport in the electrolyte completes the interaction. The rate depends on environment, surface condition, temperature and materials. Oxidation at elevated temperature may form a protective or non-protective scale.",
  "implication": "A measured average mass loss can be converted into an equivalent uniform thickness loss under stated density and area assumptions. Pitting is different: local penetration may be far greater than an average value suggests, and local stress concentrations can result. Do not equate an average laboratory loss with a component service limit. Mechanism identification, location-specific evidence, material condition and applicable inspection criteria matter when evaluating environmental degradation.",
  "visual": "Compare the uniform section-loss representation with the original geometry. A local pit could produce a very different remaining section from the same average loss.",
  "terms": [
   {
    "term": "Oxidation",
    "definition": "Chemical process involving loss of electrons by a species."
   },
   {
    "term": "Anode",
    "definition": "Region at which oxidation occurs in an electrochemical system."
   },
   {
    "term": "Cathode",
    "definition": "Region at which reduction occurs."
   },
   {
    "term": "Electrolyte",
    "definition": "Medium allowing ionic charge transport."
   },
   {
    "term": "Pitting",
    "definition": "Localised corrosion producing concentrated cavities."
   }
  ]
 },
 "yield": {
  "links": [
   "math:tensor-components",
   "math:tensor-transform",
   "math:eigenvalues",
   "phys:mechanical-energy",
   "phys:condensed-matter"
  ],
  "mechanism": "Yielding means a material begins significant irreversible deformation under the specified loading, not that it has necessarily fractured. Multiaxial stress has several components, so comparing only one normal stress with a uniaxial yield value can omit other distortional effects. An equivalent stress is a scalar constructed from the stress state so it can be compared with the relevant uniaxial yield strength for a chosen model.",
  "implication": "Von Mises and Tresca are different idealisations of pressure-insensitive ductile yielding. In pure shear there may be no applied normal stress in the chosen coordinates, yet principal stresses include opposing tension and compression and the equivalent stress is nonzero. Equivalent stress is not a real stress acting along a uniquely specified direction. The chosen yield criterion is not a universal model of brittle fracture, fatigue or other failure mechanisms.",
  "visual": "Change the stress components in the yield laboratory and compare both equivalent measures with principal stresses; see why changing the coordinate description cannot change the criterion.",
  "terms": [
   {
    "term": "Yielding",
    "definition": "Onset of irreversible deformation under a defined material criterion."
   },
   {
    "term": "Equivalent stress",
    "definition": "Scalar stress measure used for a particular comparison with a material limit."
   },
   {
    "term": "Multiaxial stress",
    "definition": "Stress state involving stresses acting in multiple directions."
   },
   {
    "term": "Pure shear",
    "definition": "Stress state containing shear without normal components in the chosen axes."
   },
   {
    "term": "Pressure-insensitive model",
    "definition": "Material idealisation in which equal mean stress does not affect the yield criterion."
   }
  ]
 },
 "fatigue": {
  "links": [
   "math:random-variables",
   "math:fourier-series",
   "phys:oscillators",
   "phys:condensed-matter"
  ],
  "mechanism": "Fatigue concerns progressive damage under repeated loading. A stress cycle has maximum and minimum values, the difference between them defines range, and half the range gives amplitude. Mean stress shifts the cycle's centre. Even if each individual loading produces no obvious bulk yielding, microscopic changes can accumulate and a crack may initiate and grow. The cycle history and local stress, not just the largest nominal load, are relevant.",
  "implication": "Stress-life curves associate amplitude with cycles to a specified test outcome under defined conditions. A simple linear cumulative damage sum combines fractions of those test lives at different ranges, assuming a particular accumulation model. It is not a count of physical cracks or a guarantee of safe life. Surface condition, geometry, environment, material and sequence may change observed behaviour. Use relevant test evidence and the approved analysis basis for actual life decisions.",
  "visual": "Inspect maximum, minimum, mean and amplitude in the fatigue lab. Compare cycles with the same peak but different amplitude and mean.",
  "terms": [
   {
    "term": "Stress amplitude",
    "definition": "Half of the cyclic stress range."
   },
   {
    "term": "Mean stress",
    "definition": "Average of the maximum and minimum stress of an ideal cycle."
   },
   {
    "term": "Stress range",
    "definition": "Difference between maximum and minimum stress."
   },
   {
    "term": "Cycle history",
    "definition": "Record of repeating loads, including amplitudes, mean levels and order."
   },
   {
    "term": "Damage index",
    "definition": "Model-based scalar of accumulated fatigue consumption."
   }
  ]
 },
 "fracture": {
  "links": [
   "math:derivatives",
   "math:complex-functions",
   "math:tensor-components",
   "phys:mechanical-energy",
   "phys:condensed-matter"
  ],
  "mechanism": "A crack differs fundamentally from a smooth section loss because its tip changes the local stress field. Linear elastic fracture mechanics describes the intensity of the near-tip field through stress intensity factor K. The factor depends on nominal stress, crack size and a geometry correction; it has units stress times square root of length, not stress alone. Mode I means opening across the crack faces, whereas sliding and tearing are separate ideal modes.",
  "implication": "Energy release rate describes the change in mechanical energy available per newly created crack area. Fracture toughness measures resistance to extension under a specified test and constraint. A crack may grow under cyclic changes in K, while instability and elastic-plastic behaviour require additional conditions. An ideal formula for a coupon cannot establish a permissible flaw size in a real part without appropriate geometry, material, loading and applicable assessment evidence.",
  "visual": "Compare crack length and the near-tip field sketch. Notice the tip location and direction of applied traction; the field intensity is not a uniform stress over the whole section.",
  "terms": [
   {
    "term": "Crack tip",
    "definition": "End of a crack where fields vary strongly in its vicinity."
   },
   {
    "term": "Stress intensity factor",
    "definition": "Amplitude of a linear-elastic crack-tip stress field for a specified fracture mode."
   },
   {
    "term": "Mode I",
    "definition": "Opening mode of crack loading."
   },
   {
    "term": "Geometry factor",
    "definition": "Dimensionless correction representing specified crack and specimen geometry."
   },
   {
    "term": "Energy release rate",
    "definition": "Mechanical energy available per increment of crack area."
   }
  ]
 },
 "creep": {
  "links": [
   "math:ode-first-order",
   "math:exponentials",
   "math:derivatives",
   "phys:statistical-mechanics",
   "phys:condensed-matter"
  ],
  "mechanism": "Creep is time-dependent deformation under sustained stress, often important at elevated homologous temperature. A material that initially responds elastically can continue deforming while stress is held constant. Primary creep typically has a changing rate, a secondary regime may have an approximately steady rate, and tertiary creep may accelerate as damage or geometry changes occur. A steady-state power-law model describes only a selected part of that behaviour.",
  "implication": "Temperature and stress can strongly influence the rate. A higher stress can produce more than a proportional rate change when the stress exponent exceeds one. A component held at fixed displacement may instead relax stress as creep strain increases. Service history, temperature, material condition and mechanism must be considered; extrapolating a simple isothermal steady-rate fit cannot establish actual component life.",
  "visual": "Follow the slope of strain versus time in each conceptual regime; slope represents rate, while total accumulated strain is the vertical coordinate.",
  "terms": [
   {
    "term": "Creep strain",
    "definition": "Time-dependent inelastic strain under sustained loading."
   },
   {
    "term": "Creep rate",
    "definition": "Time derivative of creep strain."
   },
   {
    "term": "Homologous temperature",
    "definition": "Absolute temperature divided by the material's melting temperature in the same absolute units."
   },
   {
    "term": "Stress relaxation",
    "definition": "Decrease in stress with time under maintained total strain or constraint."
   },
   {
    "term": "Steady-state creep",
    "definition": "Regime with approximately constant strain rate under stated conditions."
   }
  ]
 },
 "stress-concentration": {
  "links": [
   "math:derivatives",
   "math:multiple-integrals",
   "math:tensor-components",
   "phys:mechanical-energy"
  ],
  "mechanism": "A hole, notch or sharp change in section interrupts an otherwise smooth load path. Forces must pass around the discontinuity, so the local stress differs from nominal stress defined away from it. The elastic stress concentration factor divides a specified local peak by a defined nominal stress. It depends on geometry, load direction and the chosen reference, not solely on material strength.",
  "implication": "For a circular hole in an infinite elastic plate in uniaxial tension, the ideal local circumferential stress can reach three times the remote nominal stress. A finite plate, nearby hole or different constraint does not necessarily have that same factor. A re-entrant mathematical corner can produce a singular ideal field rather than a finite concentration. Resolve geometry and mesh appropriately, and use the stress measure and fatigue model suited to the engineering question.",
  "visual": "Locate the high-stress locations around the hole relative to the applied load. Compare remote nominal stress with local boundary stress rather than reading a colour scale alone.",
  "terms": [
   {
    "term": "Notch",
    "definition": "Local geometric interruption changing the stress distribution."
   },
   {
    "term": "Nominal stress",
    "definition": "Stress based on a stated simplified or reference section."
   },
   {
    "term": "Local stress",
    "definition": "Stress at a specified point or region."
   },
   {
    "term": "Elastic stress concentration factor",
    "definition": "Ratio of specified local elastic stress to defined nominal stress."
   },
   {
    "term": "Stress singularity",
    "definition": "Ideal mathematical field whose stress is unbounded towards a location."
   }
  ]
 },
 "failure-modes": {
  "links": [
   "math:probability-bayes",
   "math:statistical-inference",
   "phys:condensed-matter",
   "phys:experimental-physics"
  ],
  "mechanism": "A failure mode describes how a component loses a required function; a failure mechanism describes the underlying process, such as plastic instability, fatigue crack growth or corrosion. A visible crack is an observation, not by itself a complete explanation of cause. Distinct mechanisms can coexist: a local corrosion pit may initiate a fatigue crack, followed by final overload of the remaining ligament.",
  "implication": "A defensible investigation distinguishes observations, candidate mechanisms and evidence needed to discriminate between them. Preserve relevant records and use appropriate examination under authorised procedures. Compare load history, environmental exposure, fracture features, geometry and material state, while allowing alternate hypotheses. The absence of one expected feature does not automatically prove another mechanism. An educational mechanism diagram is a prompt for reasoning, not a basis for a safety decision on a specific part.",
  "visual": "Compare the characteristic patterns in the diagram and ask which observations would support or contradict each mechanism; avoid equating a schematic with an actual diagnosis.",
  "terms": [
   {
    "term": "Failure mode",
    "definition": "Way in which required function is lost."
   },
   {
    "term": "Failure mechanism",
    "definition": "Physical or chemical process producing the loss."
   },
   {
    "term": "Root cause",
    "definition": "Underlying condition or causal chain whose correction addresses recurrence."
   },
   {
    "term": "Ligament",
    "definition": "Remaining load-bearing material between defects or boundaries."
   },
   {
    "term": "Hypothesis",
    "definition": "Proposed explanation requiring evidence to test."
   }
  ]
 },
 "stress-life": {
  "links": [
   "math:exponentials",
   "math:transcendental-derivatives",
   "math:statistical-inference",
   "phys:condensed-matter"
  ],
  "mechanism": "An S–N curve relates a defined cyclic stress measure S to number of cycles N to a specified fatigue test outcome. Cycles span orders of magnitude, so logarithmic axes help reveal relationships. A point on such a curve is a result under defined specimen, stress ratio, environment and test conditions; scatter is physically meaningful rather than merely inconvenient measurement noise.",
  "implication": "Interpolating within representative data estimates a life for the same assumptions, but extrapolating far beyond the observations can produce enormous differences. Some alloys and test conditions show an apparent plateau, while others do not. Distinguish cycles to initiation, detectable cracking or final fracture, depending on how data were collected. Local stress, geometric effects, statistical confidence and the approved engineering method govern whether the data apply to a component.",
  "visual": "Explore logarithmic cycle spacing in the S–N lab and compare how a small change in stress may change predicted cycles dramatically; inspect the range of the illustrated fit.",
  "terms": [
   {
    "term": "S–N curve",
    "definition": "Relation between a cyclic stress measure and cycles to a defined fatigue outcome."
   },
   {
    "term": "Logarithmic axis",
    "definition": "Axis whose equal intervals represent equal ratios."
   },
   {
    "term": "Runout",
    "definition": "Test stopped without the defined failure outcome at the stopping cycle count."
   },
   {
    "term": "Interpolation",
    "definition": "Estimation inside the range of observed data."
   },
   {
    "term": "Fatigue scatter",
    "definition": "Variation in life or strength among comparable fatigue tests."
   }
  ]
 },
 "strain-life": {
  "links": [
   "math:exponentials",
   "math:derivatives",
   "math:tensor-components",
   "phys:condensed-matter",
   "phys:mechanical-energy"
  ],
  "mechanism": "In cyclic loading with appreciable plastic deformation, stress amplitude alone may not represent the deformation experienced each cycle. Strain-life methods use total strain amplitude with recoverable elastic and inelastic plastic contributions. The elastic contribution relates to stress through modulus under the appropriate uniaxial idealisation, while the plastic contribution depends on the cyclic material response.",
  "implication": "A strain-controlled thermal cycle can impose repeatable total deformation even while stress evolves during cyclic plasticity. The hysteresis loop describes different loading and unloading paths; its enclosed stress–strain area represents energy dissipated per unit volume in a cycle under appropriate assumptions. Strain-life parameters are calibrated from suitable cyclic tests, and local strain histories and mean effects require care. A simple teaching fit does not qualify a fatigue prediction for service use.",
  "visual": "Compare elastic and plastic strain contributions as total amplitude changes; understand which contribution dominates the illustrated life regime.",
  "terms": [
   {
    "term": "Total strain amplitude",
    "definition": "Half the cyclic range of total strain."
   },
   {
    "term": "Plastic strain amplitude",
    "definition": "Half the cyclic range of plastic strain in the stated model."
   },
   {
    "term": "Cyclic material response",
    "definition": "Material behaviour under repeated loading and deformation."
   },
   {
    "term": "Hysteresis loop",
    "definition": "Closed or nearly closed loading–unloading path in stress–strain coordinates."
   },
   {
    "term": "Low-cycle fatigue",
    "definition": "Fatigue regime commonly involving substantial cyclic plastic strain."
   }
  ]
 },
 "mean-stress": {
  "links": [
   "math:algebra",
   "math:waves",
   "math:random-variables",
   "phys:oscillators",
   "phys:condensed-matter"
  ],
  "mechanism": "Two stress histories can have equal amplitude yet entirely different maximum and minimum stresses. A fully reversed cycle alternates equal tension and compression around zero. A tensile mean raises the baseline, which can affect crack opening and fatigue behaviour. Stress ratio R is minimum divided by maximum when the denominator is nonzero; its sign and value describe the cycle but do not encode the whole load history.",
  "implication": "A mean-stress correction is an empirical model for translating between fatigue conditions, not a fundamental identity. Using a curve measured at one stress ratio under a different mean without justification may be misleading. Residual stresses can also change the local mean stress without changing applied nominal loads. Compare test conditions and distinguish local stress from an externally calculated average before selecting a correction model.",
  "visual": "Compare two waveforms of equal vertical range but different centres. The mean shifts the entire trace without necessarily changing amplitude.",
  "terms": [
   {
    "term": "Fully reversed cycle",
    "definition": "Ideal cycle with equal magnitude positive and negative extrema."
   },
   {
    "term": "Stress ratio",
    "definition": "Minimum cyclic stress divided by maximum cyclic stress."
   },
   {
    "term": "Tensile mean stress",
    "definition": "Positive average stress about which a cycle varies."
   },
   {
    "term": "Residual stress",
    "definition": "Stress present without the current external loading, for example after manufacturing."
   },
   {
    "term": "Mean-stress correction",
    "definition": "Model estimating fatigue response under a different mean stress."
   }
  ]
 },
 "fracture-toughness": {
  "links": [
   "math:variational-principle",
   "math:tensor-components",
   "math:derivatives",
   "phys:mechanical-energy",
   "phys:condensed-matter"
  ],
  "mechanism": "Fracture toughness quantifies resistance to crack extension under a defined test condition. In linear elastic fracture mechanics K describes the crack-tip field while G describes mechanical energy available per newly created area. The relation between them depends on elastic constants and plane-stress or plane-strain assumptions. Constraint affects deformation near the tip; a thin coupon and a thick constrained specimen need not show the same apparent resistance.",
  "implication": "When plastic deformation near the tip is large, assumptions behind a simple linear elastic K description can become inadequate. Elastic-plastic measures, such as J under its applicable conditions, address energy and deformation more generally but require representative tests and geometry. Toughness has a specific definition, units, specimen configuration and validity conditions. Do not equate notch impact energy, ultimate tensile strength and a qualified fracture toughness value.",
  "visual": "Compare the energy-release relation under plane stress and plane strain. The same K can correspond to different G due to the elastic constraint factor.",
  "terms": [
   {
    "term": "Fracture toughness",
    "definition": "Measured resistance to crack extension for a stated test and constraint."
   },
   {
    "term": "Plane-strain constraint",
    "definition": "Suppression of out-of-plane strain that affects crack-tip conditions."
   },
   {
    "term": "Energy-release rate",
    "definition": "Rate of available mechanical energy change per new crack area."
   },
   {
    "term": "J-integral",
    "definition": "Path-integral measure of crack driving force under specified assumptions."
   },
   {
    "term": "Plastic zone",
    "definition": "Region around a crack tip undergoing significant plastic deformation."
   }
  ]
 },
 "creep-fatigue": {
  "links": [
   "math:ode-first-order",
   "math:fourier-series",
   "math:derivatives",
   "phys:thermodynamic-laws",
   "phys:condensed-matter"
  ],
  "mechanism": "A thermal or mechanical cycle can contain dwell periods during which loading, strain or temperature is held nearly constant. During a hot dwell, creep or stress relaxation may proceed while cyclic damage is also developing over repeated excursions. These effects interact through evolving material state, so summing separate idealised life predictions is not universally valid.",
  "implication": "Consider a heated bar restrained against expansion. An initial compressive thermal stress can relax as creep strain accumulates during the dwell. Subsequent cooling can impose a different stress reversal, so the maximum elastic calculation alone misses the path-dependent response. An appropriate analysis records the temperature–time and load–time histories together and uses material behaviour calibrated for the relevant conditions. Educational relaxation equations illustrate mechanisms, not service-life assessment criteria.",
  "visual": "Identify loading ramps, dwell plateaux and unloading portions on the schematic. Compare time at temperature separately from cycle count.",
  "terms": [
   {
    "term": "Dwell time",
    "definition": "Duration of a held loading or temperature condition within a cycle."
   },
   {
    "term": "Thermal cycling",
    "definition": "Repeated variation of temperature with time."
   },
   {
    "term": "Creep–fatigue interaction",
    "definition": "Coupled effects of time-dependent deformation and cyclic damage."
   },
   {
    "term": "Stress relaxation",
    "definition": "Reduction of stress under maintained strain constraint."
   },
   {
    "term": "Path dependence",
    "definition": "Dependence of current response on preceding history."
   }
  ]
 },
 "probabilistic-integrity": {
  "links": [
   "math:random-variables",
   "math:probability-bayes",
   "math:statistical-inference",
   "phys:experimental-physics"
  ],
  "mechanism": "A deterministic margin compares one demand with one resistance. In reality both may vary or be uncertain. A limit-state function can be defined as resistance minus demand; the event of interest is crossing that boundary under defined assumptions. The probability of that event depends on distribution tails and dependence between variables, not just nominal means or a single factor of safety.",
  "implication": "Two hypothetical designs with equal nominal margin may have different risk if their demand variability or resistance evidence differs. Measurement uncertainty, model uncertainty and natural population variability require separate treatment. Sparse tail evidence makes small-probability estimates particularly sensitive to assumptions. A probabilistic calculation is a structured way to reason about uncertainty; it does not substitute for applicable requirements, validated models and independent engineering assessment.",
  "visual": "Compare overlap between demand and resistance distributions conceptually. Notice how shifting a mean and changing spread affect overlap differently.",
  "terms": [
   {
    "term": "Demand",
    "definition": "Load, stress or other required performance measure applied to a system."
   },
   {
    "term": "Resistance",
    "definition": "Capacity relative to a defined limit state."
   },
   {
    "term": "Limit-state function",
    "definition": "Function defining a boundary between specified satisfactory and unsatisfactory states."
   },
   {
    "term": "Distribution tail",
    "definition": "Low-probability region far from typical values."
   },
   {
    "term": "Dependence",
    "definition": "Statistical relationship between uncertain input quantities."
   }
  ]
 },
 "fea-workflow": {
  "links": [
   "math:matrix-operations",
   "math:linear-systems",
   "math:pde-classification",
   "phys:mechanical-energy",
   "phys:computational-physics"
  ],
  "mechanism": "Finite element analysis replaces a continuous physical field, such as displacement, with a finite collection of connected interpolation functions. The mesh contains elements joined at nodes. Each unknown displacement component specifies movement in a chosen direction at a node; the element formulation predicts how those nodal values create strain through its interior. Material laws convert strain to stress, and equilibrium connects these stresses to applied loads and support reactions.",
  "implication": "The model builder must define geometry, material, loads, contacts and constraints that represent the question of interest. For linear static analysis the solver assembles Ku=F and determines unknown coordinates; then it derives stresses and other quantities. Results are conditional on model assumptions. Select the location and measure of interest before solving, check global reactions, units and convergence, and compare with an independent analytical or experimental benchmark. A visually plausible contour is not evidence that the underlying assumptions are correct.",
  "visual": "Follow the workflow from physical object through mesh, constraints, solution and output. At each arrow ask what approximation or information is being introduced.",
  "terms": [
   {
    "term": "Field variable",
    "definition": "Quantity varying continuously across a modeled domain, such as displacement."
   },
   {
    "term": "Finite element",
    "definition": "Subregion on which a chosen interpolation represents the unknown field."
   },
   {
    "term": "Nodal degree of freedom",
    "definition": "Independent unknown assigned to a node or model coordinate."
   },
   {
    "term": "Assembly",
    "definition": "Combining element equations into a global coupled system."
   },
   {
    "term": "Model verification",
    "definition": "Evidence that numerical equations have been solved correctly."
   }
  ]
 },
 "spring-assembly": {
  "links": [
   "math:matrix-operations",
   "math:linear-systems",
   "phys:oscillators",
   "phys:mechanical-energy"
  ],
  "mechanism": "A two-node spring has one axial displacement coordinate at each end. Its extension is the difference of those coordinates. Pulling one end relative to the other creates equal and opposite restoring forces. This produces the four entries of its stiffness matrix: positive diagonal stiffness and negative coupling. When several elements share a node, they share the nodal displacement and their force contributions add in the global force equation for that node.",
  "implication": "Three collinear nodes joined by two springs in series provide a simple example of assembling stiffness. Without any fixed reference, translating all three nodes together gives zero extension and zero restoring force, so the global stiffness has a rigid translation mode. Fixing node 1 removes that unknown movement. A load at node 3 then creates extension in both springs. Reconstruct the support reaction and the element force continuity to check that the solution represents the physical system, not just matrix arithmetic.",
  "visual": "Vary the spring stiffness or end load in the spring laboratory and compare node movements, element extensions and the support reaction.",
  "terms": [
   {
    "term": "Connectivity",
    "definition": "Description of which nodes belong to each element."
   },
   {
    "term": "Element stiffness matrix",
    "definition": "Local relationship between element nodal displacement and force components."
   },
   {
    "term": "Global stiffness matrix",
    "definition": "Assembled stiffness relationship for all model coordinates."
   },
   {
    "term": "Rigid-body mode",
    "definition": "Movement without internal deformation or elastic restoring force."
   },
   {
    "term": "Reaction recovery",
    "definition": "Calculation of forces associated with constrained coordinates."
   }
  ]
 },
 "mesh": {
  "links": [
   "math:numerical-errors",
   "math:numerical-quadrature",
   "phys:computational-physics"
  ],
  "mechanism": "A mesh partitions the model into elements. The interpolation within each element restricts the shapes of the predicted field, especially where the true field changes rapidly. Smaller elements usually give a better opportunity to describe gradients, but the improvement depends on element order, quality, formulation and the solution's smoothness. Mesh refinement tests the numerical approximation for a particular model and quantity, not the physical truth of the model.",
  "implication": "Choose a measurement such as tip displacement or stress averaged over a defined region, then compare the same quantity and location across successively refined meshes with consistent loads and constraints. A relative difference only indicates how much the chosen quantity changed between solutions; it is not necessarily the exact error. Local extrema may require more refinement than a global displacement. A singular peak is not resolved by demanding successive peaks agree.",
  "visual": "Compare mesh-size and quantity trends in the convergence laboratory. Keep the physical sampling location fixed and distinguish coarse-to-fine change from error against a reference.",
  "terms": [
   {
    "term": "Mesh density",
    "definition": "Number and size of elements covering a model region."
   },
   {
    "term": "Element order",
    "definition": "Degree of field interpolation used by an element."
   },
   {
    "term": "Mesh refinement",
    "definition": "Change to increase numerical resolution."
   },
   {
    "term": "Quantity of interest",
    "definition": "Specified output whose accuracy matters to the analysis question."
   },
   {
    "term": "Discretisation error",
    "definition": "Error caused by the finite approximation of continuous equations."
   }
  ]
 },
 "verification": {
  "links": [
   "math:numerical-errors",
   "math:uncertainty-calculus",
   "math:statistical-inference",
   "phys:experimental-physics",
   "phys:computational-physics"
  ],
  "mechanism": "Verification asks whether the equations chosen for the model are solved accurately enough. Validation asks whether those equations and assumptions adequately represent observed physics for a defined use. An independent beam calculation can verify a simple structural model, whereas comparison with representative test measurements can contribute validation evidence. Neither is simply a check that a solver completed without error.",
  "implication": "A discrepancy between simulation and test combines numerical approximation, input uncertainty, measurement uncertainty and model-form limitations. Identify the comparison metric, units, physical location, loading and test conditions in advance. If the discrepancy exceeds the uncertainty or expected accuracy, investigate rather than changing inputs solely to improve agreement. A calibrated model should be assessed against independent evidence where possible. Keep a documented distinction between checks of numerics and checks of physical applicability.",
  "visual": "Compare the reference and calculated values with the displayed differences; ask whether the comparison is numerical or physical and whether uncertainties are comparable.",
  "terms": [
   {
    "term": "Verification",
    "definition": "Assessment of correct numerical solution of specified equations."
   },
   {
    "term": "Validation",
    "definition": "Assessment of a model against relevant physical evidence for an intended use."
   },
   {
    "term": "Benchmark",
    "definition": "Defined reference problem used for comparison."
   },
   {
    "term": "Calibration",
    "definition": "Estimation or adjustment of model parameters using observations."
   },
   {
    "term": "Discrepancy",
    "definition": "Difference between comparable model and reference quantities."
   }
  ]
 },
 "fea-cantilever": {
  "links": [
   "math:derivatives",
   "math:antiderivatives",
   "math:numerical-errors",
   "phys:rotation",
   "phys:mechanical-energy"
  ],
  "mechanism": "A uniform slender cantilever provides a useful benchmark because its ideal force balance and elastic deflection can be calculated independently. The root is fixed in the idealisation and the free end carries load, so internal bending moment varies along the span. The elementary beam solution predicts stress through section properties, while curvature integrated with root constraints predicts deflection.",
  "implication": "Compare simulated and reference stress at the same section away from local constraint details, and displacement at the same free-end location. A solid model with a fully fixed face or point-like applied load can show local stress concentrations not present in the beam idealisation. The total reaction force and moment should balance the applied values. Refine the mesh and state element and load choices; disagreement near a concentrated constraint does not automatically invalidate the far-field beam solution.",
  "visual": "Use the cantilever diagram to locate the fixed root, load point, moment distribution and exaggerated displacement. Compare equivalent locations, not arbitrary contour maxima.",
  "terms": [
   {
    "term": "Cantilever",
    "definition": "Member supported at one end with the other end free."
   },
   {
    "term": "Root section",
    "definition": "Cross-section adjacent to the fixed support."
   },
   {
    "term": "Analytical benchmark",
    "definition": "Reference solution derived from ideal governing equations."
   },
   {
    "term": "Far-field response",
    "definition": "Behaviour away from local load or boundary disturbances."
   },
   {
    "term": "Load idealisation",
    "definition": "Simplified representation of how external force is applied."
   }
  ]
 },
 "fea-hole": {
  "links": [
   "math:vector-fields",
   "math:tensor-transform",
   "math:numerical-errors",
   "phys:mechanical-energy"
  ],
  "mechanism": "A circular hole redirects a tensile load path through the remaining material. The ideal infinite-plate elastic solution provides a known stress concentration at the boundary, useful for checking the numerical approximation. A finite plate has outer boundaries and a finite ligament, so its stress distribution need not exactly match the infinite model. Define whether nominal stress refers to remote or reduced section loading.",
  "implication": "For a fair mesh comparison, inspect the same boundary angle and stress component relative to the loading directions. Coarse elements may underestimate the steep local gradient; stress averaging can obscure the peak. A numerically converged finite-plate result that differs modestly from the infinite solution may reflect physical geometry rather than solver error. Use independent reaction checks and distinguish geometric/model discrepancy from numerical refinement error.",
  "visual": "Follow the load direction and hole-edge stress in the visual. Determine where the benchmark applies and how refining near the curved boundary changes resolution.",
  "terms": [
   {
    "term": "Ligament width",
    "definition": "Remaining material width between a hole and a boundary or neighbouring hole."
   },
   {
    "term": "Hoop stress",
    "definition": "Circumferential normal stress along a curved boundary."
   },
   {
    "term": "Remote stress",
    "definition": "Nominal stress sufficiently far from the local feature in the reference model."
   },
   {
    "term": "Stress gradient",
    "definition": "Rate of spatial change of a stress component."
   },
   {
    "term": "Stress recovery",
    "definition": "Derivation or interpolation of stresses from the finite element solution."
   }
  ]
 },
 "element-formulation": {
  "links": [
   "math:partial-total",
   "math:multiple-integrals",
   "math:variational-principle",
   "math:matrix-operations",
   "phys:mechanical-energy"
  ],
  "mechanism": "A finite element does not solve independently at every material point. Its shape functions interpolate the displacement from nodal coordinates. Differentiating those functions with respect to the physical coordinates gives the strain–displacement relationship. A constitutive matrix maps resulting strain to stress. Integrating the internal virtual-work contribution over the element yields a stiffness relation, which can be assembled with neighbouring elements.",
  "implication": "For a two-node axial bar, linear shape functions give a linear displacement between the ends and constant strain proportional to the end difference divided by length. Uniform translation gives zero strain, which is an important consistency check. More complicated displacement fields require appropriate geometry, interpolation and integration. The weak form is an integral equilibrium statement using admissible test functions, not a weaker accuracy standard. It reduces derivative requirements and makes a piecewise numerical representation practical.",
  "visual": "Change the nodal displacements in the shape-function laboratory and compare interpolation, strain and stress. Select equal end movement to see rigid translation produce no strain.",
  "terms": [
   {
    "term": "Shape function",
    "definition": "Interpolation function relating unknown nodal values to a field within an element."
   },
   {
    "term": "Strain–displacement matrix",
    "definition": "Matrix of derivatives converting displacement coordinates into strain components."
   },
   {
    "term": "Weak form",
    "definition": "Integral form of equation tested against admissible functions."
   },
   {
    "term": "Constitutive matrix",
    "definition": "Material law mapping strain components to stress components."
   },
   {
    "term": "Numerical integration",
    "definition": "Approximation of the element integrals at chosen integration points."
   }
  ]
 },
 "element-selection": {
  "links": [
   "math:partial-total",
   "math:tensor-components",
   "math:curvilinear-calculus",
   "phys:mechanical-energy"
  ],
  "mechanism": "Different elements encode different physical simplifications. A beam element reduces a slender structure to its centreline and section properties, often with translational and rotational coordinates. A shell represents a thin or moderately thin surface with thickness information, while a solid describes a volume using displacement fields. Their stress outputs and assumptions differ, even when drawn over the same CAD geometry.",
  "implication": "Select an idealisation suited to the length scales, loading, desired output and expected deformation. Global deflection of a long member may be efficient with beam elements, whereas attachment load transfer or local through-thickness stress may require a richer model. Connections between element types must transfer compatible forces and motion. The most detailed geometry is not always the most reliable model if the boundary conditions, mesh resolution or material law are inadequately defined.",
  "visual": "Compare beam centreline, shell midsurface and solid volume diagrams; identify which geometric information is represented explicitly and which is incorporated as a property.",
  "terms": [
   {
    "term": "Beam element",
    "definition": "Reduced element describing a member through a line and section properties."
   },
   {
    "term": "Shell element",
    "definition": "Element representing surface behaviour with thickness effects."
   },
   {
    "term": "Solid element",
    "definition": "Volume element approximating a three-dimensional field."
   },
   {
    "term": "Midsurface",
    "definition": "Reference surface usually located near the middle of a shell thickness."
   },
   {
    "term": "Mixed idealisation",
    "definition": "Model combining different element representations in connected regions."
   }
  ]
 },
 "mesh-quality": {
  "links": [
   "math:partial-total",
   "math:multiple-integrals",
   "math:curvilinear-calculus",
   "phys:computational-physics"
  ],
  "mechanism": "Many elements are defined on a simple reference shape, then mapped to the actual distorted geometry through coordinate interpolation. The Jacobian describes how small changes in reference coordinates map to physical directions and scales. Its determinant affects integration area or volume; a degenerate or inverted mapping can make the formulation invalid for the intended element. Distortion also influences approximation and numerical conditioning.",
  "implication": "The acceptability of an element shape depends on its formulation and solution gradients, not on one universal geometric threshold. Stresses calculated at integration points may be extrapolated to nodes and averaged across adjoining elements for display. Different material regions or discontinuities should not necessarily have their distinct stresses averaged into one apparently smooth value. Inspect mesh metrics, unaveraged quantities and a convergence study for the actual output of interest.",
  "visual": "Compare a regular reference cell with a mapped distorted cell; observe that equal reference increments need not give equal physical increments.",
  "terms": [
   {
    "term": "Reference element",
    "definition": "Canonical coordinate domain used to define an element."
   },
   {
    "term": "Jacobian matrix",
    "definition": "Derivative of physical mapping with respect to reference coordinates."
   },
   {
    "term": "Jacobian determinant",
    "definition": "Local signed area or volume scale factor of the mapping."
   },
   {
    "term": "Integration point",
    "definition": "Location used by the numerical integration rule within an element."
   },
   {
    "term": "Nodal averaging",
    "definition": "Combination of element stresses at shared display nodes."
   }
  ]
 },
 "mesh-convergence": {
  "links": [
   "math:numerical-errors",
   "math:numerical-quadrature",
   "math:exponentials",
   "phys:computational-physics"
  ],
  "mechanism": "If a chosen numerical quantity behaves approximately as Q(h)=Q∞+Ch^p in a refinement regime, decreasing characteristic mesh size h reduces its leading discretisation error. Three comparable solutions with known refinement ratio can estimate order p and a limiting value. This procedure assumes the results are in an appropriate asymptotic range and are tracking the same smooth physical quantity; unrelated errors or nonmonotone results complicate interpretation.",
  "implication": "An ideal sharp corner may create stress increasing without bound as mesh size decreases, while displacement or an averaged response away from the corner converges. Refining a singular peak does not turn it into a physical allowable stress. Define a physically meaningful quantity, geometry and evaluation method before applying extrapolation. Report the mesh sizes, result changes and any failed assumptions rather than claiming exact accuracy from three numbers.",
  "visual": "Compare the converging and singular trends and use the Richardson lab to explore the effect of assumed leading error order.",
  "terms": [
   {
    "term": "Asymptotic regime",
    "definition": "Refinement range in which leading error behaviour dominates."
   },
   {
    "term": "Convergence order",
    "definition": "Power describing leading error reduction with mesh size."
   },
   {
    "term": "Richardson extrapolation",
    "definition": "Estimate of limiting value by cancelling a leading discretisation error term."
   },
   {
    "term": "Refinement ratio",
    "definition": "Ratio of characteristic resolution between successive calculations."
   },
   {
    "term": "Singular peak",
    "definition": "Unbounded ideal point response for which the displayed finite value depends on resolution."
   }
  ]
 },
 "fea-nonlinear": {
  "links": [
   "math:numerical-roots",
   "math:linear-approximation",
   "math:linear-systems",
   "phys:mechanical-energy",
   "phys:computational-physics"
  ],
  "mechanism": "In linear static analysis a fixed stiffness matrix maps displacement to internal force. In nonlinear analysis geometry, contact or material state may cause that relationship to change as displacement evolves. The residual is the difference between applied and predicted internal force. Newton iteration uses the local tangent stiffness, an approximation to the derivative of internal force with respect to displacement, to compute a correction rather than treating the entire path as linear.",
  "implication": "The load is often applied in increments so material state and contact can be updated while iterating to equilibrium at each accepted step. Convergence of residual or displacement corrections establishes only that specified numerical criteria were met; it does not prove a stable or physically appropriate solution. Large steps, bifurcation, changing contact and poorly constrained coordinates can complicate the solution path. Check assumptions and state evolution in addition to the final numbers.",
  "visual": "Follow successive tangent corrections in the Newton laboratory. Compare the predicted update with the residual after reevaluating the nonlinear equation.",
  "terms": [
   {
    "term": "Nonlinear equilibrium",
    "definition": "Force balance in which the internal response is not a fixed linear map of displacement."
   },
   {
    "term": "Residual force",
    "definition": "Applied force minus the corresponding predicted internal force."
   },
   {
    "term": "Tangent stiffness",
    "definition": "Local derivative of internal forces with respect to displacement coordinates."
   },
   {
    "term": "Load increment",
    "definition": "Step in the prescribed loading history."
   },
   {
    "term": "Iteration",
    "definition": "Repeated correction within a solution procedure."
   }
  ]
 },
 "contact": {
  "links": [
   "math:linear-systems",
   "math:multivariable-extrema",
   "math:partial-total",
   "phys:kinematics-dynamics",
   "phys:mechanical-energy"
  ],
  "mechanism": "Contact introduces a constraint that depends on whether two surfaces meet. In a simple unilateral normal-contact model, bodies may separate but may not interpenetrate, and compressive reaction acts only when contact is active. Friction can couple tangential motion to the normal reaction. Because the active contact region may change as deformation progresses, the force–displacement relationship becomes nonlinear even for elastic materials.",
  "implication": "A bonded interface prescribes compatible motion regardless of whether physical surfaces would separate or slide, so it may overconstrain a real joint. Penalty and multiplier methods are different numerical approaches to enforcing contact conditions, with trade-offs such as approximate penetration and conditioning. Contact pressure and force distribution depend on representation, stiffness, mesh and geometry. Inspect the active contact area, reaction transfer and sensitivity to idealisation rather than assuming a visually coincident mesh is connected.",
  "visual": "Observe the gap and contact-pressure schematic; distinguish open surfaces from compressed contact and distinguish sliding from normal separation.",
  "terms": [
   {
    "term": "Unilateral contact",
    "definition": "Constraint that prevents penetration but allows separation."
   },
   {
    "term": "Gap",
    "definition": "Normal separation between candidate contacting surfaces."
   },
   {
    "term": "Contact pressure",
    "definition": "Compressive traction transmitted across a contact interface."
   },
   {
    "term": "Frictional sliding",
    "definition": "Relative tangential motion opposed by a modeled friction law."
   },
   {
    "term": "Penalty formulation",
    "definition": "Approximate constraint enforcement through a stiffness-like penalty."
   }
  ]
 },
 "thermoelastic-fea": {
  "links": [
   "math:partial-total",
   "math:pde-classification",
   "math:tensor-components",
   "phys:heat-transport",
   "phys:thermodynamic-laws"
  ],
  "mechanism": "Sequential thermal–structural analysis first computes or supplies a temperature field, then uses it in a structural model. Thermal expansion strain represents the free deformation a material would undergo relative to its specified stress-free reference temperature. Constraints and spatial temperature differences can prevent compatible free expansion, producing mechanical strain and stress. Temperature can also change material properties.",
  "implication": "The mapping between thermal and structural meshes is a numerical interpolation that may smooth gradients or misalign regions if not checked. A uniform temperature change in a freely expanding homogeneous body does not necessarily create stress; a restrained or incompatible deformation can. One-way coupling assumes structural response does not significantly alter the thermal field. If contact conductance, deformation or other effects feed back strongly, a sequential model may not capture the physics.",
  "visual": "Follow the temperature-field mapping into the structural model; compare free expansion with axial restraint and identify the reference temperature.",
  "terms": [
   {
    "term": "Thermal strain",
    "definition": "Free expansion or contraction associated with temperature change from a reference state."
   },
   {
    "term": "Stress-free reference temperature",
    "definition": "Temperature at which the modeled thermal strain is zero for the stated reference configuration."
   },
   {
    "term": "Temperature mapping",
    "definition": "Interpolation or transfer of a thermal field to another discretisation."
   },
   {
    "term": "Mechanical strain",
    "definition": "Strain associated with mechanical material response after accounting for other strain terms."
   },
   {
    "term": "One-way coupling",
    "definition": "Model in which one physical field influences another without feedback."
   }
  ]
 },
 "fea-thermal-lab": {
  "links": [
   "math:algebra",
   "math:related-rates",
   "math:linear-systems",
   "phys:heat-transport",
   "phys:thermodynamic-laws"
  ],
  "mechanism": "A uniformly heated elastic bar can act as a benchmark because the free-expansion solution follows directly from thermal strain and original length. Under ideal full axial restraint, total axial strain is zero, so mechanical elastic strain opposes the free thermal strain and gives compressive stress for heating with positive expansion coefficient. The physically different outcomes come from the constraints, not from changing the temperature.",
  "implication": "Compare the numerical temperature change, prescribed zero-displacement conditions, predicted force reaction and nominal stress with independent theory using consistent units. Do not select more constraints than needed to represent the ideal bar; unnecessary transverse restraint can change the three-dimensional stress state. Compare stresses away from local load introduction where the simple uniaxial model applies. The calculation illustrates verification of thermal expansion, not actual aircraft or equipment maintenance guidance.",
  "visual": "Use the heated-bar lab to compare identical heating with free and restrained axial conditions; check displacement and reaction quantities separately.",
  "terms": [
   {
    "term": "Thermal expansion coefficient",
    "definition": "Free fractional length change per unit temperature difference under stated conditions."
   },
   {
    "term": "Full axial restraint",
    "definition": "Ideal condition preventing net axial deformation."
   },
   {
    "term": "Compressive stress",
    "definition": "Normal stress associated with compression under the stated sign convention."
   },
   {
    "term": "Reaction force",
    "definition": "Force necessary to enforce the prescribed constraint."
   },
   {
    "term": "Temperature difference",
    "definition": "Change or difference in temperature relative to a stated reference."
   }
  ]
 },
 "fea-reporting": {
  "links": [
   "math:numerical-errors",
   "math:uncertainty-calculus",
   "math:statistical-inference",
   "phys:experimental-physics",
   "phys:computational-physics"
  ],
  "mechanism": "A technical analysis report is evidence for a defined question, not a collection of screenshots. It should identify the quantity of interest, geometry and assumptions, material basis, loads, constraints, model formulation and results. A result without units, sign, physical location or load case cannot be compared reliably with a requirement or independent reference.",
  "implication": "Document how model checks support conclusions: applied loads versus reactions, displacement and stress convergence, comparison with a known case, sensitivity to uncertain inputs and remaining limitations. A contour can illustrate a pattern, while a labelled graph or table is better for numerical comparisons. Keep raw results distinct from interpretation and from decisions made by authorised reviewers. State whether evidence supports numerical verification, physical validation or neither for the defined application.",
  "visual": "Read the reporting schematic as an evidence chain from inputs and assumptions through checks to conclusions. Identify what information would allow another engineer to reproduce the comparison.",
  "terms": [
   {
    "term": "Load case",
    "definition": "Defined combination of loading and boundary conditions."
   },
   {
    "term": "Acceptance criterion",
    "definition": "Defined condition used to judge evidence for a stated requirement."
   },
   {
    "term": "Traceability",
    "definition": "Ability to connect conclusions to inputs, methods and evidence."
   },
   {
    "term": "Reproducibility",
    "definition": "Ability to obtain comparable results from documented methods and inputs."
   },
   {
    "term": "Limitation",
    "definition": "Condition restricting the applicability or accuracy of a result."
   }
  ]
 },
 "first-law": {
  "links": [
   "math:definite-integration",
   "math:related-rates",
   "phys:thermodynamic-laws",
   "phys:mechanical-energy"
  ],
  "mechanism": "A thermodynamic system is the matter or region chosen for analysis. A closed system exchanges energy but not mass; an open control volume allows mass through its boundary. Internal energy is stored at a microscopic level, while kinetic and gravitational potential energies describe whole-system motion and position. Heat and work describe transfers across a boundary, not quantities separately stored inside a body.",
  "implication": "In a steady flowing heater or turbine, each mass stream brings and removes energy. Enthalpy packages internal energy with the pressure-volume flow work, which makes the steady-flow balance convenient. A device can be steady in the sense that conditions at fixed locations do not change while fluid continuously moves through it. Define positive heat and shaft-work directions, whether quantities are total or per unit mass, and which kinetic or elevation terms are negligible for the illustrative problem.",
  "visual": "Trace the energy arrows across the closed-system and flow-system boundaries. Identify what crosses the boundary and which energy changes remain within it.",
  "terms": [
   {
    "term": "System boundary",
    "definition": "Selected real or conceptual surface separating a system from surroundings."
   },
   {
    "term": "Control volume",
    "definition": "Selected region through which mass and energy may flow."
   },
   {
    "term": "Internal energy",
    "definition": "Microscopic energy stored in a thermodynamic system."
   },
   {
    "term": "Enthalpy",
    "definition": "State property equal to internal energy plus pressure-volume product."
   },
   {
    "term": "Steady flow",
    "definition": "Flow whose properties at fixed locations do not change with time."
   }
  ]
 },
 "ideal-gas": {
  "links": [
   "math:algebra",
   "math:related-rates",
   "phys:thermodynamic-laws",
   "phys:statistical-mechanics"
  ],
  "mechanism": "The ideal-gas equation relates pressure, density and absolute temperature through the specific gas constant. Pressure arises from microscopic molecular motion, density is mass per volume, and temperature relates to thermal agitation in the idealised description. Compressing a gas can change density and temperature simultaneously; unlike a simple incompressible liquid approximation, density cannot generally be taken as fixed in gas flow.",
  "implication": "Use absolute pressure and kelvin temperature in the equation of state. Gauge pressure is measured relative to a reference, commonly ambient, and cannot be substituted without conversion. A pressure–temperature relation for an isentropic ideal gas is an additional process assumption, not a consequence of the state equation alone. Real gases, changing composition and temperature-dependent specific heats may require different data; identify the conditions before using a simple approximation.",
  "visual": "Change the pressure and temperature in the gas laboratory and compare predicted density. Distinguish an independent state change from a selected thermodynamic path.",
  "terms": [
   {
    "term": "Equation of state",
    "definition": "Relationship between thermodynamic state variables for a material model."
   },
   {
    "term": "Absolute pressure",
    "definition": "Pressure relative to vacuum."
   },
   {
    "term": "Gauge pressure",
    "definition": "Pressure difference relative to a reference pressure."
   },
   {
    "term": "Specific gas constant",
    "definition": "Ideal-gas constant per unit mass of a particular gas."
   },
   {
    "term": "Compressibility",
    "definition": "Tendency of density or volume to change with pressure."
   }
  ]
 },
 "entropy": {
  "links": [
   "math:definite-integration",
   "math:exponentials",
   "phys:thermodynamic-laws",
   "phys:statistical-mechanics"
  ],
  "mechanism": "Energy conservation alone does not determine the direction of a real process. Heat flows spontaneously from higher to lower temperature, and mechanical work can dissipate into thermal energy. Entropy is a thermodynamic state property whose balance tracks transfer and internal production. Reversible ideal processes generate no entropy; irreversible processes generate entropy under the usual thermodynamic assumptions.",
  "implication": "An ideal engine operating between two reservoirs cannot turn all input heat into work because heat must also be rejected. The Carnot efficiency uses absolute reservoir temperatures and is an ideal upper bound for that defined process. Real losses such as friction, mixing and finite-temperature heat transfer create entropy and reduce useful work potential. A larger entropy increase is not a direct measure of all energy lost; energy is conserved while available work is degraded.",
  "visual": "Compare the ideal reversible efficiency ceiling at different reservoir temperatures; notice that reservoir temperatures, not heat quantity alone, set this bound.",
  "terms": [
   {
    "term": "Entropy",
    "definition": "Thermodynamic state property appearing in the second-law balance."
   },
   {
    "term": "Entropy generation",
    "definition": "Nonnegative internal entropy production due to irreversibility."
   },
   {
    "term": "Reversible process",
    "definition": "Ideal limiting process that can be reversed without net change to system and surroundings."
   },
   {
    "term": "Thermal reservoir",
    "definition": "Ideal body exchanging heat at effectively constant temperature."
   },
   {
    "term": "Irreversibility",
    "definition": "Process property involving entropy production."
   }
  ]
 },
 "gas-processes": {
  "links": [
   "math:definite-integration",
   "math:exponentials",
   "math:area-between-curves",
   "phys:thermodynamic-laws"
  ],
  "mechanism": "A state describes pressure, volume, temperature and other properties at one condition. A thermodynamic process is the path connecting states. Pressure-volume diagrams show how pressure changes with volume; for a quasistatic simple compressible closed system, the signed area under the pressure curve represents boundary work. Two paths with identical endpoints can involve different heat and work transfers because these are path-dependent.",
  "implication": "An isothermal ideal-gas expansion keeps temperature constant and may require heat transfer to maintain internal energy. An adiabatic process exchanges no heat, but it need not be reversible; reversible adiabatic ideal-gas relations additionally impose constant entropy. A cycle returns state properties to their starting values while net heat and work may be nonzero. Read the diagram's direction and assumptions before interpreting a shaded area or equation.",
  "visual": "Choose different process paths in the p–V laboratory and compare areas between the same endpoints; volume change alone does not determine work.",
  "terms": [
   {
    "term": "Thermodynamic state",
    "definition": "Set of independent properties specifying equilibrium condition under a model."
   },
   {
    "term": "Process path",
    "definition": "Sequence of states during a thermodynamic change."
   },
   {
    "term": "Boundary work",
    "definition": "Work associated with motion of a system boundary."
   },
   {
    "term": "Isothermal",
    "definition": "Process with constant temperature."
   },
   {
    "term": "Adiabatic",
    "definition": "Process with no heat transfer across the selected boundary."
   }
  ]
 },
 "specific-heats": {
  "links": [
   "math:derivatives",
   "math:definite-integration",
   "phys:thermodynamic-laws",
   "phys:statistical-mechanics"
  ],
  "mechanism": "Specific heat capacity measures how an energy-related state property changes with temperature under specified conditions. At constant volume, cᵥ relates to change in specific internal energy for an ideal gas; at constant pressure cₚ relates to change in specific enthalpy. Heating a gas at constant pressure also permits expansion, which explains why these two energy changes are not equal. The ratio γ appears in ideal-gas isentropic relations and sound-speed formulas under their assumptions.",
  "implication": "For a modest temperature interval, using constant heat capacity can give a simple estimate of enthalpy change. For a wide interval, real fluid composition and temperature-dependent properties may be important, so the integral of the appropriate property variation is needed. Distinguish the heat actually transferred from the change in enthalpy: in a compressor, shaft work can increase enthalpy without external heat transfer.",
  "visual": "Compare the idealised energy-change slopes for constant specific heats and note the distinction between internal energy and enthalpy.",
  "terms": [
   {
    "term": "Specific internal energy",
    "definition": "Internal energy per unit mass."
   },
   {
    "term": "Specific enthalpy",
    "definition": "Enthalpy per unit mass."
   },
   {
    "term": "Constant-volume heat capacity",
    "definition": "Temperature derivative of internal energy at fixed volume per unit mass."
   },
   {
    "term": "Constant-pressure heat capacity",
    "definition": "Temperature derivative of enthalpy at fixed pressure per unit mass."
   },
   {
    "term": "Heat capacity ratio",
    "definition": "Ratio of constant-pressure to constant-volume heat capacities."
   }
  ]
 },
 "cycle-concepts": {
  "links": [
   "math:definite-integration",
   "math:algebra",
   "phys:thermodynamic-laws",
   "phys:mechanical-energy"
  ],
  "mechanism": "A thermodynamic cycle returns its working fluid to its initial state, so state properties have no net change over a complete ideal cycle. Heat engines receive heat, produce net work and reject remaining heat. Refrigerators use net work to move heat from a colder region to a warmer one. Efficiency compares useful net work with supplied heat, whereas coefficient of performance compares desired heat transfer with work input.",
  "implication": "A coefficient of performance greater than one is possible because a refrigerator or heat pump transfers thermal energy rather than converting work entirely into new heat. It does not violate energy conservation. Real systems include heat-exchanger temperature differences, compression losses and auxiliary demands. Define the boundary and desired output before comparing performance metrics; two different COP definitions can be correct for cooling and heating under the same energy balance.",
  "visual": "Track heat and work arrows around the ideal cycle in the laboratory. Check that the input and output quantities balance and label which transfer is useful.",
  "terms": [
   {
    "term": "Cycle",
    "definition": "Process sequence returning the working fluid to its initial state."
   },
   {
    "term": "Thermal efficiency",
    "definition": "Desired net work divided by heat input for a heat engine."
   },
   {
    "term": "Coefficient of performance",
    "definition": "Desired thermal transfer divided by supplied work for a refrigerator or heat pump."
   },
   {
    "term": "Heat rejection",
    "definition": "Transfer of heat from the system to its surroundings."
   },
   {
    "term": "Net work",
    "definition": "Algebraic sum of work transfers over the selected boundary and interval."
   }
  ]
 },
 "exergy": {
  "links": [
   "math:algebra",
   "math:definite-integration",
   "phys:thermodynamic-laws",
   "phys:statistical-mechanics"
  ],
  "mechanism": "Exergy describes maximum useful work potential relative to a specified environment under ideal reversible conditions. A quantity of heat delivered just above ambient temperature has less work potential than the same heat delivered at a much higher temperature. The reference environment is essential: exergy is not simply another name for energy or enthalpy.",
  "implication": "Irreversibilities destroy exergy even though total energy is conserved. The Gouy–Stodola relation connects exergy destruction to reference absolute temperature times entropy generation under its assumptions. An engineer can use an exergy balance to distinguish where useful work potential is degraded, but the result depends on the system boundary, inlet and outlet states, and defined environment. A comparison of heat rates alone cannot identify their different quality.",
  "visual": "Compare equal heat quantities at different source temperatures relative to ambient. Observe how the fraction theoretically available as work changes.",
  "terms": [
   {
    "term": "Exergy",
    "definition": "Maximum useful work potential relative to a stated reference environment."
   },
   {
    "term": "Reference environment",
    "definition": "Specified surrounding equilibrium conditions for an exergy analysis."
   },
   {
    "term": "Dead state",
    "definition": "State in equilibrium with the defined environment, with no remaining useful work potential relative to it."
   },
   {
    "term": "Exergy destruction",
    "definition": "Loss of useful work potential associated with irreversibility."
   },
   {
    "term": "Heat quality",
    "definition": "Informal description of heat's work potential at its temperature relative to the environment."
   }
  ]
 },
 "conduction": {
  "links": [
   "math:partial-total",
   "math:vector-fields",
   "math:pde-classification",
   "phys:heat-transport"
  ],
  "mechanism": "Conduction transfers thermal energy through matter in response to a temperature gradient. Heat flux is transfer rate per area; heat rate integrates flux over a surface. In a simple one-dimensional steady uniform slab, the temperature gradient is the temperature difference divided by thickness and conductivity connects gradient to flux. The negative sign indicates transfer towards lower temperature for positive conductivity.",
  "implication": "Two materials of equal conductivity can transmit different heat rates because area and thickness matter. A thermal resistance expresses temperature difference per heat rate, analogous to voltage difference per current for linear steady conduction. A uniform slab relation is not directly interchangeable with radial conduction through a cylinder or transient storage. Identify flow direction and boundary conditions, and check dimensions before combining resistances.",
  "visual": "Follow the sloping temperature profile from warm to cool faces, compare the gradient and flux, and distinguish heat rate through the full area from flux density.",
  "terms": [
   {
    "term": "Thermal conductivity",
    "definition": "Material property linking heat flux to temperature gradient in Fourier conduction."
   },
   {
    "term": "Heat flux",
    "definition": "Thermal energy transfer rate per unit area with direction."
   },
   {
    "term": "Heat rate",
    "definition": "Thermal energy transfer per time across a defined area."
   },
   {
    "term": "Thermal resistance",
    "definition": "Temperature difference divided by heat rate for a stated relation."
   },
   {
    "term": "Steady conduction",
    "definition": "Conduction with a time-invariant temperature field."
   }
  ]
 },
 "convection": {
  "links": [
   "math:exponentials",
   "math:derivatives",
   "phys:heat-transport",
   "phys:fluid-dynamics",
   "phys:maxwell"
  ],
  "mechanism": "Convection describes heat transfer between a surface and a moving fluid. At the wall, molecular transport and the developing temperature field are involved; fluid motion changes that gradient and transfers thermal energy away. The convection coefficient h summarises the complex surface-to-fluid relation for stated geometry, flow and properties. Radiation instead transfers energy through electromagnetic waves and does not require intervening matter.",
  "implication": "For a linear convection model, the heat rate is proportional to temperature difference. Ideal net thermal radiation depends on the difference of fourth powers of absolute temperature, so kelvin is essential. Surface emissivity and surroundings determine radiative exchange; real configurations may need view factors and multiple surfaces. Both mechanisms may operate together, and h should not be treated as a fixed universal material property independent of airflow.",
  "visual": "Compare the linear convection trend and the curved radiation trend as surface temperature changes; inspect their different sensitivities.",
  "terms": [
   {
    "term": "Convective heat transfer",
    "definition": "Heat transfer between a surface and a fluid influenced by fluid motion."
   },
   {
    "term": "Heat transfer coefficient",
    "definition": "Effective proportionality between convective flux and defined temperature difference."
   },
   {
    "term": "Emissivity",
    "definition": "Measure of thermal radiation emitted relative to a blackbody under specified conditions."
   },
   {
    "term": "Blackbody",
    "definition": "Ideal absorber and emitter with reference radiation behaviour."
   },
   {
    "term": "View factor",
    "definition": "Geometric fraction of radiation leaving one surface that directly reaches another."
   }
  ]
 },
 "thermal-stress": {
  "links": [
   "math:tensor-components",
   "math:linear-systems",
   "math:partial-total",
   "phys:heat-transport",
   "phys:thermodynamic-laws"
  ],
  "mechanism": "A solid changes size with temperature because average atomic spacing changes. Thermal strain is the deformation it would undergo freely from a stress-free reference condition. If all material points can expand compatibly, heating alone need not create elastic stress. If connections prevent expansion, or different regions expand by incompatible amounts, mechanical strain and stresses develop to enforce compatibility.",
  "implication": "In a fully axially restrained uniform elastic bar, total axial strain is zero, so the mechanical strain equals the negative free thermal strain. The resulting stress under the simple uniaxial assumption is compressive for positive heating and expansion coefficient. A real mount may have partial restraint, temperature-dependent properties and thermal gradients. Evaluate the displacement constraints and temperature field as distinct inputs; a high temperature by itself does not establish a high thermal stress.",
  "visual": "Compare the freely heated bar and the restrained case at the same temperature. Read extension or reaction rather than assuming both cases should have the same stress.",
  "terms": [
   {
    "term": "Thermal strain",
    "definition": "Free fractional deformation due to temperature change."
   },
   {
    "term": "Thermal expansion coefficient",
    "definition": "Free fractional length change per unit temperature difference under specified conditions."
   },
   {
    "term": "Constraint",
    "definition": "Prescribed or restricted displacement or rotation."
   },
   {
    "term": "Mechanical strain",
    "definition": "Strain associated with mechanical material response after accounting for thermal and other strain contributions."
   },
   {
    "term": "Compatibility",
    "definition": "Requirement for a connected deformation field to fit together."
   }
  ]
 },
 "heat-equation": {
  "links": [
   "math:partial-total",
   "math:vector-fields",
   "math:pde-separation",
   "math:pde-numerical",
   "phys:heat-transport"
  ],
  "mechanism": "The heat equation follows local energy conservation: a small volume's thermal energy rises when more heat enters than leaves, plus internal generation if present. Fourier's conduction law relates flux to temperature gradient; combining the two gives a spatial second-derivative term for uniform isotropic properties. Thermal diffusivity is conductivity divided by volumetric heat capacity, so it describes how quickly a temperature disturbance spreads, not just how much heat a material conducts in steady state.",
  "implication": "The characteristic time to smooth a disturbance over a distance L scales with L²/α. A body with high conductivity may still respond slowly if it stores substantial energy per degree. Predicting a transient temperature field also requires its starting temperature and how boundaries exchange heat, such as imposed temperature or flux. At equilibrium the temporal derivative vanishes, but a steady spatial gradient can remain if heat passes through the body.",
  "visual": "Observe the hot spot smoothing over time and compare the affected distance. A declining peak does not imply energy vanished; check the stated boundary conditions.",
  "terms": [
   {
    "term": "Thermal diffusivity",
    "definition": "Conductivity divided by volumetric heat capacity."
   },
   {
    "term": "Volumetric heat capacity",
    "definition": "Energy required per unit volume per kelvin of temperature change."
   },
   {
    "term": "Transient field",
    "definition": "Field varying with time."
   },
   {
    "term": "Internal heat generation",
    "definition": "Thermal energy generated per unit volume per time."
   },
   {
    "term": "Characteristic diffusion time",
    "definition": "Approximate time scale proportional to length squared divided by diffusivity."
   }
  ]
 },
 "lumped-capacitance": {
  "links": [
   "math:ode-first-order",
   "math:exponentials",
   "phys:heat-transport"
  ],
  "mechanism": "A lumped thermal model treats a body as having one spatially uniform temperature while it exchanges heat with its surroundings. This removes internal spatial gradients and gives an energy balance in time. Heat capacity stores energy; convective conductance transfers it. Their ratio is a time constant, giving exponential approach to the ambient temperature for constant properties and linear boundary transfer.",
  "implication": "The Biot number compares internal conduction resistance with surface convection resistance using an appropriate characteristic length. Small Biot number supports the uniform-temperature approximation because internal redistribution is relatively fast. A larger value suggests significant internal gradients and a distributed transient model may be needed. Surface temperature measurements then cannot automatically represent the whole body's temperature. Time constant and final equilibrium are different features of the response.",
  "visual": "Change the thermal time constant in the cooling lab; compare the fraction of initial excess temperature remaining after one and two time constants.",
  "terms": [
   {
    "term": "Lumped capacitance",
    "definition": "Approximation treating a body as one uniform temperature state."
   },
   {
    "term": "Biot number",
    "definition": "Dimensionless ratio of internal conduction resistance scale to external convection resistance scale."
   },
   {
    "term": "Thermal capacitance",
    "definition": "Energy storage per kelvin for a body."
   },
   {
    "term": "Time constant",
    "definition": "Characteristic exponential response time."
   },
   {
    "term": "Excess temperature",
    "definition": "Difference between body temperature and a specified ambient temperature."
   }
  ]
 },
 "thermal-network": {
  "links": [
   "math:linear-systems",
   "math:ode-systems",
   "phys:heat-transport",
   "phys:circuits-ac"
  ],
  "mechanism": "A thermal resistance network represents regions as temperature nodes linked by paths transmitting heat. Under linear steady assumptions, heat rate equals temperature difference divided by thermal resistance. Paths in series share heat rate if no heat is generated or lost at an intermediate node, while parallel paths share endpoint temperature difference and split the heat. This resembles an electrical resistor network, but the transported quantity is energy per time rather than electric charge.",
  "implication": "Interface resistance can introduce a temperature difference even when two surfaces are physically adjacent. It depends on actual contact condition, material and geometry; ideal perfect bonding neglects that effect. In a transient model thermal capacitances must also be included, so the heat entering a node need not equal heat leaving at every instant. A network helps establish dominant temperature drops and check more detailed numerical models under matching assumptions.",
  "visual": "Vary the series resistance values and inspect heat rate and intermediate temperature. The larger resistance carries the larger temperature drop at the same steady heat rate.",
  "terms": [
   {
    "term": "Temperature node",
    "definition": "Representative temperature assigned to a modeled region or interface."
   },
   {
    "term": "Thermal conductance",
    "definition": "Reciprocal of a linear thermal resistance."
   },
   {
    "term": "Contact thermal resistance",
    "definition": "Temperature-drop-to-heat-rate relation across an interface."
   },
   {
    "term": "Series path",
    "definition": "Sequential transfer path carrying the same steady heat rate under stated conditions."
   },
   {
    "term": "Parallel path",
    "definition": "Alternative path between common temperature nodes."
   }
  ]
 },
 "heat-transfer-coeff": {
  "links": [
   "math:related-rates",
   "math:vector-fields",
   "phys:fluid-dynamics",
   "phys:heat-transport"
  ],
  "mechanism": "Convection depends on how velocity and temperature vary near a surface. A boundary layer is a region where those fields transition from wall conditions toward the outer flow. A thinner thermal boundary layer can create a steeper wall temperature gradient and larger heat flux for a given temperature difference. Nusselt number compares convective transfer with a conduction scale using fluid conductivity and a characteristic length.",
  "implication": "Reynolds and Prandtl numbers describe different aspects of fluid momentum and thermal transport and often enter empirical Nusselt correlations. These correlations are valid for defined geometries, boundary conditions and ranges of dimensionless groups. Evaluate relevant fluid properties consistently, and distinguish local versus average heat transfer coefficient and length definition. The coefficient is a model input or prediction tied to the flow, not simply a material constant like conductivity.",
  "visual": "Observe the velocity and temperature profiles near the wall; compare their thicknesses and connect the thermal gradient to surface heat transfer.",
  "terms": [
   {
    "term": "Boundary layer",
    "definition": "Region adjacent to a surface over which velocity or temperature changes towards the outer field."
   },
   {
    "term": "Thermal boundary layer",
    "definition": "Region of significant temperature variation near a surface."
   },
   {
    "term": "Nusselt number",
    "definition": "Dimensionless convective transfer relative to a conduction scale."
   },
   {
    "term": "Prandtl number",
    "definition": "Ratio of momentum diffusivity to thermal diffusivity."
   },
   {
    "term": "Characteristic length",
    "definition": "Specified geometric scale used to form a dimensionless group."
   }
  ]
 },
 "continuity": {
  "links": [
   "math:linear-systems",
   "math:surface-volume-integrals",
   "phys:fluid-dynamics",
   "phys:fluid-statics"
  ],
  "mechanism": "Mass conservation says mass cannot disappear within a selected flow region. In a steady duct with one inlet and outlet and no leakage, mass flow rate is the same at each station. For uniform section velocity it equals density times area times velocity. An incompressible model with effectively constant density therefore gives a higher mean speed in a smaller section for fixed flow rate.",
  "implication": "Bernoulli's equation relates pressure, kinetic and gravitational terms along a streamline under its steady inviscid assumptions, without added machinery or losses in the simple version. A contraction can exchange static pressure with kinetic energy, but real pressure losses or compressibility alter that relation. Area change alone does not specify the flow rate; the overall system and boundary conditions do. Use mass and energy balances together rather than inferring every pressure change from speed alone.",
  "visual": "Follow mass flow through the changing duct area and compare velocity and ideal pressure relation; distinguish the local speed from total flow rate.",
  "terms": [
   {
    "term": "Mass flow rate",
    "definition": "Mass crossing a section per unit time."
   },
   {
    "term": "Volume flow rate",
    "definition": "Volume crossing a section per unit time."
   },
   {
    "term": "Streamline",
    "definition": "Curve tangent to instantaneous fluid velocity."
   },
   {
    "term": "Mean section velocity",
    "definition": "Flow rate divided by cross-sectional area for the stated incompressible relation."
   },
   {
    "term": "Inviscid model",
    "definition": "Ideal flow model neglecting viscous stress effects."
   }
  ]
 },
 "flow-regimes": {
  "links": [
   "math:vector-fields",
   "math:related-rates",
   "phys:fluid-dynamics",
   "phys:statistical-mechanics"
  ],
  "mechanism": "Viscosity describes resistance to relative fluid motion through shear stress. Reynolds number compares inertial and viscous effects on a specified flow scale using density, velocity, characteristic length and viscosity. Laminar flow tends to have orderly motion, whereas turbulent flow has irregular fluctuations over a range of scales. Transition depends on geometry, disturbance level and flow conditions, not one universal threshold for all systems.",
  "implication": "The same fluid can be laminar in one narrow slow passage and turbulent in a larger or faster passage. Regime influences pressure loss, mixing and heat transfer; the appropriate model or correlation must reflect its geometry and range. Dynamic viscosity relates shear stress to velocity gradient for a Newtonian fluid, while kinematic viscosity is dynamic viscosity divided by density. These quantities have different units and are not interchangeable.",
  "visual": "Compare the smooth and fluctuating patterns and vary speed or length in the Reynolds lab. The dimensionless result characterises a scale, not a direct image of every eddy.",
  "terms": [
   {
    "term": "Dynamic viscosity",
    "definition": "Coefficient relating shear stress to shear rate for a Newtonian fluid."
   },
   {
    "term": "Kinematic viscosity",
    "definition": "Dynamic viscosity divided by density."
   },
   {
    "term": "Laminar flow",
    "definition": "Flow with relatively ordered motion and weak irregular fluctuations."
   },
   {
    "term": "Turbulence",
    "definition": "Irregular multiscale fluid motion with fluctuating velocity."
   },
   {
    "term": "Reynolds number",
    "definition": "Dimensionless ratio of inertial to viscous effect scales."
   }
  ]
 },
 "total-static": {
  "links": [
   "math:algebra",
   "math:related-rates",
   "phys:fluid-dynamics",
   "phys:fluid-statics"
  ],
  "mechanism": "Static pressure is the thermodynamic pressure of a fluid at its local state, not pressure only when the fluid stands still. Dynamic pressure ρV²/2 is a kinetic-energy-per-volume scale, not an additional isotropic material pressure. Stagnation pressure is the pressure obtained by bringing a fluid to rest under the specified ideal process, including compressibility assumptions where relevant. At low speed and small losses the difference between stagnation and static pressure can equal dynamic pressure.",
  "implication": "In a hypothetical flow measurement, a pressure difference can indicate speed only when the measurement arrangement and flow model are appropriate. Compressible flow requires a different stagnation-to-static relation, and dissipative flow can lose stagnation pressure even if local speed decreases. Distinguish absolute and gauge pressure, and don't confuse changes in static pressure with generation or loss of total mechanical energy.",
  "visual": "Use the pressure laboratory to compare static pressure, dynamic-pressure scale and stagnation pressure as speed changes. Read the assumptions for each displayed relation.",
  "terms": [
   {
    "term": "Static pressure",
    "definition": "Local thermodynamic pressure of a flowing or stationary fluid."
   },
   {
    "term": "Dynamic pressure",
    "definition": "Kinetic energy density scale equal to half density times speed squared."
   },
   {
    "term": "Stagnation pressure",
    "definition": "Pressure of the ideal corresponding flow brought to rest under specified conditions."
   },
   {
    "term": "Compressible flow",
    "definition": "Flow in which density changes are relevant."
   },
   {
    "term": "Stagnation state",
    "definition": "Reference state produced by bringing a flow to zero velocity under a specified process."
   }
  ]
 },
 "fluid-momentum": {
  "links": [
   "math:vector-algebra",
   "math:surface-volume-integrals",
   "phys:kinematics-dynamics",
   "phys:fluid-dynamics"
  ],
  "mechanism": "A flowing stream carries momentum, equal to mass times velocity. Choose a control volume around a pipe turn or nozzle; the rate at which momentum enters and leaves is related to the net external force on the fluid, including pressure and wall forces. Velocity is a vector, so turning a stream changes momentum even if its speed is constant. The force on the solid walls is opposite to the wall's force on the fluid.",
  "implication": "For steady flow with one inlet and outlet, mass flow times the velocity-vector change gives the net external force under the simplified balance. It is not necessarily equal to the wall reaction alone because pressure and body forces also contribute. Select consistent inlet and outlet normals, include pressure reference carefully and distinguish the isolated fluid from the supporting structure. This approach explains why elbows, nozzles and flow redirection transfer mechanical loads.",
  "visual": "Follow arrows entering and leaving the control volume and compare horizontal and vertical momentum components with the displayed force vector.",
  "terms": [
   {
    "term": "Momentum flux",
    "definition": "Rate of momentum transport by fluid crossing a surface."
   },
   {
    "term": "Control surface",
    "definition": "Boundary of the chosen control volume."
   },
   {
    "term": "Pressure force",
    "definition": "Force from pressure traction integrated over a selected surface."
   },
   {
    "term": "Wall reaction",
    "definition": "Force exerted by the wall on fluid or vice versa, with opposite signs."
   },
   {
    "term": "Momentum balance",
    "definition": "Relationship between change and transport of momentum and net force."
   }
  ]
 },
 "pipe-losses": {
  "links": [
   "math:exponentials",
   "math:algebra",
   "math:definite-integration",
   "phys:fluid-dynamics",
   "phys:mechanical-energy"
  ],
  "mechanism": "Viscous motion dissipates mechanical energy, producing pressure loss in a pipe. The Darcy–Weisbach relation expresses distributed loss using a friction factor, length-to-diameter ratio and dynamic-pressure scale. The Darcy friction factor depends on flow regime and, in turbulent flow, relative roughness under common models. Local fittings, entrances and turns can contribute separate losses.",
  "implication": "At a specified flow rate, reducing diameter increases mean velocity and also changes relative roughness and Reynolds number. The pumping power associated with a pressure difference and volume flow is their product for a simple incompressible idealised energy transfer; actual shaft power also depends on efficiency and system conditions. Be explicit whether a correlation uses Darcy or Fanning friction factor. Check that the pressure loss is for the same flow rate and defined section, not just the geometric length.",
  "visual": "Compare laminar and inertia-dominated pressure-drop trends versus flow rate; observe that changing speed may change friction factor as well as dynamic pressure.",
  "terms": [
   {
    "term": "Distributed loss",
    "definition": "Mechanical energy loss along a flowing passage."
   },
   {
    "term": "Darcy friction factor",
    "definition": "Dimensionless factor in the Darcy–Weisbach distributed-loss relation."
   },
   {
    "term": "Relative roughness",
    "definition": "Wall roughness height divided by specified pipe diameter."
   },
   {
    "term": "Local loss",
    "definition": "Additional modeled loss associated with a local geometry or fitting."
   },
   {
    "term": "Pumping power",
    "definition": "Rate of mechanical energy transferred by a pump, with fluid and shaft measures distinguished."
   }
  ]
 },
 "aero-forces": {
  "links": [
   "math:vector-algebra",
   "math:surface-volume-integrals",
   "phys:fluid-dynamics",
   "phys:kinematics-dynamics"
  ],
  "mechanism": "A body in airflow experiences distributed pressure and viscous traction over its surface. Integrating their contributions gives a resultant aerodynamic force and moment. Lift is the component perpendicular to the chosen relative-flow direction; drag is parallel and typically opposes motion relative to the surrounding air. They are defined with respect to the flow, not automatically vertical and horizontal in earth axes.",
  "implication": "Lift and drag coefficients normalise forces by dynamic pressure and a stated reference area. They capture dependence on geometry, incidence, Reynolds number, Mach number and other conditions. Doubling speed quadruples the dynamic-pressure scale at fixed density, but the coefficients may also change, so the force need not exactly quadruple. The direction of force and its line of action matter for structural loading. This is a conceptual aerodynamic framework, not flight-operating advice.",
  "visual": "Identify incoming flow direction, force components and chosen reference area. Vary the illustrative quantities and distinguish changes in coefficient from changes in dynamic pressure.",
  "terms": [
   {
    "term": "Relative airflow",
    "definition": "Fluid velocity relative to the body under consideration."
   },
   {
    "term": "Lift",
    "definition": "Aerodynamic force component perpendicular to the chosen incoming-flow direction."
   },
   {
    "term": "Drag",
    "definition": "Aerodynamic force component along the flow-relative axial direction, opposing relative motion in the usual convention."
   },
   {
    "term": "Reference area",
    "definition": "Specified area used to define aerodynamic coefficients."
   },
   {
    "term": "Aerodynamic coefficient",
    "definition": "Dimensionless normalisation of a force or moment using stated reference quantities."
   }
  ]
 },
 "gas-turbines": {
  "links": [
   "math:algebra",
   "math:definite-integration",
   "phys:thermodynamic-laws",
   "phys:fluid-dynamics"
  ],
  "mechanism": "A civil gas turbine uses a steady stream of air as a working fluid. A compressor raises the pressure through work input, heat addition increases energy, and a turbine extracts shaft work to drive the compressor or fan. A nozzle or fan flow transfers momentum to the surroundings. The ideal Brayton cycle abstracts these processes into thermodynamic state changes; actual engines involve flow losses, efficiencies and variable gas properties.",
  "implication": "Cycle efficiency measures net useful work relative to specified heat input for the ideal cycle, while an aircraft propulsion system's performance also depends on the way momentum is imparted to air. Thrust is a force, power is a rate of energy transfer and fuel consumption is a mass rate; comparing one alone does not establish overall efficiency. Use the schematic only to understand functions and energy balances, not to infer settings, limits or real engine operating procedures.",
  "visual": "Trace the conceptual gas flow through compressor, heat addition, turbine and exhaust, then follow the separate shaft-work path to the driven component.",
  "terms": [
   {
    "term": "Compressor",
    "definition": "Flow machine increasing gas pressure through work input."
   },
   {
    "term": "Turbine",
    "definition": "Flow machine extracting shaft work from fluid energy."
   },
   {
    "term": "Brayton cycle",
    "definition": "Idealised thermodynamic cycle commonly used to introduce gas-turbine principles."
   },
   {
    "term": "Shaft work",
    "definition": "Mechanical work transferred across a system boundary by rotation."
   },
   {
    "term": "Propulsive efficiency",
    "definition": "Ratio of useful propulsive power to a defined rate of mechanical energy supplied to the propulsive flow."
   }
  ]
 },
 "civil-turbofan": {
  "links": [
   "math:linear-systems",
   "math:algebra",
   "phys:fluid-dynamics",
   "phys:thermodynamic-laws"
  ],
  "mechanism": "In a conceptual turbofan, inlet flow divides into a core stream and a bypass stream. The core passes through compression, heat addition and turbines; the fan also accelerates bypass air around the core. Bypass ratio compares bypass mass flow rate with core mass flow rate. It does not mean that every individual flow speed or pressure has the same ratio, and the streams can have different thermodynamic states.",
  "implication": "If total inlet mass flow is known, the ratio and continuity give two equations for the two stream mass flows under a simplified split with no extra transfer. Increasing flow mass and changing velocity increment are different ways of changing momentum rate. Actual component and installation performance depends on operating condition, architecture and losses. Station names and conceptual flow directions help read energy and mass balances but are not an operating or maintenance procedure.",
  "visual": "Follow the two coloured conceptual streams and identify their shared inlet and separate flow paths. Compare mass flow rates at the split, not merely arrow widths.",
  "terms": [
   {
    "term": "Core stream",
    "definition": "Flow through the gas generator's principal thermodynamic path."
   },
   {
    "term": "Bypass stream",
    "definition": "Fan-driven flow that passes around rather than through the gas-generator core."
   },
   {
    "term": "Bypass ratio",
    "definition": "Bypass mass flow rate divided by core mass flow rate."
   },
   {
    "term": "Mass-flow split",
    "definition": "Division of incoming mass flow between distinct streams."
   },
   {
    "term": "Station",
    "definition": "Defined reference location in a thermodynamic or flow schematic."
   }
  ]
 },
 "civil-components": {
  "links": [
   "math:related-rates",
   "math:algebra",
   "phys:thermodynamic-laws",
   "phys:fluid-dynamics",
   "phys:rotation"
  ],
  "mechanism": "Each component in a civil gas-turbine schematic has a different purpose. A compressor receives shaft power and raises gas total enthalpy; heat addition raises energy of the gas; a turbine transfers some of that energy into shaft work. A nozzle exchanges available energy with directed flow velocity, while ducts and flow passages may incur total-pressure losses. Static pressure changes and total-pressure losses are not interchangeable descriptions.",
  "implication": "Work terms and enthalpy changes can be related through steady-flow energy accounting for defined control volumes. Actual components are irreversible, meaning temperature or pressure changes differ from ideal reversible references. Mechanical coupling means one component's work must account for connected shaft demands, while gas flow conditions determine available energy. The simplified schematic supports conceptual comparison, not diagnosis, adjustment, performance prediction or operation of a real engine.",
  "visual": "Trace energy and shaft-power arrows between component blocks. Identify which component receives work and which produces it, together with the gas stream carrying energy.",
  "terms": [
   {
    "term": "Total enthalpy",
    "definition": "Static enthalpy plus kinetic energy per unit mass under the stated flow model."
   },
   {
    "term": "Shaft power",
    "definition": "Mechanical work rate transmitted by a rotating shaft."
   },
   {
    "term": "Pressure ratio",
    "definition": "Ratio of pressures measured at specified component stations using a stated pressure definition."
   },
   {
    "term": "Component efficiency",
    "definition": "Comparison of real energy transfer with a specified ideal reference process."
   },
   {
    "term": "Total pressure loss",
    "definition": "Reduction in stagnation pressure associated with irreversible flow effects under stated definitions."
   }
  ]
 },
 "vibration": {
  "links": [
   "math:ode-second-order",
   "math:complex-polar",
   "math:fourier-series",
   "phys:oscillators",
   "phys:normal-modes"
  ],
  "mechanism": "A simple oscillator has inertia, a restoring force and often damping. Displacing it from equilibrium stores elastic energy; releasing it allows energy to exchange with kinetic energy. Natural frequency describes the free-oscillation rate for the ideal model, while damping dissipates energy and changes how the response decays. An external periodic force creates a forced response that depends on forcing frequency, amplitude and phase as well as natural frequency.",
  "implication": "A supported structure has multiple possible coordinates and corresponding modes, unlike a single mass–spring sketch. Near a mode, even moderate forcing can create a large response if it couples to that mode; damping limits the amplitude. In free vibration initial displacement and velocity determine which motions appear. A frequency match by itself does not predict stress or vibration level without forcing, damping, mode shape and boundary conditions.",
  "visual": "Change mass, stiffness, damping or forcing in the oscillator laboratory and compare free decay, oscillation period and forced amplification under the chosen model.",
  "terms": [
   {
    "term": "Restoring force",
    "definition": "Force tending to return a displaced system towards equilibrium."
   },
   {
    "term": "Damping",
    "definition": "Mechanism dissipating or removing mechanical oscillation energy."
   },
   {
    "term": "Free vibration",
    "definition": "Motion after initial disturbance without continuing applied dynamic forcing."
   },
   {
    "term": "Forced vibration",
    "definition": "Motion caused by continuing time-dependent excitation."
   },
   {
    "term": "Resonance",
    "definition": "Strong response associated with forcing near a resonant frequency and appropriate participation."
   }
  ]
 },
 "modal": {
  "links": [
   "math:eigenvalues",
   "math:spectral-decomposition",
   "math:ode-systems",
   "phys:normal-modes",
   "phys:oscillators"
  ],
  "mechanism": "A discretised structural model has a vector of displacement coordinates. A mode shape is a pattern of their relative movement that can oscillate at a characteristic frequency in a linear model. It is an eigenvector of the structural stiffness–mass problem; its absolute scale and overall sign are arbitrary until a convention is chosen. A mode plot may be exaggerated so that its shape is visible, but that plotted amplitude is not a predicted operating displacement.",
  "implication": "Modal analysis provides frequencies and spatial patterns that can help explain measured vibration peaks and guide further response analysis. A load at a node or direction with small modal displacement may excite the mode weakly. Actual response also depends on forcing spectrum, damping and boundary representation. Compare measured and predicted mode shapes with consistent coordinate locations and normalisation where possible, not just eigenfrequency values.",
  "visual": "Compare the normalised shapes in the diagram; look for nodes, relative motion directions and differences between modes, not the displayed maximum amplitude.",
  "terms": [
   {
    "term": "Mode shape",
    "definition": "Relative displacement pattern of a natural vibration mode."
   },
   {
    "term": "Modal node",
    "definition": "Location or component having zero motion in a specified mode."
   },
   {
    "term": "Modal mass",
    "definition": "Effective inertia associated with a chosen mode normalisation."
   },
   {
    "term": "Modal stiffness",
    "definition": "Elastic stiffness associated with a chosen modal coordinate."
   },
   {
    "term": "Normalisation",
    "definition": "Scale convention applied to a mode vector."
   }
  ]
 },
 "frequency-response": {
  "links": [
   "math:complex-polar",
   "math:laplace-transform",
   "math:fourier-transform",
   "phys:oscillators",
   "phys:normal-modes"
  ],
  "mechanism": "A frequency response function describes the steady harmonic output per harmonic input of a linear system as frequency varies. Displacement per force has compliance units; acceleration per force is a different response measure. The complex response contains magnitude and phase, which describe amplification and lag. The peak frequency of a damped response can differ from the undamped natural frequency, depending on response type and damping.",
  "implication": "When a periodic disturbance acts on a structure, dynamic response can be larger or smaller than the static response at the same force amplitude. Low-frequency motion can resemble quasistatic deformation; high-frequency inertia can limit displacement. Damping changes both the shape of the peak and phase behaviour. A frequency response is conditional on the specified loading and measured coordinate, so a mode absent in one measured transfer path may appear strongly in another.",
  "visual": "Adjust forcing frequency and damping in the FRF laboratory. Read the amplitude ratio in relation to the appropriate static reference and track the resonant peak.",
  "terms": [
   {
    "term": "Frequency response function",
    "definition": "Complex ratio of harmonic output to harmonic input at a stated frequency."
   },
   {
    "term": "Compliance",
    "definition": "Displacement per force in the relevant static or dynamic context."
   },
   {
    "term": "Phase lag",
    "definition": "Relative delay expressed as an angle between sinusoidal signals."
   },
   {
    "term": "Dynamic amplification",
    "definition": "Response amplitude relative to a stated reference amplitude."
   },
   {
    "term": "Transfer path",
    "definition": "Specified input location/direction and output location/direction combination."
   }
  ]
 },
 "modal-superposition": {
  "links": [
   "math:vector-spaces",
   "math:spectral-decomposition",
   "math:ode-systems",
   "phys:normal-modes",
   "phys:oscillators"
  ],
  "mechanism": "For a linear system, the total displacement can be expressed as a sum of mode shapes each multiplied by a time-dependent modal coordinate. The mode shapes form a useful basis under stated conditions, and appropriate mass orthogonality decouples ideal undamped equations. Modal coordinates are coefficients describing how much each shape contributes at a given moment, not individual physical node displacements.",
  "implication": "Retaining fewer modes can reduce computational effort, but omitted modes may matter for local stress, high-frequency excitation or static correction. A load excites modes through its projection onto their shapes rather than simply by proximity to a frequency. Reconstruct physical displacement by summing each modal contribution with consistent normalisation. Proportional damping is a special assumption that can simplify modal equations; general damping may couple them.",
  "visual": "Inspect the individual normalised bending-like shapes and imagine adding their signed contributions at the same location; a cancelled contribution at one point can remain elsewhere.",
  "terms": [
   {
    "term": "Modal coordinate",
    "definition": "Time-dependent coefficient multiplying a chosen mode shape."
   },
   {
    "term": "Mode basis",
    "definition": "Collection of mode vectors used to represent physical displacement."
   },
   {
    "term": "Mass orthogonality",
    "definition": "Orthogonality of modes under the mass-matrix inner product for the relevant symmetric eigenproblem."
   },
   {
    "term": "Modal truncation",
    "definition": "Approximation retaining only a subset of modes."
   },
   {
    "term": "Proportional damping",
    "definition": "Special damping model formulated as a combination of mass and stiffness matrices or equivalent modal form."
   }
  ]
 },
 "time-integration": {
  "links": [
   "math:ode-numerical",
   "math:numerical-errors",
   "math:fourier-transform",
   "phys:oscillators",
   "phys:computational-physics"
  ],
  "mechanism": "Transient structural analysis follows how displacement, velocity and acceleration evolve through time. A numerical time integration scheme approximates the governing differential equations at a sequence of time steps. Accuracy is linked to how well the step resolves relevant physical time scales; stability is a property of the method and modeled problem governing whether numerical disturbances grow uncontrollably. These are related but distinct checks.",
  "implication": "A time step can be stable but too large to capture an oscillation's amplitude or phase. Explicit and implicit methods have different stability restrictions and computational costs; a stable implicit calculation is not automatically accurate. Compare response using smaller time steps while keeping physical load history consistent, and check energy or equilibrium measures suited to the model. Output recording intervals also affect what is visible even if the solver used smaller internal steps.",
  "visual": "Compare time samples of the harmonic response at different intervals. Observe how coarse sampling can misrepresent oscillation and why internal integration and recording rate are separate considerations.",
  "terms": [
   {
    "term": "Time step",
    "definition": "Interval between successive numerical solution states."
   },
   {
    "term": "Numerical stability",
    "definition": "Bounded growth behaviour of perturbations for a specified numerical method and problem."
   },
   {
    "term": "Temporal accuracy",
    "definition": "Closeness of an approximate time-dependent solution to its reference."
   },
   {
    "term": "Explicit integration",
    "definition": "Time-stepping approach advancing from available previous-state information without solving the same implicit future-state system."
   },
   {
    "term": "Implicit integration",
    "definition": "Time-stepping approach involving equations containing unknown advanced-time states."
   }
  ]
 },
 "cfd-method": {
  "links": [
   "math:vector-fields",
   "math:surface-volume-integrals",
   "math:pde-numerical",
   "phys:fluid-dynamics",
   "phys:computational-physics"
  ],
  "mechanism": "Computational fluid dynamics approximates fluid conservation laws on a finite mesh. A finite-volume method integrates a balance over each cell; mass, momentum and energy are transported through cell faces by fluxes. The face flux must be treated consistently between adjacent cells to preserve conservation across the shared boundary. Pressure and velocity fields are coupled because they must satisfy momentum and continuity together under the chosen formulation.",
  "implication": "A reported small iterative residual indicates progress in solving discrete equations but does not establish mesh independence or physical validity. Turbulence modeling, walls, inlet and outlet conditions, time dependence and numerical diffusion can change the result. Inspect mass imbalance, relevant force or pressure-drop trends and mesh/time-step sensitivity, then compare with appropriate benchmarks or test data. Assess the quantity of interest rather than interpreting only a smooth velocity picture.",
  "visual": "Follow incoming and outgoing arrows on the control-volume schematic. Compare net face transport with accumulation or sources under the stated steady or transient condition.",
  "terms": [
   {
    "term": "Control volume",
    "definition": "Selected finite region over which conservation is enforced."
   },
   {
    "term": "Face flux",
    "definition": "Transport rate through a cell face."
   },
   {
    "term": "Numerical diffusion",
    "definition": "Artificial smoothing introduced by a discretisation."
   },
   {
    "term": "Turbulence model",
    "definition": "Approximation for unresolved turbulent effects in the chosen equations."
   },
   {
    "term": "Conservation residual",
    "definition": "Difference remaining in a discrete balance equation."
   }
  ]
 },
 "manufacturing": {
  "links": [
   "math:algebra",
   "math:probability-bayes",
   "math:uncertainty-calculus",
   "phys:experimental-physics"
  ],
  "mechanism": "A nominal CAD dimension describes intended geometry. A tolerance establishes a permitted range under the drawing's specified definition; actual manufactured size varies due to process capability, tooling, measurement and other factors. A fit depends on actual mating dimensions and geometry, so tolerance ranges determine possible clearance or interference. Geometric requirements such as form, orientation and position represent different aspects of geometry from size alone.",
  "implication": "For a simple cylindrical shaft and hole, minimum size clearance occurs with the smallest allowed hole and largest allowed shaft, under the stated size-only idealisation. That arithmetic does not address alignment, form, surface condition, temperature or actual assembly behavior. Manufacturing and inspection must use applicable documentation, datums and calibrated measurement methods. Design intent is communicated through verifiable requirements; a dimension without an appropriate interpretation or measurement basis may not fully constrain function.",
  "visual": "Compare nominal sizes and tolerance intervals for the mating parts; identify the extreme combinations giving minimum and maximum possible size clearance.",
  "terms": [
   {
    "term": "Nominal dimension",
    "definition": "Defined intended size used as a reference."
   },
   {
    "term": "Tolerance",
    "definition": "Permitted variation of a specified characteristic."
   },
   {
    "term": "Clearance",
    "definition": "Positive size difference allowing space between mating features in the stated representation."
   },
   {
    "term": "Interference",
    "definition": "Negative size clearance in a mating-size comparison."
   },
   {
    "term": "Datum",
    "definition": "Theoretically exact reference established from a specified feature under the applicable definition."
   }
  ]
 },
 "circuits": {
  "links": [
   "math:linear-systems",
   "math:complex-polar",
   "math:laplace-transform",
   "phys:electrostatics",
   "phys:circuits-ac",
   "phys:magnetism-induction"
  ],
  "mechanism": "Voltage is electrical potential difference, representing energy transfer per unit charge. Current is charge flow rate; resistance of an ideal ohmic component relates voltage drop to current. Circuit diagrams represent electrical connections, not necessarily the physical routing of wires. Charge conservation gives current balance at a node; energy accounting gives loop voltage relations for ordinary lumped circuits under their assumptions.",
  "implication": "A sensor may produce a voltage, current, resistance change or another signal in response to a physical quantity. Its associated circuit converts that response into a measurable signal; loading, supply conditions, noise and calibration can affect the reading. AC impedances account for phase and frequency dependence where relevant. An electrical schematic and an ideal circuit calculation clarify principles, but real avionics work requires applicable approved documentation and procedures; this laboratory is educational only.",
  "visual": "Vary resistances and supply voltage in the ideal circuit lab and compare current, voltage drops and power. Check the sum of voltage drops and the current shared by series components.",
  "terms": [
   {
    "term": "Voltage",
    "definition": "Electric potential difference between two points."
   },
   {
    "term": "Current",
    "definition": "Rate of electric charge transfer."
   },
   {
    "term": "Resistance",
    "definition": "Opposition to current defined by voltage-to-current relation for an ohmic model."
   },
   {
    "term": "Circuit node",
    "definition": "Set of electrically connected points treated as a common potential in a lumped circuit."
   },
   {
    "term": "Sensor calibration",
    "definition": "Establishing the relation between sensor indication and reference quantity."
   }
  ]
 },
 "feedback": {
  "links": [
   "math:laplace-transform",
   "math:ode-systems",
   "math:complex-polar",
   "phys:oscillators",
   "phys:circuits-ac"
  ],
  "mechanism": "A feedback system compares a measured output with a desired reference and uses their difference to influence an actuator or input. The plant is the physical process being controlled; the controller converts information about error into an action. A closed loop can reduce sensitivity to some disturbances, but delays, dynamics and measurement errors change how it responds. Negative feedback refers to the sign of the corrective action around a defined operating point.",
  "implication": "Increasing loop gain may reduce steady-state tracking error in an ideal static model, yet in a dynamic system phase lag can cause overshoot, oscillation or instability. Stability is about the response to disturbances and initial conditions, not simply low steady error. Saturation and actuator limits can invalidate a linear analysis. Define signals and units at each block, distinguish desired and measured output, and assess both steady and transient behaviour before drawing conclusions about a real control system.",
  "visual": "Trace the reference, comparison, controller, plant and measurement paths in the block diagram; identify which signal returns to the comparator and which represents output.",
  "terms": [
   {
    "term": "Reference signal",
    "definition": "Desired input value or trajectory for a controlled output."
   },
   {
    "term": "Plant",
    "definition": "Physical process or system being controlled."
   },
   {
    "term": "Controller",
    "definition": "Algorithm or device determining control action from available signals."
   },
   {
    "term": "Feedback error",
    "definition": "Difference between reference and measured output under the selected convention."
   },
   {
    "term": "Loop gain",
    "definition": "Product or frequency-dependent combination of gains around the feedback loop."
   }
  ]
 },
 "aircraft-systems": {
  "links": [
   "math:algebra",
   "math:related-rates",
   "math:ode-systems",
   "phys:fluid-statics",
   "phys:fluid-dynamics",
   "phys:circuits-ac"
  ],
  "mechanism": "An aircraft system is a collection of interacting functions, components and interfaces that together support a required capability. A generic hydraulic actuator uses pressure difference on effective area to produce force and flow to produce movement; electrical sensing and control may command or monitor its position. The power supply, command path, load path and feedback path are distinct even though they influence each other.",
  "implication": "A system-level view asks what function is required, what energy and information cross each interface, and how faults may affect other functions. Redundancy is not simply two copies if they depend on common supplies or conditions. Assurance requires evidence that specified requirements are met, including relevant failure scenarios and interfaces. The generic laboratory actuator illustrates physical pressure, flow and force relationships only; it is not operational or maintenance instruction for any actual aircraft type.",
  "visual": "Trace the functional chain from command through power conversion to actuator movement and sensor feedback. Identify which arrows carry energy and which carry information.",
  "terms": [
   {
    "term": "System function",
    "definition": "Required behaviour or capability delivered by a system."
   },
   {
    "term": "Actuator",
    "definition": "Component converting supplied energy into commanded physical action."
   },
   {
    "term": "Effective area",
    "definition": "Area relevant to the net force produced by a specified pressure difference."
   },
   {
    "term": "Interface",
    "definition": "Physical, functional or informational boundary between elements."
   },
   {
    "term": "Common-cause dependency",
    "definition": "Shared condition or resource that can affect multiple system elements."
   }
  ]
 },
 "orbits": {
  "links": [
   "math:conics",
   "math:vector-algebra",
   "math:derivatives",
   "phys:gravitation",
   "phys:mechanical-energy"
  ],
  "mechanism": "An orbit is motion under gravitational attraction without a fixed mechanical track. For an ideal two-body circular orbit, gravity supplies inward acceleration; velocity is tangent to the circular path. The balance gives the orbital speed for that radius and central gravitational parameter. In an elliptical orbit speed varies with radius, and energy and angular momentum determine the ideal shape and timing.",
  "implication": "A larger circular orbit has lower speed but larger orbital period and less negative specific mechanical energy in the simple model. Radius is measured from the central body's centre, not altitude above its surface. Real orbit predictions may require nonspherical gravity, atmospheric effects, other bodies or propulsion; the two-body model establishes a useful reference rather than a complete mission calculation. Connect the geometrical conic and mechanical conservation laws to understand why an orbit is a possible physical state.",
  "visual": "Compare orbital radius, tangent velocity and inward acceleration in the circular-orbit visual; then explore eccentricity on the Physics gravitation page.",
  "terms": [
   {
    "term": "Gravitational parameter",
    "definition": "Product of gravitational constant and central mass in a simplified two-body model."
   },
   {
    "term": "Orbital radius",
    "definition": "Distance from the central body's centre to the orbiting object."
   },
   {
    "term": "Altitude",
    "definition": "Height above a specified reference surface, not generally central radius."
   },
   {
    "term": "Specific orbital energy",
    "definition": "Mechanical orbital energy per unit orbiting mass."
   },
   {
    "term": "Centripetal acceleration",
    "definition": "Inward acceleration associated with changing direction of motion on a curved path."
   }
  ]
 },
 "systems-requirements": {
  "links": [
   "math:sets-notation",
   "math:statistical-inference",
   "phys:experimental-physics"
  ],
  "mechanism": "A requirement describes what behaviour or constraint a system must satisfy in a way that can be assessed. A stakeholder need may be broad, whereas a measurable requirement specifies conditions, quantity, acceptable limits and a verification method or evidence basis. Interfaces capture how components interact and where responsibility and properties must be defined. A design solution is not necessarily the same as the requirement it satisfies.",
  "implication": "Traceability connects a need to requirements, corresponding design elements and verification evidence. If a sensing system's accuracy requirement changes, that change may affect calibration, environmental constraints, software and validation evidence. Separate verification of compliance with a defined requirement from validation that the requirement addresses intended use. Clear requirements make technical decisions reviewable; ambiguity should be resolved through appropriate stakeholders rather than silently assumed.",
  "visual": "Follow the traceability diagram from need to requirement, design and independent evidence. Identify any missing connection between the result and the requirement it is intended to support.",
  "terms": [
   {
    "term": "Stakeholder need",
    "definition": "Capability or concern expressed by a party with a relevant interest."
   },
   {
    "term": "Requirement",
    "definition": "Defined necessary property or behaviour that can be assessed."
   },
   {
    "term": "Interface requirement",
    "definition": "Specified condition governing interaction between system elements."
   },
   {
    "term": "Verification evidence",
    "definition": "Evidence demonstrating satisfaction of a specified requirement."
   },
   {
    "term": "Requirements traceability",
    "definition": "Documented relationships linking needs, requirements, design and evidence."
   }
  ]
 },
 "reliability": {
  "links": [
   "math:random-variables",
   "math:probability-bayes",
   "math:statistical-inference",
   "phys:experimental-physics"
  ],
  "mechanism": "Reliability in a defined context is the probability that a system performs its required function for a specified duration and conditions. A hazard rate describes the instantaneous failure-event rate conditional on survival to that time. A constant hazard model produces exponential survival, but real populations can exhibit early failures, changing exposure or wear-out. Availability is different because repair and downtime also matter.",
  "implication": "For independent elements required to function together, series reliability is the product of individual reliabilities under the stated event definitions and independence assumption. Shared power, environment, manufacturing or maintenance can break independence. Redundant architecture may improve some failure scenarios without addressing a common cause. Define the required function, exposure and data source and assess uncertainty; simplified reliability arithmetic is an educational example, not certification or safety assurance evidence for a specific system.",
  "visual": "Compare survival curves over time and the independent-series model. Notice that constant hazard does not imply a constant fraction of the original population failing every interval.",
  "terms": [
   {
    "term": "Reliability",
    "definition": "Probability of performing a defined function through a specified interval and conditions."
   },
   {
    "term": "Survival probability",
    "definition": "Probability that the specified failure event has not occurred by a given time."
   },
   {
    "term": "Hazard rate",
    "definition": "Instantaneous failure-event rate conditional on survival to that time."
   },
   {
    "term": "Availability",
    "definition": "Fraction or probability of being able to perform when required, considering relevant repair and downtime."
   },
   {
    "term": "Common-cause failure",
    "definition": "Shared cause affecting multiple components or functions."
   }
  ]
 },
 "measurement": {
  "links": [
   "math:descriptive-data",
   "math:statistical-inference",
   "math:uncertainty-calculus",
   "phys:experimental-physics"
  ],
  "mechanism": "A measurement is an estimate of a defined quantity, not an exact reading of its true value. Repeat readings may vary due to instrument resolution, environmental variation and noise, while a systematic effect can shift them together. Calibration establishes the relation between instrument indication and a reference under stated conditions; it does not eliminate all uncertainty or guarantee correct use outside that range.",
  "implication": "Compare measured values with a model only after matching physical location, quantity, units and operating conditions. Standard deviation describes spread of individual readings; uncertainty of an estimated mean can reduce with independent repeats, but shared bias does not vanish merely by averaging. Record calibration, resolution, procedure and uncertainty contributions, and report a result with an appropriate uncertainty statement rather than excessive digits.",
  "visual": "Examine repeated readings around their sample mean; distinguish scatter of readings from the possible offset between their mean and the reference.",
  "terms": [
   {
    "term": "Measurand",
    "definition": "Quantity intended to be measured with stated definition and conditions."
   },
   {
    "term": "Repeatability",
    "definition": "Agreement of repeated measurements under specified same conditions."
   },
   {
    "term": "Bias",
    "definition": "Systematic difference of an estimate from a relevant reference expectation."
   },
   {
    "term": "Resolution",
    "definition": "Smallest indication change a measurement system can distinguish under stated conditions."
   },
   {
    "term": "Calibration",
    "definition": "Establishment of relation between instrument indication and reference values."
   }
  ]
 },
 "uncertainty": {
  "links": [
   "math:uncertainty-calculus",
   "math:partial-total",
   "math:random-variables",
   "phys:experimental-physics"
  ],
  "mechanism": "A calculated output depends on input values, each with uncertainty. A sensitivity coefficient describes the local change in output due to a small change of one input with others fixed. Linear propagation approximates combined output uncertainty from these derivatives and the input uncertainty relationships. If two inputs are correlated, their covariance contributes; treating them as independent can overstate or understate the output uncertainty.",
  "implication": "For stress computed as force divided by area, uncertainty in both measurements influences the result, and the sign of each sensitivity indicates whether increasing an input raises or lowers stress. An uncertainty budget records contributions and assumptions about distributions, dependence and measurement or model effects. A worst-case range, standard uncertainty and coverage interval answer different questions. Strong nonlinearity or poorly described distributions may require a more suitable propagation method.",
  "visual": "Compare sensitivity-weighted contributions in the diagram; identify the largest contribution to combined uncertainty rather than simply the input with largest numerical uncertainty.",
  "terms": [
   {
    "term": "Standard uncertainty",
    "definition": "Uncertainty expressed as a standard deviation under the selected interpretation."
   },
   {
    "term": "Sensitivity coefficient",
    "definition": "Partial derivative of output with respect to an input near a specified estimate."
   },
   {
    "term": "Covariance",
    "definition": "Measure of how two uncertain quantities vary together."
   },
   {
    "term": "Combined uncertainty",
    "definition": "Output uncertainty obtained by propagating contributing input uncertainties."
   },
   {
    "term": "Coverage interval",
    "definition": "Interval intended to contain values with a specified coverage probability under stated assumptions."
   }
  ]
 },
 "model-correlation": {
  "links": [
   "math:statistical-inference",
   "math:uncertainty-calculus",
   "phys:experimental-physics",
   "phys:computational-physics"
  ],
  "mechanism": "A test result and a model prediction can be comparable only when they represent the same observable under comparable conditions. The difference is a discrepancy; it may reflect measurement uncertainty, input uncertainty, numerical error or missing physics. Agreement at one operating point can occur by cancellation of errors. A trend across conditions, together with uncertainty, is more informative than a single rounded result.",
  "implication": "Define comparison metrics and tolerances in advance where appropriate, record spatial locations and conditions, and assess both test and simulation uncertainty on a consistent basis. Calibration adjusts parameters using data, but independent cases are valuable for evaluating predictive capability. Correlation is not automatically evidence of causation or full validity. Report strengths and unexplained differences, and make conclusions specific to the assessed use and range.",
  "visual": "Compare measured and predicted trends at the same locations or loading levels. Inspect residuals and uncertainty bands, not just whether lines visually overlap.",
  "terms": [
   {
    "term": "Observable",
    "definition": "Physical quantity accessible to a defined measurement or prediction."
   },
   {
    "term": "Comparison residual",
    "definition": "Difference between model prediction and corresponding observation."
   },
   {
    "term": "Uncertainty budget",
    "definition": "Documented contributions to a reported uncertainty."
   },
   {
    "term": "Independent validation case",
    "definition": "Comparison data not used to fit the relevant model parameters."
   },
   {
    "term": "Predictive range",
    "definition": "Defined conditions over which model performance is assessed."
   }
  ]
 }
};
