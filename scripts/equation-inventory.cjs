/* Collect all displayed reference equations and explicit calculation lines. */
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),c={};c.window=c;vm.createContext(c);
for(const f of ['engineering-academy/curriculum','engineering-academy/expansion','engineering-academy/context','engineering-academy/foundations','engineering-academy/grounding','engineering-academy/interpretation','engineering-academy/examples','engineering-academy/deep-dive','knowledge/curriculum','knowledge/chapters','knowledge/foundations-chapters','knowledge/geometry-chapters','knowledge/calculus-chapters','knowledge/applications-chapters','knowledge/expanded-maths','knowledge/expanded-physics','knowledge/ownership','knowledge/foundation-figures','knowledge/model'])vm.runInContext(fs.readFileSync(path.join(root,f+'.js'),'utf8'),c);
const equations=new Set();for(const t of c.EA_TOPICS)t.formula.split('; ').forEach(s=>equations.add(s));for(const a of c.SFS_CHAPTERS)for(const e of a.equations)equations.add(e[1]);
for(const e of c.SFS_KNOWLEDGE.equations)equations.add(e.expression);
const strip=s=>String(s).replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const mathText=s=>strip(String(s).replace(/<sub>(.*?)<\/sub>/g,'_($1)').replace(/<sup>(.*?)<\/sup>/g,'^($1)'));
for(const d of c.EA_DEEP_DIVES)for(const s of d.sections)for(const m of s.body.matchAll(/<div class="deep-math">([\s\S]*?)<\/div>/g))equations.add(mathText(m[1]));
for(const e of Object.values(c.EA_EXAMPLE_STEPS))for(const step of e.steps)for(const line of step[2].split('\n'))equations.add(line);
process.stdout.write(JSON.stringify([...equations]));
