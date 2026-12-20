# Connected knowledge base — development plan
Date: 20 December 2026

## Goal
A self-contained refresher and progressively deeper undergraduate-level reference across mathematics, physics and engineering. Explanations must cover the motivation, definition, derivation, interpretation, physical implications, applications, assumptions and common misconceptions, rather than only reciting results.

## Baseline
The static GitHub Pages site has five app pages and the Engineering Academy (20 disciplines, 106 refresher lessons, 31 calculator models and two extended lectures). Existing routes, files, progress data and labs remain canonical. No framework, external API or database is required for the initial increment.

## First increment (review branch)
- Four primary navigation destinations: Apps, Engineering Academy, Physics, Maths.
- Maths curriculum informed by an inventory and topic review of first-, second- and third-year university notes (33 PDFs, 1,421 pages). Supplement the supplied scope with tensors/differential geometry, variational methods, special functions and abstract linear algebra needed in physics. Physics curriculum provisional pending more source material.
- Separate Maths and Physics entry points; curriculum maps distinguish existing reading from planned lessons.
- Reuse the two extended chapters in place. No duplicate copies of the teaching content or university source files.
- Namespaced concept IDs: `eng:<legacy-id>`, `deep:<legacy-id>`, `math:<slug>`, `phys:<slug>`. Registry indexes existing titles, definitions, examples, formulae and extended content; explicit relationships and prerequisites generate reciprocal references. Legacy bookmarks remain valid.
- Shared search, glossary and equation library. Glossary groups definitions by term, preserves contextual definitions, and lists explicit and text-matched lesson occurrences. Equations retain their originating context and link to lessons.
- Pilot cluster: eigenvalues/eigenvectors, normal modes and quantum energy eigenstates, each with original teaching, an analytic interactive model, worked reasoning, assumptions, exercises and connections.
- Existing Academy gets links back to relevant new chapters without changing lesson state or routes.

## Repository layout
- `maths/index.html`, `physics/index.html`: independent subject portals and chapters.
- `knowledge/index.html`: shared reference tools.
- `knowledge/curriculum.js`: planned coverage and explicit available-reading references.
- `knowledge/chapters.js`: chapter content and relationship metadata.
- `knowledge/model.js`: shared index, links and search.
- `knowledge/demos.js`: pure model calculations and native interactive canvas UI.
- `knowledge/ui.js`, `knowledge/knowledge.css`: shared accessible rendering, filters and navigation.
- `knowledge/test.js`: integrity and mathematical model checks. Run `node knowledge/test.js` and `node engineering-academy/test.js` before submitting changes.

## Curriculum completion order
1. Establish the foundation and review the pilot cluster (this change).
2. Mathematical foundations, geometry, vectors, complex numbers, elementary calculus. Link practical uses and use existing applied refreshers rather than duplicate them.
3. Linear algebra and numerical methods: basis, rank, determinants, conditioning, eigenanalysis, diagonalisation, iterative solution and error.
4. Multivariable and vector calculus, ODEs, series, coupled differential systems. Reuse and deepen the existing partial derivative and PDE extended chapters.
5. Fourier theory, transforms, PDEs, complex analysis and statistics.
6. Tensor mathematics, variational calculus, special functions, Hilbert spaces, group theory, and differential geometry.
7. Physics chapters in coherent dependency order: mechanics and waves, thermal/statistical physics, electromagnetism and optics, quantum and condensed matter, relativity, atomic/nuclear/particle physics, astrophysics and cosmology.
8. Add reciprocal links throughout engineering topics, including specific section references when possible. Add prerequisites and deeper routes across disciplines.
9. Add reusable demonstrations and exercises as each chapter is written; academic and accessibility review before publishing.
10. Improve search relevancy, canonical term sense IDs, equation-specific LaTeX/notation/unit metadata, reference coverage and learning-path/progress integration as the catalogue grows.

