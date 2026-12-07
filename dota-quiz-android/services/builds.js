(() => {
'use strict';
const L=window.DOTA_LOCALE;
const {t}=L;
const BASE='/dota-quiz-android/', SERVICES=BASE+'services/', CDN='https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/';
const key='happyGoat.dotaQuizAndroid.builds.v1';
const [attrs,items,sniperBase]=window.DOTA_BUILD_CATALOG;
const heroes=window.DOTA_AVATAR_HEROES;
const roster=new Map(heroes), attrMap=new Map(attrs), itemMap=new Map(items.map(row=>[row[0],row]));
const roles=[['carry',t('Керри · 1','Carry · 1')],['mid',t('Мидер · 2','Mid · 2')],['offlane',t('Оффлейнер · 3','Offlane · 3')],['soft',t('Поддержка · 4','Soft support · 4')],['hard',t('Полная поддержка · 5','Hard support · 5')]];
const roleMap=new Map(roles);
const el=(tag,cls,value)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(value!==undefined)a.textContent=value;return a;};
const $=id=>document.getElementById(id);
const thumb=(path,cls)=>{const a=el('img',cls);a.alt='';a.loading='lazy';a.addEventListener('error',()=>{a.style.visibility='hidden';});a.src=CDN+path+'.png';return a;};
const btn=(value,action,label)=>{const a=el('button','build-btn',value);a.type='button';if(label)a.setAttribute('aria-label',label);a.addEventListener('click',action);return a;};
const option=(value,label)=>{const a=el('option','',label);a.value=value;return a;};
const norm=x=>String(x??'').toLocaleLowerCase().replace(/_/g,' ').replace(/ё/g,'е').trim();
const safeRecord=x=>x&&typeof x.id==='string'&&/^[a-z0-9-]+$/.test(x.id)&&typeof x.name==='string'&&roster.has(x.hero)&&roleMap.has(x.role);
function read(){
 try{const a=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(a)?a.filter(safeRecord):[];}
 catch{return [];}
}
function stamp(){return globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);}
function dressLibrary(){
 const library=$('buildLibrary');
 if(!library)return;
 const draw=()=>{
  const selected=read().sort((a,b)=>(b.updated||0)-(a.updated||0));
  $('buildEmpty').hidden=selected.length>0;
  library.replaceChildren(...selected.map(row=>{
   const a=el('a','build-record');a.href=L.url(SERVICES+'build/?id='+encodeURIComponent(row.id));
   const words=el('span');words.append(el('strong','',row.name),el('small','',roster.get(row.hero)+' · '+roleMap.get(row.role)));
   a.append(thumb('heroes/'+row.hero),words,el('b','','›'));return a;
  }));
 };
 draw();
 addEventListener('pageshow',draw);
 addEventListener('storage',event=>{if(event.key===key)draw();});
}
const tiers=[10,15,20,25];
const orbIds=new Set(['invoker_quas','invoker_wex','invoker_exort']);
const aliases=new Map([
 ['wisp_spirits_in',null],['wisp_spirits_out',null],['tinker_keen_teleport',null],['jakiro_liquid_ice','jakiro_liquid_fire'],
 ['keeper_of_the_light_radiant_bind',null],['dark_willow_terrorize','dark_willow_bedlam'],
 ['ringmaster_funhouse_mirror',null],['ringmaster_strongman_tonic',null],['ringmaster_whoopee_cushion',null],['ringmaster_summon_unicycle',null],
 ['morphling_morph_str','morphling_morph_agi'],['naga_siren_reel_in',null],['troll_warlord_whirling_axes_melee','troll_warlord_whirling_axes_ranged'],
 ['ember_spirit_activate_fire_remnant',null],['monkey_king_transfiguration',null],['kez_falcon_rush','kez_echo_slash'],['kez_talon_toss','kez_grappling_claw'],
 ['kez_shodo_sai','kez_kazurai_katana'],['kez_ravens_veil','kez_raptor_dance'],['tiny_toss_tree',null],
 ['largo_song_fight_song',null],['largo_song_double_time',null],['largo_song_good_vibrations',null]
]);
const attrsSkill={id:'plus',name:t('+2 ко всем атрибутам','+2 All Attributes'),limits:[2,2,2,2,2,2,2]};
const bundles=new Map();
function bundle(kind,index){
 const k=kind+index;
 if(!bundles.has(k))bundles.set(k,fetch(BASE+'guide/heroes'+kind+'-'+index+'.json').then(r=>{if(!r.ok)throw Error('catalog');return r.json();}).catch(error=>{bundles.delete(k);throw error;}));
 return bundles.get(k);
}
function catalog(hero,base,localized){
 const abilityRows=[];
 for(const a of base[2]){
  const [id,fallback,kind]=a;
  if(!/^(Активная|Пассивная|Ультимейт|Автоприменяемая)(?:\s|$)/u.test(kind+' '))continue;
  if(hero==='invoker'&&!orbIds.has(id))continue;
  if(aliases.has(id))continue;
  const name=localized?.abilities?.[id]?.[L.lang]?.name||fallback;
  const other=base[2].find(x=>aliases.get(x[0])===id);
  const also=other&&(localized?.abilities?.[other[0]]?.[L.lang]?.name||other[1]);
  const combined=also&&norm(name)!==norm(also)&&!['morphling','troll_warlord'].includes(hero);
  const limits=hero==='invoker'?[1,1,1,1,1,1,1,1]:
   id==='meepo_divided_we_stand'?[3,10,17,24]:
   kind==='Ультимейт'?[6,12,18]:[1,3,5,7];
  abilityRows.push({id,name:combined?name+' / '+also:name,limits});
 }
 if(hero!=='invoker')abilityRows.push(attrsSkill);
 const localTalents=localized?.talents?.[L.lang]||[];
 const names=base[3].map((x,i)=>localTalents[i]||x);
 return {hero,abilityRows,abilities:new Map(abilityRows.map(a=>[a.id,a])),talents:names};
}
const phaseNames={
 start:t('Старт','Starting items'),early:t('Ранняя игра','Early game'),core:t('Основные предметы','Core items'),
 late:t('Поздняя игра','Late game'),situational:t('По ситуации','Situational items')
};
const neutralTier=n=>t('Нейтральные · уровень ','Neutrals · tier ')+n;
const enchantTier=n=>t('Зачарования · уровень ','Enchantments · tier ')+n;
function edit(){
 const form=$('buildForm');
 if(!form)return;
 const query=new URLSearchParams(location.search);
 const existing=query.has('id')?read().find(x=>x.id===query.get('id')):null;
 if(query.has('id')&&!existing){
  const p=el('p','build-sheet',t('Сборка не найдена в этом браузере.','This build was not found in this browser.'));
  const a=el('a','',t('К сборкам','Back to builds'));a.href=L.url(SERVICES);p.append(' ',a);form.replaceWith(p);return;
 }
 $('basicsTitle').textContent=existing?t('Редактировать сборку','Edit build'):t('Новая сборка','New build');
 let plans=new Map(), current='', activeCatalog=null, loadToken=0;
 const plan=()=>{if(!plans.has(current))plans.set(current,{skills:{},talents:{}});return plans.get(current);};
 if(existing)plans.set(existing.hero,{skills:{...existing.skills},talents:{...existing.talents}});
 const selections={};
 for(const [key2,group] of [...Object.keys(phaseNames).map(x=>[x,'shop']),...Array.from({length:4},(_,i)=>['n'+(i+1),'neutral']),...Array.from({length:4},(_,i)=>['e'+(i+1),'enchant'])]){
  const list=existing?.items?.[key2];
  const wantedTier=group==='shop'?null:Number(key2[1]);
  selections[key2]=Array.isArray(list)?list.filter(x=>itemMap.get(x)?.[2]===group&&(!wantedTier||itemMap.get(x)[3].includes(wantedTier))).slice(0,30):[];
 }
 const heroField=$('buildHero'), roleField=$('buildRole'), skillContent=$('buildSkillContent');
 heroField.append(option('',t('Выбери героя','Choose a hero')),...heroes.map(([id,n])=>option(id,n)));
 roleField.append(option('',t('Выбери роль','Choose a role')),...roles.map(([id,n])=>option(id,n)));
 $('buildName').value=existing?.name||'';
 $('buildDescription').value=existing?.description||'';
 heroField.value=existing?.hero||'';
 roleField.value=existing?.role||'';
 const heroStatus=$('buildHeroStatus'), save=form.querySelector('button[type="submit"]');
 function onHero(){
  current=heroField.value;
  const token=++loadToken;
  activeCatalog=null;skillContent.hidden=true;save.disabled=Boolean(current);
  if(!current){heroStatus.textContent=t('Сначала выбери героя.','Choose a hero first.');return;}
  heroStatus.textContent=t('Загрузка способностей и талантов…','Loading abilities and talents…');
  const idx=attrMap.get(current);
  Promise.all([current==='sniper'?Promise.resolve({sniper:sniperBase}):bundle('',idx),bundle('-localized',idx).catch(()=>null)]).then(([data,local])=>{
   if(token!==loadToken)return;
   if(!data[current])throw Error('hero');
   activeCatalog=catalog(current,data[current],local?.[current]);heroStatus.textContent='';save.disabled=false;skillContent.hidden=false;drawSkills();
  }).catch(()=>{
   if(token!==loadToken)return;
   heroStatus.replaceChildren(t('Не удалось загрузить данные героя. ','Could not load hero data. '),btn(t('Повторить','Retry'),onHero));
  });
 }
 function drawSkills(){
  const cfg=activeCatalog;
  const known=plan();
  const levels=el('div','build-levels');
  const selects=new Map(), slots=[];
  const bonus=[6,12,18];
  const last=cfg.hero==='invoker'?24:26;
  for(let n=1;n<=last;n++){
   slots.push([n,'l'+n,false]);
   if(cfg.hero==='invoker'&&bonus.includes(n))slots.push([n,'b'+n,true]);
  }
  const header=t('Сохраняй очки на потом: пустая ячейка означает, что на этом уровне очко не потрачено. На 27–30-м уровнях можно выбрать оставшиеся таланты.','Bank points for later: a blank slot means no point is spent at that level. At levels 27–30, the other talents become available.');
  const info=el('p','build-skill-note',header);
  let special;
  if(cfg.hero==='invoker')special=el('p','build-skill-note',t('Invoker: прокачиваются только Quas, Wex и Exort (до восьми очков в каждую сферу). Invoke даёт дополнительное очко для сферы на 6, 12 и 18-м уровнях.','Invoker: level Quas, Wex and Exort only (up to eight points in each orb). Invoke grants an extra orb point at levels 6, 12 and 18.'));
  if(cfg.hero==='meepo')special=el('p','build-skill-note',t('Meepo: Divided We Stand открывается на 3, 10, 17 и 24-м уровнях. Таланты используют отдельные очки.','Meepo: Divided We Stand unlocks at levels 3, 10, 17 and 24. Talents use separate points.'));
  const summary=el('p','build-skill-note');
  const emptyLabel=t('— Не тратить','— Bank point');
  if(special)skillContent.replaceChildren(info,special,summary,levels);
  else skillContent.replaceChildren(info,summary,levels);
  for(const [n,id,extra] of slots){
   const cell=el('div','build-level');if(extra)cell.dataset.extra='true';
   const label=el('label','',t('Ур. ','Lv. ')+n+(extra?t(' · бонус сферы',' · bonus orb'):''));
   const select=el('select');select.id='skill-'+id;label.htmlFor=select.id;
   const opts=[option('',emptyLabel),...cfg.abilityRows.map(a=>option(a.id,a.name))];
   select.append(...opts);select.value=known.skills[id]||'';
   select.addEventListener('change',()=>{known.skills[id]=select.value;check();});
   cell.append(label,select);levels.append(cell);selects.set(id,{cell,select,opts});
  }
  const allowedBase=cfg.hero==='invoker'?21:cfg.hero==='meepo'?23:22;
  function check(){
   const counts=new Map();
   let baseSpent=0,totalSpent=0,invalid=0;
   for(const [n,id,extra] of slots){
    const {cell,select,opts}=selects.get(id);
    const chosen=select.value;
    const legal=value=>{
     if(!value)return true;
     if(extra&&!orbIds.has(value))return false;
     const a=cfg.abilities.get(value);
     return Boolean(a&&a.limits[counts.get(value)||0]<=n&&(extra||baseSpent<Math.min(n,allowedBase)));
    };
    for(const o of opts)o.disabled=o.value!==chosen&&!legal(o.value);
    const bad=Boolean(chosen&&!legal(chosen));
    cell.dataset.invalid=String(bad);
    if(bad){invalid++;select.setAttribute('aria-invalid','true');}
    else select.removeAttribute('aria-invalid');
    if(chosen&&!bad){
     counts.set(chosen,(counts.get(chosen)||0)+1);
     if(!extra)baseSpent++;
     totalSpent++;
    }
   }
   summary.textContent=t('Потрачено очков: ','Points spent: ')+totalSpent+' / '+(allowedBase+(cfg.hero==='invoker'?3:0))+(invalid?t(' · проверь отмеченные уровни',' · check the highlighted levels'):'');
  }
  check();
  const talents=el('div','build-talents');
  for(const [i,tier] of tiers.entries()){
   const row=el('div','build-talent-tier');
   const topper=side=>btn(cfg.talents[i*2+side]||'—',()=>{
    if(known.talents[tier]===side)delete known.talents[tier];else known.talents[tier]=side;
    update();
   });
   // The existing guide arranges Valve's data right-first for most heroes.
   const firstSide=cfg.hero==='sniper'?0:1, left=topper(firstSide), right=topper(1-firstSide);
   const update=()=>{left.setAttribute('aria-pressed',String(known.talents[tier]===firstSide));right.setAttribute('aria-pressed',String(known.talents[tier]===1-firstSide));};
   row.append(left,el('span','',tier),right);talents.append(row);update();
  }
  skillContent.append(el('h3','build-section-title',t('Дерево талантов','Talent tree')),talents);
 }
 const picker=$('buildPicker'), itemSearch=$('buildItemSearch'), results=$('buildItemResults');
 let itemTarget=null;
 function offer(target){
  if(selections[target.id].length>=30)return;
  itemTarget=target;
  $('buildPickerTitle').textContent=target.label;
  itemSearch.value='';showItems();picker.showModal();itemSearch.focus();
 }
 function showItems(){
  const target=itemTarget, search=norm(itemSearch.value);
  const rows=items.filter(([,name,group,tier])=>group===target.group&&(!target.tier||tier.includes(target.tier))&&(!search||norm(name).includes(search))).sort((a,b)=>a[1].localeCompare(b[1]));
  results.replaceChildren(...rows.map(([id,name,group,tier,cost])=>{
   const a=el('button','build-pick');a.type='button';a.dataset.item=id;
   const img=group==='enchant'?el('span','build-item-img',''):thumb('items/'+id,'build-item-img');
   a.append(img,el('span','',name));
   if(group==='shop'&&Number.isFinite(cost))a.append(el('small','',cost+' '+t('золота','gold')));
   if(target.group!=='shop'&&selections[target.id].includes(id)){
    a.disabled=true;a.append(el('small','',t('Добавлено','Added')));
   }
   a.addEventListener('click',()=>{
    if(selections[target.id].length>=30)return;
    selections[target.id].push(id);target.render();picker.close();
   });
   return a;
  }));
  if(!rows.length)results.append(el('p','build-note',t('Ничего не найдено.','No items found.')));
 }
 itemSearch.addEventListener('input',showItems);
 function itemSection(parent,id,label,group,tier){
  const target={id,label,group,tier,render};
  const section=el('section','build-section'), head=el('div','build-section-head'), list=el('ol','build-item-chips');
  const add=btn(t('+ Добавить','+ Add'),()=>offer(target),t('Добавить: ','Add: ')+label);
  add.dataset.add=id;
  head.append(el('h3','',label),add);section.append(head,list);parent.append(section);
  function render(){
   const selected=selections[id];add.disabled=selected.length>=30;
   list.replaceChildren(...selected.map((slug,i)=>{
    const row=itemMap.get(slug), li=el('li','build-chip'), name=row[1];
    const remove=btn('✕',()=>{selected.splice(i,1);render();},t('Убрать ','Remove ')+name);
    li.append(group==='enchant'?el('b','','✦'):thumb('items/'+slug,'build-item-img'),el('span','',name));
    if(group==='shop'){
     const move=delta=>{[selected[i],selected[i+delta]]=[selected[i+delta],selected[i]];render();};
     const up=btn('↑',()=>move(-1),t('Поднять ','Move up ')+name),
      down=btn('↓',()=>move(1),t('Опустить ','Move down ')+name);
     up.disabled=i===0;down.disabled=i===selected.length-1;li.append(up,down);
    }
    li.append(remove);return li;
   }));
  }
  render();
 }
 for(const [id,title] of Object.entries(phaseNames))itemSection($('buildItems'),id,title,'shop',null);
 for(let i=1;i<=4;i++)itemSection($('buildNeutrals'),'n'+i,neutralTier(i),'neutral',i);
 for(let i=1;i<=4;i++)itemSection($('buildNeutrals'),'e'+i,enchantTier(i),'enchant',i);
 heroField.addEventListener('change',onHero);
 onHero();
 form.addEventListener('submit',ev=>{
  ev.preventDefault();
  const name=$('buildName').value.trim(), invalidSkill=form.querySelector('select[aria-invalid=true]');
  if(!activeCatalog||!name||invalidSkill){
   $('buildStatus').textContent=invalidSkill?t('Исправь отмеченный уровень.','Correct the highlighted level.'):t('Заполни название сборки и выбери героя.','Enter a build name and choose a hero.');
   (invalidSkill||$('buildName')).focus();return;
  }
  const id=existing?.id||stamp(), list=read();
  const row={id,name,hero:heroField.value,role:roleField.value,description:$('buildDescription').value.trim(),...plan(),items:selections,updated:Date.now()};
  try{
   localStorage.setItem(key,JSON.stringify([row,...list.filter(x=>x.id!==id)]));
   location.assign(L.url(SERVICES));
  }catch{
   $('buildStatus').textContent=t('Не удалось сохранить сборку. Проверь доступ к хранилищу браузера.','Could not save your build. Check browser storage.');
  }
 });
}
dressLibrary();edit();
})();
