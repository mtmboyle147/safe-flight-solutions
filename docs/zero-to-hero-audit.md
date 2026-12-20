# Zero to Hero — knowledge ownership and migration plan

## Teaching standard

Write for an intelligent reader who has not encountered the subject before. Begin with a concrete observation, define terms as they appear, explain each symbol as words, show a diagram where it clarifies the idea, develop the formal rule with a simple example, progress to the existing undergraduate material, and address misconceptions and limitations. Use Maths for the full mathematical explanation, Physics for physical meaning and laws, Engineering Academy for their practical application and model assumptions. In an applied article, give a short contextual explanation rather than sending the reader away immediately or reproducing a full derivation. Link directly to the primary concept and to related applications.

Do not remove material or change URL identifiers merely because a topic is reclassified. Redirect or repurpose stable routes, preserve interactive models and local progress records, and ensure the shared glossary, search, index and equation library continue to refer to the proper context. Equations should display as LaTeX-derived native MathML; plain Unicode narrative remains readable pending a dedicated inline-notation audit. Illustrations must be accurate to the stated model or labelled schematic, accessible via captions/text alternatives, and locally served.

## Initial canonical ownership audit

The 15 existing engineering-mathematics lessons have a machine-readable ownership record in `knowledge/ownership.js` with a named primary owner, applied scope and direct links. The first matrix lesson has been repurposed. The other original route titles and contents are deliberately retained while their full application-centred rewrites are pending. Engineering units remain an engineering-owned practical topic.

| Legacy Academy topic | Primary source | Engineering scope after migration |
|---|---|---|
| Engineering units | Engineering units; Maths numbers/algebra; Physics measurement | Dimensional checks, unit conversions, engineering documentation and calculation consistency |
| Scalars, vectors, tensors | Maths vector algebra, tensor components | Loads, components, moments and stress descriptions |
| Differentiation and integration | Maths derivatives and definite integration | Engineering rates, accumulated effects, design sensitivity |
| Partial derivatives and gradients | Maths partial/total differentiation; vector fields | Field gradients, thermal analysis and design sensitivity |
| Matrices and linear systems | Maths matrix operations and linear systems | **Structural stiffness and coupled systems (repurposed)** |
| Eigenvalues and eigenvectors | Maths eigenvalues and spectral decomposition; Physics normal modes/quantum states | Structural modes, modal analysis and critical load problems |
| Differential equations | Maths ODE and PDE modules | Time-dependent system models and boundary-value applications |
| Numerical approximation and error | Maths numerical errors and methods | Error budgets, model verification and solution reliability |
| Complex numbers and phasors | Maths complex arithmetic and polar form; Physics AC circuits | Phasor-based circuits and harmonic responses |
| Coordinate systems and matrix transformations | Maths vector bases, matrices, tensor transformations | Local/global loads, component transformations and orientation |
| Divergence, curl and Laplacian | Maths vector-field mathematics; Physics conservation laws | Flow, thermal and electromagnetic fields in engineering |
| Numerical differentiation and integration | Maths finite differences and quadrature | Discrete engineering measurements and approximate accumulation |
| Fourier and Laplace transforms | Maths transforms; Physics waves and oscillations | Vibration, signals and control response |
| Probability, statistics and distributions | Maths probability and statistics; Physics measurement | Process quality, reliability and uncertainty data |
| Conditioning and numerical systems | Maths linear systems and numerical error | Assessing numerical solution sensitivity in engineering |

The extended partial derivative and PDE chapters currently have Maths-classified index entries but legacy Academy URLs. During the later Maths consolidation, incorporate their original derivations/examples into the appropriate Maths articles or move the complete extended lessons to Maths routes with backwards-compatible links. They remain accessible for now.

## Wider Physics/Engineering overlap

