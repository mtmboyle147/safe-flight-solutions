/* Compile the audited TeX source to native MathML. No runtime network dependency.
   npm install --no-save katex@0.16.47 OR set SFS_KATEX_MODULE to an installed module. */
import fs from 'node:fs';
const katex=(await import(process.env.SFS_KATEX_MODULE||'katex')).default;
const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
let math=[],prose=[],errors=[];
for(const [raw,tex] of Object.entries(data)){
 if(tex===null){prose.push(raw);continue}
 try{
  const h=katex.renderToString(tex,{output:'mathml',displayMode:true,throwOnError:true,strict:'ignore',trust:false});
  const markup=h.match(/<math\b[\s\S]*?<\/math>/)?.[0];if(!markup)throw Error('Missing MathML');
  math.push([raw,markup]);
 }catch(e){errors.push([raw,tex,e.message]);}
}
console.log(JSON.stringify({version:katex.version,math:math.length,prose:prose.length,errors},null,2));
if(errors.length){process.exitCode=1;}
else if(process.argv[3]){
 const dir=process.argv[3];fs.mkdirSync(dir,{recursive:true});
 let groups=[[],[],[],[]],n=0;for(const e of math){groups[n++%groups.length].push(e)}
 groups.forEach((g,i)=>fs.writeFileSync(`${dir}/mathml-${i+1}.js`,'/* Generated offline from TeX; native MathML and original notation. Do not edit by hand. */\n(Object.assign(window.SFS_MATHML ||= Object.create(null),'+JSON.stringify(Object.fromEntries(g)) + '));\n'));
 fs.writeFileSync(`${dir}/equation-tex.json`,JSON.stringify(data,null,1)+'\n');
}