## Editorial and verification standards
- Each chapter should teach concept, motivation, mathematical statement, derivation, meaning, consequences, use, assumptions, worked problems, interactive experiment and exercises where appropriate.
- Use general scientific and mathematical facts, independently written explanations and original demonstrations. University-supplied PDFs are private curriculum references, not published assets.
- Treat a curriculum group as planned unless the substantive lessons exist. Existing engineering refreshers may support a group but do not constitute full coverage.
- Maintain stable IDs; verify links in both directions. Preserve distinct contextual definitions and equation assumptions rather than conflating symbols.
- Validate worked results, model limiting cases, keyboard and touch interactions, responsive layouts, navigation, persistence and existing app support pages.
- Current limitations: search is local literal/token search (titles/body/aliases/terms/equations), not semantic or fuzzy search. Glossary exact textual occurrences are not a full linguistic or sense-disambiguation engine. Legacy equation notation is inherited at lesson level; all derivation steps and every equation are not yet structured. Existing Academy progress remains separate. These are future increments.
- This is educational material, not approved maintenance, operational or design data.

## Release gate
Review the proposed branch and pilot lesson depth, then run both automated suites and browser acceptance tests at desktop, tablet and phone sizes. Do not merge or deploy before review.


## Stage 4 — Acceptance and QA
- Run `node engineering-academy/test.js`, `node knowledge/test.js` and `node knowledge/ui-test.js` for dependency-free checks. The UI smoke harness exercises rendering and event callbacks but is not a real browser or a layout test.
- For real browser acceptance, install the pinned Playwright dependency (`npm install --no-save --package-lock=false playwright@1.62.1`), then `npx playwright install chromium` and `node knowledge/browser-test.js`. Linux runners may require `npx playwright install --with-deps chromium`.
- The browser suite starts an isolated local server under a GitHub Pages-style project prefix. It verifies all four destinations, five legacy app landing pages, three interactive models and their reset controls, search/history, glossary, equation library, old Academy progress and extended lesson routes, missing-route recovery, and horizontal overflow at 320, 390, 768 and 1280 pixels.
- The GitHub Actions acceptance workflow runs the local and browser suites on relevant pull requests and captures review screenshots. It has read-only repository permissions and does not deploy.
- Visual and teaching-quality review is still required: inspect the portal and model screenshots and read the pilot chapters before marking the pull request ready to merge. The development branch must not publish the source university materials.
- Review improvements: search history preserves a typed query after opening a result; live result counts are announced without reading every card; malformed glossary routes have a clear recovery link; keyboard jump links respect reduced motion; charts have visible legends and textual results; the infinite-well derivation explains positive energy explicitly.

## Stage 5A — Year 1 Foundations module
- Eight original lessons cover the scope of the supplied Foundations block: number systems, logic and sets; algebra, powers, fractions and formulae; functions including partial fractions; exponential/logarithmic modelling; summations, factorials and binomial expansion; equation solving; trigonometry; sinusoidal functions and wave superposition. The module is ordered and has previous/next navigation.
- Each lesson has worked reasoning, assumptions, three self-check problems with answers, explicit glossary and equation entries, prerequisites and reciprocal application links. The eight interactive models use dependency-free calculations with sliders, labelled diagrams/plots, live numerical results and reset controls. No course notes are published.
- The complete module is stored in knowledge/foundations-chapters.js; its lessons load before the index and Academy cross-reference renderer. It is complete relative to this first source block, not the entire Year 1 syllabus or an independently certified curriculum.
- The shared index integrates the new material with all existing articles, definitions and equations. The acceptance suite now verifies every new model and reset, lesson sequencing, exercise expansion, search/reference integration, engineering backlink and mobile-width coverage. Local and real-browser checks are required before review.
- Next: Year 1 Geometry and Vectors — lines, circles, conics, coordinate systems, vector operations and three-dimensional geometry, followed by introductory calculus.

