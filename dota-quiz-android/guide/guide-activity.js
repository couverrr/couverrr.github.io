/* Maps catalog IDs to deep-linkable Activity pages. */
(() => {
 const base='/dota-quiz-android/guide/';
 const L=window.DOTA_LOCALE;
 const categories={atlas:'',directory:'heroes/',items:'items/',creeps:'creeps/'};
 const attributes=['strength','agility','intelligence','universal'];
 const itemTypes=['basic','upgrade','neutral'];
 function href(hash,params={}){
  const key=hash.replace(/^#/,'');
  const query=new URLSearchParams(Object.entries(params).filter(([,v])=>v));
  if(Object.hasOwn(categories,key))return L.url(base+categories[key]+(query.size?'?'+query:''));
  const kind=key==='sniper'||key.startsWith('hero-')?'hero':key==='magic-wand'||key.startsWith('item-')?'item':key.startsWith('creep-')?'creep':'';
  if(!kind)return L.url(base);
  query.set('id',key);
  return L.url(base+kind+'/?'+query);
 }
 function selection(key){return new URLSearchParams(location.search).get(key)||'';}
 function setSelection(key,value){
  const next=new URL(location.href);
  if(value)next.searchParams.set(key,value);else next.searchParams.delete(key);
  history.replaceState(history.state,'',next);
  document.querySelectorAll('.hg-language a').forEach(a=>a.href=L.url(location.href,a.hreflang));
 }
 function route(){
  const {guide,detail}=document.body.dataset;
  if(!detail)return '#'+guide;
  const id=selection('id');
  if(detail==='hero'&&id==='sniper'||detail==='item'&&id==='magic-wand'||id.startsWith(detail+'-'))return '#'+id;
  return '#'+detail+'-';
 }
 function catalogUp(hash,params){
  const next=href(hash,params);
  const a=document.querySelector('.activity-bar .up');if(a)a.href=next;
  return next;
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
 window.DOTA_GUIDE_ACTIVITY={href,route,mount,base,attributes,itemTypes,selection,setSelection,catalogUp};
})();
