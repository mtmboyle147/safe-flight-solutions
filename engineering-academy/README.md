# Engineering Academy

A static, cross-linked educational reference within the Safe Flight Solutions GitHub Pages site.

- `curriculum.js`: discipline catalogue, original refresher lessons, explicitly labelled wider syllabus, related topic IDs, aliases, questions and references.
- `academy.js`: catalogue search, level filtering, deep links, reading and quiz progress in browser local storage.
- `labs.js`: transparent educational numerical calculators with charts.
- `academy.css`: scoped Academy layout, responsive and print styles.
- `test.js`: dependency-free checks for data integrity, generated lesson links and model calculations. Run `node engineering-academy/test.js` from the repository root.
- Topic links use stable hashes, e.g. `engineering-academy/index.html#topic/matrices`. New lessons should use unique IDs, link relevant topics, include limitations and use the same consistent format.

The current release contains 20 subject outlines, 51 short lessons and 15 independent interactive calculators. It is an initial refresher library, not a fully developed undergraduate/postgraduate qualification programme. The four-week pathway is intentionally separate and has not been added yet.

All examples use generic educational data. No personal application or portfolio files are published. The Academy is not approved design, certification, maintenance or operating information.
