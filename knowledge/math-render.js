/* Native MathML compiled from LaTeX at build time. The raw notation remains
   canonical/searchable; unindexed or qualitative relations have a text fallback. */
(() => {
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const clean=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
 const deepNotation=s=>clean(String(s).replace(/<sub>(.*?)<\/sub>/g,'_($1)').replace(/<sup>(.*?)<\/sup>/g,'^($1)'));
 function markup(raw){
  raw=String(raw??'');const m=window.SFS_MATHML?.[raw];
  return m?'<div class="sfs-equation-math"'+(raw.length>55?' tabindex="0"':'')+' title="'+esc(raw)+'">'+m+'</div>':'<div class="sfs-equation-text">'+esc(raw)+'</div>';
 }
 function equation(raw){return String(raw??'').split('\n').map(markup).join('')}
 function original(raw){const m=window.SFS_MATHML?.[raw];return m?'<details class="sfs-source"><summary>Original notation / LaTeX</summary><p>'+esc(raw)+'</p><code>'+(m.match(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/)?.[1]||'')+'</code></details>':''}
 function deep(body){return String(body).replace(/<div class="deep-math">([\s\S]*?)<\/div>/g,(_,s)=>'<div class="deep-math">'+equation(deepNotation(s))+'</div>')}
 function inline(raw){
  const m=window.SFS_MATHML?.[raw];
  return m?'<span class="sfs-inline-math" title="'+esc(raw)+'">'+m.replace('display="block"','display="inline"')+'</span>':esc(raw);
 }
 window.SFS_MATH={equation,original,deep,deepNotation,inline};
})();
