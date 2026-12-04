(function(){const ROSTER = [["abaddon","Abaddon",3,1],["alchemist","Alchemist",0,1],["ancient_apparition","Ancient Apparition",2,2],["antimage","Anti-Mage",1,1],["arc_warden","Arc Warden",3,2],["axe","Axe",0,1],["bane","Bane",3,2],["batrider","Batrider",3,2],["beastmaster","Beastmaster",3,1],["bloodseeker","Bloodseeker",1,1],["bounty_hunter","Bounty Hunter",1,1],["brewmaster","Brewmaster",3,1],["bristleback","Bristleback",0,1],["broodmother","Broodmother",1,1],["centaur","Centaur Warrunner",0,1],["chaos_knight","Chaos Knight",0,1],["chen","Chen",2,2],["clinkz","Clinkz",1,2],["rattletrap","Clockwerk",0,1],["crystal_maiden","Crystal Maiden",2,2],["dark_seer","Dark Seer",2,1],["dark_willow","Dark Willow",2,2],["dawnbreaker","Dawnbreaker",0,1],["dazzle","Dazzle",3,2],["death_prophet","Death Prophet",3,2],["disruptor","Disruptor",2,2],["doom_bringer","Doom",0,1],["dragon_knight","Dragon Knight",0,1],["drow_ranger","Drow Ranger",1,2],["earth_spirit","Earth Spirit",0,1],["earthshaker","Earthshaker",0,1],["elder_titan","Elder Titan",0,1],["ember_spirit","Ember Spirit",1,1],["enchantress","Enchantress",2,2],["enigma","Enigma",3,2],["faceless_void","Faceless Void",1,1],["grimstroke","Grimstroke",2,2],["gyrocopter","Gyrocopter",1,2],["hoodwink","Hoodwink",1,2],["huskar","Huskar",0,2],["invoker","Invoker",2,2],["wisp","Io",3,2],["jakiro","Jakiro",2,2],["juggernaut","Juggernaut",1,1],["keeper_of_the_light","Keeper of the Light",2,2],["kez","Kez",1,1],["kunkka","Kunkka",0,1],["largo","Largo",0,1],["legion_commander","Legion Commander",0,1],["leshrac","Leshrac",2,2],["lich","Lich",2,2],["life_stealer","Lifestealer",0,1],["lina","Lina",2,2],["lion","Lion",2,2],["lone_druid","Lone Druid",1,2],["luna","Luna",1,2],["lycan","Lycan",0,1],["magnataur","Magnus",3,1],["marci","Marci",3,1],["mars","Mars",0,1],["medusa","Medusa",1,2],["meepo","Meepo",3,1],["mirana","Mirana",1,2],["monkey_king","Monkey King",1,1],["morphling","Morphling",1,2],["muerta","Muerta",2,2],["naga_siren","Naga Siren",1,1],["furion","Nature's Prophet",3,2],["necrolyte","Necrophos",2,2],["night_stalker","Night Stalker",0,1],["nyx_assassin","Nyx Assassin",3,1],["ogre_magi","Ogre Magi",0,1],["omniknight","Omniknight",0,1],["oracle","Oracle",2,2],["obsidian_destroyer","Outworld Destroyer",2,2],["pangolier","Pangolier",3,1],["phantom_assassin","Phantom Assassin",1,1],["phantom_lancer","Phantom Lancer",1,1],["phoenix","Phoenix",0,2],["primal_beast","Primal Beast",0,1],["puck","Puck",2,2],["pudge","Pudge",0,1],["pugna","Pugna",2,2],["queenofpain","Queen of Pain",2,2],["razor","Razor",1,2],["riki","Riki",1,1],["ringmaster","Ringmaster",2,2],["rubick","Rubick",2,2],["sand_king","Sand King",3,1],["shadow_demon","Shadow Demon",2,2],["nevermore","Shadow Fiend",1,2],["shadow_shaman","Shadow Shaman",2,2],["silencer","Silencer",2,2],["skywrath_mage","Skywrath Mage",2,2],["slardar","Slardar",0,1],["slark","Slark",1,1],["snapfire","Snapfire",3,2],["sniper","Sniper",1,2],["spectre","Spectre",1,1],["spirit_breaker","Spirit Breaker",0,1],["storm_spirit","Storm Spirit",2,2],["sven","Sven",0,1],["techies","Techies",3,2],["templar_assassin","Templar Assassin",1,2],["terrorblade","Terrorblade",1,1],["tidehunter","Tidehunter",0,1],["shredder","Timbersaw",0,1],["tinker","Tinker",2,2],["tiny","Tiny",0,1],["treant","Treant Protector",0,1],["troll_warlord","Troll Warlord",1,2],["tusk","Tusk",0,1],["abyssal_underlord","Underlord",0,1],["undying","Undying",0,1],["ursa","Ursa",1,1],["vengefulspirit","Vengeful Spirit",1,2],["venomancer","Venomancer",3,2],["viper","Viper",1,2],["visage","Visage",3,2],["void_spirit","Void Spirit",3,1],["warlock","Warlock",2,2],["weaver","Weaver",1,2],["windrunner","Windranger",3,2],["winter_wyvern","Winter Wyvern",2,2],["witch_doctor","Witch Doctor",2,2],["skeleton_king","Wraith King",0,1],["zuus","Zeus",2,2]];
(()=>{
"use strict";
const page=document.getElementById("hero-page");
if(!page)return;
const search=document.getElementById("hero-search"), filters=document.getElementById("hero-attributes"), cards=document.getElementById("hero-results"), total=document.getElementById("hero-count");
const attrs=["Сила","Ловкость","Интеллект","Универсальные"];
const heroMap=new Map(ROSTER.map(r=>[r[0].replaceAll("_","-"),r]));
const cdn="https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/";
const bundles=new Map(), guideTitle="Справочник Dota 2 · Герои и предметы";
let group=-1, started=false, seq=0, savedLink=null,savedScroll=null;
const el=(tag,cls,value)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(value!=null)a.textContent=value;return a;};
const norm=s=>s.toLocaleLowerCase("ru").replace(/ё/g,"е").replace(/[-_]/g," ").trim().replace(/\s+/g," ");
const nfmt=new Intl.NumberFormat("ru",{maximumFractionDigits:2});
const format=x=>nfmt.format(x);
function img(type,key,w,h){const node=el("img");node.width=w;node.height=h;node.alt="";node.decoding="async";node.src=cdn+type+"/"+key+".png";return node;}
const kind=attack=>attack===2?"Дальний бой":"Ближний бой";
function filtersInit(){
 filters.replaceChildren();
 ["Все",...attrs].forEach((label,i)=>{
  const button=el("button","item-chip",label);button.type="button";button.setAttribute("aria-pressed",String(group===i-1));
  button.onclick=()=>{group=i-1;for(const b of filters.children)b.setAttribute("aria-pressed",String(b===button));renderCards();};
  filters.append(button);
 });
}
function renderCards(){
 const query=norm(search.value), matches=ROSTER.filter(([slug,name,attribute])=>(group===-1||attribute===group)&&(!query||norm(name+" "+slug).includes(query)));
 const frag=document.createDocumentFragment();
 attrs.forEach((attribute,i)=>{
  const found=matches.filter(r=>r[2]===i);if(!found.length)return;
  const section=el("section","item-subgroup");
  const title=el("h3","item-group-title",attribute);title.append(el("span","item-group-count",found.length));section.append(title);
  const grid=el("div","hero-card-grid");
  for(const [slug,name,attr,attack] of found){
   const link=el("a","catalog-card hero-card");
   link.href=slug==="sniper"?"#sniper":"#hero-"+slug.replaceAll("_","-");
   const art=img("heroes",slug,75,46);art.loading="lazy";
   const copy=el("span","hero-card-copy");copy.append(el("b","",name),el("small","",kind(attack)));
   const arrow=el("span","arrow","›");arrow.setAttribute("aria-hidden","true");link.append(art,copy,arrow);grid.append(link);
  }
  section.append(grid);frag.append(section);
 });
 cards.replaceChildren(frag);
 if(!matches.length)cards.append(el("p","item-empty","Герои не найдены. Проверь название или выбери другой атрибут."));
 total.textContent=(query?"Найдено: ":"Героев: ")+matches.length;
}
cards.addEventListener("click",event=>{
 const link=event.target.closest(".hero-card");
 if(!link||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 savedLink=link;savedScroll=window.scrollY;
});
search.addEventListener("input",renderCards);
function part(label,id){
 const section=el("section","part");section.setAttribute("aria-labelledby",id);
 const h=el("h2","",label);h.id=id;section.append(h);return section;
}
function values(list,css="ability-values"){
 const dl=el("dl",css);
 for(const [label,value] of list){const cell=el("div");cell.append(el("dt","",label),el("dd","",value));dl.append(cell);}
 return dl;
}

const abilityCostLabels={"Расход маны":["mana","Мана"],"Расход маны в секунду":["mana","Мана в секунду"],"Расход текущей маны":["mana","Расход текущей маны"],"Перезарядка (сек.)":["cooldown","Перезарядка"],"Перезарядка":["cooldown","Перезарядка"],"Восстановление заряда (сек.)":["cooldown","Восстановление заряда"],"Восстановление одного заряда":["cooldown","Восстановление заряда"]};
function abilityCostParts(stats){
 const rest=[], costs=new Map();
 for(const [key,value] of stats){
  const mapping=abilityCostLabels[key];
  if(!mapping){rest.push([key,value]);continue;}
  const [type,label]=mapping;
  if(!costs.has(label)) costs.set(label,[type,label,type==="cooldown"&&!/сек\.?$/.test(value)?value+" сек.":value]);
 }
 return {rest, costs:[...costs.values()].sort((a,b)=>Number(b[0]==="mana")-Number(a[0]==="mana"))};
}
function costBar(costs){
 const dl=el("dl","ability-costs");
 for(const [type,label,value] of costs){
  const item=el("div","ability-cost"), icon=el("span","ability-cost-icon ability-cost-icon--"+type);
  icon.setAttribute("aria-hidden","true");
  if(type==="cooldown")icon.append(img("icons","cooldown",16,16));
  const dd=el("dd");dd.append(icon,el("span","",value));item.append(el("dt","",label),dd);dl.append(item);
 }
 return dl;
}
function innateFirst(abilities){
 return [...abilities.filter(a=>a[2]==="Врождённая"),...abilities.filter(a=>a[2]!=="Врождённая")];
}

function ability(a,hero){
 const [slug,name,category,summary,stats,...upgrades]=a;
 const card=el("details","ability"), toggle=el("summary","ability-toggle");
 const art=img("abilities",slug,48,48);
 art.onerror=()=>{art.onerror=null;art.src=cdn+"heroes/"+hero+".png";};
 const caption=el("span","ability-title");const glance=summary.find(line=>line.startsWith("Связанные эффекты: "))||summary[0];
 caption.append(el("span","eyebrow",category),el("span","ability-name",name),el("span","ability-teaser",glance+"."));
 const tip=el("span","ability-chevron");tip.setAttribute("aria-hidden","true");toggle.append(art,caption,tip);
 const body=el("div","ability-body"), facts=summary.join(". ")+".";
 body.append(el("p","",facts));
 const split=abilityCostParts(stats);
 if(split.rest.length)body.append(values(split.rest));
 for(const [label,hints,metrics] of upgrades){
  const block=el("div","hero-upgrade"), title=el("h3","",label);
  block.append(title);
  if(hints)block.append(el("p","","Связанные эффекты: "+hints+"."));
  const extra=abilityCostParts(metrics);
  if(extra.rest.length)block.append(values(extra.rest));
  if(extra.costs.length)block.append(costBar(extra.costs));
  if(!hints&&!metrics.length)block.append(el("p","","Меняет механику способности. Подробности есть в игровых данных Valve ниже."));
  body.append(block);
 }
 if(split.costs.length)body.append(costBar(split.costs));
 card.append(toggle,body);return card;
}
function heroContent(entry,record,title){
 const [slug,name,attr,attack]=entry;
 const [id,s,abilities,talents]=record;
 const intro=el("div","hero"), identity=el("div");
 const badge=el("span","badge hero-attr-"+attr,attr===3?"Универсальный":attrs[attr]);
 identity.append(el("p","eyebrow",attack===2?"Герой дальнего боя":"Герой ближнего боя"),title,badge);
 const portrait=img("heroes",slug,256,144);portrait.alt="Портрет "+name;
 intro.append(identity,portrait);page.append(intro);
 const characteristics=part("Характеристики","generic-hero-stats");
 characteristics.append(values([["Сила",format(s[0])+" + "+format(s[1])],["Ловкость",format(s[2])+" + "+format(s[3])],["Интеллект",format(s[4])+" + "+format(s[5])],["Скорость",format(s[6])],["Дальность атаки",format(s[7])],["Броня",format(s[8])]],"numbers"));page.append(characteristics);
 const section=part("Способности","generic-hero-abilities"), grid=el("div","abilities");
 for(const data of innateFirst(abilities))grid.append(ability(data,slug));
 section.append(grid);page.append(section);
 const tree=part("Дерево талантов","generic-hero-talents"), rows=el("ul","talents");
 for(let i=3;i>=0;i--){
  const row=el("li","talent"), level=10+5*i;
  const b=el("b","",level);b.setAttribute("aria-label","Уровень "+level);
  row.append(el("span","",talents[i*2+1]),b,el("span","",talents[i*2]));rows.append(row);
 }
 tree.append(rows);page.append(tree);
 const foot=el("p","item-page-source"), source=el("a","item-source","Игровые данные Valve ↗");
 source.href="https://www.dota2.com/datafeed/herodata?hero_id="+id+"&language=russian";source.target="_blank";source.rel="noopener noreferrer";foot.append(source);page.append(foot);
}
function getBundle(attr){
 if(!bundles.has(attr)){
  bundles.set(attr,fetch("./heroes-"+attr+".json").then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).catch(error=>{bundles.delete(attr);throw error;}));
 }
 return bundles.get(attr);
}
function openHero(hash,token){
 const entry=heroMap.get(hash.slice(6));
 const title=el("h1","",entry?entry[1]:"Герой не найден");
 title.id="hero-page-title";title.tabIndex=-1;
 const back=el("a","back","← Все герои");back.href="#directory";
 page.replaceChildren(back,title);page.hidden=false;document.body.classList.add("hero-view-open");
 document.title=title.textContent+" · Справочник Dota 2";
 title.focus({preventScroll:true});window.scrollTo(0,0);
 if(!entry){page.append(el("p","intro","Вернись в список, чтобы найти нужного героя."));return;}
 const status=el("p","intro","Загружаю страницу героя…");status.setAttribute("role","status");page.append(status);
 getBundle(entry[2]).then(bundle=>{
  if(token!==seq)return;
  const record=bundle[entry[0]];if(!record)throw Error("Missing record");
  page.replaceChildren(back);heroContent(entry,record,title);title.focus({preventScroll:true});
 }).catch(()=>{
  if(token!==seq)return;
  status.textContent="Не удалось загрузить данные героя.";
  const retry=el("button","item-chip","Повторить");retry.type="button";retry.onclick=()=>route();page.append(retry);
 });
}
function route(){
 const token=++seq,hash=location.hash;
 if(hash.startsWith("#hero-")){openHero(hash,token);return;}
 const wasHero=!page.hidden;
 page.hidden=true;document.body.classList.remove("hero-view-open");
 if(wasHero&&!hash.startsWith("#item-"))document.title=guideTitle;
 if(hash===""||hash==="#directory"){
  if(!started){started=true;filtersInit();renderCards();}
  if(savedScroll!==null){
   const y=savedScroll,link=savedLink;savedScroll=null;savedLink=null;
   requestAnimationFrame(()=>{if(location.hash!=="#directory"&&location.hash!=="")return;if(link?.isConnected)link.focus({preventScroll:true});window.scrollTo(0,y);});
  }
 }
}
window.addEventListener("hashchange",route);route();
})();

})();