## Stage 5B — Year 1 Geometry and Vectors
- Eight new lessons cover Cartesian straight lines, tangents and normals; circles, polar coordinates and intersections; conic sections; vector algebra and coordinate bases; dot products and projection; cross products and moments; 3D lines and skew intersections; and planes and line-plane intersections. Degenerate and exceptional cases are taught, not silently excluded.
- Original content in `knowledge/geometry-chapters.js` covers the supplied source block with derivations, assumptions, engineering and physics connections, worked examples and 24 self-check exercises. The source notes remain private.
- Eight new interactive models in `knowledge/geometry-demos.js` demonstrate line and circle intersections, eccentricity, passive basis rotation, signed projection, oriented area and 3D geometry. Viewpoint controls change orthographic projection only; model results remain invariant. Plotted geometry has a finite viewing window.
- Acceptance tests include all eight ordered routes, slider/reset and degeneracy checks, model camera invariance, equation and glossary lookup, Academy backlinks and responsive layout, in addition to the earlier regression suite.
- Scope is this Year 1 block, not all undergraduate geometry or linear algebra. Next: introductory single-variable calculus, followed by subsequent source blocks and physics applications.

## Stage 5C — Year 1 Single-variable Calculus
- Ten original lessons cover limits and continuity, instantaneous rates and higher derivatives, product/quotient/chain rules, inverse and transcendental derivatives, indefinite integration, signed definite integrals and the fundamental theorem, substitution, parts, rational and trigonometric integrals, and improper convergence. These cover the Introduction to Calculus note block; the separate Further Calculus block remains planned.
- Thirty self-check exercises, worked examples, definition and equation entries, prerequisites and reciprocal application links are included in `knowledge/calculus-chapters.js`. Physical examples include kinematics, spring work, sensor sensitivity, charge, oscillations, probability density and boundary terms. Supplied source notes remain private.
- Ten native interactive models in `knowledge/calculus-demos.js` expose the calculations with labelled charts, adjustable parameters, live text results and reset; the underlying functions are regression-tested. Plotted geometry has a finite window; axes may use different scales. Dual substitution plots show numerically equal areas in different coordinate scales, not necessarily equal screen areas.
- Acceptance includes all ten ordered lesson routes, keyboard sliders and edge cases, screenshot checks, model reset, search/glossary/equation and Academy backlinks, and overflow checks at all four existing widths, in addition to earlier regression coverage.
- Next: Stage 5D — Applications of calculus (implicit and parametric differentiation, related rates, uncertainty and linearisation, stationary points, optimisation, areas, volumes and arc length).

## Stage 5D — Year 1 Applications of Calculus
- Ten original lessons complete the separate Further Calculus source block: implicit and parametric differentiation, related rates, sensitivity and uncertainty, linear approximation, curve sketching, optimisation, area between curves, volumes of revolution and arc length.
- Each lesson includes derivations, assumptions, application links, worked examples and three self-check exercises. The original course materials remain private; the new chapters are in `knowledge/applications-chapters.js`.
- Ten new models in `knowledge/applications-demos.js` distinguish vertical tangents, competing parametric branches, level rates, first-order and exact uncertainty, linearisation error, stationary inflections, constrained minima, signed/geometric area, disc/washer volumes and convergent chord sums. Rotated solids are schematics, not CAD models. Numerical results are independent of view elevation; general plots may use different axis scales.
- Regression covers all lesson routes, keyboard sliders, edge cases, reset, equations/glossary and Academy backlinks, analytic identities and four viewport widths. Educational examples are idealisations rather than approved engineering calculations.
- Next: Stage 5E — Complex numbers and their mathematical, physical and engineering applications.