| Concept family | Maths owner (tools) | Physics owner (physical principle) | Engineering scope |
|---|---|---|---|
| Mechanics and dynamics | Vector algebra, calculus, ODEs | Kinematics, Newton's laws, energy, rotation, gravitation | Load paths, structural design, vibration response, mechanisms |
| Solids, materials, mechanical integrity | Tensor components and transformations, numerical methods, statistics | Condensed matter, forces, energy, thermal/statistical physics | Stress, strain, constitutive models, failure, fatigue, fracture and inspection |
| FEA and CFD | PDEs, linear systems, quadrature, numerical stability | Conservation laws, fluid dynamics, heat transport | Discretisation, mesh refinement, boundary conditions, validation and interpretation |
| Thermodynamics and heat | Calculus, ODE/PDEs, probability | Thermodynamic laws, transport and statistical mechanics | Cycles, thermal loads, heat exchangers, cooling |
| Fluids, aerodynamics, propulsion | Vector fields, PDEs, transforms and optimisation | Pressure, fluid dynamics, energy, acoustics | Flow systems, aircraft performance, drag/lift, engines and gas turbines |
| Electrical, electronic, avionics | Complex numbers, ODEs and transforms | Charge, fields, circuits, induction, Maxwell equations | Circuit design, sensing, signals, power and integration |
| Controls and flight dynamics | ODEs, eigenvalues, linear systems, Laplace transforms | Mechanics, oscillations | Dynamic response, stability, feedback, flight models |
| Space systems | Vectors, ODEs, numerical methods | Gravitation, orbital mechanics, thermal radiation | Mission geometry, spacecraft orbit, systems constraints |
| Design and manufacturing | Geometry, optimisation, probability and statistical inference | Mechanics and material physics | Tolerances, process selection and design trade-offs |
| Aircraft systems and airworthiness | Relevant prerequisite tools | Relevant governing principles | System function, reliability and engineering context (not approved maintenance data) |
| Reliability and systems | Probability, statistics, discrete models | General physical models where applicable | Failure analysis, system safety, requirements and reliability |
| Experimental engineering | Statistics, uncertainty propagation, numerical methods | Measurement and experimental physics | Test design, instrumentation, verification and validation |

## First release (Z1 / initial Z2)

- All eight lessons in the Foundations module rewritten from first principles: numbers and sets; algebra; functions; exponentials/logarithms; summations and binomial expansion; equation solving; trigonometry; sinusoidal functions.
- Forty original static teaching diagrams with captions (one at each subsection) and the existing eight interactive models. Three progressive questions per lesson. Existing lesson IDs, key mathematical relations and learning order remain.
- The structural stiffness route keeps the legacy URL, now uses a two-point spring application, a worked force-balance calculation and links to Maths. General matrix multiplication example added to the primary Maths article; original mathematical widgets are available as optional reminders. The other 14 ownership records identify future targets, not completed rewrites.
- The remaining Maths modules, Physics and other Engineering lessons retain the existing material; do not label them as completed Zero to Hero rewrites. Next: Geometry and Vectors, Calculus and the remaining Maths curriculum, followed by Physics and the application-focused Engineering rewrite, additional illustration/simulation and terminology audits.

## Curriculum-wide beginner-first release (Z2–Z4)

The second release adds 110 standalone chapter teaching records (74 remaining Maths and 36 Physics) in `knowledge/zero-teaching.js`. Every one of the 470 existing subsections in these chapters now starts with an original plain-language bridge and a labelled, worked visual comparison or process example. The original rigorous paragraphs are kept directly beneath for progression, together with all prior exercises and interactive demonstrations. The 40 original Foundations figures remain unchanged. `knowledge/zero-figures.js` also adds mathematically drawn static plots and coordinate schematics to selected sections, in addition to the worked visual panels. Physics lessons now explicitly link to the mathematical theory chapters, with application-specific definitions in context.

All 106 engineering lessons have a concrete first-encounter question, definition/context and compact worked visual in `engineering-academy/zero-engineering.js`. The mathematical-tool routes now use application-oriented titles while retaining the original route IDs, aliases and progress. Theory and additional calculation exercises on these routes are collapsed as optional reminders, with prominent links to the canonical Maths and Physics chapters; the worked application and interpretation remain accessible. Engineering units retain engineering ownership. All non-mathematical Academy derivations, checks, simulations and contextual material remain available. Engineering cases are instructional, not approved aircraft maintenance, design or certification guidance.

The two extended partial differentiation and PDE chapters keep their original data and interactive models but are now indexed and linked at `maths/#deep/partial-derivatives` and `maths/#deep/partial-differential-equations`. Their old Academy hash URLs provide a direct link to the canonical Maths chapter, so bookmarks remain usable without hosting a second reading location.

Coverage checks now require 118 standalone Maths/Physics chapters (510 subsection figures including 40 existing), 106 Engineering scenarios, 2 extended canonical Maths routes, all existing named equations and models, and validated reciprocal cross-links. A curricular writing pass is not an independent technical/academic peer review. The optional mathematical reminders remain intentionally retained for users who want the original examples; full mathematical theory lives in Maths. Additional dedicated high-fidelity simulations, larger question banks, and an exhaustive inline-notation/definition audit remain distinct future improvements.
