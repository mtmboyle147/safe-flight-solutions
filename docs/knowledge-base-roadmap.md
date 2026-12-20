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
