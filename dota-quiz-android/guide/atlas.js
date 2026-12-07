(() => {
 'use strict';
 const {t,url,lang}=window.DOTA_LOCALE;
 const G=window.DOTA_GUIDE_ACTIVITY;
 const dataset=window.DOTA_ATLAS_DATA;
 const qs=id=>document.getElementById(id);
 const slides=qs('patchSlides');
 const cards=[...slides.children], dots=[...document.querySelectorAll('.patch-dot')];
 let slide=0, frame;
 function highlight(index){
  slide=index;
  dots.forEach((dot,i)=>{if(i===index)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
 }
 function flip(i){
  const next=Math.max(0,Math.min(i,cards.length-1));
  slides.scrollTo({left:cards[next].offsetLeft-cards[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  highlight(next);
 }
 slides.addEventListener('scroll',()=>{
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
   const x=slides.scrollLeft, start=cards[0].offsetLeft;
   const distance=card=>Math.abs(card.offsetLeft-start-x);
   highlight(cards.indexOf(cards.reduce((a,b)=>distance(a)<distance(b)?a:b)));
  });
 },{passive:true});
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>flip(i)));
 slides.addEventListener('keydown',ev=>{
  const choices={ArrowLeft:slide-1,ArrowRight:slide+1,Home:0,End:cards.length-1};
  if(Object.hasOwn(choices,ev.key)){ev.preventDefault();flip(choices[ev.key]);}
 });
 const attrs=[t('Сила','Strength'),t('Ловкость','Agility'),t('Интеллект','Intelligence'),t('Универсальные','Universal')];
 const itemGroups=[t('Обычные','Basics'),t('Улучшения','Upgrades'),t('Нейтральные','Neutrals')];
 const kindName={hero:t('Герой','Hero'),item:t('Предмет','Item'),creep:t('Крип','Creep'),map:t('Карта','Map'),patch:t('Патч','Patch')};
 const cdn='https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/';
 const aliases={sniper:'снайпер снайп',pudge:'пудж падж мясник',invoker:'инвокер вокер',meepo:'мипо',axe:'акс экс',juggernaut:'джаггернаут джаг',antimage:'антимаг ам',nevermore:'шадоу финд сф',phantom_assassin:'фантомка мортра па',queenofpain:'квопа квоп',crystal_maiden:'цмка цм',windrunner:'виндренджер вр',wisp:'ио висп',lina:'лина',lion:'лион',rubick:'рубик',slark:'сларк',ursa:'урса',zeus:'зевс',zuus:'зевс',techies:'течис минёр',tiny:'тини',huskar:'хускар',drow_ranger:'дровка тракса',phantom_lancer:'лансер пл',templar_assassin:'темпларка та',magic_wand:'стик стики волшебная палочка',magic_stick:'маленький стик волшебная палочка',blink:'блинк даггер кинжал',black_king_bar:'бкб bkb',travel_boots:'тревела тревел' };
 const suffix=(category,sub)=>[category,sub].filter(Boolean).join(' · ');
 const entries=[
  ...dataset.heroes.map(([slug,name,attr])=>({name,kind:'hero',sub:attrs[attr],key:slug,search:aliases[slug],img:cdn+'heroes/'+slug+'.png',href:G.href(slug==='sniper'?'sniper':'hero-'+slug.replaceAll('_','-'))})),
  ...dataset.items.map(([slug,ru,en,group,category])=>({name:t(ru,en),kind:'item',sub:suffix(itemGroups[group],lang==='ru'?category:''),key:slug,search:[ru,en,category,aliases[slug]].join(' '),img:cdn+'items/'+slug+'.png',href:G.href(slug==='magic_wand'?'magic-wand':'item-'+slug.replaceAll('_','-'))})),
  ...dataset.creeps.map(([slug,ru,en,group,camp])=>({name:t(ru,en),kind:'creep',sub:group==='lane'?t('Линия','Lane'):t('Нейтральные','Neutral'),key:slug,search:[ru,en,camp].join(' '),href:G.href('creep-'+slug)}))
 ];
 const maps=[
  ['Постройки','Buildings','map/','башни вышки tower barracks казармы трон древний ancient постройки buildings аванпост'],
  ['Башни','Towers','map/#towers','башня tower вышка'],
  ['Казармы','Barracks','map/#barracks','казарма melee ranged barracks'],
  ['Древний','Ancient','map/#ancient','трон ancient фонтан'],
  ['Обзор (Vision)','Vision','vision/','обзор вижен vision fog туман войны ночь high ground возвышенность'],
  ['Варды','Wards','vision/#wards','вард wards observer sentry часовые наблюдатели'],
  ['Руны','Runes','runes/','руна руны runes power bounty powerup восстановление ускорение богатство щит haste shield arcane invisibility regeneration illusion amplification water wisdom волшебство невидимость регенерация иллюзия усиление вода мудрость']
 ];
 for(const [ru,en,part,search] of maps)entries.push({name:t(ru,en),kind:'map',search,href:url(G.base+part)});
 for(const [v,alias] of [['7.42a','7.42а'],['7.42','7.42']])entries.push({name:v,kind:'patch',search:alias+' обновление gameplay update valve',href:'https://www.dota2.com/patches/'+v});
 const norm=s=>(s||'').toLocaleLowerCase().normalize('NFKD').replace(/ё/g,'е').replace(/[^a-zа-я0-9.]+/gu,' ').trim();
 for(const entry of entries){
  entry.normalName=norm(entry.name);
  entry.index=norm([entry.name,entry.key,entry.search,entry.sub,kindName[entry.kind]].join(' '));
 }
 const input=qs('globalSearch'), results=qs('globalResults'), sections=qs('guideSections'), list=qs('globalList'), more=qs('globalMore'), counter=qs('globalCount');
 let limit=24;
 const node=(type,cls,copy)=>{const a=document.createElement(type);if(cls)a.className=cls;if(copy)a.textContent=copy;return a;};
 function render(){
  const query=norm(input.value), words=query.split(' ');
  results.hidden=!query;sections.hidden=!!query;
  if(!query){list.replaceChildren();counter.textContent='';return;}
  const score=e=>e.normalName===query?0:e.normalName.startsWith(query)?1:e.normalName.includes(query)?2:3;
  const matches=entries.filter(e=>words.every(w=>e.index.includes(w))).sort((a,b)=>score(a)-score(b)||a.name.localeCompare(b.name,lang));
  counter.textContent=matches.length?t('Найдено: ','Found: ')+matches.length:t('Ничего не нашлось. Попробуй другое название.','No matches. Try a different name.');
  list.replaceChildren(...matches.slice(0,limit).map(entry=>{
   const li=node('li'), a=node('a','atlas-hit');a.href=entry.href;
   const art=node('span','atlas-hit-art',entry.name.slice(0,1));art.setAttribute('aria-hidden','true');
   if(entry.img){
    const pic=node('img');pic.alt='';pic.loading='lazy';pic.src=entry.img;pic.addEventListener('error',()=>pic.remove());art.append(pic);
   }
   const copy=node('span','atlas-hit-copy');copy.append(node('b','',entry.name),node('small','',suffix(kindName[entry.kind],entry.sub)));
   const arrow=node('span','atlas-hit-arrow','›');arrow.setAttribute('aria-hidden','true');
   a.append(art,copy,arrow);li.append(a);return li;
  }));
  more.hidden=matches.length<=limit;
 }
 input.addEventListener('input',()=>{limit=24;render();});
 more.addEventListener('click',()=>{const first=limit;limit+=24;render();list.children[first]?.querySelector('a').focus();});
 render();
})();
