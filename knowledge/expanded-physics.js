/* Original expanded undergraduate refresher lessons. Private course materials are not included. */
window.SFS_CHAPTERS.push(...[
 {
  "id": "phys:kinematics-dynamics",
  "section": "Physics",
  "topic": "Classical mechanics",
  "title": "Motion, Newton's laws and inertial frames",
  "aliases": [
   "kinematics",
   "acceleration",
   "Newton law",
   "free body",
   "inertia",
   "projectile"
  ],
  "prerequisites": [
   "math:parametric-differentiation",
   "math:vector-algebra"
  ],
  "related": [
   "eng:free-body",
   "eng:equilibrium",
   "math:ode-first-order",
   "phys:mechanical-energy"
  ],
  "demo": "projectile",
  "terms": [
   [
    "Inertial frame",
    "Reference frame in which force-free bodies move with constant velocity."
   ],
   [
    "Acceleration",
    "Time derivative of velocity, including direction change."
   ],
   [
    "Momentum",
    "Mass times velocity for fixed-mass nonrelativistic particle."
   ]
  ],
  "equations": [
   [
    "Newton law",
    "ΣF=dp/dt",
    "Inertial frame; fixed mass gives ma.",
    "Net force changes momentum."
   ],
   [
    "Constant acceleration",
    "r=r₀+v₀t+½at²",
    "Constant acceleration vector.",
    "Integrated kinematics."
   ],
   [
    "Ideal projectile range",
    "R=u²sin(2θ)/g",
    "Same-level flight, uniform g, negligible drag.",
    "Horizontal displacement until landing."
   ]
  ],
  "sections": [
   [
    "Kinematics",
    [
     "The position vector r(t) records the location of the moving body relative to a chosen origin at time t. Velocity v=dr/dt and acceleration a=dv/dt are vectors. Speed is |v|, not velocity component. For constant acceleration, v=v₀+at and r=r₀+v₀t+½at². Differentiating checks both. Relative velocity is the difference of velocities when using Galilean inertial frames at speeds far below c."
    ]
   ],
   [
    "Dynamics",
    [
     "Now connect the measured acceleration to its cause using Newton's second law d p/dt=ΣF, with momentum p=mv for fixed mass at nonrelativistic speeds. In an inertial frame a net force changes momentum. Draw all external forces and distinguish interactions: action–reaction forces act on different bodies. In a rotating frame inertial terms such as Coriolis arise from changing coordinates, not new contact forces."
    ]
   ],
   [
    "Worked projectile",
    [
     "Resolve the launch velocity into horizontal and vertical parts: neglecting drag, x=u cosθ t and y=u sinθ t−gt²/2 relative to the launch point. For same-level landing and positive vertical component, flight time 2u sinθ/g, range u² sin2θ/g. Gravity changes vertical velocity, not horizontal velocity. At apex acceleration remains −g even though v_y=0."
    ]
   ],
   [
    "Why models differ",
    [
     "The free-flight examples do not include constraints; a surface or joint can exert forces normal to the permitted direction of motion. Friction may oppose relative sliding or prevent it up to a static limit. Real aerospace trajectories involve changing gravity, aerodynamic and propulsion forces; constant-g range is only a teaching idealisation. Use conservation equations and consistent frames, not memorised SUVAT regardless of assumptions."
    ]
   ]
  ],
  "exercises": [
   [
    "Does a projectile have zero acceleration at apex?",
    "No; approximately g downward in ideal model."
   ]
  ],
  "description": "Distinguish descriptions of motion from causes of acceleration, including reference frames and constrained motion.",
  "exercise": [
   "A 2 kg body has net force 6 N. Acceleration?",
   "3 m/s² along force."
  ]
 },
 {
  "id": "phys:mechanical-energy",
  "section": "Physics",
  "topic": "Classical mechanics",
  "title": "Work, energy, momentum and collisions",
  "aliases": [
   "work energy theorem",
   "potential",
   "impulse",
   "collision",
   "centre of mass"
  ],
  "prerequisites": [
   "phys:kinematics-dynamics",
   "math:surface-volume-integrals"
  ],
  "related": [
   "eng:energy",
   "eng:strain-energy",
   "phys:rotation",
   "phys:lagrangian-mechanics"
  ],
  "demo": "energy",
  "terms": [
   [
    "Work",
    "Integral of force component along displacement."
   ],
   [
    "Impulse",
    "Time integral of force, equal to momentum change."
   ],
   [
    "Conservative force",
    "Force derived from single-valued potential in domain."
   ]
  ],
  "equations": [
   [
    "Work-energy theorem",
    "W_net=Δ(½mv²)",
    "Fixed-mass particle, inertial frame.",
    "Net work changes kinetic energy."
   ],
   [
    "Impulse-momentum",
    "J=∫F dt=Δp",
    "Total force.",
    "Time accumulation of force."
   ],
   [
    "Conservative force",
    "F=−∇U",
    "Differentiable potential.",
    "Potential decreasing in force direction."
   ]
  ],
  "sections": [
   [
    "Work and kinetic energy",
    [
     "For a changing force and direction of travel, add all the infinitesimal dot products along the path to obtain scalar work W=∫F·dr. Dot Newton's law with v: F·v=m v·dv/dt=d(½mv²)/dt for constant mass. Integrate to obtain W_net=ΔK. Power is rate P=F·v."
    ]
   ],
   [
    "Conservative forces",
    [
     "For a conservative force, F=−∇U expresses the direction toward decreasing potential energy U, so work is −ΔU independent of the path. For spring F=−kx, U=½kx². If only conservative forces act, total mechanical K+U constant. Friction converts mechanical energy into internal energy; total energy conservation still applies to closed system."
    ]
   ],
   [
    "Momentum and impulse",
    [
     "Instead of summing force through distance, sum it through time: impulse J=∫F dt=Δp measures the change in momentum. For isolated systems internal pairs cancel, total momentum conserved. Centre of mass R=Σmᵢrᵢ/M moves as M R̈=Σ external F. In perfectly inelastic collision objects stick; momentum conserved, kinetic energy usually decreases. Elastic collisions conserve both momentum and kinetic energy."
    ]
   ],
   [
    "Example and meaning",
    [
     "Apply momentum conservation to the sticking example quantitatively: two equal masses, one initially at speed u and one stationary, move together at u/2. Initial K=½mu², final K=½(2m)(u/2)²=mu²/4, half as much. Lost kinetic energy becomes deformation, heat or sound. Energy conservation does not imply kinetic energy conservation; choose system boundary."
    ]
   ]
  ],
  "exercises": [
   [
    "If no net external impulse, what is conserved?",
    "Total momentum."
   ]
  ],
  "description": "Connect force integrated over displacement to energy, and force integrated over time to changes of momentum.",
  "exercise": [
   "Spring k=100 N/m compressed 0.1 m stores how much energy?",
   "0.5 J."
  ]
 },
 {
  "id": "phys:rotation",
  "section": "Physics",
  "topic": "Classical mechanics",
  "title": "Rigid-body rotation, torque and angular momentum",
  "aliases": [
   "moment of inertia",
   "angular momentum",
   "torque",
   "gyroscope",
   "rotational kinetic energy"
  ],
  "prerequisites": [
   "phys:mechanical-energy",
   "math:cross-product",
   "math:tensor-components"
  ],
  "related": [
   "eng:torsion",
   "eng:orbits",
   "phys:gravitation",
   "math:tensor-transform"
  ],
  "demo": "rotation",
  "terms": [
   [
    "Torque",
    "Moment of force about a specified point or axis."
   ],
   [
    "Moment of inertia",
    "Mass distribution measure weighted by squared distance to rotation axis."
   ],
   [
    "Precession",
    "Change in orientation of angular momentum or rotation axis under dynamics."
   ]
  ],
  "equations": [
   [
    "Torque balance",
    "τ_ext=dL/dt",
    "About fixed inertial origin, or centre of mass under standard rigid-body conditions.",
    "Angular momentum rate."
   ],
   [
    "Fixed-axis inertia",
    "I=∫r_perp² dm",
    "Specified mass distribution and axis.",
    "Rotational resistance to angular acceleration."
   ],
   [
    "Rigid-body energy",
    "K_rot=½ω·Iω",
    "Inertia tensor at centre of mass, rigid body.",
    "Rotational kinetic energy."
   ]
  ],
  "sections": [
   [
    "Angular quantities",
    [
     "The outer point of the rotating body moves faster because linear velocity about a fixed axis is v=ω×r, where r is its displacement from the axis and ω points along the rotation axis. Angular acceleration α=dω/dt, torque τ=r×F. About fixed inertial origin, angular momentum L=Σr×p and net external torque dL/dt. Translation of centre of mass and rotation about centre may be separated for a rigid body."
    ]
   ],
   [
    "Inertia",
    [
     "Quantify how mass distribution changes rotational response using moment of inertia I=∫r_perp² dm, summing each mass element weighted by squared perpendicular distance from the axis. For a solid uniform disk I=½MR², thin hoop MR². Fixed-axis kinetic energy K=½Iω². In three dimensions inertia tensor I maps angular velocity to angular momentum L=Iω, and L need not be parallel to ω."
    ]
   ],
   [
    "Gyroscopic motion",
    [
     "The torque changes angular momentum according to dL/dt=τ; a torque perpendicular to L changes its direction rather than magnitude to first order. For a rapidly spinning symmetric rotor under small steady torque, approximate precession magnitude Ω≈τ/L. Exact rigid-body Euler equations include changing body-frame components and nutation. MEMS and spinning rotors use different sensing physics; gyroscopic equations describe ideal angular dynamics."
    ]
   ],
   [
    "Applications",
    [
     "The effect of radius can also be understood using a skater: pulling mass inward lowers I, so with negligible external torque ω increases and internal work is required. Aircraft rigid-body dynamics involves coupled roll, pitch and yaw inertia. A balance of angular momentum is distinct from force equilibrium; check origin, axes, constraints and reference frame."
    ]
   ]
  ],
  "exercises": [
   [
    "If I halves at constant axial L, what happens to ω?",
    "Doubles."
   ]
  ],
  "description": "Understand rotational dynamics as a vector balance, including the role of mass distribution and inertia tensors.",
  "exercise": [
   "Disk mass 2 kg radius 0.5 m, I about centre?",
   "0.25 kg m²."
  ]
 },
 {
  "id": "phys:gravitation",
  "section": "Physics",
  "topic": "Classical mechanics",
  "title": "Gravitation, central forces and orbital mechanics",
  "aliases": [
   "Newton gravity",
   "central force",
   "Kepler",
   "escape speed",
   "orbital energy"
  ],
  "prerequisites": [
   "phys:mechanical-energy",
   "phys:rotation",
   "math:conics"
  ],
  "related": [
   "eng:orbits",
   "phys:stellar-physics",
   "phys:general-relativity"
  ],
  "demo": "orbit",
  "terms": [
   [
    "Central force",
    "Force directed along line to a fixed centre, with magnitude depending only on radial distance in central field models."
   ],
   [
    "Specific orbital energy",
    "Mechanical energy per unit orbiting mass in central gravitational model."
   ],
   [
    "Escape speed",
    "Minimum initial speed for zero asymptotic speed in ideal isolated gravitational field."
   ]
  ],
  "equations": [
   [
    "Gravitational potential",
    "U=−GMm/r",
    "Zero at infinity, point masses or spherical exterior.",
    "Attractive conservative interaction."
   ],
   [
    "Circular speed",
    "v_c=√(GM/r)",
    "Circular test-particle orbit.",
    "Gravity supplies centripetal acceleration."
   ],
   [
    "Vis-viva",
    "v²=GM(2/r−1/a)",
    "Kepler orbit, signed a for hyperbola.",
    "Energy determines speed at radius."
   ]
  ],
  "sections": [
   [
    "Inverse-square law",
    [
     "Write the inward inverse-square force as F=−GMm r̂/r² for two point masses or the exterior field of a spherically symmetric body; U=−GMm/r takes zero potential energy at infinity. Central force produces zero torque about centre, so angular momentum conserved and motion planar. Specific angular momentum h=r²θ̇ leads to constant areal velocity h/2, Kepler's second law."
    ]
   ],
   [
    "Circular orbit",
    [
     "In the free-falling circular orbit, gravity is the required centripetal acceleration: v²/r=GM/r², giving v=√(GM/r) and period 2π√(r³/GM). Specific energy ε=v²/2−GM/r=−GM/(2r). An orbiting spacecraft is in free fall, not beyond gravity."
    ]
   ],
   [
    "Conic orbits",
    [
     "The total specific energy used in the circular example generalises to a bound noncollision ellipse: ε=−GM/(2a), where a is its semi-major axis in the test-particle model. Vis-viva v²=GM(2/r−1/a). Parabolic escape ε=0, hyperbolic ε>0; escape speed from r is √(2GM/r) without further propulsion and with negligible other effects."
    ]
   ],
   [
    "Limits",
    [
     "The conic geometry is exact only for ideal two-body gravity; atmospheric drag, nonspherical gravity, other masses, thrust and relativistic effects can change it. Two-body equations use reduced mass or relative coordinate with gravitational parameter G(M+m); test-particle approximation assumes m≪M. Orbit energy and inclination are different aspects of motion."
    ]
   ]
  ],
  "exercises": [
   [
    "Why does areal velocity remain constant?",
    "Central force gives zero torque and constant angular momentum."
   ]
  ],
  "description": "Derive orbital energy and angular momentum constraints, distinguishing circular motion, ellipses and escape.",
  "exercise": [
   "Escape speed divided by circular speed at same r?",
   "√2."
  ]
 },
 {
  "id": "phys:lagrangian-mechanics",
  "section": "Physics",
  "topic": "Classical mechanics",
  "title": "Lagrangian and Hamiltonian mechanics",
  "aliases": [
   "generalised coordinate",
   "stationary action",
   "canonical momentum",
   "Hamilton equation",
   "Poisson bracket"
  ],
  "prerequisites": [
   "math:variational-principle",
   "phys:mechanical-energy"
  ],
  "related": [
   "math:groups-symmetry",
   "phys:quantum-states",
   "eng:modal"
  ],
  "demo": "phase-system",
  "terms": [
   [
    "Generalised coordinate",
    "Independent parameter describing configuration of mechanical system."
   ],
   [
    "Canonical momentum",
    "Derivative of Lagrangian with respect to generalised velocity."
   ],
   [
    "Hamiltonian",
    "Legendre transform of Lagrangian generating canonical time evolution."
   ]
  ],
  "equations": [
   [
    "Euler–Lagrange mechanics",
    "d/dt(∂L/∂q̇ᵢ)−∂L/∂qᵢ=0",
    "Regular conservative mechanics, fixed endpoint variation.",
    "Equations of motion."
   ],
   [
    "Hamilton equations",
    "q̇ᵢ=∂H/∂pᵢ; ṗᵢ=−∂H/∂qᵢ",
    "Canonical variables.",
    "First-order phase-space dynamics."
   ],
   [
    "Poisson bracket",
    "{f,g}=Σᵢ(∂qᵢf∂pᵢg−∂pᵢf∂qᵢg)",
    "Canonical differentiable functions.",
    "Generates Hamiltonian evolution."
   ]
  ],
  "sections": [
   [
    "Generalised coordinates",
    [
     "Choose the smallest independent set of coordinates qᵢ needed to specify the configuration, so a pendulum needs an angle rather than two independent Cartesian positions. L=T−V for conservative systems under usual conditions. Stationary action δ∫L dt=0 gives d/dt(∂L/∂q̇ᵢ)−∂L/∂qᵢ=0. Ideal holonomic constraints can be built into coordinates."
    ]
   ],
   [
    "Pendulum example",
    [
     "For that pendulum of length l and point mass m, the angular motion gives T=½ml²θ̇² and height change gives V=mgl(1−cosθ). Lagrange gives ml²θ̈+mgl sinθ=0. For small θ in radians sinθ≈θ and ω=√(g/l). This exposes physical geometry and approximation without explicitly solving string tension."
    ]
   ],
   [
    "Hamiltonian evolution",
    [
     "Rather than describe the state by positions and their rates, Hamiltonian mechanics uses coordinates qᵢ and canonical momenta pᵢ=∂L/∂q̇ᵢ; define H=Σpᵢq̇ᵢ−L when this change of variables is regular. Then q̇ᵢ=∂H/∂pᵢ, ṗᵢ=−∂H/∂qᵢ. For harmonic oscillator H=p²/(2m)+½kx². Energy contours in phase space are ellipses; Hamiltonian time evolution preserves phase-space volume under usual conditions."
    ]
   ],
   [
    "Symmetries and extensions",
    [
     "The coordinate-based description also exposes conservation laws: if L is independent of a coordinate, the corresponding canonical momentum is conserved. Time-independent L gives conserved H, although H is not always simple mechanical energy in every coordinate system. Poisson bracket {f,g}=Σ(∂q f∂p g−∂p f∂q g); df/dt={f,H}+∂f/∂t. Quantum commutators reflect related algebraic structure. Dissipation and nonholonomic constraints need extensions."
    ]
   ]
  ],
  "exercises": [
   [
    "For H=p²/(2m)+½kx² find ṗ.",
    "−kx."
   ]
  ],
  "description": "Formulate mechanics using coordinates and energy rather than explicitly solving every constraint force.",
  "exercise": [
   "What is canonical momentum for L=½m ẋ²−V(x)?",
   "m ẋ."
  ]
 },
 {
  "id": "phys:oscillators",
  "section": "Physics",
  "topic": "Oscillations, waves and acoustics",
  "title": "Free, damped and driven oscillations",
  "aliases": [
   "SHM",
   "resonance",
   "quality factor",
   "damping",
   "harmonic oscillator"
  ],
  "prerequisites": [
   "phys:mechanical-energy",
   "math:ode-second-order"
  ],
  "related": [
   "eng:vibration",
   "eng:frequency-response",
   "phys:normal-modes",
   "phys:quantum-potentials"
  ],
  "demo": "damping",
  "terms": [
   [
    "Simple harmonic motion",
    "Linear sinusoidal oscillation with acceleration proportional and opposite to displacement."
   ],
   [
    "Resonance",
    "Enhanced response when forcing couples strongly to system modes."
   ],
   [
    "Quality factor",
    "Dimensionless measure of stored energy relative to energy loss per cycle."
   ]
  ],
  "equations": [
   [
    "Natural frequency",
    "ω₀=√(k/m)",
    "Linear mass spring.",
    "Undamped angular frequency."
   ],
   [
    "Damped frequency",
    "ω_d=ω₀√(1−ζ²)",
    "0≤ζ<1.",
    "Oscillatory decay frequency."
   ],
   [
    "Harmonic phase lag",
    "φ=atan2(cω,k−mω²)",
    "Steady harmonic drive in linear model.",
    "Response lag relative to forcing."
   ]
  ],
  "sections": [
   [
    "Harmonic motion",
    [
     "A smooth potential near a stable equilibrium with positive curvature has leading quadratic form U≈U₀+½kx², giving restoring force −kx. Then x″+ω₀²x=0, ω₀=√(k/m). Solution A cos(ω₀t+φ) continually exchanges kinetic and potential energy. Frequency depends on mass and stiffness, not small amplitude in the linear model."
    ]
   ],
   [
    "Damping",
    [
     "Represent energy loss by a viscous resisting force −c ẋ, proportional to and opposing velocity for c≥0. For ζ<1, motion decays with envelope e^(−ζω₀t) at ω_d=ω₀√(1−ζ²); critical and overdamped cases have no sinusoidal homogeneous motion. Quality factor Q≈1/(2ζ) for lightly damped oscillator, describing sharpness of resonance and slow energy loss."
    ]
   ],
   [
    "Driven response",
    [
     "Once the decaying transient has disappeared in a damped linear model driven by F₀cosωt, force balance gives steady amplitude X=F₀/√[(k−mω²)²+c²ω²] and phase lag atan2(cω,k−mω²). At low frequencies quasi-static stiffness dominates; high frequencies inertia dominates. At ω₀ the phase lag is π/2 for c>0. Displacement amplitude peak is at ω₀√(1−2ζ²) when ζ<1/√2, not always exactly ω₀."
    ]
   ],
   [
    "Applications",
    [
     "The same balance between storage, loss and forcing appears in vibration isolation, structural resonance, diaphragms and electrical RLC circuits. Under strong forcing, real stiffness/damping can be nonlinear and multiple modes participate. Mode shapes, forcing location and damping determine actual response; natural frequency alone does not establish safety or allowable operation."
    ]
   ]
  ],
  "exercises": [
   [
    "At exact undamped resonance is finite steady-state amplitude valid?",
    "No; ideal response grows with time."
   ]
  ],
  "description": "Connect restoring forces, energy exchange, damping and resonance to motion and frequency response.",
  "exercise": [
   "Doubling mass at fixed k changes frequency how?",
   "Divides by √2."
  ]
 },
 {
  "id": "phys:wave-propagation",
  "section": "Physics",
  "topic": "Oscillations, waves and acoustics",
  "title": "Travelling and standing waves, dispersion and interference",
  "aliases": [
   "wave number",
   "phase speed",
   "group velocity",
   "superposition",
   "standing wave"
  ],
  "prerequisites": [
   "math:fourier-series",
   "math:pde-separation"
  ],
  "related": [
   "eng:vibration",
   "phys:acoustics",
   "phys:diffraction",
   "phys:normal-modes"
  ],
  "demo": "wave",
  "terms": [
   [
    "Wave number",
    "Spatial angular frequency k=2π/λ."
   ],
   [
    "Phase velocity",
    "Velocity of a fixed phase, ω/k in one dimension."
   ],
   [
    "Group velocity",
    "Derivative dω/dk for a narrowband wave packet."
   ],
   [
    "Standing wave",
    "Interference pattern whose spatial nodes remain fixed as amplitude oscillates."
   ]
  ],
  "equations": [
   [
    "Travelling wave",
    "u=A cos(kx−ωt+φ)",
    "Linear harmonic wave.",
    "Phase propagates positive x for k,ω>0."
   ],
   [
    "Dispersion relation",
    "ω²=c²k²",
    "Ideal wave equation.",
    "Sets frequency versus wave number."
   ],
   [
    "Group velocity",
    "v_g=dω/dk",
    "Narrowband packet, smooth dispersion.",
    "Envelope propagation."
   ]
  ],
  "sections": [
   [
    "Travelling wave",
    [
     "Represent the progressive disturbance as u(x,t)=A cos(kx−ωt+φ), with spatial rate of phase k=2π/λ and temporal rate ω=2πf. Fixed phase satisfies kx−ωt=constant, so phase speed ω/k. A point on a string moves transversely while phase travels along string. Energy can propagate without net transport of material in small linear waves."
    ]
   ],
   [
    "Wave equation and dispersion",
    [
     "The travelling-wave description becomes a prediction when substituted into the wave equation u_tt=c²uₓₓ: it gives ω²=c²k² and positive-frequency branch ω=c|k|, with constant speed c for positive k (nondispersive). Other media have nonlinear ω(k). Group velocity dω/dk describes slowly varying wave-packet envelope in weakly dissipative media; it is not always identical to phase or information velocity."
    ]
   ],
   [
    "Superposition and standing waves",
    [
     "The stationary pattern results from adding equal counter-propagating waves: A cos(kx−ωt)+A cos(kx+ωt)=2A cos kx cosωt. Nodes stay at zero, antinodes oscillate. Fixed ends on length L require sin(nπx/L), wavelength 2L/n. Interference depends on coherent relative phase rather than independent addition of intensities in overlapping coherent fields."
    ]
   ],
   [
    "Implications",
    [
     "Because general linear disturbances can be assembled from frequency components, Fourier modes help describe sound, guided waves and electromagnetic propagation. Reflection and transmission depend on impedance and boundary conditions. Attenuation, dispersion and nonlinear waves require extensions. A standing-wave node is a displacement node, not automatically zero energy density for all forms of energy."
    ]
   ]
  ],
  "exercises": [
   [
    "Fixed string length 1 m, c=20 m/s; fundamental f?",
    "10 Hz."
   ]
  ],
  "description": "Separate travelling disturbances, interference patterns and transmission of energy from motion of the medium itself.",
  "exercise": [
   "A wave f=100 Hz, wavelength 3 m, phase speed?",
   "300 m/s."
  ]
 },
 {
  "id": "phys:acoustics",
  "section": "Physics",
  "topic": "Oscillations, waves and acoustics",
  "title": "Sound waves, intensity, impedance and Doppler effect",
  "aliases": [
   "acoustic pressure",
   "decibel",
   "impedance",
   "Doppler",
   "standing sound"
  ],
  "prerequisites": [
   "phys:wave-propagation",
   "math:complex-polar"
  ],
  "related": [
   "eng:flow-regimes",
   "eng:vibration",
   "phys:fluid-statics"
  ],
  "demo": "acoustic",
  "terms": [
   [
    "Acoustic impedance",
    "Ratio of acoustic pressure perturbation to particle velocity for specified wave condition."
   ],
   [
    "Sound pressure level",
    "Logarithmic RMS pressure relative to specified reference."
   ],
   [
    "Doppler shift",
    "Frequency change due to relative motion of source, observer and/or medium."
   ]
  ],
  "equations": [
   [
    "Sound speed",
    "c=√(γp/ρ)",
    "Ideal gas, small adiabatic disturbance.",
    "Pressure-density restoring relation."
   ],
   [
    "Plane-wave intensity",
    "I=p_rms²/(ρc)",
    "Progressive lossless plane wave.",
    "Time-averaged energy flux."
   ],
   [
    "Pressure level",
    "L_p=20log₁₀(p_rms/p_ref)",
    "Positive RMS pressure, reference specified.",
    "Logarithmic magnitude."
   ]
  ],
  "sections": [
   [
    "Linear sound",
    [
     "Describe the small alternating compressions by changes in pressure p′ and density ρ′ in an otherwise uniform compressible medium. Linear mass and momentum conservation with p′=c²ρ′ yield wave equation. In ideal gas with adiabatic perturbations c=√(γp/ρ)=√(γRT). c depends on temperature and gas composition, not amplitude under linear assumptions."
    ]
   ],
   [
    "Impedance and power",
    [
     "The pressure and particle speed in a lossless progressive plane wave are connected by acoustic impedance Z=p′/u′=ρc. Average intensity I=p_rms²/Z for lossless plane wave; pressure amplitude doubling multiplies intensity by four. Sound pressure level L_p=20 log₁₀(p_rms/p_ref), common air reference 20 μPa; do not confuse intensity and pressure ratios."
    ]
   ],
   [
    "Boundary and Doppler",
    [
     "At normal incidence on a flat boundary between lossless fluids, the reflected-to-incident pressure amplitude is (Z₂−Z₁)/(Z₂+Z₁); this compares the impedances on the two sides. Impedance mismatch can reflect even without wall. For stationary listener and source approaching at speed v_s<c through stationary medium, f′=f c/(c−v_s); moving observer gives numerator adjustment. Relativistic light uses different formula."
    ]
   ],
   [
    "Applications",
    [
     "Use the preceding speed, impedance and reflection ideas when interpreting duct resonance, sound insulation or ultrasonic signals, while accounting for their geometry and boundaries. Point-source spherical spreading gives intensity ∝1/r² only in free far field without absorption/reflection. Decibel addition for independent sources uses powers, not ordinary arithmetic sums of levels."
    ]
   ]
  ],
  "exercises": [
   [
    "Sound source approaching stationary listener; heard frequency higher or lower?",
    "Higher in subsonic stationary medium."
   ]
  ],
  "description": "Interpret sound as pressure and particle velocity perturbations, with impedance coupling and logarithmic levels.",
  "exercise": [
   "Doubling pressure amplitude changes level by?",
   "About +6.02 dB."
  ]
 },
 {
  "id": "phys:fluid-statics",
  "section": "Physics",
  "topic": "Fluid physics",
  "title": "Pressure, buoyancy and fluid continuity",
  "aliases": [
   "hydrostatic",
   "Archimedes",
   "mass continuity",
   "streamline",
   "fluid parcel"
  ],
  "prerequisites": [
   "math:related-rates",
   "math:surface-volume-integrals"
  ],
  "related": [
   "eng:continuity",
   "eng:total-static",
   "phys:fluid-dynamics",
   "phys:acoustics"
  ],
  "demo": "hydrostatic",
  "terms": [
   [
    "Hydrostatic equilibrium",
    "Balance of fluid pressure gradient and body force in static fluid."
   ],
   [
    "Buoyancy",
    "Resultant fluid pressure force, upward for uniform gravity."
   ],
   [
    "Continuity equation",
    "Local or integral statement of mass conservation."
   ]
  ],
  "equations": [
   [
    "Hydrostatic gradient",
    "dp/dz=−ρg",
    "z upward, stationary fluid.",
    "Pressure balances weight."
   ],
   [
    "Archimedes buoyancy",
    "F_B=ρgV_displaced",
    "Uniform fluid density and gravity.",
    "Weight of displaced fluid."
   ],
   [
    "Mass continuity",
    "∂ₜρ+∇·(ρu)=0",
    "Continuum fluid.",
    "No mass creation."
   ]
  ],
  "sections": [
   [
    "Pressure",
    [
     "At a point in a static simple fluid, pressure has the same normal compressive magnitude in every plane. With z upward and uniform gravity, dp/dz=−ρg. For constant density p at depth h is p_surface+ρgh. Absolute pressure includes ambient; gauge pressure is measured relative to reference."
    ]
   ],
   [
    "Buoyancy",
    [
     "The depth-dependent pressure just calculated is the reason the underside of an immersed body receives more upward force than the top receives downward force. Integrate pressure traction −p n over body surface; divergence theorem gives upward ρg displaced volume for constant fluid density. Floating equilibrium requires weight equals buoyant force, with rotational stability needing centre-of-buoyancy geometry."
    ]
   ],
   [
    "Continuity",
    [
     "When the fluid moves, the amount of mass in a fixed region changes only through boundary transport: rate of mass inside plus net outward mass flux is zero. Local ∂ρ/∂t+∇·(ρu)=0. Incompressible constant density gives ∇·u=0. Steady one-dimensional duct has ρAV constant; at equal density speed increases as area decreases."
    ]
   ],
   [
    "Measurements and limits",
    [
     "The hydrostatic pressure relation assumes a fluid at rest relative to the frame used; compressible atmospheres also require a density-state relation. For ideal gas at constant temperature, p(z)=p₀e^(−gz/(RT)), with R specific gas constant. Real flow profiles and unsteadiness require integral rather than uniform-section approximations."
    ]
   ]
  ],
  "exercises": [
   [
    "Equal density duct area halves at steady flow. Mean speed?",
    "Doubles."
   ]
  ],
  "description": "Treat pressure as a field and derive mass balance and buoyancy from local force equilibrium.",
  "exercise": [
   "At 2 m water depth, ρ=1000 kg/m³,g=9.81, gauge pressure?",
   "19.62 kPa."
  ]
 },
 {
  "id": "phys:fluid-dynamics",
  "section": "Physics",
  "topic": "Fluid physics",
  "title": "Euler, Bernoulli and Navier–Stokes equations",
  "aliases": [
   "Euler equation",
   "Bernoulli",
   "viscosity",
   "vorticity",
   "Reynolds number",
   "turbulence",
   "Mach number"
  ],
  "prerequisites": [
   "phys:fluid-statics",
   "math:vector-fields",
   "math:surface-volume-integrals"
  ],
  "related": [
   "eng:fluid-momentum",
   "eng:pipe-losses",
   "eng:flow-regimes",
   "eng:cfd-method"
  ],
  "demo": "flow",
  "terms": [
   [
    "Material derivative",
    "Rate following a moving fluid element."
   ],
   [
    "Dynamic viscosity",
    "Proportionality between shear stress and shear rate for Newtonian fluid."
   ],
   [
    "Reynolds number",
    "Ratio of inertial to viscous scaling ρUL/μ."
   ],
   [
    "Vorticity",
    "Curl of fluid velocity."
   ]
  ],
  "equations": [
   [
    "Material derivative",
    "Du/Dt=∂ₜu+(u·∇)u",
    "Eulerian velocity field.",
    "Acceleration along particle trajectory."
   ],
   [
    "Bernoulli equation",
    "p+½ρu²+ρgz=constant",
    "Steady inviscid incompressible streamline; conservative gravity.",
    "Pressure, kinetic and elevation energy per volume."
   ],
   [
    "Incompressible Navier–Stokes",
    "ρ(∂ₜu+(u·∇)u)=−∇p+μ∇²u+ρg",
    "Newtonian constant properties, div u=0.",
    "Momentum conservation with viscosity."
   ],
   [
    "Reynolds number",
    "Re=ρUL/μ",
    "Characteristic speed and length chosen.",
    "Inertia versus viscosity."
   ]
  ],
  "sections": [
   [
    "Material acceleration",
    [
     "To follow a particular moving fluid particle, combine time changes at a fixed point and changes along its trajectory: Du/Dt=∂u/∂t+(u·∇)u. Even steady spatially varying velocity causes convective acceleration. Inviscid momentum equation ρ Du/Dt=−∇p+ρg. Integrating along streamline in steady incompressible inviscid flow with conservative gravity gives p+½ρu²+ρgz=constant."
    ]
   ],
   [
    "Viscous flow",
    [
     "Add momentum transfer by viscosity to the inviscid force balance: for an incompressible Newtonian fluid with constant viscosity, ρDu/Dt=−∇p+μ∇²u+ρg. The dynamic viscosity μ has units Pa·s. Viscous shear transmits momentum; no-slip walls in conventional continuum flows create velocity gradients. Fully developed laminar circular pipe flow yields parabolic profile and pressure loss proportional to μQ/R⁴."
    ]
   ],
   [
    "Dimensionless reasoning",
    [
     "Compare the size of the inertia and viscosity terms using their dimensionless ratio Re=ρUL/μ, built from characteristic speed U, length L, density ρ and viscosity μ. Ma=U/c compares flow speed with sound speed; compressibility becomes important as Ma rises or density varies strongly. Vorticity ∇×u measures local rotation; not identical to streamline curvature."
    ]
   ],
   [
    "Modelling",
    [
     "At sufficiently complex turbulent motion, averaging the variable velocity introduces additional momentum transport terms called Reynolds stresses, which need a closure model. Bernoulli cannot ignore pumps, losses, strong compressibility or unsteady terms; use full balance equations or validated models. CFD solves discretised continuum equations; mesh, boundary conditions, turbulence model and verification matter."
    ]
   ]
  ],
  "exercises": [
   [
    "Is steady flow necessarily zero acceleration?",
    "No; convective acceleration may be nonzero."
   ]
  ],
  "description": "Relate fluid acceleration to pressure, viscosity and body forces, and identify the assumptions behind Bernoulli.",
  "exercise": [
   "Fluid speeds up at same elevation in ideal Bernoulli model; pressure?",
   "Decreases."
  ]
 },
 {
  "id": "phys:thermodynamic-laws",
  "section": "Physics",
  "topic": "Thermodynamics and statistical mechanics",
  "title": "Temperature, first and second laws, entropy and potentials",
  "aliases": [
   "thermodynamics",
   "internal energy",
   "entropy",
   "enthalpy",
   "Gibbs free energy",
   "Carnot"
  ],
  "prerequisites": [
   "math:definite-integration",
   "math:partial-total"
  ],
  "related": [
   "eng:first-law",
   "eng:entropy",
   "eng:exergy",
   "phys:statistical-mechanics"
  ],
  "demo": "gas",
  "terms": [
   [
    "Internal energy",
    "Microscopic energy stored in thermodynamic system excluding macroscopic kinetic/potential energy under conventional bookkeeping."
   ],
   [
    "Entropy",
    "State function governing reversible heat relation and irreversible production."
   ],
   [
    "Enthalpy",
    "State function U+pV."
   ],
   [
    "Gibbs free energy",
    "Potential U+pV−TS, useful at fixed temperature and pressure."
   ]
  ],
  "equations": [
   [
    "First law",
    "ΔU=Q−W",
    "Closed system, heat in/work by positive; neglect macroscopic energy changes.",
    "Energy conservation."
   ],
   [
    "Ideal gas law",
    "pV=nRT",
    "Ideal gas, absolute p,T.",
    "Thermodynamic state."
   ],
   [
    "Entropy differential",
    "dS=δQ_rev/T",
    "Reversible path, absolute temperature.",
    "State change."
   ],
   [
    "Carnot efficiency",
    "η_max=1−T_c/T_h",
    "Reversible engine, two positive Kelvin reservoirs.",
    "Upper reversible limit."
   ]
  ],
  "sections": [
   [
    "State and first law",
    [
     "The state of a simple system is described by variables such as temperature, pressure and volume; internal energy U is determined by its thermodynamic state. Internal energy U is state function. With heat Q into and work W by closed system, ΔU=Q−W. Heat/work are path transfers, not contained substances. For compressible simple system reversible p dV work; irreversible external pressure generally differs from system pressure."
    ]
   ],
   [
    "Ideal gas and processes",
    [
     "To connect the variables of an ideal gas use pV=nRT, with n amount in moles and R the molar gas constant. For ideal gas U depends only on T, dU=nC_V dT for molar C_V. At constant V heat changes internal energy; isothermal reversible ideal gas expansion W=nRT ln(V₂/V₁); reversible adiabatic pV^γ=constant for constant heat capacities. Enthalpy H=U+pV is useful for flow energy bookkeeping."
    ]
   ],
   [
    "Entropy and second law",
    [
     "The first law counts energy transfers, but does not decide their natural direction; reversible heat transfers define entropy change by dS=δQ_rev/T. For isolated system ΔS≥0; entropy production arises from irreversible gradients, friction and mixing. Carnot engine between T_h,T_c has maximum efficiency 1−T_c/T_h (absolute Kelvin). No cyclic heat engine converts heat from single reservoir entirely to work."
    ]
   ],
   [
    "Potentials and equilibrium",
    [
     "Combining the first law and reversible entropy relation for a simple fixed-composition system gives dU=T dS−p dV. Helmholtz F=U−TS, dF=−S dT−p dV; Gibbs G=U+pV−TS, dG=−S dT+V dp. At fixed T,V or T,p respectively equilibrium minimises corresponding potential under stated constraints. Maxwell relations follow equality of mixed partials. Engineering cycle models need actual losses and property data."
    ]
   ]
  ],
  "exercises": [
   [
    "Carnot reservoirs 600 K,300 K. Efficiency?",
    "0.5."
   ]
  ],
  "description": "Explain thermodynamic state, energy balances and thermodynamic irreversibility from measurable variables and constraints.",
  "exercise": [
   "Isothermal ideal gas expands reversibly. ΔU?",
   "Zero; heat input equals work output."
  ]
 },
 {
  "id": "phys:statistical-mechanics",
  "section": "Physics",
  "topic": "Thermodynamics and statistical mechanics",
  "title": "Microstates, ensembles, partition functions and quantum statistics",
  "aliases": [
   "Boltzmann",
   "microcanonical",
   "canonical",
   "partition function",
   "Fermi Dirac",
   "Bose Einstein"
  ],
  "prerequisites": [
   "math:random-variables",
   "phys:thermodynamic-laws"
  ],
  "related": [
   "phys:atomic-structure",
   "phys:condensed-matter",
   "phys:stellar-physics"
  ],
  "demo": "boltzmann",
  "terms": [
   [
    "Ensemble",
    "Probability distribution over microstates consistent with specified macroscopic constraints."
   ],
   [
    "Partition function",
    "Sum or integral of statistical weights normalising a canonical distribution."
   ],
   [
    "Boltzmann factor",
    "Relative thermal weight e^(−βE)."
   ],
   [
    "Chemical potential",
    "Thermodynamic potential conjugate to particle number."
   ]
  ],
  "equations": [
   [
    "Boltzmann entropy",
    "S=k_B ln Ω",
    "Equiprobable accessible microstates.",
    "Multiplicity to macroscopic entropy."
   ],
   [
    "Canonical distribution",
    "pᵢ=e^(−βEᵢ)/Z; Z=Σe^(−βEᵢ)",
    "β=1/(k_BT).",
    "Thermal state probabilities."
   ],
   [
    "Mean energy",
    "U=−∂ ln Z/∂β",
    "Canonical ensemble, fixed Hamiltonian.",
    "Energy from partition function."
   ],
   [
    "Fermi occupation",
    "n̄=1/(e^(β(ε−μ))+1)",
    "Ideal fermionic single-particle state.",
    "Pauli exclusion and thermal occupations."
   ],
   [
    "Bose occupation",
    "n̄=1/(e^(β(ε−μ))−1)",
    "Ideal bosonic state, ε>μ.",
    "Bose enhancement."
   ]
  ],
  "sections": [
   [
    "Microstates and entropy",
    [
     "The macroscopic description specifies a few variables, while each compatible individual detailed configuration or quantum state is a microstate. Microcanonical ensemble equal weights accessible states for specified energy, volume, particle number. S=k_B ln Ω for equally probable Ω states; general Gibbs entropy −k_BΣpᵢln pᵢ. Large multiplicity can dominate despite modest individual probability."
    ]
   ],
   [
    "Canonical ensemble",
    [
     "When a subsystem can exchange heat with a much larger reservoir at T, counting the reservoir's accessible states yields the weight pᵢ∝e^(−Eᵢ/(k_BT)). Normalisation Z=Σe^(−βEᵢ), β=1/(k_BT). Mean energy −∂ ln Z/∂β; F=−k_BT ln Z. Two levels 0,ε have excited probability 1/(1+e^(βε)), tends to 1/2 at high T."
    ]
   ],
   [
    "Equilibrium and fluctuations",
    [
     "The sum of Boltzmann weights Z determines more than the average energy: the energy variance is ∂² ln Z/∂β², related to constant-volume heat capacity by C_V=Var(E)/(k_BT²) for a canonical system. In grand canonical ensemble particle number may vary with chemical potential μ, weight exp[−β(E−μN)]. Ensembles have different constraints; thermodynamic equivalence requires appropriate large-system conditions."
    ]
   ],
   [
    "Quantum statistics",
    [
     "For identical quantum particles, how many can occupy one single-particle state depends on the type: ideal fermion mean occupation is 1/(e^(β(ε−μ))+1), never greater than one for each state. Bose–Einstein occupation 1/(e^(β(ε−μ))−1) for ideal boson states, appropriate domain μ below lowest energy in conventional nonsingular case. Dilute limit approaches Maxwell–Boltzmann. Statistics explain electronic heat capacity, photon radiation and degeneracy pressure."
    ]
   ]
  ],
  "exercises": [
   [
    "Why is Z needed?",
    "Normalises weights so probabilities sum to one."
   ]
  ],
  "description": "Derive macroscopic thermodynamics from probabilities over microscopic states and explain when quantum statistics matter.",
  "exercise": [
   "Ratio of populations of nondegenerate levels separated by energy k_BT?",
   "e⁻¹."
  ]
 },
 {
  "id": "phys:heat-transport",
  "section": "Physics",
  "topic": "Thermodynamics and statistical mechanics",
  "title": "Kinetic theory, thermal conduction and transport",
  "aliases": [
   "mean free path",
   "equipartition",
   "diffusion",
   "thermal diffusivity",
   "blackbody"
  ],
  "prerequisites": [
   "phys:statistical-mechanics",
   "math:pde-classification"
  ],
  "related": [
   "eng:conduction",
   "eng:heat-equation",
   "eng:convection",
   "phys:stellar-physics"
  ],
  "demo": "heat-wave",
  "terms": [
   [
    "Equipartition",
    "Classical equilibrium average energy k_BT/2 per independent quadratic degree of freedom."
   ],
   [
    "Mean free path",
    "Average travel distance between specified scattering or collision events."
   ],
   [
    "Thermal diffusivity",
    "Ratio k/(ρc_p) governing rate of temperature smoothing."
   ]
  ],
  "equations": [
   [
    "Ideal gas kinetic pressure",
    "p=ρ⟨v²⟩/3",
    "Dilute ideal gas, isotropic velocities.",
    "Momentum exchange."
   ],
   [
    "Fourier conduction law",
    "q=−k∇T",
    "Isotropic linear conductivity k>0.",
    "Flux down temperature gradient."
   ],
   [
    "Thermal diffusivity",
    "α=k/(ρc_p)",
    "Constant properties in simple heat model.",
    "Temperature diffusion coefficient."
   ],
   [
    "Stefan–Boltzmann law",
    "M=σ_SB T⁴",
    "Ideal blackbody, Kelvin.",
    "Total emitted radiant exitance."
   ]
  ],
  "sections": [
   [
    "Kinetic theory",
    [
     "Count the momentum transferred by moving molecules striking a surface; for a dilute ideal gas with isotropic particle motion this gives p=(1/3)ρ⟨v²⟩. Classical equipartition gives mean translational energy 3k_BT/2 per particle, so v_rms=√(3k_BT/m). Internal rotational/vibrational degrees contribute when thermally accessible; quantum freeze-out invalidates naive equipartition."
    ]
   ],
   [
    "Transport",
    [
     "The collisions that transmit pressure also exchange energy and momentum between neighbouring regions, producing transport. Fourier heat flux q=−k∇T, Fick particle flux j=−D∇n; both respond down gradients in simple isotropic linear models. Combining flux with conservation yields diffusion equations. Mean free path relative to length scale determines validity of continuum assumptions."
    ]
   ],
   [
    "Conduction and radiation",
    [
     "For a steady slab with area A, thickness L and constant conductivity k, the flux law gives its thermal resistance R_th=L/(kA) under one-dimensional conduction. Heat rate ΔT/R_th. Blackbody emitted power per area σ_SB T⁴, net exchange with large surroundings εσ_SB(T⁴−T_env⁴) under gray diffuse simplified assumptions. Radiation needs no material medium; convection transports heat through bulk fluid motion and diffusion."
    ]
   ],
   [
    "Limitations",
    [
     "The simple transport laws use constant coefficients, but conductivity, heat capacity and density can vary with temperature and phase. Anisotropic material uses tensor conductivity; nonlinear radiation and temperature-dependent properties break superposition. Microscopic transport models motivate equations, but practical predictions require measured properties and boundary conditions."
    ]
   ]
  ],
  "exercises": [
   [
    "How does blackbody emitted power per area change when T doubles?",
    "Increases by factor 16."
   ]
  ],
  "description": "Connect molecular motion and statistical equilibrium to heat capacity, diffusion and radiative energy transport.",
  "exercise": [
   "Why does a metal with high k not necessarily have highest α?",
   "Density and heat capacity also determine α."
  ]
 },
 {
  "id": "phys:electrostatics",
  "section": "Physics",
  "topic": "Electricity and magnetism",
  "title": "Electric charge, fields, potential and Gauss's law",
  "aliases": [
   "Coulomb law",
   "electric field",
   "electric potential",
   "Gauss law",
   "capacitance",
   "dielectric"
  ],
  "prerequisites": [
   "math:vector-fields",
   "math:surface-volume-integrals"
  ],
  "related": [
   "eng:circuits",
   "phys:circuits-ac",
   "phys:maxwell"
  ],
  "demo": "electric",
  "terms": [
   [
    "Electric field",
    "Electric force per unit positive test charge."
   ],
   [
    "Electric potential",
    "Electrostatic potential energy per unit charge relative to reference."
   ],
   [
    "Capacitance",
    "Stored charge magnitude per potential difference for specified linear conductor configuration."
   ]
  ],
  "equations": [
   [
    "Coulomb field",
    "E=Qr̂/(4πε₀r²)",
    "Point source in vacuum, r>0.",
    "Inverse-square radial field."
   ],
   [
    "Potential gradient",
    "E=−∇V",
    "Electrostatics, single-valued local potential.",
    "Field points toward decreasing potential."
   ],
   [
    "Electric Gauss law",
    "∮E·n dA=Q_enc/ε₀",
    "Closed surface, outward normal, total charge.",
    "Flux measures enclosed charge."
   ],
   [
    "Capacitor energy",
    "U=½CV²=Q²/(2C)",
    "Linear capacitor.",
    "Charging work stored in field."
   ]
  ],
  "sections": [
   [
    "Charge and field",
    [
     "Quantify the force per positive test charge using E=F/q, in newtons per coulomb or volts per metre, with an ideal test charge small enough not to disturb the sources. A point charge Q in vacuum gives E=(Q/(4πε₀r²))r̂. Linear superposition adds vector fields. Force on negative charge is opposite field; field is property of sources and geometry, not of chosen test charge."
    ]
   ],
   [
    "Potential",
    [
     "The potential map represents energy per unit charge; for a static electric field ∇×E=0 and E=−∇V in an appropriate domain. Voltage difference V_B−V_A=−∫_A^B E·dr, potential energy qV. For point charge reference infinity gives V=Q/(4πε₀r). Electric field can be zero at point where potential nonzero; only differences affect electrostatic work."
    ]
   ],
   [
    "Gauss's law and symmetry",
    [
     "Rather than calculate each field contribution separately, enclose charge with an imaginary closed surface and integrate the outward component: ∮E·n dA=Q_enc/ε₀. Spherical symmetry makes E uniform normal on Gaussian sphere, giving inverse square. Infinite uniform sheet ideal gives magnitude σ/(2ε₀) on each side. Gauss's law always holds, but cannot simply divide flux by area for asymmetric fields."
    ]
   ],
   [
    "Capacitance and materials",
    [
     "Apply the connection between field, potential and stored charge to ideal large parallel plates: C=εA/d, Q=CV and stored energy U=½CV² when edge effects are negligible. Derive energy by integrating charge transfer voltage q/C from 0 to Q. Dielectric polarisation changes permittivity and field; real breakdown, fringing and geometry require additional data. Capacitance is a relation between conductors, not substance held within capacitor."
    ]
   ]
  ],
  "exercises": [
   [
    "Ideal C=2 μF at 10 V stores energy?",
    "100 μJ."
   ]
  ],
  "description": "Distinguish electric force, field and potential, using symmetry and flux to solve electrostatic problems.",
  "exercise": [
   "Double distance from point charge. Field magnitude?",
   "Quarter."
  ]
 },
 {
  "id": "phys:circuits-ac",
  "section": "Physics",
  "topic": "Electricity and magnetism",
  "title": "Current, DC networks, capacitors, inductors and AC impedance",
  "aliases": [
   "Ohm law",
   "Kirchhoff",
   "RC",
   "RL",
   "RLC",
   "phasor",
   "impedance",
   "complex power"
  ],
  "prerequisites": [
   "phys:electrostatics",
   "math:complex-polar",
   "math:ode-first-order"
  ],
  "related": [
   "eng:circuits",
   "eng:complex-numbers",
   "math:laplace-transform",
   "phys:magnetism-induction"
  ],
  "demo": "rlc",
  "terms": [
   [
    "Current",
    "Rate of charge crossing an oriented surface."
   ],
   [
    "Impedance",
    "Complex voltage-to-current ratio in sinusoidal steady state."
   ],
   [
    "Reactance",
    "Imaginary part of impedance under specified phasor convention."
   ]
  ],
  "equations": [
   [
    "Ohm law",
    "V=IR",
    "Linear resistor, passive sign convention.",
    "Voltage drop proportional to current."
   ],
   [
    "RC time constant",
    "τ=RC",
    "Ideal resistor capacitor circuit.",
    "Relaxation time scale."
   ],
   [
    "Series RLC impedance",
    "Z=R+i(ωL−1/(ωC))",
    "e^(iωt), R,L,C>0, ω>0.",
    "Amplitude and phase response."
   ],
   [
    "AC active power",
    "P=Re(VI*)",
    "RMS phasors, common frequency.",
    "Mean real energy transfer rate."
   ]
  ],
  "sections": [
   [
    "Current and networks",
    [
     "Turn the charge-flow picture into a signed rate I=dQ/dt through a chosen cross-section. For ohmic resistor V=IR, power VI=I²R when passive sign convention used. Kirchhoff current law balances charge at an ideal node; voltage law balances potential differences around loop in lumped circuit without unmodelled changing linked flux. Series resistances add, parallel conductances add."
    ]
   ],
   [
    "Time-dependent elements",
    [
     "The capacitor stores electric energy, and its current measures change in plate charge: I=C dV/dt for fixed C; an ideal inductor instead has V=L dI/dt for fixed L. RC charging from step V_s gives V_C=V_s(1−e^(−t/RC)) for initially uncharged capacitor. Inductor opposes abrupt current change; energy ½LI², capacitor energy ½CV². R dissipates energy."
    ]
   ],
   [
    "Sinusoidal steady state",
    [
     "Apply the rotating complex amplitude from Maths to sinusoidal steady-state circuits: with convention e^(iωt), Z_R=R, Z_L=iωL and Z_C=1/(iωC). Series Z=R+i(ωL−1/(ωC)); I=V/Z. At ω₀=1/√LC reactances cancel, current magnitude peaks for ideal constant R>0. Capacitive current leads voltage; inductive current lags."
    ]
   ],
   [
    "Power and assumptions",
    [
     "When both voltage and current use RMS phasors, their relative phase controls average power: complex power S=VI*, with real P=|V||I|cosφ, where φ is voltage phase minus current phase. Reactive power corresponds to periodic exchange, not net energy dissipation. Lumped circuits assume dimensions small compared with wavelength, and linear ideal elements; real capacitors/inductors have parasitics, heating and limits."
    ]
   ]
  ],
  "exercises": [
   [
    "After one RC time constant, charging fraction?",
    "1−e⁻¹≈0.632."
   ]
  ],
  "description": "Apply charge and energy balance in lumped circuits, then use phasors to describe frequency-dependent behaviour.",
  "exercise": [
   "At series resonance, what is impedance?",
   "R (purely real in ideal model)."
  ]
 },
 {
  "id": "phys:magnetism-induction",
  "section": "Physics",
  "topic": "Electricity and magnetism",
  "title": "Magnetic forces, fields, induction and inductance",
  "aliases": [
   "Lorentz force",
   "Biot Savart",
   "Ampere law",
   "Faraday law",
   "Lenz law",
   "magnetic flux"
  ],
  "prerequisites": [
   "math:cross-product",
   "math:surface-volume-integrals",
   "phys:circuits-ac"
  ],
  "related": [
   "phys:maxwell",
   "eng:circuits",
   "phys:particle-physics"
  ],
  "demo": "magnetic",
  "terms": [
   [
    "Lorentz force",
    "Electromagnetic force q(E+v×B) on a charged particle."
   ],
   [
    "Magnetic flux",
    "Surface integral of normal magnetic field."
   ],
   [
    "Electromotive force",
    "Work per unit charge around circuit from specified non-electrostatic processes."
   ]
  ],
  "equations": [
   [
    "Lorentz force",
    "F=q(E+v×B)",
    "Classical charge in electromagnetic fields.",
    "Electric and magnetic force."
   ],
   [
    "Larmor radius",
    "r=mv_perp/(‖q‖B)",
    "Uniform B, nonrelativistic, perpendicular motion.",
    "Magnetic bending of path."
   ],
   [
    "Faraday law",
    "emf=−dΦ_link/dt",
    "Oriented circuit and flux linkage.",
    "Changing flux induces voltage."
   ],
   [
    "Straight-wire field",
    "B=μ₀I/(2πr)",
    "Infinite steady wire, vacuum.",
    "Circular field around current."
   ]
  ],
  "sections": [
   [
    "Lorentz force",
    [
     "Combine the two field contributions to the force on moving charge q as F=q(E+v×B), called the Lorentz force. Magnetic part is perpendicular to v so does no instantaneous work on point charge. In uniform B with v perpendicular, circular radius mv/(|q|B) nonrelativistically; angular frequency |q|B/m. Parallel velocity adds helical motion."
    ]
   ],
   [
    "Currents produce fields",
    [
     "A moving charge can contribute to an electric current, whose steady magnetic field is obtained by adding Biot–Savart contributions dB=μ₀I dl×r̂/(4πr²). For infinitely long straight wire, cylindrical symmetry and Ampère law ∮B·dl=μ₀I give B=μ₀I/(2πr). Magnetic flux lines have no ordinary beginning or end: ∇·B=0."
    ]
   ],
   [
    "Induction",
    [
     "Use a chosen oriented loop to define magnetic flux Φ_B; when that linked flux changes, emf=−dΦ_B/dt for a single suitable loop, accounting also for loop motion. Lenz minus sign expresses induced effect opposing flux change, consistent with energy balance. For uniform B through N-turn rotating coil area A, linkage N B A cosωt; emf=N B Aω sinωt. Moving conductors and time-varying magnetic fields can both contribute."
    ]
   ],
   [
    "Inductance and physical use",
    [
     "Link the induced effect back to current: for a linear fixed geometry the flux linkage λ=L I, giving induced emf −L dI/dt or passive voltage drop +L dI/dt. Mutual inductance relates current in one loop to flux linkage in another. Motors convert electromagnetic force to mechanical work via currents and source power; magnetic force alone on point charge does not supply energy."
    ]
   ]
  ],
  "exercises": [
   [
    "Double rate of flux change in same loop. Induced emf magnitude?",
    "Doubles."
   ]
  ],
  "description": "Understand magnetic forces as velocity-dependent interactions and induction as a consequence of changing flux.",
  "exercise": [
   "Charged particle travels parallel to uniform B. Magnetic force?",
   "Zero."
  ]
 },
 {
  "id": "phys:maxwell",
  "section": "Physics",
  "topic": "Electricity and magnetism",
  "title": "Maxwell equations, electromagnetic waves and energy flow",
  "aliases": [
   "Maxwell equations",
   "displacement current",
   "Poynting vector",
   "electromagnetic radiation",
   "vacuum wave"
  ],
  "prerequisites": [
   "phys:electrostatics",
   "phys:magnetism-induction",
   "math:vector-fields",
   "math:surface-volume-integrals"
  ],
  "related": [
   "phys:wave-propagation",
   "phys:diffraction",
   "eng:circuits"
  ],
  "demo": "em-wave",
  "terms": [
   [
    "Displacement current",
    "Electric-field time derivative term in Ampère–Maxwell law, ensuring charge continuity."
   ],
   [
    "Poynting vector",
    "Electromagnetic energy flux per area."
   ],
   [
    "Transverse wave",
    "Wave with field perturbations perpendicular to propagation direction."
   ]
  ],
  "equations": [
   [
    "Gauss laws",
    "∇·E=ρ/ε₀; ∇·B=0",
    "SI vacuum formulation.",
    "Electric flux from charge, no magnetic monopole sources in Maxwell theory."
   ],
   [
    "Maxwell curl laws",
    "∇×E=−∂ₜB; ∇×B=μ₀J+μ₀ε₀∂ₜE",
    "SI vacuum formulation.",
    "Induction and field evolution."
   ],
   [
    "Vacuum light speed",
    "c=1/√(μ₀ε₀)",
    "Source-free vacuum.",
    "Wave speed follows field constants."
   ],
   [
    "Poynting vector",
    "S=E×B/μ₀",
    "Vacuum SI fields.",
    "Electromagnetic energy direction and flux."
   ]
  ],
  "sections": [
   [
    "Four local laws",
    [
     "Express the four field relationships locally in SI vacuum using divergence and curl: ∇·E=ρ/ε₀, ∇·B=0, ∇×E=−∂B/∂t and ∇×B=μ₀J+μ₀ε₀∂E/∂t, with charge density ρ and current density J. Gauss laws constrain source/flux; curl laws govern induction and magnetic circulation. Integral forms follow divergence and Stokes theorems."
    ]
   ],
   [
    "Why displacement current matters",
    [
     "To check that the magnetic circulation equation conserves charge, take its divergence: 0=μ₀∇·J+μ₀ε₀∂(∇·E)/∂t, since the divergence of a curl is zero. Substitute Gauss law to get ∂ρ/∂t+∇·J=0, charge conservation. Without electric-field time derivative, changing charge distributions would violate consistency. Displacement current term is not conduction charge flowing through empty gap."
    ]
   ],
   [
    "Source-free wave",
    [
     "When no charge or current is present, set ρ=J=0 and take the curl of Faraday’s law. Use the identity ∇×(∇×E)=∇(∇·E)−∇²E and substitute the magnetic curl equation. This yields ∇²E=μ₀ε₀∂²E/∂t² and wave speed c=1/√(μ₀ε₀). Plane wave E,B are transverse, orthogonal with B magnitude E/c and propagation E×B. Light is electromagnetic radiation."
    ]
   ],
   [
    "Energy and materials",
    [
     "For the wave just derived, the fields carry energy density u=(ε₀E²+B²/μ₀)/2, and Poynting vector S=E×B/μ₀ measures the direction and rate of energy passage per unit area. Poynting theorem ∂u/∂t+∇·S=−J·E expresses transfer to matter. Material response uses constitutive relations such as D=εE and B=μH for simple linear media, and boundaries constrain tangential and normal fields. Real dispersive media cannot always use constants."
    ]
   ]
  ],
  "exercises": [
   [
    "For vacuum plane wave E doubles, average intensity changes how?",
    "Quadruples."
   ]
  ],
  "description": "Unify electricity and magnetism through local field laws and derive wave propagation in source-free vacuum.",
  "exercise": [
   "Why is div curl B zero important?",
   "Implies continuity of charge with displacement current."
  ]
 },
 {
  "id": "phys:geometric-optics",
  "section": "Physics",
  "topic": "Optics",
  "title": "Reflection, refraction, lenses and optical imaging",
  "aliases": [
   "Snell law",
   "total internal reflection",
   "thin lens",
   "focal length",
   "magnification"
  ],
  "prerequisites": [
   "phys:wave-propagation",
   "math:trigonometry"
  ],
  "related": [
   "phys:interference",
   "phys:diffraction",
   "eng:measurement"
  ],
  "demo": "lens",
  "terms": [
   [
    "Refraction",
    "Change in propagation direction at a boundary due to differing wave speeds."
   ],
   [
    "Focal length",
    "Distance from principal plane to focus for parallel paraxial rays."
   ],
   [
    "Virtual image",
    "Apparent source location where rays do not physically converge."
   ]
  ],
  "equations": [
   [
    "Snell law",
    "n₁sinθ₁=n₂sinθ₂",
    "Isotropic interfaces, angles from normal.",
    "Tangential phase matching."
   ],
   [
    "Thin lens",
    "1/f=1/s+1/s′",
    "Paraxial thin lens, stated sign convention.",
    "Maps object to image distance."
   ],
   [
    "Magnification",
    "m=−s′/s",
    "Same convention.",
    "Image height and orientation."
   ]
  ],
  "sections": [
   [
    "Rays and refraction",
    [
     "Treat the wave's local direction as a ray when wavelengths are small relative to changes in the medium and geometry. Reflection angle equals incidence measured from normal. At stationary interface frequency remains constant, but wavelength changes with speed c/n. Phase matching along boundary gives n₁ sinθ₁=n₂ sinθ₂."
    ]
   ],
   [
    "Total internal reflection",
    [
     "When light passes toward a lower refractive index n₂<n₁, Snell's equation can demand a sine greater than one at large incidence angles, so no propagating refracted ray exists. Critical angle sinθ_c=n₂/n₁; beyond it lossless planar interface reflects all propagating power (evanescent field beyond boundary). Optical fibres guide through suitable index contrast and geometry."
    ]
   ],
   [
    "Thin lens",
    [
     "Use the refraction geometry for a thin paraxial converging lens with f>0, real object distance s>0 and positive image distance s′ for a real image on the other side. The relationship is 1/f=1/s+1/s′, and signed magnification is m=−s′/s. If s=2f then s′=2f,m=−1. If 0<s<f, s′<0, virtual upright magnified image. At s=f, ideal output collimated, no finite image."
    ]
   ],
   [
    "Limits and instruments",
    [
     "Real optical geometry departs from the ideal ray model when angles are not small or the refractive index changes with wavelength, producing aberrations. Aperture limits resolution through diffraction; more magnification does not always improve detail. Cameras, telescopes and microscopes combine lenses and aperture stops; specify sign convention and imaging medium."
    ]
   ]
  ],
  "exercises": [
   [
    "Lens f=10 cm, object 30 cm; image distance?",
    "15 cm, real, inverted."
   ]
  ],
  "description": "Use ray geometry as the short-wavelength limit of waves, and distinguish real and virtual images.",
  "exercise": [
   "Air-to-glass n=1.5, incidence 0°. Refraction angle?",
   "0°."
  ]
 },
 {
  "id": "phys:interference",
  "section": "Physics",
  "topic": "Optics",
  "title": "Interference, coherence and polarisation",
  "aliases": [
   "Young double slit",
   "thin film",
   "coherence",
   "polarization",
   "Malus law",
   "Michelson"
  ],
  "prerequisites": [
   "math:complex-polar",
   "phys:wave-propagation",
   "phys:maxwell"
  ],
  "related": [
   "phys:diffraction",
   "eng:measurement"
  ],
  "demo": "interference",
  "terms": [
   [
    "Coherence",
    "Degree of predictable phase correlation between field amplitudes."
   ],
   [
    "Optical path length",
    "Integral of refractive index along path in appropriate ray model."
   ],
   [
    "Polarisation",
    "Orientation and time evolution of transverse electric field."
   ]
  ],
  "equations": [
   [
    "Two-beam interference",
    "I=I₁+I₂+2√(I₁I₂)cosΔφ",
    "Same polarisation, coherent monochromatic fields.",
    "Phase-dependent energy pattern."
   ],
   [
    "Double-slit maxima",
    "d sinθ=mλ",
    "Far field, equal source phase.",
    "Constructive interference."
   ],
   [
    "Malus law",
    "I=I₀cos²θ",
    "Ideal polariser, linearly polarised light.",
    "Intensity from projected amplitude."
   ]
  ],
  "sections": [
   [
    "Amplitudes before intensities",
    [
     "Using the complex wave-amplitude notation from Maths, sum E₁ and E₂ first for coherent monochromatic fields of the same polarisation, rather than adding intensities. Squared magnitude gives I=I₁+I₂+2√(I₁I₂)cosΔφ for fixed relative phase. Equal amplitudes can cancel locally; energy redistributed into constructive regions. Incoherent relative phase averages cross term to zero."
    ]
   ],
   [
    "Path difference",
    [
     "In the two-slit model, geometry gives a far-field path difference d sinθ for slit separation d; this determines phase difference 2πd sinθ/λ plus any source phase. Constructive maxima at d sinθ=mλ. At small angle on screen distance L, fringe spacing λL/d. Interferometers compare optical path lengths nℓ; reflection phase shifts matter in thin films."
    ]
   ],
   [
    "Polarisation",
    [
     "So far the field oscillations have been parallel; polarisation specifies how the transverse electric field points or rotates. Linear polariser ideal transmits component along axis, amplitude E cosθ, giving Malus I=I₀ cos²θ for linearly polarised incidence. Circular polarisation combines equal orthogonal components with ±π/2 phase difference. Polarisation mismatches reduce interference cross terms."
    ]
   ],
   [
    "Coherence and use",
    [
     "The predicted fringe contrast needs stable relative phase: temporal coherence is related to bandwidth, while spatial coherence compares phase correlation between locations. Interferometric sensors convert very small path changes into phase shifts; ambiguities modulo wavelength need reference or phase unwrapping. Real optical systems include noise, finite apertures and imperfect polarisation."
    ]
   ]
  ],
  "exercises": [
   [
    "Polariser angle 60° to incident linear E. Transmitted fraction?",
    "1/4."
   ]
  ],
  "description": "Understand why intensities do not simply add for coherent waves and how phase and polarisation control the result.",
  "exercise": [
   "Equal coherent intensities I₀ in phase. Total at that point?",
   "4I₀."
  ]
 },
 {
  "id": "phys:diffraction",
  "section": "Physics",
  "topic": "Optics",
  "title": "Diffraction, aperture resolution and Fourier optics",
  "aliases": [
   "single slit",
   "Fraunhofer",
   "Airy disk",
   "Rayleigh criterion",
   "Fourier optics",
   "grating"
  ],
  "prerequisites": [
   "phys:interference",
   "math:fourier-transform"
  ],
  "related": [
   "phys:wave-propagation",
   "phys:atomic-structure"
  ],
  "demo": "diffraction",
  "terms": [
   [
    "Diffraction",
    "Wave spreading and interference due to finite apertures or obstacles."
   ],
   [
    "Fraunhofer diffraction",
    "Far-field diffraction approximation relating field to aperture Fourier transform."
   ],
   [
    "Rayleigh criterion",
    "Conventional separation criterion based on first minimum of one circular-aperture image at centre of other."
   ]
  ],
  "equations": [
   [
    "Single-slit intensity",
    "I/I₀=(sinβ/β)²; β=πa sinθ/λ",
    "Uniform slit, Fraunhofer far field, use limit at β=0.",
    "Aperture width controls pattern."
   ],
   [
    "Rayleigh angle",
    "θ≈1.22λ/D",
    "Circular aperture, small angle, ideal optics.",
    "Diffraction resolution scale."
   ],
   [
    "Grating equation",
    "d sinθ=mλ",
    "Normal incidence, far field.",
    "Discrete constructive orders."
   ]
  ],
  "sections": [
   [
    "Huygens and far field",
    [
     "Generalise two interfering paths to a continuum of contributions across a slit of width a: with uniform illumination, the far-field complex amplitude is proportional to ∫₋a/2^a/2 e^(−ik x sinθ)dx. For rectangular slit width a with uniform illumination, far-field complex amplitude ∝∫₋a/2^a/2 e^(−ik x sinθ)dx. This is Fourier transform of aperture, equal to a sinc(πa sinθ/λ), where sinc u=sin u/u."
    ]
   ],
   [
    "Single slit pattern",
    [
     "The squared magnitude of the sinc-shaped amplitude gives normalised intensity sinc²β, β=πa sinθ/λ. First zeros satisfy a sinθ=±λ; narrower slit gives wider central lobe. At θ=0 use continuous limit sinc 0=1. Fraunhofer approximation requires far field relative to aperture dimensions or suitable optical Fourier plane; near field includes quadratic phase terms."
    ]
   ],
   [
    "Resolution and gratings",
    [
     "A circular opening has a different transform, the Airy pattern, whose ideal first minimum is sinθ≈1.22λ/D for a diameter D. Rayleigh criterion describes two ideal incoherent point images under conventional criterion, not absolute information limit. Grating spacing d selects maxima d sinθ=mλ; finite number of illuminated grooves sets width and resolving power."
    ]
   ],
   [
    "Applications",
    [
     "These spreading patterns determine how closely spaced details conventional optics can distinguish and how X-rays scatter from crystals. Fourier optics treats lenses as spatial frequency transforms in paraxial conditions. Higher frequencies carry finer details; finite aperture filters them. Aberrations, coherence and noise may dominate real resolution."
    ]
   ]
  ],
  "exercises": [
   [
    "Is increasing magnification alone sufficient for resolution?",
    "No; aperture, wavelength, noise, aberrations matter."
   ]
  ],
  "description": "Explain spreading from finite apertures as interference across a continuum and connect aperture shape to spectrum.",
  "exercise": [
   "Halve slit width. Approximate angular central lobe width?",
   "Doubles for small angles."
  ]
 },
 {
  "id": "phys:quantum-states",
  "section": "Physics",
  "topic": "Quantum mechanics",
  "title": "Quantum states, Born rule, observables and measurement",
  "aliases": [
   "wavefunction",
   "probability amplitude",
   "normalisation",
   "superposition",
   "measurement",
   "uncertainty"
  ],
  "prerequisites": [
   "math:hilbert-operators",
   "math:complex-polar",
   "math:random-variables"
  ],
  "related": [
   "math:eigenvalues",
   "phys:energy-eigenstates",
   "phys:quantum-potentials",
   "phys:quantum-spin"
  ],
  "demo": "quantum-state",
  "terms": [
   [
    "Born rule",
    "Probability from squared magnitude of amplitude or appropriate state projection."
   ],
   [
    "Superposition",
    "Linear combination of allowed quantum state vectors before normalisation."
   ],
   [
    "Quantum observable",
    "Self-adjoint operator associated with measurement outcomes and probability law."
   ]
  ],
  "equations": [
   [
    "Born position probability",
    "P(a≤x≤b)=∫ₐᵇ ‖ψ(x)‖²dx",
    "Normalised position wavefunction.",
    "Predicts regional detection probability."
   ],
   [
    "Quantum expectation",
    "⟨A⟩=⟨ψ,Aψ⟩",
    "Normalised state in operator domain.",
    "Average over repeated identically prepared measurements."
   ],
   [
    "Heisenberg uncertainty",
    "ΔxΔp≥ℏ/2",
    "Canonical position and momentum in appropriate domains.",
    "Bounds product of intrinsic standard deviations."
   ]
  ],
  "sections": [
   [
    "Motivation",
    [
     "The need for amplitudes rather than classical trajectories comes from the combination of interference and discrete detection; the relations λ=h/p and E=hf connect wave properties with momentum and photon energy. Quantum state describes amplitudes for possible measurement outcomes rather than a definite classical trajectory. Overall complex phase has no effect on a pure state's measurement probabilities."
    ]
   ],
   [
    "Born rule and normalisation",
    [
     "For a position measurement, add the probability density across a region: P(a≤x≤b)=∫ₐᵇ|ψ(x)|² dx, with the integral over all space normalised to one. In orthonormal basis ψ=Σcₙφₙ, cₙ=⟨φₙ,ψ⟩ and P(n)=|cₙ|² for ideal nondegenerate measurement in that basis. Coherent superposition may interfere because amplitudes add before modulus squared."
    ]
   ],
   [
    "Observables and uncertainty",
    [
     "For a measurable quantity (observable) A, quantum theory uses a self-adjoint operator, meaning it equals its adjoint with the appropriate domain. This ensures real measurement values. For a state prepared in the same way repeatedly, the mean of measurements is ⟨A⟩=⟨ψ,Aψ⟩ and the spread squared is ⟨A²⟩−⟨A⟩² when the moments are defined. For canonical x,p, [x,p]=iℏ gives ΔxΔp≥ℏ/2 by Robertson inequality. This is intrinsic spread in preparations, not merely instrument error. Measurements in incompatible bases cannot be treated as determinate simultaneous classical values."
    ]
   ],
   [
    "Evolution and interpretation",
    [
     "Between measurements, an isolated nonrelativistic system evolves according to iℏ∂ₜψ=Hψ, where the self-adjoint Hamiltonian H generates norm-preserving time evolution. Ideal projective measurement updates state to normalised projected component for observed outcome. Real measurement may involve open systems, generalized measurements and decoherence. Distinguish prediction rules from interpretations of quantum ontology."
    ]
   ]
  ],
  "exercises": [
   [
    "Does multiplying ψ by e^(iφ) change probabilities?",
    "No, global phase cancels in squared magnitudes."
   ]
  ],
  "description": "Distinguish probability amplitudes from probabilities and understand how basis, operators and measurement determine predictions.",
  "exercise": [
   "State (√3/2,1/2) in orthonormal measurement basis. Probabilities?",
   "3/4 and 1/4."
  ]
 },
 {
  "id": "phys:quantum-potentials",
  "section": "Physics",
  "topic": "Quantum mechanics",
  "title": "Schrödinger equation, potential wells, barriers and harmonic oscillator",
  "aliases": [
   "tunnelling",
   "potential step",
   "finite well",
   "quantum harmonic oscillator",
   "zero point energy",
   "perturbation"
  ],
  "prerequisites": [
   "phys:quantum-states",
   "math:pde-separation",
   "math:sturm-liouville"
  ],
  "related": [
   "phys:energy-eigenstates",
   "phys:atomic-structure",
   "math:special-functions"
  ],
  "demo": "tunnel",
  "terms": [
   [
    "Tunnelling",
    "Nonzero quantum transmission through a classically forbidden barrier."
   ],
   [
    "Bound state",
    "Normalisable stationary state confined by potential."
   ],
   [
    "Zero-point energy",
    "Lowest oscillator energy ℏω/2 in quantum theory."
   ]
  ],
  "equations": [
   [
    "Stationary Schrödinger equation",
    "−ℏ²φ″/(2m)+Vφ=Eφ",
    "1D, constant mass, time-independent potential.",
    "Energy eigenproblem."
   ],
   [
    "Barrier attenuation constant",
    "κ=√(2m(V₀−E))/ℏ",
    "E<V₀, constant barrier.",
    "Sets decay length inside barrier."
   ],
   [
    "Rectangular barrier transmission",
    "T=[1+V₀² sinh²(κa)/(4E(V₀−E))]⁻¹",
    "0<E<V₀; identical zero potentials on both sides.",
    "Exact 1D transmission probability."
   ],
   [
    "Oscillator energy",
    "Eₙ=ℏω(n+½)",
    "Ideal quantum harmonic oscillator, n≥0.",
    "Equally spaced quantised levels."
   ]
  ],
  "sections": [
   [
    "Stationary solutions",
    [
     "For a time-independent potential V(x), separate the time evolution as ψ(x,t)=φ(x)e^(−iEt/ℏ). Substitution gives −ℏ²φ″/(2m)+Vφ=Eφ for the spatial shape φ and possible energies E. Where E>V constant, solutions oscillate with k=√(2m(E−V))/ℏ; where E<V, exponentials with κ=√(2m(V−E))/ℏ. This is a differential equation with boundary and normalisability requirements."
    ]
   ],
   [
    "Wells and bound states",
    [
     "For confinement by an infinite box of width L, the zero-end conditions give φ_n=√(2/L)sin(nπx/L) and E_n=n²π²ℏ²/(2mL²), n≥1; the zero function at n=0 is not a state. Finite well allows decaying tails outside, so confinement weaker and finite number of bound levels. For finite potential jumps and constant mass, φ and φ′ continuous; infinite walls impose special boundary conditions."
    ]
   ],
   [
    "Barrier tunnelling",
    [
     "A finite barrier permits a nonzero transmitted wave: for width a with constant V₀>E>0 and V=0 outside, matching the waves gives T=[1+V₀² sinh²(κa)/(4E(V₀−E))]⁻¹, with κ=√(2m(V₀−E))/ℏ. For thick barrier scales as e^(−2κa) times prefactor. Quantum transmission occurs without classical particle having enough total energy to cross. No energy conservation violation; wave boundary matching predicts probabilities."
    ]
   ],
   [
    "Oscillator and approximations",
    [
     "Change the flat potential to a quadratic V=½mω²x²; normalisability selects energies E_n=ℏω(n+½), n=0,1,…, with nonzero ground energy. Hermite polynomial times Gaussian gives eigenfunctions. Perturbation theory approximates small modifications to known spectrum; first-order nondegenerate energy shift ⟨n|V′|n⟩ when appropriate. Near degeneracies or large perturbations need other methods."
    ]
   ]
  ],
  "exercises": [
   [
    "Increase barrier width at fixed E<V₀. Transmission?",
    "Decreases."
   ]
  ],
  "description": "Interpret wavefunction boundary matching, quantised bound states and nonzero transmission through classically forbidden regions.",
  "exercise": [
   "Double infinite well width; ground energy?",
   "Quarter."
  ]
 },
 {
  "id": "phys:quantum-spin",
  "section": "Physics",
  "topic": "Quantum mechanics",
  "title": "Angular momentum, spin, operators and approximation methods",
  "aliases": [
   "spin",
   "Pauli matrices",
   "angular momentum",
   "Zeeman",
   "selection rules",
   "degenerate perturbation"
  ],
  "prerequisites": [
   "phys:quantum-states",
   "math:hilbert-operators",
   "math:groups-symmetry"
  ],
  "related": [
   "phys:atomic-structure",
   "phys:particle-physics",
   "phys:condensed-matter"
  ],
  "demo": "spin",
  "terms": [
   [
    "Spin",
    "Intrinsic quantum angular momentum, not literal classical spinning surface."
   ],
   [
    "Pauli matrices",
    "Three 2×2 Hermitian matrices representing spin-half components up to ℏ/2."
   ],
   [
    "Zeeman effect",
    "Magnetic-field splitting of energy levels associated with magnetic moments."
   ]
  ],
  "equations": [
   [
    "Angular momentum commutator",
    "[Lₓ,Lᵧ]=iℏL_z",
    "Quantum orbital angular momentum, cyclic analogues.",
    "Components incompatible."
   ],
   [
    "Angular momentum eigenvalues",
    "L²→ℏ²ℓ(ℓ+1); L_z→ℏm",
    "Orbital ℓ integer≥0 and m=−ℓ…ℓ.",
    "Quantised magnitudes and projection."
   ],
   [
    "Spin measurement probability",
    "P(z+)=cos²(θ/2)",
    "Pure spin half prepared along axis at angle θ to z.",
    "Projection in measurement basis."
   ]
  ],
  "sections": [
   [
    "Orbital angular momentum",
    [
     "The orbital quantity begins with the classical angular momentum L=r×p, but quantum theory replaces its components with operators. Quantum components satisfy [Lₓ,Lᵧ]=iℏL_z and cyclic permutations. Squared L² commutes with each component; common eigenstates labelled ℓ,m have L² eigenvalue ℏ²ℓ(ℓ+1), L_z=ℏm, m=−ℓ,…,ℓ. A state of definite L_z need not have definite Lₓ."
    ]
   ],
   [
    "Spin half",
    [
     "Spin is a separate intrinsic degree of freedom, not the orbital motion of a tiny spinning rigid sphere. For spin ½, S_i=ℏσ_i/2 with Pauli matrices. In z basis, σ_z=diag(1,−1), σ_x swaps components. Spin up along an axis making angle θ with +z has z-up probability cos²(θ/2). Rotations act via unitary spinors; a 2π rotation changes sign, globally unobservable for isolated state."
    ]
   ],
   [
    "Magnetic effects",
    [
     "Because a magnetic moment couples to the field, its Hamiltonian contribution is H=−μ·B, where μ is the moment vector. Field splits levels depending on moment projection (Zeeman effect). Transition amplitudes depend on matrix elements of perturbing operator. Nondegenerate first-order energy shift is diagonal expectation; degenerate states require diagonalising perturbation within degenerate subspace."
    ]
   ],
   [
    "Domains and significance",
    [
     "When two angular momenta are combined, the possible total quantum numbers range in unit steps from |j₁−j₂| to j₁+j₂. Spin and exchange statistics matter for atoms and materials; Pauli exclusion follows fermionic antisymmetry, not electrostatic repulsion. Time-dependent perturbation theory and selection rules address transitions, with probabilities controlled by matrix elements and symmetry."
    ]
   ]
  ],
  "exercises": [
   [
    "What does first order degenerate perturbation require?",
    "Diagonalise perturbation within degenerate eigenspace."
   ]
  ],
  "description": "Understand quantum angular momentum as noncommuting observables and spin as intrinsic state structure.",
  "exercise": [
   "Spin prepared along +x. Probability +z?",
   "1/2."
  ]
 },
 {
  "id": "phys:atomic-structure",
  "section": "Physics",
  "topic": "Atomic, molecular and condensed matter physics",
  "title": "Atomic structure, hydrogen spectra, bonding and molecules",
  "aliases": [
   "Bohr",
   "hydrogen spectrum",
   "orbital",
   "electron configuration",
   "molecular orbital",
   "rotational spectrum"
  ],
  "prerequisites": [
   "phys:quantum-potentials",
   "phys:quantum-spin",
   "math:special-functions"
  ],
  "related": [
   "phys:condensed-matter",
   "phys:statistical-mechanics",
   "phys:interference"
  ],
  "demo": "spectra",
  "terms": [
   [
    "Atomic orbital",
    "Single-electron state wavefunction in atomic potential or approximation."
   ],
   [
    "Spectral line",
    "Radiation frequency associated with an energy transition, possibly broadened."
   ],
   [
    "Molecular orbital",
    "Electron wavefunction extending across molecular nuclei in orbital model."
   ]
  ],
  "equations": [
   [
    "Hydrogen-like levels",
    "Eₙ≈−13.6Z²/n² eV",
    "One electron, nonrelativistic, infinite nuclear mass approximation.",
    "Quantised Coulomb energies."
   ],
   [
    "Photon transition",
    "hf=hc/λ=ΔE",
    "Emission or absorption energy magnitude, vacuum wavelength.",
    "Spectrum measures energy differences."
   ],
   [
    "Rigid rotor",
    "E_J=ℏ²J(J+1)/(2I)",
    "Ideal diatomic rigid rotor, J≥0.",
    "Rotation quantisation."
   ]
  ],
  "sections": [
   [
    "Hydrogen-like states",
    [
     "For a hydrogen-like atom of one electron and nuclear charge +Ze, start from electrostatic attraction expressed by Coulomb potential energy −Ze²/(4πε₀r). Separate stationary Schrödinger equation in spherical coordinates. Angular functions are spherical harmonics, radial functions involve associated Laguerre polynomials. Ignoring fine structure and using effectively infinite nuclear mass, energies E_n≈−13.6Z²/n² eV, n≥1; ionisation reaches continuum E≥0."
    ]
   ],
   [
    "Spectra",
    [
     "A transition to a lower stationary energy can emit a photon with h f=E_initial−E_final; in vacuum its wavelength is hc/ΔE. For hydrogen n=3→2, ΔE≈13.6(1/4−1/9)=1.889 eV, wavelength ≈656 nm. Not every pair produces strong transition: dipole matrix element and selection rules matter."
    ]
   ],
   [
    "Many electrons and bonds",
    [
     "Adding electrons introduces their mutual interactions and antisymmetry: allowed spin orbitals fill subject to the exclusion principle, and screening changes their energies. Orbital is quantum wavefunction, not planetary path. Molecular orbitals combine atomic amplitudes; bonding/antibonding energy differences depend on overlap and potential. Ionic and covalent bonding are useful descriptions, not always mutually exclusive."
    ]
   ],
   [
    "Molecules and spectroscopy",
    [
     "Molecules can exchange energy by changing electronic states, vibrating bonds or rotating as a whole, with distinct typical energy scales. Ideal rigid rotor E_J=ℏ²J(J+1)/(2I); small vibration has harmonic spacing ℏω. Rotational IR/microwave and vibrational IR spectra probe geometry and force constants subject to selection rules. Real spectra include finite linewidths, environment and multiple interactions."
    ]
   ]
  ],
  "exercises": [
   [
    "What determines rigid rotor energy spacing scale?",
    "Moment of inertia I; larger I lowers spacing."
   ]
  ],
  "description": "Relate discrete atomic and molecular spectra to eigenstates, interactions and transition selection rules.",
  "exercise": [
   "Which hydrogen transition gives larger photon energy: 3→2 or 2→1?",
   "2→1."
  ]
 },
 {
  "id": "phys:condensed-matter",
  "section": "Physics",
  "topic": "Atomic, molecular and condensed matter physics",
  "title": "Crystals, reciprocal space, phonons and electronic bands",
  "aliases": [
   "lattice",
   "reciprocal lattice",
   "Bragg",
   "phonon",
   "Bloch",
   "band gap",
   "semiconductor",
   "magnetism"
  ],
  "prerequisites": [
   "phys:atomic-structure",
   "math:fourier-series",
   "phys:statistical-mechanics"
  ],
  "related": [
   "eng:microstructure",
   "eng:materials-properties",
   "eng:circuits",
   "phys:diffraction"
  ],
  "demo": "bands",
  "terms": [
   [
    "Reciprocal lattice",
    "Set of wavevectors whose phases are invariant under direct lattice translations."
   ],
   [
    "Phonon",
    "Quantised excitation of a normal vibrational mode in a solid."
   ],
   [
    "Band gap",
    "Energy interval between allowed electronic bands in ideal band structure."
   ],
   [
    "Bloch state",
    "Wavefunction consisting of plane-wave phase times lattice-periodic function."
   ]
  ],
  "equations": [
   [
    "Bragg law",
    "2d sinθ=nλ",
    "Elastic diffraction from plane spacing d.",
    "Constructive scattering condition."
   ],
   [
    "Monatomic chain dispersion",
    "ω=2√(K/m)‖sin(ka/2)‖",
    "Nearest-neighbour harmonic chain.",
    "Collective vibrational frequency."
   ],
   [
    "Bloch form",
    "ψ_k(r)=e^(ik·r)u_k(r)",
    "Periodic potential, u_k lattice periodic.",
    "Labels electronic states by crystal momentum."
   ]
  ],
  "sections": [
   [
    "Crystal periodicity",
    [
     "Describe the repeating lattice by translation vectors R, with a group of basis atoms repeated at each lattice point. Reciprocal lattice vectors G satisfy e^(iG·R)=1. In diffraction, elastic scattering peaks occur when wavevector transfer matches G. Bragg law 2d sinθ=nλ corresponds to constructive path difference from planes spaced d."
    ]
   ],
   [
    "Phonons",
    [
     "The small coupled-spring model generalises to many atoms whose collective vibration patterns are normal modes. For 1D monatomic chain mass m, spring K and spacing a, ω(k)=2√(K/m)|sin(ka/2)|. Long wavelength approximates sound with slope a√(K/m); dispersion bends near zone edge. Quantised vibrational excitations are phonons, carrying energy and crystal momentum."
    ]
   ],
   [
    "Electronic bands",
    [
     "Electrons also experience the lattice repetition: a periodic potential admits Bloch states ψ_k(r)=e^(ik·r)u_k(r), where u_k repeats with the lattice. Allowed energies vary with k, separated by possible gaps due to coupling of waves at reciprocal-lattice boundaries. A filled valence band and empty conduction band with gap can make insulator or semiconductor; thermal excitation/doping change carrier populations. Effective mass depends on band curvature."
    ]
   ],
   [
    "Magnetic and material behaviour",
    [
     "The magnetic moments associated with electron spin and orbital motion can order through exchange interactions, giving ferro- or antiferromagnetic behaviour. Susceptibility describes response, not always linear/single-valued. Real materials have defects, disorder, grain boundaries and interactions that affect transport, strength and properties beyond perfect-lattice theory."
    ]
   ]
  ],
  "exercises": [
   [
    "Is a phonon an individual atom travelling through lattice?",
    "No; collective quantised vibration."
   ]
  ],
  "description": "Explain how periodic atomic structure produces reciprocal-space patterns, collective vibrations and electronic energy bands.",
  "exercise": [
   "If wavelength doubles, first-order Bragg angle for same d increases or decreases (if possible)?",
   "Increases."
  ]
 },
 {
  "id": "phys:nuclear-decay",
  "section": "Physics",
  "topic": "Nuclear and particle physics",
  "title": "Nuclear binding, radioactive decay and nuclear reactions",
  "aliases": [
   "binding energy",
   "mass defect",
   "alpha beta gamma",
   "half life",
   "nuclear reaction",
   "Q value"
  ],
  "prerequisites": [
   "phys:atomic-structure",
   "math:ode-first-order",
   "math:random-variables"
  ],
  "related": [
   "phys:particle-physics",
   "phys:stellar-physics",
   "phys:relativistic-energy"
  ],
  "demo": "nuclear",
  "terms": [
   [
    "Binding energy",
    "Energy required to separate bound nucleus into free constituent nucleons."
   ],
   [
    "Half-life",
    "Time for expected undecayed population to halve at constant decay rate."
   ],
   [
    "Activity",
    "Expected number of nuclear decays per unit time."
   ]
  ],
  "equations": [
   [
    "Nuclear binding",
    "B=[Zm_p+Nm_n−M_nucleus]c²",
    "Nuclear masses, consistent units.",
    "Mass defect as binding energy."
   ],
   [
    "Decay law",
    "N=N₀e^(−λt); A=λN",
    "Constant λ independent decays.",
    "Expected surviving population and activity."
   ],
   [
    "Half-life",
    "t₁/₂=ln2/λ",
    "Exponential decay.",
    "Population half time."
   ],
   [
    "Reaction Q value",
    "Q=(Σm_initial−Σm_final)c²",
    "Consistent rest masses and specified reaction.",
    "Rest energy available or required."
   ]
  ],
  "sections": [
   [
    "Nuclear structure",
    [
     "The strong-interaction binding of nucleons and repulsion of positively charged protons together influence nuclear mass and energy. Mass defect Δm=Zm_p+Nm_n−M_nucleus corresponds to binding energy B=Δmc²; binding per nucleon compares stability trends, not direct decay probability. Nuclear and atomic masses must not be mixed without electron bookkeeping."
    ]
   ],
   [
    "Radioactive decay",
    [
     "When a nucleus has energetically and quantum-mechanically allowed decay channels, alpha emission, beta transitions or gamma de-excitation can occur. Individual decay time is random; ensemble expectation N(t)=N₀e^(−λt) for constant decay rate per nucleus. Activity A=λN in becquerels. Half-life ln2/λ does not depend on initial population under this model."
    ]
   ],
   [
    "Reaction energetics",
    [
     "The same mass-energy relation used to quantify binding defines a reaction's net energy release Q=(sum initial rest masses−sum final rest masses)c². Positive Q corresponds to available kinetic or excitation energy after conservation of energy/momentum; negative Q requires energy input and threshold may exceed |Q| because recoil. Charge, baryon number and other relevant quantum numbers constrain channels. Binding energy patterns explain why fusion of light nuclei or splitting heavy nuclei can release energy, with actual reaction physics governed by barriers and probabilities."
    ]
   ],
   [
    "Measurements and limits",
    [
     "A detector records individual events rather than the smooth ensemble curve; the count fluctuates and is often approximately Poisson for stable independent observations. Background, efficiency, dead time and branching ratios alter measured activity. Radioactive decay may follow chains, requiring coupled ODEs rather than a single exponential. Educational equations do not specify handling, shielding or practical nuclear engineering procedures."
    ]
   ]
  ],
  "exercises": [
   [
    "If Q>0, does it guarantee rapid reaction?",
    "No; dynamics, barriers and allowed channels govern rate."
   ]
  ],
  "description": "Explain stability and decay statistically from nuclear energy, conservation laws and reaction energetics.",
  "exercise": [
   "After three half-lives remaining expected fraction?",
   "1/8."
  ]
 },
 {
  "id": "phys:particle-physics",
  "section": "Physics",
  "topic": "Nuclear and particle physics",
  "title": "Elementary particles, interactions and scattering",
  "aliases": [
   "Standard Model",
   "fermion",
   "boson",
   "quarks",
   "leptons",
   "scattering cross section",
   "conservation",
   "symmetry"
  ],
  "prerequisites": [
   "phys:quantum-spin",
   "phys:relativistic-energy",
   "math:groups-symmetry"
  ],
  "related": [
   "phys:nuclear-decay",
   "phys:experimental-physics"
  ],
  "demo": "scattering",
  "terms": [
   [
    "Fermion",
    "Particle or excitation with half-integer spin and fermionic statistics."
   ],
   [
    "Boson",
    "Particle or excitation with integer spin and bosonic statistics."
   ],
   [
    "Cross section",
    "Effective interaction probability scale with area dimensions."
   ],
   [
    "Baryon",
    "Hadron with baryon-number-one three-quark valence description in ordinary particle classification."
   ]
  ],
  "equations": [
   [
    "Event rate",
    "R≈ΦNσ",
    "Thin target, independent scattering, incident flux and N centres.",
    "Converts cross section to expected count rate."
   ],
   [
    "Differential cross section",
    "σ=∫(dσ/dΩ)dΩ",
    "Specified process and angular domain.",
    "Integrates angular distribution."
   ],
   [
    "Centre-of-momentum energy",
    "E_CM²=E_total²−c²‖p_total‖²",
    "Combined system, inertial frame.",
    "Invariant available energy scale."
   ]
  ],
  "sections": [
   [
    "Matter and interactions",
    [
     "The Standard Model's elementary matter fields are spin-half quarks and leptons; gauge bosons describe the electromagnetic, weak and strong interactions. Photons are electromagnetic; gluons strong; W/Z weak. Higgs field is involved in electroweak symmetry breaking and elementary particle masses; most ordinary nucleon mass reflects strong interaction energy. Gravity is not included in the Standard Model."
    ]
   ],
   [
    "Composite particles and quantum numbers",
    [
     "The proton and neutron examples are composite baryons, with valence quark descriptions uud and udd respectively, together with gluons and sea-quark contributions. Mesons contain quark-antiquark valence structure. Charged leptons include electron, muon, tau; neutrinos are electrically neutral leptons with mixing. Conservation of energy, momentum and electric charge constrains reactions; additional approximate or process-dependent quantum number laws require context."
    ]
   ],
   [
    "Scattering",
    [
     "Quantify the likelihood of a scattering event by a cross section σ with units of area: for incident flux Φ on a thin target with N independent scattering centres, the expected event rate is approximately ΦNσ. Differential cross section dσ/dΩ describes angle distribution. Classical Rutherford scattering from repulsive Coulomb field varies as sin⁻⁴(θ/2); divergence at small angles is moderated by screening or experimental limits. Quantum amplitudes add before probabilities."
    ]
   ],
   [
    "Why symmetry matters",
    [
     "The patterns of allowed interactions arise from gauge and spacetime symmetries of field theory; observed particles correspond to excitations of fields. High-energy reactions may create new particle-antiparticle pairs if conservation laws and thresholds permit. The Standard Model is extremely successful but omits quantum gravity and does not by itself explain dark matter or neutrino masses in minimal form. Precision experiments require statistical uncertainty and detector calibration."
    ]
   ]
  ],
  "exercises": [
   [
    "What does cross section measured in square metres represent?",
    "Effective interaction probability scale, not necessarily literal geometric area."
   ]
  ],
  "description": "Recognise the particle classification, why interactions are expressed through probabilities and how scattering reveals structure.",
  "exercise": [
   "Is neutrino electrically charged?",
   "No."
  ]
 },
 {
  "id": "phys:relativistic-spacetime",
  "section": "Physics",
  "topic": "Relativity",
  "title": "Special relativity, Lorentz transformations and spacetime intervals",
  "aliases": [
   "Lorentz factor",
   "time dilation",
   "length contraction",
   "simultaneity",
   "rapidity",
   "proper time"
  ],
  "prerequisites": [
   "math:complex-functions",
   "math:tensor-transform",
   "phys:kinematics-dynamics"
  ],
  "related": [
   "phys:relativistic-energy",
   "phys:general-relativity"
  ],
  "demo": "relativity",
  "terms": [
   [
    "Proper time",
    "Time measured along a timelike worldline by ideal clock."
   ],
   [
    "Lorentz factor",
    "γ=1/√(1−β²), with β=v/c."
   ],
   [
    "Spacetime interval",
    "Invariant quadratic separation between events in Minkowski spacetime."
   ]
  ],
  "equations": [
   [
    "Lorentz boost",
    "x′=γ(x−vt); t′=γ(t−vx/c²)",
    "Inertial frames, relative velocity +v along x.",
    "Mixes time and space while preserving interval."
   ],
   [
    "Proper time",
    "dτ=dt√(1−v²/c²)",
    "Timelike path in inertial coordinates.",
    "Clock time depends on path."
   ],
   [
    "Collinear velocity transformation",
    "u′=(u−v)/(1−uv/c²)",
    "Collinear velocities.",
    "Preserves invariant light speed."
   ]
  ],
  "sections": [
   [
    "Postulates and invariant",
    [
     "Starting from invariant vacuum light speed and the same laws in all inertial frames, a boost along x has x′=γ(x−vt), t′=γ(t−vx/c²), γ=1/√(1−v²/c²), leaving y and z unchanged. Lorentz boosts along x: x′=γ(x−vt), t′=γ(t−vx/c²), γ=1/√(1−v²/c²), y,z unchanged. Direct expansion shows c²dt²−dx²−dy²−dz² invariant, using +−−− sign convention. Events coincide or differ independently of coordinate labels."
    ]
   ],
   [
    "Proper time and simultaneity",
    [
     "For a clock moving below light speed along a timelike path, the invariant interval gives its own elapsed proper time dτ=dt√(1−v²/c²). Inertial moving clock accumulates less proper time than coordinate time between its ticks in chosen frame. Length contraction L=L₀/γ compares endpoints measured simultaneously in observer frame; simultaneity itself frame-dependent. Do not mix events from incompatible measurements."
    ]
   ],
   [
    "Velocity transformations",
    [
     "Use the same boost to relate measured velocities along x: u′=(u−v)/(1−uv/c²), rather than simply subtracting v. Substituting u=c gives u′=c. Low speeds recover Galilean subtraction. Rapidity χ=atanh(v/c) gives γ=coshχ, γv/c=sinhχ, so collinear boosts add rapidities. Lorentz boosts are hyperbolic rotations preserving indefinite metric."
    ]
   ],
   [
    "Example and meaning",
    [
     "Check the proper-time rule at v=0.6c: γ=1.25 and a clock's 4 s proper time corresponds to 5 s coordinate time in that inertial frame. No material body reaches c by finite energy acceleration. Twin-path comparisons depend on actual worldlines and proper-time integrals, not a paradox of symmetric constant velocities. Accelerated and gravitational frames require careful extension."
    ]
   ]
  ],
  "exercises": [
   [
    "Does length contraction mean object compressed in its rest frame?",
    "No; different simultaneous endpoint events in different frame."
   ]
  ],
  "description": "Replace absolute time with invariant spacetime interval and understand the geometry of differing inertial observations.",
  "exercise": [
   "At v=0.8c, γ?",
   "5/3."
  ]
 },
 {
  "id": "phys:relativistic-energy",
  "section": "Physics",
  "topic": "Relativity",
  "title": "Relativistic momentum, energy and four-vectors",
  "aliases": [
   "four momentum",
   "rest energy",
   "mass energy",
   "photon momentum",
   "invariant mass"
  ],
  "prerequisites": [
   "phys:relativistic-spacetime",
   "math:tensor-components"
  ],
  "related": [
   "phys:particle-physics",
   "phys:nuclear-decay",
   "phys:stellar-physics"
  ],
  "demo": "relativity",
  "terms": [
   [
    "Four-momentum",
    "Spacetime vector combining energy divided by c with three-momentum."
   ],
   [
    "Rest energy",
    "Intrinsic energy mc² associated with invariant mass."
   ],
   [
    "Invariant mass",
    "Mass derived from norm of total four-momentum independent of inertial frame."
   ]
  ],
  "equations": [
   [
    "Relativistic energy",
    "E=γmc²; p=γmv",
    "Massive particle.",
    "Energy and momentum in an inertial frame."
   ],
   [
    "Energy-momentum relation",
    "E²=p²c²+m²c⁴",
    "On-shell particle or isolated total system.",
    "Invariant mass relation."
   ],
   [
    "Photon momentum",
    "p=E/c=h/λ",
    "Vacuum photon.",
    "Massless energy-momentum relation."
   ]
  ],
  "sections": [
   [
    "Four-momentum",
    [
     "Combine the observer-dependent energy and three spatial momentum components into four-momentum p^μ=(E/c,p), with E=γmc² and p=γmv for a massive particle. Norm under +−−− metric is (E/c)²−p²=m²c². Thus E²=p²c²+m²c⁴. Rest mass m is invariant; energy and spatial momentum depend on observer. Avoid outdated language that mass itself increases with speed."
    ]
   ],
   [
    "Nonrelativistic limit",
    [
     "Subtract the invariant rest energy to obtain kinetic energy K=E−mc²=(γ−1)mc². Expand γ≈1+½β²+3β⁴/8, recovering K≈½mv² for v≪c. At v=0.6c, γ=1.25, kinetic energy 0.25mc²; classical 0.18mc² underestimates it. Near c energy increases without bound for nonzero rest mass."
    ]
   ],
   [
    "Massless particles and systems",
    [
     "For a photon the same energy-momentum relation with m=0 gives E=pc=hf and momentum magnitude h/λ. A composite system can have invariant mass from energy and momenta: two opposite photons equal E have zero total p and invariant mass 2E/c² though each is massless. Rest energy includes internal energy and binding, so mass of bound system can differ from sum constituent rest masses."
    ]
   ],
   [
    "Conservation",
    [
     "Add four-momenta, not merely rest masses, when applying conservation to an isolated reaction; the total transforms consistently between inertial frames. Centre-of-momentum energy determines possible final invariant masses; momentum conservation may require recoil. Relativity is essential for high-energy particle physics, nuclear binding and precision clocks, while Newtonian approximations are accurate when speeds and gravitational potentials are small."
    ]
   ]
  ],
  "exercises": [
   [
    "Two equal photons moving opposite directions: total momentum?",
    "Zero; system has positive invariant mass."
   ]
  ],
  "description": "Use Lorentz-invariant energy-momentum relations to distinguish rest mass from total energy.",
  "exercise": [
   "A stationary massive particle's kinetic energy?",
   "Zero; total energy mc²."
  ]
 },
 {
  "id": "phys:general-relativity",
  "section": "Physics",
  "topic": "Relativity",
  "title": "Equivalence principle, curved spacetime and geodesics",
  "aliases": [
   "general relativity",
   "equivalence principle",
   "Einstein field equation",
   "Schwarzschild radius",
   "gravitational redshift"
  ],
  "prerequisites": [
   "phys:relativistic-spacetime",
   "math:metric-curvature",
   "phys:gravitation"
  ],
  "related": [
   "phys:stellar-physics",
   "phys:cosmology"
  ],
  "demo": "metric",
  "terms": [
   [
    "Equivalence principle",
    "Local equivalence of free fall and inertial motion, up to tidal effects."
   ],
   [
    "Stress-energy tensor",
    "Relativistic density and flux of energy and momentum including stresses."
   ],
   [
    "Event horizon",
    "Causal boundary beyond which signals cannot reach specified distant exterior in ideal spacetime model."
   ]
  ],
  "equations": [
   [
    "Einstein field equation",
    "G_μν+Λg_μν=(8πG/c⁴)T_μν",
    "General relativity, specified metric/sign convention.",
    "Matter/energy and spacetime geometry related."
   ],
   [
    "Schwarzschild radius",
    "r_s=2GM/c²",
    "Static spherical nonrotating uncharged black hole model.",
    "Horizon radius in areal coordinate."
   ],
   [
    "Gravitational clock shift",
    "Δf/f≈ΔΦ/c²",
    "Comparison of stationary clocks, weak field; higher potential faster clock.",
    "Gravity changes clock rates."
   ]
  ],
  "sections": [
   [
    "Equivalence principle",
    [
     "The free-falling laboratory is locally equivalent to an inertial one only when tidal differences across its size and duration can be neglected. This does not remove gravity across extended regions because neighbouring free-fall worldlines can converge or diverge. Curvature encodes such tidal behaviour."
    ]
   ],
   [
    "Metric and geodesics",
    [
     "The curved-spacetime description replaces a fixed Minkowski metric with position-dependent coefficients g_μν; interval ds²=g_μν dx^μdx^ν retains Lorentzian signature. Timelike geodesics give ideal free-fall massive particle motion (proper-time extremals); null geodesics describe light in geometric optics. Coordinate acceleration can vanish in a locally inertial frame even when curvature remains."
    ]
   ],
   [
    "Field equations",
    [
     "The metric is not chosen arbitrarily: Einstein equations G_μν+Λg_μν=(8πG/c⁴)T_μν relate its curvature to stress-energy and the cosmological constant Λ. G is Einstein tensor built from Ricci curvature and scalar curvature; T includes energy density, momentum and stress. These nonlinear coupled PDEs require boundary/initial data. They reduce to Newtonian gravity in suitable weak-field slow-motion limit."
    ]
   ],
   [
    "Spherical example",
    [
     "For the vacuum exterior of an ideal spherical nonrotating mass, the Schwarzschild geometry gives time coefficient 1−2GM/(rc²) and the inverse factor in the magnitude of the radial coefficient outside the horizon. The Schwarzschild radius r_s=2GM/c² identifies the horizon for the ideal black-hole exterior; this is not a material surface, and a coordinate singularity there need not be a curvature singularity. For weak stationary field, fractional gravitational frequency shift scale ΔΦ/c² between clocks. Practical GPS and astrophysical calculations use appropriate full models."
    ]
   ]
  ],
  "exercises": [
   [
    "Does a freely falling observer feel their own ideal free fall as support force?",
    "No; ideal local proper acceleration zero."
   ]
  ],
  "description": "Understand gravity as spacetime geometry and distinguish coordinate effects from measurable tidal curvature.",
  "exercise": [
   "Does zero connection at one point guarantee zero curvature there?",
   "No; curvature involves derivatives and combinations of connection."
  ]
 },
 {
  "id": "phys:stellar-physics",
  "section": "Physics",
  "topic": "Astrophysics and cosmology",
  "title": "Stars, radiation, hydrostatic support and compact objects",
  "aliases": [
   "stellar structure",
   "hydrostatic equilibrium",
   "blackbody",
   "luminosity",
   "white dwarf",
   "neutron star"
  ],
  "prerequisites": [
   "phys:gravitation",
   "phys:heat-transport",
   "phys:statistical-mechanics",
   "phys:nuclear-decay"
  ],
  "related": [
   "phys:general-relativity",
   "phys:cosmology"
  ],
  "demo": "star",
  "terms": [
   [
    "Luminosity",
    "Total radiant energy emitted per unit time."
   ],
   [
    "Effective temperature",
    "Temperature corresponding to observed total surface radiative flux under blackbody relation."
   ],
   [
    "Degeneracy pressure",
    "Quantum-statistical pressure associated with occupation of fermionic states."
   ]
  ],
  "equations": [
   [
    "Stellar hydrostatic balance",
    "dp/dr=−Gm(r)ρ/r²",
    "Spherical, Newtonian static approximation.",
    "Pressure supports against gravity."
   ],
   [
    "Stellar luminosity",
    "L=4πR²σ_SB T_eff⁴",
    "Total effective surface flux definition, spherical star.",
    "Radius and temperature determine emitted power."
   ],
   [
    "Inverse-square flux",
    "F=L/(4πd²)",
    "Isotropic unobscured source, Euclidean propagation.",
    "Flux decreases with distance."
   ]
  ],
  "sections": [
   [
    "Hydrostatic balance",
    [
     "Build the balance between weight and pressure layer by layer in a spherical static star: dm/dr=4πr²ρ and dp/dr=−Gm(r)ρ/r². Gravitational attraction requires support from thermal, radiation or degeneracy pressure. Equations need an equation of state and central/surface conditions, not just mass."
    ]
   ],
   [
    "Energy generation and transport",
    [
     "The thermal support requires energy generation and transport through the interior by radiation or convection. Luminosity increases outward where energy generated; dL/dr=4πr²ρε for local energy generation per mass ε. Surface luminosity of ideal blackbody L=4πR²σ_SB T_eff⁴. Flux observed at distance d in isotropic unobscured case is L/(4πd²)."
    ]
   ],
   [
    "Evolution and compact objects",
    [
     "The source of sustained energy changes during stellar evolution: main-sequence stars obtain it from hydrogen fusion, while later stages depend on mass, composition and energy balance. Exhausted cores may form white dwarfs supported by electron degeneracy; more massive remnants can be neutron stars with dense matter support or black holes. Simple scales do not predict exact outcomes; detailed equations of state and stellar mass loss matter."
    ]
   ],
   [
    "Observability",
    [
     "The star's internal conditions cannot usually be observed directly, so use spectra and brightness to infer effective temperature, composition and motion. Wien displacement λ_max T≈2.898×10⁻³ m K for wavelength spectral radiance. Combining measurements requires distance, extinction and calibration. Blackbody idealisation ignores lines and atmosphere; gravitation and relativity matter for compact objects."
    ]
   ]
  ],
  "exercises": [
   [
    "If distance doubles with same luminosity, flux factor?",
    "1/4."
   ]
  ],
  "description": "Connect gravity, pressure, energy generation and transport to stellar observations and evolution.",
  "exercise": [
   "At fixed R, T_eff doubles, luminosity factor?",
   "16."
  ]
 },
 {
  "id": "phys:cosmology",
  "section": "Physics",
  "topic": "Astrophysics and cosmology",
  "title": "Expanding universe, redshift, Friedmann models and cosmic evidence",
  "aliases": [
   "scale factor",
   "Hubble law",
   "redshift",
   "Friedmann",
   "cosmic microwave background",
   "dark matter",
   "dark energy"
  ],
  "prerequisites": [
   "phys:general-relativity",
   "phys:stellar-physics",
   "math:ode-systems"
  ],
  "related": [
   "phys:relativistic-spacetime",
   "phys:statistical-mechanics"
  ],
  "demo": "cosmology",
  "terms": [
   [
    "Scale factor",
    "Dimensionless or conventionally scaled factor describing separation of comoving points over cosmic time."
   ],
   [
    "Cosmological redshift",
    "Wavelength stretch associated with scale-factor change between emission and observation."
   ],
   [
    "Hubble parameter",
    "Fractional rate of expansion H=ȧ/a."
   ]
  ],
  "equations": [
   [
    "Cosmological redshift",
    "1+z=a_obs/a_emit",
    "FLRW comoving emission and observation.",
    "Measures change of scale factor."
   ],
   [
    "Hubble relation",
    "Ḋ=HD",
    "Comoving objects, proper distance at same cosmic time.",
    "Expansion rate proportional to distance."
   ],
   [
    "Friedmann equation",
    "H²=8πGρ/3−kc²/a²+Λc²/3",
    "FLRW, mass-equivalent density and consistent curvature convention.",
    "Expansion from density, curvature and cosmological constant."
   ]
  ],
  "sections": [
   [
    "Expansion",
    [
     "The expanding-distance illustration uses a common scale factor a(t) multiplying comoving separations in a homogeneous and isotropic cosmology. For comoving separation χ (locally flat convention), proper distance D=aχ, recession rate Ḋ=H D with H=ȧ/a. Expansion is not ordinary explosion into pre-existing empty space. Bound systems need not expand with cosmological scale factor."
    ]
   ],
   [
    "Redshift",
    [
     "Light wavelengths also stretch with the scale factor for comoving emission and observation in FLRW spacetime, giving 1+z=a_obs/a_emit=λ_obs/λ_emit. Low redshift and nearby distances yield approximate cz≈H₀D, not an unrestricted velocity formula at high z. Peculiar velocities and gravitational shifts can contribute to observed z."
    ]
   ],
   [
    "Friedmann model",
    [
     "The rate of expansion H=ȧ/a is predicted by the Friedmann equation H²=(8πG/3)ρ−kc²/a²+Λc²/3 with mass-equivalent energy density ρ and compatible curvature and scale-factor units (often a is normalised to one today). Matter dilution ∝a⁻³, radiation ∝a⁻⁴; cosmological constant density constant. Expansion history follows coupled equations and model inputs; simple matter-dominated flat case a∝t^(2/3)."
    ]
   ],
   [
    "Evidence and limits",
    [
     "To distinguish candidate expansion histories, compare predictions with independent observations of galaxy redshifts and distances, cosmic microwave background anisotropy, primordial elements and structure. Dark matter inferred from gravitational phenomena; dark energy term describes accelerated expansion in common models. Their microscopic nature remains unresolved. Cosmological parameters are measured estimates with uncertainty and model dependence, not derived solely from Hubble law."
    ]
   ]
  ],
  "exercises": [
   [
    "Does low-z cz=H₀D apply unchanged at all redshifts?",
    "No; cosmological distance definitions and expansion history matter."
   ]
  ],
  "description": "Interpret large-scale expansion as evolving metric geometry and distinguish observations from model-dependent inference.",
  "exercise": [
   "If a_emit=0.5 a_obs, redshift?",
   "z=1."
  ]
 },
 {
  "id": "phys:experimental-physics",
  "section": "Physics",
  "topic": "Experimental and computational physics",
  "title": "Measurement, uncertainty, calibration and statistical inference",
  "aliases": [
   "dimensional analysis",
   "precision",
   "accuracy",
   "systematic error",
   "calibration",
   "residual",
   "chi square"
  ],
  "prerequisites": [
   "math:uncertainty-calculus",
   "math:statistical-inference"
  ],
  "related": [
   "eng:measurement",
   "eng:uncertainty",
   "eng:model-correlation",
   "phys:computational-physics"
  ],
  "demo": "regression",
  "terms": [
   [
    "Measurand",
    "Quantity intended to be measured with specified conditions."
   ],
   [
    "Calibration",
    "Comparison establishing relation between indication and reference under stated conditions."
   ],
   [
    "Weighted least squares",
    "Fit minimising residual squares weighted by inverse variances under model."
   ]
  ],
  "equations": [
   [
    "Linear calibration",
    "y=a+bx",
    "Linear range, specified reference and indicated units.",
    "Separates offset and sensitivity."
   ],
   [
    "Covariance propagation",
    "u_y²≈ΣᵢΣⱼ cᵢcⱼ Cov(xᵢ,xⱼ)",
    "First-order local model.",
    "Accounts for correlated inputs."
   ],
   [
    "Weighted chi-square",
    "χ²=Σ[(yᵢ−f(xᵢ))/σᵢ]²",
    "Independent Gaussian response errors with known σᵢ for likelihood interpretation.",
    "Normalises residuals by stated uncertainty."
   ]
  ],
  "sections": [
   [
    "Dimensions and calibration",
    [
     "Begin with the measured quantity and its units: every additive term and both sides of a physical equation must have compatible dimensions. Calibration compares instrument indication to reference. A linear model y=a+bx may contain offset a and sensitivity b. Units and SI prefixes matter: 1 mm differs from 1 m by 10³. Dimensional consistency is necessary but does not prove a model correct."
    ]
   ],
   [
    "Random and systematic effects",
    [
     "To separate instrument behaviour from reading-to-reading variation, repeat the observations and inspect their scatter, recognising that shared offsets and drift remain. Include reference uncertainty, resolution, correlations and model assumptions. First-order propagation u_y²≈Σ cᵢcⱼ Cov(xᵢ,xⱼ), sensitivities from derivative. A reported expanded uncertainty k u_y needs justified coverage factor and distribution."
    ]
   ],
   [
    "Fitting and evidence",
    [
     "For a model of independent normal readings yᵢ with known standard uncertainties σᵢ, scale each residual by its uncertainty and minimise χ²=Σ[(yᵢ−model_i)/σᵢ]². Residual patterns can flag wrong model, correlation or heteroscedasticity. Reduced χ²=χ²/(n−p) for fitted p parameters under appropriate assumptions is diagnostic, not stand-alone validity certificate. Do not tune uncertainty merely to obtain χ²≈1."
    ]
   ],
   [
    "Experimental design",
    [
     "Design the test around a precisely defined measurand (what is being measured), controlled inputs, independent repetitions and a prediction that can be tested. Record raw readings, timestamps, calibration and units, not only processed averages. Consider blind controls and independent validation. Engineering test-analysis comparison requires both model and measurement uncertainty; agreement does not prove unique physical explanation."
    ]
   ]
  ],
  "exercises": [
   [
    "If five identical residuals each 2σ, χ²?",
    "20."
   ]
  ],
  "description": "Design interpretable measurements by linking an observable, instrument response, calibration and uncertainty model.",
  "exercise": [
   "Repeat measurements remove shared calibration offset?",
   "No."
  ]
 },
 {
  "id": "phys:computational-physics",
  "section": "Physics",
  "topic": "Experimental and computational physics",
  "title": "Simulation, Monte Carlo and reproducible numerical experiments",
  "aliases": [
   "Monte Carlo",
   "random sampling",
   "simulation",
   "verification",
   "validation",
   "convergence",
   "Euler integration"
  ],
  "prerequisites": [
   "math:numerical-errors",
   "math:ode-numerical",
   "math:pde-numerical",
   "math:random-variables"
  ],
  "related": [
   "eng:verification",
   "eng:cfd-method",
   "eng:fea-workflow",
   "phys:experimental-physics"
  ],
  "demo": "monte-carlo",
  "terms": [
   [
    "Monte Carlo method",
    "Numerical estimation using random or pseudorandom samples."
   ],
   [
    "Effective sample size",
    "Number of independent observations giving comparable precision to dependent or weighted sample."
   ],
   [
    "Model validation",
    "Assessment of how adequately mathematical model reflects intended real-world behaviour."
   ]
  ],
  "equations": [
   [
    "Monte Carlo mean",
    "μ̂=(1/N)Σ f(Xᵢ)",
    "IID samples, finite expectation.",
    "Estimates expected value."
   ],
   [
    "Monte Carlo standard error",
    "SE≈s/√N",
    "IID finite variance samples.",
    "Statistical precision improves slowly with N."
   ],
   [
    "Quarter-circle estimate",
    "π̂=4K/N",
    "Uniform samples in unit square; K inside quarter disk.",
    "Geometric Monte Carlo integration."
   ]
  ],
  "sections": [
   [
    "Deterministic models",
    [
     "To calculate a deterministic equation on a computer, choose the time steps or spatial mesh, boundary data and algorithm that approximate it. Compare against analytic limits and manufactured solutions. Refine discretisation; for leading error Chᵖ, convergence should approach expected order in asymptotic range. Stiff or chaotic dynamics may require special methods and careful interpretation of trajectories."
    ]
   ],
   [
    "Monte Carlo",
    [
     "To make the sampling-error rule concrete, the proportion of uniformly sampled points in the quarter circle x²+y²≤1 inside the unit square estimates π/4. With K hits among N independent points, p̂=K/N, π̂=4K/N and approximate standard error 4√[p̂(1−p̂)/N]. The typical sampling error falls as 1/√N. Four times samples halve sampling error, unlike deterministic grid convergence. Random seed supports reproducibility, not proof of unbiased randomness."
    ]
   ],
   [
    "Stochastic and physical models",
    [
     "The same sampling idea approximates expectations by sample averages when suitable random variables are drawn; the precision depends on their variance and dependence. Importance sampling chooses alternative distribution with weights to reduce variance when designed correctly. Markov chain samples may be correlated, reducing effective sample size. Simulations may combine deterministic dynamics and stochastic inputs, with uncertainty propagation requiring distribution assumptions."
    ]
   ],
   [
    "Reproducibility and validation",
    [
     "For a simulation result to be independently reproducible, record code version, inputs, units, random seed where relevant, tolerances and convergence checks. Verification asks whether equations solved correctly; validation asks whether those equations adequately describe measured reality for intended use. No simulation becomes approved engineering decision data solely because numerical error is small. Independent evidence and documented limitations remain essential."
    ]
   ]
  ],
  "exercises": [
   [
    "Does verification establish physical validity?",
    "No; verification concerns numerical correctness."
   ]
  ],
  "description": "Use numerical simulation as an experiment on a mathematical model while separating calculation error from physical adequacy.",
  "exercise": [
   "Increase Monte Carlo sample size from 1000 to 4000; SE?",
   "Approximately half."
  ]
 }
]);
