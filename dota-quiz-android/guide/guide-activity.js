/* Maps the catalog's data IDs to independent, deep-linkable Activity pages. */
(() => {
 const base='/dota-quiz-android/guide/';
 const L=window.DOTA_LOCALE;
 const categories={directory:'',items:'items/',creeps:'creeps/'};
 function href(hash){
  const key=hash.replace(/^#/,'');
  if(Object.hasOwn(categories,key))return L.url(base+categories[key]);
  const kind=key==='sniper'||key.startsWith('hero-')?'hero':key==='magic-wand'||key.startsWith('item-')?'item':key.startsWith('creep-')?'creep':'';
  return kind?L.url(base+kind+'/?id='+encodeURIComponent(key)) : L.url(base);
 }
 function route(){
  const {guide,detail}=document.body.dataset;
  if(!detail)return '#'+guide;
  const id=new URLSearchParams(location.search).get('id')||'';
  if(detail==='hero'&&id==='sniper'||detail==='item'&&id==='magic-wand'||id.startsWith(detail+'-'))return '#'+id;
  return '#'+detail+'-';
 }
 function mount(){
  const legacy=location.hash;
  if(!document.body.dataset.detail&&/^#(?:directory$|items$|creeps$|sniper$|magic-wand$|hero-|item-|creep-)/.test(legacy)){
   const next=href(legacy);
   if(new URL(next,location.origin).pathname!==location.pathname){location.replace(next);return;}
   history.replaceState(history.state,'',next);
  }
  document.querySelectorAll('[data-app]').forEach(a=>a.href=L.url(a.getAttribute('href')));
  document.querySelectorAll('[data-hash]').forEach(a=>{
   a.href=href(a.dataset.hash);
   if(a.closest('.guide-categories')&&'#'+a.dataset.hash===route())a.setAttribute('aria-current','page');
  });
 }
 window.DOTA_GUIDE_ACTIVITY={href,route,mount,base};
})();
