# Engineering Academy

A static, cross-linked educational reference within the Safe Flight Solutions GitHub Pages site.

- `curriculum.js`: discipline catalogue, original refresher lessons, explicitly labelled wider syllabus, related topic IDs, aliases, questions and references.
- `expansion.js`: additional core and advanced short lessons, worked steps, recall prompts and reciprocal topic links.
- `context.js`: dedicated engineering context, equation-by-equation names and notation for every lesson.
- `foundations.js`: all 106 lessons rebuilt with prerequisite links, foundational teaching, expandable equation derivations/rearrangements (or assessment reasoning), worked examples and a starter question with explanation.
- `grounding.js`: dedicated engineering motivation, a progressive bridge to advanced theory, 497 topic-specific definitions plus shared terminology, and a worked-example objective and engineering interpretation for every lesson.
- `examples.js`: expanded calculation layouts (given data, operation, substitution, interpretation) for eigenvalues, numerical error, matrices, partial derivatives and cantilever bending.
- `visuals.js`: original, calculated charts and schematic diagrams plus interactive partial derivatives, matrix multiplication and eigenvector transformations.
- `deep-dive.js`: standalone long-form mathematical and physical chapters with original explanations, named equations, derivations, guided examples and exercises.
- `deep-visuals.js`: analytical, interactive mode and temperature-field visualisations, plus a heat-balance schematic.
- `pathway.js`: four-week guided learning sequence with 24 sessions and practical exercises.
- `academy.js`: catalogue search, level filtering, deep links, reading and quiz progress in browser local storage.
- `labs.js`: transparent educational numerical calculators with charts.
- `academy.css`: scoped Academy layout, responsive and print styles.
- `test.js`: dependency-free checks for data integrity, generated lesson links and model calculations. Run `node engineering-academy/test.js` from the repository root.
- Topic links use stable hashes, e.g. `engineering-academy/index.html#topic/matrices`. New lessons should use unique IDs, link relevant topics, include limitations and use the same consistent format.

The current release contains 20 subject outlines, 106 scaffolded refresher lessons, 31 independent interactive calculators and two standalone extended lectures. Extended chapters use `#deep/partial-derivatives` and `#deep/partial-differential-equations`, linked from `#deep-dives`, the mathematics subject and relevant refreshers. Extended chapters are supplementary to existing progress tracking. All 106 lessons have a visual explanation or interactive calculation, including 94 visual assignments (some diagrams intentionally reused in closely related lessons). It is a refresher library, not a fully developed undergraduate/postgraduate qualification programme. The foundational explanations are open by default; each includes the reason the topic matters. Collapsible glossary and derivations, contextual inline definitions and links provide support without losing the reading flow. Every worked example includes an objective, numbered stages and engineering interpretation. Earlier revision examples and technical summaries remain expandable. Beyond the Fundamentals extends the introductory problem into more advanced analysis. Lesson-section navigation lets returners skip to the depth they need. The four-week pathway links to existing lessons and maintains separate session completion in browser local storage. All study times are estimates; the practical exercises are suggested work, not completed analyses.

All examples use generic educational data. No personal application or portfolio files are published. The Academy is not approved design, certification, maintenance or operating information.
