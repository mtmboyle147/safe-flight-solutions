/* Original teaching context, equation names and notation for each Academy lesson. */
window.EA_CONTEXT = {
  "units": {
    "names": [
      "Pressure unit equivalence",
      "Modulus unit conversion",
      "Energy unit conversion"
    ],
    "context": "Engineering models need a consistent unit system. A common structural convention is N, mm and MPa; mixing a dimension in metres with an area in mm² can introduce errors of several orders of magnitude. Before assessing a result, check the dimensional units of each term and convert every input to the chosen system.",
    "symbols": "MPa measures stress or pressure, GPa is commonly used for elastic modulus, and J or N·mm measure work."
  },
  "vectors": {
    "names": [
      "Vector magnitude",
      "Dot product",
      "Cross product for moment"
    ],
    "context": "A scalar specifies quantity alone; a vector also has direction, while a second-order tensor describes directional relationships between vectors, such as traction on differently oriented planes. A force can be decomposed into independent components. Taking the dot product projects one vector along another, while a cross product produces a perpendicular vector.",
    "symbols": "Fₓ, Fᵧ and F𝓏 are components; θ is the angle between vectors; r is the position vector from the reference point to the force."
  },
  "calculus": {
    "names": [
      "Velocity as a time derivative",
      "Acceleration as a second derivative",
      "Work integral",
      "Euler–Bernoulli moment–curvature equation"
    ],
    "context": "A derivative gives the instantaneous slope of a curve; an integral accumulates contributions over an interval. Differentiating displacement gives velocity, while integrating a force over distance gives work. These are inverse operations under suitable conditions. In beam theory the second derivative of displacement describes curvature, connecting calculus to stiffness and bending.",
    "symbols": "x denotes position, t time, w transverse displacement, M bending moment, E Young’s modulus and I the second moment of area; the curvature sign depends on convention."
  },
  "gradients": {
    "names": [
      "Gradient of a scalar temperature field",
      "Fourier’s law in vector form"
    ],
    "context": "Unlike an ordinary derivative, a partial derivative varies one independent coordinate while holding the others fixed. On a surface T(x,y), cutting along constant y gives an x-direction slope; cutting along constant x gives a y-direction slope. Together these slopes form the gradient, which points towards the steepest local increase. In a physical three-dimensional temperature field the gradient has three components; heat flows down that gradient in isotropic conduction.",
    "symbols": "T is temperature, x,y,z are spatial coordinates, k is thermal conductivity and q is the heat flux vector (W/m²). The superscript ᵀ indicates a column vector, not temperature."
  },
  "matrices": {
    "names": [
      "Linear system of equations",
      "Global finite element equilibrium equation",
      "Determinant of a 2×2 matrix"
    ],
    "context": "A matrix is an organised rectangular array of numbers, with rows representing equations and columns representing unknowns in a linear system. To multiply A by x, take the dot product of each row with the column vector. The resulting vector b contains one result per row. In FEA, each row of K represents a force-equilibrium equation for a degree of freedom, with off-diagonal entries representing coupling.",
    "symbols": "A is the coefficient matrix, x and b are column vectors; K is global stiffness, u nodal displacement, F applied nodal forces; a,b,c,d are the 2×2 entries."
  },
  "eigenvalues": {
    "names": [
      "Standard eigenvalue problem",
      "Generalised structural eigenvalue problem",
      "Angular-to-cyclic frequency conversion"
    ],
    "context": "Most vectors change direction when multiplied by a matrix. An eigenvector is a special direction that retains its line of action, being scaled by its eigenvalue. In vibration analysis the mass and stiffness matrices determine natural frequencies and relative mode shapes; a mode shape's absolute amplitude is arbitrary until response or normalisation is specified.",
    "symbols": "A is a square matrix, v an eigenvector and λ its eigenvalue; K and M are stiffness and mass matrices, φ is a mode shape, ω is angular frequency (rad/s), f frequency (Hz)."
  },
  "differential-equations": {
    "names": [
      "Single-degree-of-freedom equation of motion",
      "Transient heat diffusion equation"
    ],
    "context": "Differential equations express local balances by relating unknown quantities to their rates of change. An ordinary differential equation depends on one independent variable (for example time); a partial differential equation depends on several. A unique physical solution usually requires initial and/or boundary conditions, which explains why different supports or temperatures produce different FEA results even with the same material.",
    "symbols": "m mass, c damping, k stiffness, x displacement, F(t) force; T temperature, α thermal diffusivity and ∇² the Laplacian."
  },
  "numerical": {
    "names": [
      "Relative error",
      "Asymptotic discretisation error model"
    ],
    "context": "Computational models approximate continuous equations using a finite number of values. Error comes from discretisation, iterative solution, round-off and model assumptions, not just mesh size. In an asymptotic regime a smoother solution often follows a power-law error trend; halving h changes error by about 2ᵖ, not necessarily a factor of two.",
    "symbols": "h is a characteristic step or mesh size, p the observed convergence order, C a problem-dependent coefficient; a nonzero reference is needed for relative error."
  },
  "equilibrium": {
    "names": [
      "Translational equilibrium",
      "Rotational equilibrium",
      "Moment of a force"
    ],
    "context": "Static equilibrium means both net force and net moment vanish; cancelling the forces alone does not exclude rotation. Isolate the body, show all applied forces and support reactions, then take moments about a convenient point to eliminate unknowns whose lines of action pass through it. This is the first independent check of a structural model.",
    "symbols": "F represents force, M moment and d⊥ the perpendicular lever arm from the moment centre."
  },
  "energy": {
    "names": [
      "Mechanical work integral",
      "Translational kinetic energy",
      "Instantaneous mechanical power"
    ],
    "context": "Energy describes the capacity to do work, while power measures the rate of transferring it. Force only performs translational work through displacement in its direction; torque performs work through angular displacement. A work or energy balance often gives an independent check where a force-by-force solution is cumbersome.",
    "symbols": "m mass, v speed, τ torque and ω angular speed; W work in joules and P power in watts when SI units are used."
  },
  "stress-strain": {
    "names": [
      "Nominal normal stress",
      "Engineering normal strain",
      "Engineering shear strain relation",
      "Cauchy traction equation"
    ],
    "context": "Stress is an internal force intensity, not the applied force itself. Strain measures relative deformation, not displacement. Normal components act perpendicular to a plane and shear components tangentially; in 3D these are collected into tensors. A given material point has different tractions on different planes although its stress tensor is one state.",
    "symbols": "σ stress (Pa or MPa), F force, A area, ε normal strain, γ engineering shear strain, L₀ initial length, t traction and n plane unit normal."
  },
  "elasticity": {
    "names": [
      "Uniaxial Hooke’s law",
      "Isotropic shear modulus relation",
      "Isotropic bulk modulus relation"
    ],
    "context": "Elastic deformation is recoverable on unloading. For a linearly elastic isotropic material, the three moduli describe resistance to different kinds of deformation: axial extension, shape change and volume change. Poisson’s ratio describes transverse contraction under uniaxial tension. Together E and ν fully specify ordinary three-dimensional isotropic linear elasticity.",
    "symbols": "E Young’s modulus, G shear modulus, Kᵦ bulk modulus, ν Poisson’s ratio, σ normal stress and ε strain."
  },
  "principal-stress": {
    "names": [
      "Plane-stress principal values (Mohr’s circle)"
    ],
    "context": "Stress components measured on axes usually include shear. Rotating the axes changes components but not the underlying physical stress state; at principal orientations, the shear traction on the plane vanishes. Mohr’s circle is a graphical transformation of plane stress, with a rotation of 2θ on the circle corresponding to a physical rotation θ (sign depends on convention).",
    "symbols": "σₓ, σᵧ are normal stresses; τₓᵧ is shear stress; σ₁,₂ are the two in-plane principal stresses."
  },
  "beam": {
    "names": [
      "Rectangular centroidal second moment of area",
      "Nominal flexural stress under tip load",
      "Cantilever tip deflection",
      "Euler–Bernoulli elastic curve"
    ],
    "context": "A beam under bending develops tensile strain on one side and compression on the other, separated by the neutral axis. Bending stress is proportional to distance from that axis and bending moment. The depth enters I cubed, so even a modest depth increase strongly reduces bending deflection. The beam equations make a useful check on an FEA model away from local load and support disturbances.",
    "symbols": "b width, h depth, I second moment of area, c distance to outer fibre, F tip load, L span, x distance from the root, E modulus and w deflection."
  },
  "torsion": {
    "names": [
      "Elastic torsion shear stress",
      "Angle of twist",
      "Euler critical buckling load"
    ],
    "context": "Twisting a circular shaft causes shear increasing linearly from the centre to its outer radius. A compression member has a distinct possible failure mode: lateral instability can occur even when the average compressive stress is below yield. A slender member’s end restraints alter its effective length and thus the ideal buckling load.",
    "symbols": "T torque, r radial distance, J polar second moment, G shear modulus, L length, θ twist in radians, E Young’s modulus, I bending second moment, Kₑ effective-length factor."
  },
  "materials-properties": {
    "names": [
      "Specific stiffness",
      "Specific yield strength"
    ],
    "context": "The best material depends on the limiting requirement. Stiffness is resistance to elastic deformation, strength is resistance to yielding or failure, toughness concerns energy absorption or crack resistance, and density matters when mass is constrained. Material indices such as E/ρ can help compare simple mass-sensitive concepts, but geometry, temperature, manufacturing and durability also matter.",
    "symbols": "E elastic modulus, σᵧ yield strength and ρ density; ratios have units and are not universal rankings."
  },
  "microstructure": {
    "names": [
      "Hall–Petch grain-size strengthening relation"
    ],
    "context": "Metals contain grains and crystal defects. Dislocations allow plastic deformation; boundaries and other obstacles can impede their motion. Smaller grains can raise yield strength in the conventional Hall–Petch regime, but processing can also change residual stresses, toughness and high-temperature properties. Mechanical test data must match the material condition.",
    "symbols": "d mean grain size, σ₀ friction stress and kᵧ fitted Hall–Petch coefficient; use consistent grain-size units."
  },
  "yield": {
    "names": [
      "Von Mises equivalent stress",
      "Tresca equivalent stress"
    ],
    "context": "Yielding of many ductile metals is driven primarily by changes in shape rather than pure hydrostatic compression. Von Mises combines all principal stress differences into an equivalent uniaxial value, whereas Tresca uses the greatest principal stress difference. Both express a multiaxial yield condition but are not general crack, fatigue or brittle-fracture criteria.",
    "symbols": "σ₁, σ₂, σ₃ are principal stresses; compare the equivalent stress with appropriate uniaxial yield data."
  },
  "fatigue": {
    "names": [
      "Stress amplitude",
      "Mean stress",
      "Stress ratio",
      "Palmgren–Miner cumulative damage rule"
    ],
    "context": "A repeated load may initiate and grow damage even when peak stress is below static yield. The tension/compression history and number of cycles matter, not merely the maximum equivalent stress. Separate a variable history into relevant cycles before applying a suitable test-based fatigue model; cycle counting and mean stress matter.",
    "symbols": "σmax, σmin extremes; σₐ amplitude, σₘ mean, R stress ratio (nonzero maximum); nᵢ applied cycles and Nᵢ reference cycles at the corresponding condition."
  },
  "fracture": {
    "names": [
      "Mode-I stress intensity factor",
      "Stress intensity factor range"
    ],
    "context": "Crack-like defects generate strong local stress and strain fields distinct from a smooth notch. Linear elastic fracture mechanics characterises the amplitude of the near-tip field using stress intensity, subject to geometry and small-scale yielding assumptions. Crack initiation, stable growth and final fracture are different events; fracture toughness measures resistance under specified test conditions.",
    "symbols": "Kᵢ denotes the mode-I stress-intensity factor (also written K_I), Y dimensionless geometry factor, σ nominal stress, a crack dimension and Δσ applied stress range."
  },
  "creep": {
    "names": [
      "Norton power-law creep rate (fixed temperature)"
    ],
    "context": "Some materials deform progressively under a sustained load, especially at elevated homologous temperature. A typical creep test can show primary deceleration, approximately steady secondary creep and accelerating tertiary deformation. The simple Norton law represents a steady-state rate in an appropriate fitted range, not all these stages or rupture.",
    "symbols": "ε̇ creep strain rate, σ applied stress, A and n fitted material/temperature-dependent constants."
  },
  "stress-concentration": {
    "names": [
      "Elastic stress concentration factor",
      "Kirsch infinite-plate result"
    ],
    "context": "A geometric discontinuity diverts load paths and raises local stress relative to nominal stress. A smooth radius produces a finite elastic concentration, whereas a mathematical sharp corner or ideal crack can exhibit a singular stress. For a circular hole in an infinite tensioned plate, stress peaks at the hole boundary perpendicular to the loading direction.",
    "symbols": "Kₜ elastic concentration factor; σlocal peak local stress, σnom remote nominal stress."
  },
  "fea-workflow": {
    "names": [
      "Linear static finite element equilibrium",
      "Force residual"
    ],
    "context": "A finite element model divides a continuum into elements, approximates displacement with nodal degrees of freedom, then assembles equilibrium equations. Boundary conditions describe supports, loads and interfaces; they are part of the mathematical model, not just software settings. After solving, recover strain, stress and reactions and check that the model represents the intended physical question.",
    "symbols": "K global stiffness, u unknown nodal displacements, F applied nodal load vector, r equilibrium residual. Constraints remove rigid-body motion without unnecessarily restraining physical deformation."
  },
  "spring-assembly": {
    "names": [
      "Two-node spring stiffness matrix",
      "Displacement at node 2",
      "Displacement at node 3",
      "Series equivalent stiffness"
    ],
    "context": "A single spring connects two nodal degrees of freedom: extension is the difference of nodal displacements, making its end forces equal and opposite. Assembly adds the force contributions from adjacent springs into the same shared global equilibrium row. Applying known displacements leaves a reduced system with solvable unknowns.",
    "symbols": "k, k₁ and k₂ spring stiffnesses (N/mm), F applied load, u₂,u₃ nodal displacements, kₑq equivalent series stiffness."
  },
  "mesh": {
    "names": [
      "Constant-ratio mesh refinement",
      "Relative change between mesh solutions"
    ],
    "context": "A coarse mesh reduces cost but may not resolve gradients or geometry. For a systematic study, refine representative element size by a consistent ratio, record element count and compare the same chosen response at identical physical locations. Local refinement near high gradients can be more efficient than refining the entire model, but assess element quality and transition.",
    "symbols": "hₙ and hₙ₊₁ are successive characteristic element sizes; Q is a defined quantity of interest, not necessarily maximum stress."
  },
  "verification": {
    "names": [
      "Signed model discrepancy",
      "Relative model discrepancy"
    ],
    "context": "Verification asks whether the numerical equations were solved correctly; validation asks whether those equations adequately describe measured reality for the intended purpose. Comparing with a hand solution helps verify implementation, while independent experimental evidence is needed for validation. A discrepancy can also arise from measurement uncertainty, assumptions or incompatible comparison locations.",
    "symbols": "Qmodel is a computed result, Qref an independent benchmark, and Qref must be nonzero for the relative measure."
  },
  "fea-cantilever": {
    "names": [
      "Rectangular section benchmark",
      "Nominal root bending stress benchmark",
      "Tip deflection benchmark"
    ],
    "context": "This simple geometry is useful because expected stress and deformation follow closed-form beam theory. Plot displacement and signed longitudinal normal stress along the same physical line for each mesh. The nominal stress decreases linearly towards the tip while deflection grows nonlinearly. At the idealised fixed face, local constraint effects can make the exact 3D stress differ from beam theory.",
    "symbols": "I section second moment, σroot nominal outer-fibre bending stress, δtip transverse tip displacement magnitude."
  },
  "fea-hole": {
    "names": [
      "Kirsch peak hoop stress for an infinite plate"
    ],
    "context": "A hole changes the stiffness and redirects stress around its boundary. Distinguish gross-section nominal stress from net-section nominal stress and extract the appropriate local stress at the same angular location for each mesh. The Kirsch result is an ideal infinite-plate, linear-elastic benchmark; finite width, supports and load application influence the numerical comparison.",
    "symbols": "σnom is far-field applied tensile stress; circumferential or hoop stress is tangential to the hole edge."
  },
  "first-law": {
    "names": [
      "First law for a closed system",
      "Steady-flow energy equation"
    ],
    "context": "Energy is conserved across a system boundary. For a closed system heat and work change stored energy; for an open steady-flow control volume, mass carries enthalpy, kinetic and potential energy. Choose the boundary and sign convention before writing the balance, because transferring energy through a shaft differs from transferring it through a flowing stream.",
    "symbols": "U internal energy, Q heat added, W work done by system; q,wₛ specific heat and shaft work; h enthalpy, V flow speed, g gravity, z elevation."
  },
  "ideal-gas": {
    "names": [
      "Ideal gas equation of state",
      "Reversible adiabatic ideal-gas temperature relation"
    ],
    "context": "Pressure, density and temperature are not independent for an ideal gas. Compressing a gas generally changes temperature and density; on a reversible adiabatic path the entropy remains constant and the pressure-temperature power law applies when specific heats are taken constant. Real processes can generate entropy and depart from this ideal relation.",
    "symbols": "p absolute pressure, ρ density, R specific gas constant, T absolute temperature (K), γ ratio of specific heats."
  },
  "entropy": {
    "names": [
      "Clausius relation for reversible heat transfer",
      "Carnot heat-engine efficiency"
    ],
    "context": "Energy may be conserved while its capacity to perform useful work decreases. Entropy is a thermodynamic state property; irreversible processes such as heat transfer across a finite temperature difference generate entropy. A reversible Carnot cycle defines an ideal efficiency ceiling between two constant-temperature reservoirs.",
    "symbols": "S entropy, δQrev reversible heat transfer, T absolute temperature; TH and TC are reservoir temperatures in kelvin."
  },
  "conduction": {
    "names": [
      "Fourier’s law of conduction",
      "Steady slab heat rate",
      "Planar conduction resistance"
    ],
    "context": "A temperature gradient drives conduction through material without bulk motion. A thicker slab increases resistance and a larger area or higher conductivity reduces it. Thermal resistance is analogous to electrical resistance: temperature difference drives heat rate as voltage drives current, under a steady linear model.",
    "symbols": "q″ heat flux, k conductivity, A area, L thickness, ΔT temperature difference and Q̇ heat-transfer rate."
  },
  "convection": {
    "names": [
      "Newton’s law of cooling",
      "Net thermal radiation (Stefan–Boltzmann relation)"
    ],
    "context": "Convection transfers heat between a solid surface and moving fluid; the coefficient h represents the combined boundary-layer process, not a universal material constant. Radiation exchanges energy electromagnetically and is strongly temperature dependent. Both may act at the same surface; steady heat balance determines the resulting temperature when boundary data are known.",
    "symbols": "h convection coefficient, Ts surface temperature, T∞ fluid temperature, ε emissivity, σSB Stefan–Boltzmann constant and Tsur surroundings temperature in kelvin for radiation."
  },
  "thermal-stress": {
    "names": [
      "Free thermal strain",
      "Free thermal expansion",
      "Fully restrained uniaxial thermal stress"
    ],
    "context": "Heating generates thermal strain even without mechanical load. A freely expanding body can change length without stress; restraint of expansion generates mechanical strain of opposite sign. Temperature gradients can also create internal restraint and stress even without fixed external supports. Treat thermal strain as an initial strain rather than directly as an applied force.",
    "symbols": "α linear expansion coefficient, ΔT temperature change, L original length, E Young’s modulus and σ signed axial stress."
  },
  "continuity": {
    "names": [
      "Mass flow rate",
      "Bernoulli’s equation along a streamline"
    ],
    "context": "Continuity describes conservation of mass. A narrower passage increases average speed for the same incompressible mass flow. Bernoulli’s equation is a mechanical-energy relation under steady inviscid conditions along a streamline, with no shaft work or losses. It is not a general statement that pressure always decreases when speed increases.",
    "symbols": "ṁ mass flow rate, ρ density, A cross-sectional area, V mean velocity, p static pressure, g gravity, z elevation."
  },
  "flow-regimes": {
    "names": [
      "Reynolds number",
      "Newtonian fluid viscosity law"
    ],
    "context": "Reynolds number compares inertial and viscous effects, helping interpret whether motion is dominated by smooth viscous behaviour or fluctuating turbulence in a specified geometry. Viscosity transfers momentum between neighbouring fluid layers; the associated shear stress is proportional to local velocity gradient for a Newtonian fluid.",
    "symbols": "ρ density, V characteristic velocity, L characteristic length, μ dynamic viscosity; u velocity parallel to a wall and y normal distance."
  },
  "total-static": {
    "names": [
      "Dynamic pressure",
      "Isentropic stagnation-to-static pressure ratio"
    ],
    "context": "Static pressure is the thermodynamic pressure measured with the flow; stagnation pressure corresponds to bringing a flowing fluid to rest isentropically. Dynamic pressure is a useful kinetic-energy-density quantity, equal to the stagnation minus static pressure only in the incompressible ideal limit. Losses reduce total pressure even when static pressure rises.",
    "symbols": "p static pressure, p₀ stagnation pressure, q dynamic pressure, ρ density, V speed, γ specific heat ratio, M Mach number."
  },
  "aero-forces": {
    "names": [
      "Lift coefficient definition",
      "Drag coefficient definition",
      "Dynamic pressure"
    ],
    "context": "Lift is defined perpendicular to the incoming relative flow and drag parallel to it, opposing motion. These components arise from integrated pressure and viscous forces over the surface. The coefficients nondimensionalise forces using a reference area and dynamic pressure so data can be compared under specified angle, Mach and Reynolds conditions.",
    "symbols": "L lift, D drag, Cᴸ and Cᴰ dimensionless coefficients, S reference area, q dynamic pressure."
  },
  "gas-turbines": {
    "names": [
      "Bypass ratio definition",
      "Ideal Brayton cycle thermal efficiency"
    ],
    "context": "A civil gas turbine converts thermal energy into shaft work and/or jet momentum through compression, heat addition and expansion. In a turbofan, part of the air passes through the core while the rest follows the bypass duct. The ideal Brayton cycle is a reference for thermodynamic reasoning; real engines have component losses and operating constraints.",
    "symbols": "ṁbypass and ṁcore are air mass flows; rp ideal cycle pressure ratio and γ constant ratio of specific heats; η ideal thermal efficiency, not aircraft fuel economy."
  },
  "vibration": {
    "names": [
      "Linear forced oscillator equation",
      "Undamped natural angular frequency",
      "Viscous damping ratio"
    ],
    "context": "A vibrating structure exchanges kinetic and strain energy. Mass stores kinetic energy, stiffness provides a restoring force and damping dissipates mechanical energy. Near a natural frequency, repeated forcing can produce a large response; the amplitude depends on damping, excitation and how the force couples to the mode.",
    "symbols": "m mass, c viscous damping, k stiffness, x displacement, F(t) external force, ωn natural angular frequency, ζ damping ratio."
  },
  "modal": {
    "names": [
      "Structural free-vibration eigenproblem",
      "Modal angular-to-cyclic frequency conversion"
    ],
    "context": "Modal analysis identifies characteristic deformation patterns and corresponding frequencies without requiring a specific forcing history. Relative displacement within a mode is meaningful, but the plotted scale is arbitrary. Modal results help interpret which mechanisms could be excited and provide a basis for reduced-order response models.",
    "symbols": "K stiffness matrix, M mass matrix, φ modal vector, ωn natural frequency in rad/s, fn frequency in Hz."
  },
  "cfd-method": {
    "names": [
      "Integral conservation of mass"
    ],
    "context": "Computational fluid dynamics solves conservation equations over discrete cells or elements. In a control-volume approach, fluxes through each cell face balance accumulation within the cell. Residual reduction alone does not prove a good solution: also investigate boundary effects, flow conservation and grid sensitivity of the relevant output.",
    "symbols": "ρ fluid density, v velocity vector, n outward face unit normal, dV small volume and dA small surface area."
  },
  "manufacturing": {
    "names": [
      "Dimensional tolerance band"
    ],
    "context": "An engineering drawing communicates functional design intent, including nominal geometry and allowable variation. A tolerance is an accepted range, not a measurement error. Fit, clearance and assembly stack-up depend on interacting dimensions; geometric tolerances also address form, orientation and location relative to defined datums.",
    "symbols": "Upper and lower limits are the permitted maximum and minimum dimensions in the same units."
  },
  "circuits": {
    "names": [
      "Ohm’s law",
      "DC electrical power",
      "Kirchhoff’s current law",
      "Kirchhoff’s voltage law"
    ],
    "context": "Voltage is potential difference; current is the rate of charge flow; resistance relates voltage to current in an ohmic component. Conservation of charge gives node current balance, and conservation of energy gives loop voltage balance. These principles are useful for tracing electrical faults and checking simple equivalent circuits.",
    "symbols": "V voltage (V), I current (A), R resistance (Ω), P power (W); use signed current and voltage conventions in sums."
  },
  "feedback": {
    "names": [
      "Negative-feedback closed-loop transfer function",
      "Tracking error"
    ],
    "context": "A feedback loop compares a desired input with a measured output and acts on the difference. Feedback can reject disturbances and reduce steady error, but delay, gain and dynamics can also create oscillation or instability. The closed-loop denominator describes the dynamics for a linear time-invariant representation.",
    "symbols": "G(s) forward-path transfer function, H(s) feedback path, T(s) closed-loop transfer; r(t) reference and y(t) output."
  },
  "aircraft-systems": {
    "names": [
      "Functional feedback chain"
    ],
    "context": "Aircraft systems can be understood as interacting functions: a command or sensed condition drives control logic, energy reaches an actuator, and feedback reports the resulting state. The functional picture helps identify interfaces, dependencies and verification needs before studying an individual implementation.",
    "symbols": "Arrows represent information or energy flows, not a universal aircraft wiring or maintenance diagram."
  },
  "orbits": {
    "names": [
      "Circular-orbit speed",
      "Specific orbital mechanical energy"
    ],
    "context": "An orbit results from gravity continually changing the direction of a moving body, rather than from an absence of gravitational force. A circular orbit has constant radius and speed under the ideal two-body model. Total specific mechanical energy distinguishes bound and unbound ideal motion.",
    "symbols": "μ standard gravitational parameter, r distance from centre, v speed; specific energy has units J/kg."
  },
  "systems-requirements": {
    "names": [
      "Requirements-to-verification traceability chain"
    ],
    "context": "A requirement states what must be achieved, ideally in measurable terms; design describes how it is achieved. Interface definitions ensure separately developed pieces can work together. Verification traces evidence back to requirements, while validation checks that the overall system addresses the intended need.",
    "symbols": "Arrows express traceability between stages rather than an equation."
  },
  "reliability": {
    "names": [
      "Exponential reliability model"
    ],
    "context": "Reliability is the probability of surviving without an identified failure for a specified duration or exposure under stated conditions. A constant hazard rate gives exponential survival; actual equipment may exhibit early failures, wear-out or multiple failure modes requiring different models. Failure consequence and detectability also matter in engineering decisions.",
    "symbols": "R(t) survival probability, λ constant hazard rate in inverse time and t elapsed time."
  },
  "measurement": {
    "names": [
      "Arithmetic mean",
      "Sample standard deviation"
    ],
    "context": "A measurement is an estimate of a physical quantity rather than its exact value. Repeated observations reveal repeatability; a calibrated instrument can still have bias, drift, resolution and environmental effects. The mean estimates central tendency and the sample standard deviation describes the spread of repeated observations, not the whole uncertainty budget.",
    "symbols": "xᵢ measurements, x̄ sample mean, n sample count (n>1 for sample standard deviation), s sample standard deviation."
  },
  "uncertainty": {
    "names": [
      "First-order uncertainty propagation for independent inputs"
    ],
    "context": "When a result depends on several measured inputs, uncertainty in each contributes according to sensitivity of the calculation. A large input uncertainty may matter little if the output is insensitive to it, while a precise input can dominate if strongly amplified. Correlations require covariance terms and nonlinear cases may need other methods.",
    "symbols": "y calculated quantity, xᵢ uncertain inputs, uᵢ standard uncertainties, ∂y/∂xᵢ local sensitivity coefficient."
  },
  "complex-numbers": {
    "names": [
      "Complex polar representation",
      "Complex magnitude",
      "Complex phase angle",
      "Euler’s formula"
    ],
    "context": "A complex number encodes two perpendicular components, which can be drawn in an Argand plane. In oscillation problems a rotating complex representation compactly stores amplitude and phase. Multiplication by a unit complex exponential rotates the point, while magnitude remains unchanged.",
    "symbols": "a real part, b imaginary part, i²=−1, r magnitude and θ phase."
  },
  "matrix-transform": {
    "names": [
      "Two-dimensional rotation matrix",
      "Vector transformation",
      "Second-order tensor transformation"
    ],
    "context": "Coordinate systems describe the same physical quantities using different component sets. A rotation matrix changes a vector’s components (or rotates the vector actively, depending on convention); orthogonality preserves length. A second-order tensor needs a transformation on both indices, not just a single multiplication.",
    "symbols": "R rotation matrix, θ angle, v vector and A second-order tensor, Rᵀ transpose; use a consistent active/passive convention."
  },
  "vector-calculus": {
    "names": [
      "Divergence of a vector field",
      "Laplacian of a scalar field"
    ],
    "context": "The gradient describes local slope of a scalar; divergence measures local net outward flux per volume; curl measures local circulation tendency. The Laplacian compares a scalar value to its neighbourhood through the sum of spatial second derivatives, appearing in diffusion and potential equations. These are local differential operators, not interchangeable quantities.",
    "symbols": "u velocity or another vector field, T scalar temperature, ∇ gradient operator and ∇² Laplacian."
  },
  "numerical-integration": {
    "names": [
      "Central finite-difference derivative",
      "Composite trapezoidal rule"
    ],
    "context": "Numerical differentiation estimates slope from nearby values; numerical integration estimates area by combining sampled values. The finite-difference stencil truncates higher-order terms, while trapezoidal integration replaces a curved segment with a straight line. Refinement can reduce truncation error, but noisy measurements and round-off limit the benefit.",
    "symbols": "h uniform spacing, fᵢ sampled values, a,b integration limits and f′ derivative."
  },
  "transforms": {
    "names": [
      "Laplace transform of a first derivative",
      "Laplace transform of a decaying exponential",
      "Frequency-period relation"
    ],
    "context": "Transforms convert a time or spatial function into another representation that can make governing equations simpler. Fourier analysis separates signals into frequencies; Laplace transforms additionally capture growth/decay and initial conditions. For linear systems this changes differential equations into algebraic relationships before returning to the physical domain.",
    "symbols": "s complex Laplace variable, Y(s) transform of y(t), a decay constant, f frequency and T period."
  },
  "probability-statistics": {
    "names": [
      "Expected value",
      "Variance",
      "Standardised observation (z-score)",
      "Variance of independent sum"
    ],
    "context": "A distribution describes possible observations and their relative likelihood. The expected value locates its centre while variance measures squared spread. A z-score expresses a value’s position relative to a mean in units of standard deviation. Independence matters when combining uncertain variables; a bell curve is only one possible distribution.",
    "symbols": "X,Y random variables, μ mean, Var variance, x observation and s estimated standard deviation."
  },
  "conditioning": {
    "names": [
      "Algebraic residual",
      "Matrix condition number",
      "First-order perturbation sensitivity"
    ],
    "context": "Two systems can have equally small equation residuals but very different solution accuracy. When equations are nearly dependent, small input perturbations can cause large changes in the solution: the system is ill-conditioned. The condition number is a property of the chosen matrix and norm, whereas the residual measures how well a computed solution satisfies the given equations.",
    "symbols": "A matrix, x computed unknown vector, b right-hand side, r residual and κ condition number."
  },
  "free-body": {
    "names": [
      "Horizontal force equilibrium",
      "Vertical force equilibrium",
      "Moment equilibrium"
    ],
    "context": "A free-body diagram replaces the surroundings of an isolated component with the forces and moments they impose. The chosen constraints determine the possible reaction components; an ideal pin allows rotation, a roller allows sliding, and a fixed support may transmit a moment. Correct identification of these reactions is essential before using equilibrium equations.",
    "symbols": "Fₓ,Fᵧ force components; M signed moment about a chosen point."
  },
  "shear-diagrams": {
    "names": [
      "Load–shear differential relation",
      "Shear–moment differential relation",
      "Central point-load peak bending moment"
    ],
    "context": "The shear-force diagram describes internal transverse force along a beam; its slope follows distributed loading under the stated convention. Bending moment is the integral of shear, so moment extremum occurs where shear crosses zero or jumps through it. Concentrated forces create shear jumps, and concentrated couples create moment jumps.",
    "symbols": "V shear force, w distributed load per length, M bending moment, x position, F central point load and L span."
  },
  "section-properties": {
    "names": [
      "Composite area centroid",
      "Second moment of area",
      "Parallel-axis theorem",
      "Elastic section modulus",
      "Nominal flexural stress"
    ],
    "context": "The neutral axis of a homogeneous symmetric elastic cross-section passes through its centroid for simple bending without axial load. Second moment of area measures how far area is distributed from an axis, not mass inertia. Section modulus connects the bending moment to extreme-fibre stress; moving material away from the neutral axis generally increases bending stiffness.",
    "symbols": "Aᵢ component area, yᵢ centroid coordinate, d parallel-axis offset, I area moment, c extreme fibre distance, Z section modulus."
  },
  "axial-load": {
    "names": [
      "Nominal axial stress",
      "Elastic axial strain",
      "Axial bar elongation",
      "Axial bar stiffness"
    ],
    "context": "An axial member deforms according to force, length, cross-sectional area and modulus. Members in series share axial force; parallel members with common end displacement share load according to stiffness. Compatibility ensures connected parts deform consistently with the supports and other members.",
    "symbols": "N signed axial force, A area, E Young’s modulus, L length, δ elongation and k stiffness."
  },
  "stress-invariants": {
    "names": [
      "Mean normal stress",
      "Deviatoric stress tensor",
      "Second deviatoric invariant",
      "Von Mises equivalent stress"
    ],
    "context": "Separate a stress tensor into equal normal stress in every direction (hydrostatic part) and a remaining shape-changing part (deviatoric). The decomposition does not depend on coordinate orientation. The second invariant J₂ measures deviatoric intensity and directly connects to von Mises yielding in isotropic ductile metals.",
    "symbols": "σ tensor, σ̄ mean stress, I identity tensor, s deviatoric tensor, s:s tensor double contraction."
  },
  "elastic-constants": {
    "names": [
      "Isotropic shear modulus",
      "Isotropic bulk modulus",
      "Three-dimensional isotropic Hooke’s law",
      "First Lamé parameter"
    ],
    "context": "Uniaxial Hooke’s law is insufficient when loads act in multiple directions. The constitutive law connects all stress and strain tensor components, coupling normal directions through Poisson contraction. In displacement-based FEA this constitutive response appears as the D matrix that, together with strain interpolation, produces element stiffness.",
    "symbols": "E Young’s modulus, ν Poisson’s ratio, G shear modulus, K bulk modulus, λ first Lamé parameter, ε strain tensor and tr trace."
  },
  "plane-states": {
    "names": [
      "Plane stress assumption",
      "Plane strain assumption",
      "Out-of-plane elastic stress in plane strain"
    ],
    "context": "Plane stress represents thin structures with nearly traction-free faces; plane strain idealises a long or constrained body whose deformation normal to the model plane is negligible. Axisymmetric models use a radial/axial cross-section if geometry, boundary conditions and loading are circumferentially symmetric. Their stress definitions differ despite the similar two-dimensional geometry.",
    "symbols": "σ normal stress, τ shear stress, ε normal strain, γ engineering shear strain and ν Poisson’s ratio."
  },
  "strain-energy": {
    "names": [
      "Elastic strain energy integral",
      "Linear force–displacement energy",
      "Principle of virtual work"
    ],
    "context": "Elastic deformation stores energy. For a linear spring or structural response, slowly increasing load from zero gives a triangular work area under the force-displacement curve. Virtual work compares external and internal work for admissible infinitesimal virtual displacements and underlies the finite element weak formulation.",
    "symbols": "U stored strain energy, σ stress, ε strain, F force, δ displacement and δW virtual work."
  },
  "stability-buckling": {
    "names": [
      "Euler column buckling load",
      "Linearised buckling eigenproblem"
    ],
    "context": "A stable equilibrium tends to return towards its initial configuration following a small disturbance. Increasing compressive load can remove lateral stiffness, producing a buckling mode. Eigenvalue buckling estimates ideal bifurcation under stated assumptions; imperfections, plasticity and contact can substantially change real load capacity.",
    "symbols": "E Young’s modulus, I bending second moment, Kₑ effective-length factor, L length; K elastic stiffness, Kᴳ geometric stiffness and λ load multiplier."
  },
  "stress-strain-curve": {
    "names": [
      "Engineering stress",
      "Engineering strain",
      "Uniform-deformation true stress approximation",
      "Logarithmic true strain"
    ],
    "context": "A tensile test records force and extension. Engineering values divide by original geometry, while true values use instantaneous geometry and incremental strain. Uniform deformation assumptions allow simple conversion before localisation; after necking, the local geometry and multiaxial state require separate treatment. The initial slope is Young’s modulus.",
    "symbols": "F force, A₀ initial area, L₀ initial gauge length, ΔL extension, σₑ engineering stress, εₑ engineering strain."
  },
  "plasticity": {
    "names": [
      "Elastic–plastic strain decomposition",
      "Hooke’s law applied to elastic strain",
      "Bilinear tensile hardening law"
    ],
    "context": "Beyond yield, a material can acquire permanent strain while retaining elastic stiffness on unloading in a simple metal model. Strain hardening means the stress required to continue plastic deformation changes. The bilinear approximation uses an initial elastic slope and a smaller post-yield tangent; real plasticity requires a suitable multidimensional yield and flow law.",
    "symbols": "ε total strain, εᵉ recoverable elastic part, εᵖ plastic strain, σᵧ initial yield stress, E elastic modulus and Eₜ tangent modulus."
  },
  "phase-diagrams": {
    "names": [
      "Lever rule: alpha fraction",
      "Lever rule: beta fraction"
    ],
    "context": "An equilibrium phase diagram describes which phases are stable as composition and temperature vary. A tie-line within a two-phase region gives the compositions of the coexisting phases; the lever rule then gives their fractions from overall composition by mass balance. A diagram does not by itself specify how quickly transformations occur.",
    "symbols": "C₀ overall composition, Cα and Cβ phase compositions at a chosen temperature, fα and fβ fractions on the diagram’s composition basis."
  },
  "diffusion": {
    "names": [
      "Fick’s first law",
      "Arrhenius diffusivity model",
      "Characteristic diffusion-distance scaling"
    ],
    "context": "Diffusion is net transport caused by gradients, driven by random motion at microscopic scale. In a simple concentration-gradient model the net flux moves towards lower concentration. The Arrhenius relation models how diffusion accelerates as thermal activation increases with temperature, while the square-root-of-time scaling describes a characteristic spreading distance.",
    "symbols": "J flux, D diffusivity, C concentration, x position, D₀ prefactor, Q activation energy, R molar gas constant and T absolute temperature."
  },
  "material-classes": {
    "names": [
      "Longitudinal iso-strain rule of mixtures"
    ],
    "context": "Metals, ceramics, polymers and composites differ in bonding, structure and deformation mechanisms. A fibre composite combines constituents to create directional properties; in an ideal longitudinal iso-strain case both constituents have the same axial strain and their loads add. The transverse response is not predicted by this simple upper-type longitudinal rule.",
    "symbols": "Eₗ effective longitudinal modulus, Ef and Em constituent moduli, Vf and Vm volume fractions."
  },
  "anisotropy": {
    "names": [
      "Compliance form of linear elasticity",
      "Reciprocity of orthotropic Poisson ratios"
    ],
    "context": "An isotropic material has the same elastic response in all directions, while an orthotropic material has three distinct mutually perpendicular material directions. A directional layup or textured material needs correct material axes in the model; rotating the mesh alone does not establish those axes. The compliance matrix describes the coupled strain response.",
    "symbols": "ε strain components, σ stress components, S compliance matrix, Eᵢ directional moduli and νᵢⱼ transverse contraction convention."
  },
  "corrosion": {
    "names": [
      "Equivalent uniform thickness loss",
      "Average penetration rate"
    ],
    "context": "Environmental degradation can alter section dimensions and material properties over time. Some loss is broadly uniform, while pitting or other local damage creates concentrated flaws disproportionate to average mass loss. A calculated mean penetration from mass loss is a simple interpretation only when the exposed area and mechanism justify it.",
    "symbols": "Δm mass loss, ρ material density and A exposed area; divide by exposure time for average equivalent penetration rate."
  },
  "failure-modes": {
    "names": [
      "Evidence-led failure assessment sequence"
    ],
    "context": "A high stress contour is not proof of the failure mechanism. Start with observed features, loading history, environment and material condition, then develop competing hypotheses and look for discriminating evidence. For instance, permanent distortion suggests a different set of questions from a crack observed after many load cycles.",
    "symbols": "Sequence is a reasoning framework, not a numerical failure criterion."
  },
  "stress-life": {
    "names": [
      "Basquin stress–life relation"
    ],
    "context": "Fatigue tests at different cyclic stress amplitudes can be plotted against cycles to a defined failure event. S–N data often span orders of magnitude, so logarithmic axes help reveal relationships. Scatter, mean stress, environment and specimen condition matter; a straight log–log fit only represents a compatible test region.",
    "symbols": "σₐ stress amplitude, N cycles, A and b fitted constants; b is negative in the illustrated descending relation."
  },
  "strain-life": {
    "names": [
      "Coffin–Manson–Basquin total strain–life equation"
    ],
    "context": "When repeated plastic deformation occurs, strain amplitude is often a more appropriate fatigue parameter than nominal stress alone. The total strain amplitude is modelled as the sum of elastic and plastic terms; at shorter lives the plastic term may dominate. Material-specific coefficients depend on test definition, temperature and condition.",
    "symbols": "Δε/2 total strain amplitude, E modulus, Nf cycles to failure (2Nf reversals), σ′f and ε′f fatigue coefficients, b and c exponents."
  },
  "mean-stress": {
    "names": [
      "Alternating stress amplitude",
      "Mean stress",
      "Stress ratio"
    ],
    "context": "Two cycles with an identical stress range can differ in mean stress, including whether the material is loaded mainly in tension or compression. Compare fatigue test data using amplitude and mean or R ratio together with environment and load sequence. Stress ratio is undefined if the maximum stress is zero.",
    "symbols": "σmax and σmin are signed extrema; σₐ amplitude, σₘ mean and R minimum/maximum ratio."
  },
  "fracture-toughness": {
    "names": [
      "Linear elastic energy release rate",
      "Effective modulus in plane stress and plane strain"
    ],
    "context": "Crack extension changes the stored energy and potential energy of a loaded body. The energy release rate measures available energy per new crack area and relates to stress intensity in linear elasticity. Constraint changes the relationship; J-integral and other methods may be needed when plasticity is important.",
    "symbols": "G energy release rate (J/m²), K stress intensity, E′ effective elastic modulus, E Young’s modulus and ν Poisson’s ratio."
  },
  "creep-fatigue": {
    "names": [
      "Small-strain thermo-elasto-plastic-creep decomposition"
    ],
    "context": "Repeated thermal and mechanical cycles can combine time-dependent creep with cyclic plasticity. A dwell at elevated temperature may introduce stress redistribution and additional irreversible strain, so a simple cycle count alone cannot describe every relevant mechanism. Use the strain decomposition to distinguish contributions before selecting a validated constitutive model.",
    "symbols": "εtotal total strain; elastic, plastic, thermal and creep contributions are defined by the selected constitutive idealisation."
  },
  "probabilistic-integrity": {
    "names": [
      "Limit-state function",
      "Nominal utilisation",
      "Nominal margin"
    ],
    "context": "Engineering assessments compare an appropriate resistance with demand, but both can be uncertain. A positive nominal margin does not establish a probability of failure; distributions, dependencies and model uncertainty determine how often the limit state could be exceeded. Use consistent quantities and a justified acceptance framework.",
    "symbols": "R resistance, S demand and g signed limit-state function; both R and S have matching units."
  },
  "element-formulation": {
    "names": [
      "Displacement interpolation",
      "Strain–displacement relation",
      "Constitutive relation",
      "Element stiffness from virtual work"
    ],
    "context": "Within an element, shape functions interpolate the continuous displacement field from known nodal values. Their derivatives define the B matrix that converts nodal displacement into strain. The constitutive D matrix converts strain into stress, and integration combines the contributions over the element domain to yield stiffness.",
    "symbols": "N shape-function matrix, q nodal degrees of freedom, B strain–displacement matrix, D constitutive matrix, Ωₑ element domain, Kₑ stiffness matrix."
  },
  "element-selection": {
    "names": [
      "Linear interpolation order",
      "Quadratic interpolation order",
      "h- and p-refinement"
    ],
    "context": "An element is a modelling choice as well as a discretisation. Beam elements idealise slender members, shell elements thin structures, and solids resolve spatial stresses. Higher interpolation order may reproduce smoother curved response with fewer elements, while smaller elements improve spatial resolution; element formulation, geometry and output determine suitability.",
    "symbols": "p polynomial order, h characteristic element size. These are refinement concepts rather than accuracy guarantees."
  },
  "mesh-quality": {
    "names": [
      "Jacobian mapping",
      "Positive determinant orientation check",
      "Strain–displacement relation"
    ],
    "context": "A standard finite element maps a simple reference shape into the physical geometry. Distorted elements make the coordinate mapping and derivatives less reliable; a nonpositive determinant can indicate a degenerate or inverted mapping. Stress recovery uses derivatives of displacement, so misleading local stresses may appear even when a displacement contour seems smooth.",
    "symbols": "J Jacobian matrix, x physical coordinates, ξ reference coordinates, B strain–displacement matrix and q nodal displacement vector."
  },
  "mesh-convergence": {
    "names": [
      "Richardson extrapolated result",
      "Observed convergence order"
    ],
    "context": "Successive mesh results may approach a limiting value when the solution is sufficiently smooth and the refinement sequence is in its asymptotic range. Richardson extrapolation estimates that limit and its trend using a constant mesh ratio. A singular peak is a different case: refining around the ideal point may increase peak stress without converging to a finite value.",
    "symbols": "hcoarse,hfine mesh sizes, r adjacent refinement ratio, Q samples (Q₁ finest), p observed order, Q* extrapolated value."
  },
  "fea-nonlinear": {
    "names": [
      "Nonlinear equilibrium residual",
      "Newton–Raphson tangent correction",
      "Displacement update"
    ],
    "context": "Linear stiffness is constant, while a nonlinear problem may have changing stiffness due to deformation, material response or contact. Incremental solution applies loads in steps and iteratively corrects displacement until an appropriate residual criterion is satisfied. Convergence of one increment is not proof that the full simulated physical path is appropriate.",
    "symbols": "Fext external load, Fint internal force vector, r residual, Kₜ tangent stiffness, u displacement and Δu iteration correction."
  },
  "contact": {
    "names": [
      "Unilateral contact and complementarity",
      "Coulomb friction limit"
    ],
    "context": "Contact permits force transmission when surfaces touch but generally prevents tensile normal force across an open gap. Contact status can change during loading, making the structural problem nonlinear. Friction limits tangential traction, with stick or slip depending on the local state and constitutive assumptions.",
    "symbols": "g minimum normal gap, p nonnegative compressive pressure, τ tangential traction and μ friction coefficient."
  },
  "thermoelastic-fea": {
    "names": [
      "Mechanical strain after thermal strain subtraction",
      "Linear elastic constitutive relation"
    ],
    "context": "A sequential thermal-structural workflow first obtains a temperature field, then uses it as input to the mechanical analysis. Temperature may vary spatially and change stiffness and expansion; verify mapping locations, reference temperature and units. Restraint and gradients determine mechanical stress, not temperature magnitude by itself.",
    "symbols": "εmechanical stress-producing strain, εtotal compatible total strain, α thermal expansion coefficient, Tref stress-free reference, I identity and D constitutive matrix."
  },
  "fea-thermal-lab": {
    "names": [
      "Free thermal elongation",
      "Fully restrained uniform thermal stress"
    ],
    "context": "A heated bar is a simple independent benchmark that isolates thermal strain from other effects. Compare a model that permits axial expansion with a fully restrained idealisation; the displacement and stress differ markedly even with the same temperature. Additional lateral constraints may introduce a different multiaxial state.",
    "symbols": "L initial length, α expansion coefficient, ΔT temperature rise, δ free elongation, E elastic modulus and σₓ axial stress."
  },
  "fea-reporting": {
    "names": [
      "Absolute relative discrepancy (%)"
    ],
    "context": "A useful engineering report explains the model question, assumptions, input sources, numerical controls, checks and results in a reproducible way. Extract quantities at consistent physical locations, include units and distinguish nominal from local stress. A well-labelled graph and table communicate the evidence more reliably than an isolated colour contour.",
    "symbols": "Qmodel calculated output and Qreference independently calculated or measured reference (nonzero)."
  },
  "gas-processes": {
    "names": [
      "Quasistatic boundary work integral",
      "Constant-pressure boundary work",
      "Isothermal ideal-gas boundary work"
    ],
    "context": "A thermodynamic process is a path between states. On a p–V diagram the area under a quasi-static path is boundary work, so two routes between the same end volumes can have different work values. An isobaric path holds pressure constant; an isothermal ideal-gas path maintains temperature and follows pV=constant.",
    "symbols": "p absolute pressure, V volume, m gas mass, R specific gas constant, T absolute temperature and Wb boundary work."
  },
  "specific-heats": {
    "names": [
      "Constant-pressure ideal-gas enthalpy change",
      "Constant-volume ideal-gas internal energy change",
      "Mayer’s ideal gas relation",
      "Specific heat ratio"
    ],
    "context": "Specific heats relate temperature change to a change in energy per unit mass. Internal energy represents microscopic energy, while enthalpy includes flow work through h=u+pv. For an ideal gas with constant specific heats, these changes depend only on temperature, making the steady-flow energy balance convenient.",
    "symbols": "cp and cv specific heats, R specific gas constant, γ specific heat ratio, Δh and Δu specific energy changes."
  },
  "cycle-concepts": {
    "names": [
      "Heat-engine thermal efficiency",
      "Refrigerator coefficient of performance",
      "Heat-pump coefficient of performance"
    ],
    "context": "A heat-engine cycle receives heat, rejects some heat and produces net work. Refrigerators and heat pumps reverse the objective: external work moves heat from a colder region to a warmer one. Their coefficients of performance measure heat moved per work input and can exceed one without violating energy conservation.",
    "symbols": "Qin,Qout heat magnitudes, Wnet net engine work, Win work input, QL heat extracted from cold region and QH heat delivered to warm region."
  },
  "exergy": {
    "names": [
      "Gouy–Stodola theorem",
      "Exergy transfer with heat"
    ],
    "context": "Exergy describes the maximum useful work obtainable relative to a reference environment under a reversible process. Actual irreversibility destroys exergy without destroying energy. Consequently equal quantities of heat at different temperatures can have different work potential, and entropy generation provides a measure of lost opportunity.",
    "symbols": "T₀ reference environment absolute temperature, Sgen generated entropy, T boundary temperature, Q heat and XQ heat-associated exergy."
  },
  "heat-equation": {
    "names": [
      "Thermal diffusivity",
      "Transient heat equation",
      "Fourier number"
    ],
    "context": "Thermal diffusivity describes how quickly a temperature disturbance spreads relative to the heat storage capacity of material. The heat equation relates the time derivative of temperature to spatial curvature; a sharp local hot spot spreads and smooths during conduction. Boundary and initial conditions determine the individual solution.",
    "symbols": "k thermal conductivity, ρ density, cp specific heat, αth diffusivity, T temperature, t time, L characteristic length and Fo Fourier number."
  },
  "lumped-capacitance": {
    "names": [
      "Biot number and characteristic length",
      "Lumped thermal time constant",
      "Newtonian exponential transient"
    ],
    "context": "A spatially uniform temperature approximation is useful when internal conduction resistance is much smaller than external convection resistance. The Biot number tests this premise; for a typical simple body, Bi below about 0.1 is a common screening criterion. A larger time constant means temperature approaches the surroundings more slowly.",
    "symbols": "h convection coefficient, Lc=V/Aₛ, k conductivity, ρ density, cp heat capacity, V volume, Aₛ exposed area, τ time constant, T∞ surroundings."
  },
  "thermal-network": {
    "names": [
      "Planar conduction resistance",
      "Convection resistance",
      "Series thermal heat-rate relation"
    ],
    "context": "A thermal resistance network represents steady heat flow along a chosen path through layers and interfaces. Temperature drops are proportional to each resistance for series flow. In more complex geometries, parallel paths can carry different heat rates and spreading effects may invalidate simple one-dimensional assumptions.",
    "symbols": "L thickness, k conductivity, A area, h convection coefficient and R resistance in K/W."
  },
  "heat-transfer-coeff": {
    "names": [
      "Nusselt number",
      "Prandtl number",
      "Reynolds number"
    ],
    "context": "Dimensionless numbers organise convective heat-transfer behaviour. Reynolds number compares inertial and viscous effects, Prandtl compares momentum and thermal diffusivity, and Nusselt measures convective heat transfer relative to conduction across a characteristic length. Empirical correlations are applicable only within specified geometry, flow and property ranges.",
    "symbols": "h convection coefficient, L length, kf fluid conductivity, ν kinematic viscosity, αth thermal diffusivity, μ dynamic viscosity, cp specific heat."
  },
  "fluid-momentum": {
    "names": [
      "Steady control-volume linear momentum equation",
      "Complete external force balance"
    ],
    "context": "A change in fluid momentum requires a net force from the fluid’s surroundings. For a steady control volume with one inlet and outlet, direction matters as well as speed; bends can transmit substantial reaction forces even if the speed magnitude changes little. A complete force balance accounts for pressure, body forces and supports.",
    "symbols": "ṁ mass flow rate, Vin and Vout velocity vectors, ΣF net external force on the control-volume fluid."
  },
  "pipe-losses": {
    "names": [
      "Darcy–Weisbach pressure-loss equation",
      "Laminar circular-pipe Darcy friction factor"
    ],
    "context": "Viscous effects convert mechanical energy into internal energy as fluid moves along a pipe. The pressure drop depends on length, diameter, speed, fluid properties and flow regime. The Darcy friction factor convention is important: it is four times the Fanning friction factor. Fittings and entrances can introduce additional losses.",
    "symbols": "fᴰ Darcy friction factor, L pipe length, D diameter, ρ density, V mean speed, Re Reynolds number."
  },
  "frequency-response": {
    "names": [
      "Frequency ratio",
      "Force-excited dynamic magnification",
      "Undamped natural angular frequency"
    ],
    "context": "A harmonic force drives a linear oscillator at a selected frequency. The response is commonly compared with its static displacement under the same force amplitude. Response grows near resonance and damping reduces the peak; the phase changes from nearly in-phase at low frequency to approximately opposite phase at high frequency.",
    "symbols": "r excitation/natural frequency ratio, ω excitation frequency, ωn natural frequency, ζ damping ratio, M magnification, k stiffness and m mass."
  },
  "modal-superposition": {
    "names": [
      "Modal displacement expansion",
      "Transformed modal mass",
      "Transformed modal stiffness",
      "Mass-normalised modal orthogonality"
    ],
    "context": "A structural displacement field can be approximated as a weighted combination of mode shapes. For suitable linear systems, modal coordinates decouple the structural mass and stiffness, making dynamic response more efficient to compute. Accuracy depends on retaining modes that participate in the applied loading and contribute to the output of interest.",
    "symbols": "Φ matrix of retained mode shapes, q modal coordinates, u physical displacements, M and K physical mass and stiffness, I identity."
  },
  "time-integration": {
    "names": [
      "Discrete structural equation of motion",
      "Conditional central-difference stability limit"
    ],
    "context": "A transient solution follows the structure through time, unlike modal analysis alone. Time integration approximates acceleration and velocity at discrete steps; overly large steps can miss rapid changes or lead to numerical instability. Explicit and implicit methods have different cost and stability behaviour, but time-step accuracy must be checked for either.",
    "symbols": "M mass, C damping, K stiffness, u displacement, F(t) force, Δt time step and ωmax highest angular frequency of the ideal linear discretisation."
  },
  "civil-turbofan": {
    "names": [
      "Static and stagnation station quantities",
      "Bypass ratio definition"
    ],
    "context": "A civil turbofan separates intake air into bypass and core streams. The bypass stream receives fan work, while the core passes through compression, heat addition and expansion. Station names organise measurements and energy balances; static and stagnation quantities describe different states of the flowing gas. These concepts help connect mechanical loads and thermal environments to their origin.",
    "symbols": "p,T static pressure and temperature; p₀,T₀ stagnation quantities; bypass ratio is a mass-flow ratio, not a geometric area ratio."
  },
  "civil-components": {
    "names": [
      "Compressor enthalpy rise",
      "Turbine enthalpy drop",
      "Entropy generation in irreversible processes"
    ],
    "context": "A compressor receives shaft work to raise fluid stagnation enthalpy, while a turbine extracts shaft work through expansion; combustor heat addition increases gas energy and a nozzle converts some enthalpy into flow kinetic energy. Real components generate entropy through losses. The relationships explain why different parts encounter distinct thermal and mechanical environments without requiring proprietary performance data.",
    "symbols": "Enthalpy is energy per unit mass including flow work; entropy generation represents irreversibility."
  },
  "model-correlation": {
    "names": [
      "Signed simulation–test difference",
      "Combined independent standard uncertainty"
    ],
    "context": "A model and an experiment can disagree for reasons beyond numerical error: differences in loading, geometry, material, sensor position, environment or calibration can matter. A useful comparison aligns definitions, units and locations, shows uncertainty on both results and investigates the physical causes of discrepancies instead of tuning every difference away.",
    "symbols": "Qsim simulation output, Qtest test measurement, d difference, usim and utest estimated independent standard uncertainties."
  }
};

window.EA_TOPICS.find(t=>t.id==='conditioning').aliases.push('near-singularity','ill-conditioned');
window.EA_REFERENCES.push(['MIT OpenCourseWare · Multivariable Calculus — partial derivatives','https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/','mathematics'],['MIT OpenCourseWare · Multivariable Calculus — lecture notes','https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/pages/lecture-notes/','mathematics']);