## Expanded undergraduate curriculum — combined release (Stages 5E onward)
- Consolidated 25 remaining curriculum groups in one release: 45 new maths lessons and 34 physics lessons (79 total). All 29 curriculum groups now have ordered reading; the four earlier Year 1 maths modules retain their full detailed lessons. The new groups are explicitly marked core undergraduate refreshers, not full textbook treatments or externally accredited course completion.
- Maths includes complex numbers/analysis, linear algebra, numerical analysis, ODEs, multivariable and vector calculus, transforms, PDEs, probability/statistics, tensors/differential geometry, variational methods/special functions, Hilbert spaces and symmetry. Physics includes mechanics, fluids, thermal/statistical physics, waves, electromagnetism, optics, quantum physics, atomic/condensed matter, nuclear/particle physics, relativity, astrophysics and experimental/computational physics.
- Original teaching material includes conceptual meaning, application, worked reasoning, glossary and equation entries, two exercises per new lesson and links to prerequisite and applied topics. Private supplied notes are not published. Topics overlap by explicit bidirectional links rather than duplicated derivations.
- 62 new parameter-driven educational models supplement the previous 39, with captions, legends, live results, keyboard controls and reset. Related lessons can share a model. Illustrations are scoped idealisations, e.g. stress ellipse as a tensor glyph and polar metric as a flat-coordinate example rather than a full curved-spacetime simulation. These models are not validated engineering design tools or operational guidance.
- Acceptance covers 79 additional lesson routes, all new model input endpoints, selected mathematical identities, browser model controls, new index/link integration and representative responsive layouts. The existing app routes and Academy tests remain. Further detailed derivations, advanced worked examples, comprehensive problem banks and educator review remain future depth work.

## Engineering interpretation and site-wide equation presentation
- All 106 Academy topics now have explicit bridges from physical meaning to engineering application, guidance for reading their diagrams or laboratories, and 532 contextual definition entries. There are 473 deliberately selected links to maths and physics prerequisites/applications, with reciprocal links from the shared knowledge base. The 226 articles now index 1,249 unique glossary terms and 813 named equations. Existing derivations, guided worked examples, quizzes, diagrams, laboratories, progress and routes remain intact.
- A new two-coordinate spring model in Matrices and linear systems makes the stiffness matrix, displacement components, force balance, off-diagonal coupling, fixed supports and residual visible. This is a linear, one-dimensional idealisation, not a structural design or approval calculation.
- Display equations and explicit calculation lines across the Academy, Maths, Physics and shared equation library use local native MathML compiled from LaTeX. 832 distinct expressions compile; six qualitative relationships intentionally remain text. Original notation and LaTeX are available in the equation library. Inline narrative notation remains as written; a complete independent review of mathematical and engineering content is still needed. Long formulas can scroll within their container.
- To regenerate the source inventory from this repository root: `node scripts/equation-inventory.cjs > /tmp/sfs-equations.txt`; `python scripts/notation-to-tex.py < /tmp/sfs-equations.txt > /tmp/sfs-tex.json`; with KaTeX installed, `node scripts/compile-mathml.mjs /tmp/sfs-tex.json knowledge/equations`. Set SFS_KATEX_MODULE if using an existing local KaTeX module. The build is checked against the original equation inventory and requires no runtime external dependency.
- Next: further derivations, more advanced worked problems, dedicated simulations where useful, and larger question banks across the three sections.

## Zero to Hero — topic audit and first Foundations release (Z1 / initial Z2)
- Adapt the graduate-refresher platform into a progressive course assuming no previous study of each concept. See `zero-to-hero-audit.md` for ownership, migration and pedagogy.
- Rewrote eight Maths Foundations lessons from counting and elementary notation through waves; 40 original static figures with captions plus the eight existing interactive models, consistent glossary and progressive checks.
- Audited all 15 engineering-mathematics topics with primary academic reading links. Repurposed the stable matrices route as Structural stiffness and coupled systems; the general multiplication example now also lives in the primary Maths lesson. Existing arithmetic and linear-system widgets are optional reminders on the application route.
- Remaining Maths, Physics and Engineering lesson rewrites are not yet completed.
