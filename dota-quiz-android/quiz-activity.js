const L=window.DOTA_LOCALE;
const {t}=L;
const BASE='/dota-quiz-android/', screen=document.body.dataset.activity, routeMode=document.body.dataset.mode;
const path=(part='')=>L.url(BASE+part);
document.querySelectorAll('[data-app]').forEach(a=>a.href=path(a.dataset.app));

const strings={"На главную":"Home","Главная":"Home","Задания":"Challenges","Настройки":"Settings","Ответы в викторине":"Quiz answers","Параметр действует во всех режимах.":"Applies to all game modes.","Итоги":"Results","Всего раундов":"Total rounds","Твой результат":"Your score","К режимам":"Back to modes","Режимы игры":"Game modes","Тренировка":"Practice","Викторина по Dota 2":"Dota 2 Quiz","Выбор режима":"Choose a mode","Тренировка знаний":"Test your knowledge","Выбери режим":"Choose a mode","До 15 раундов и 3 жизни.":"Up to 15 rounds and 3 lives.","Справочник":"Guide","Профиль":"Profile","Время на ответ":"Time per round","Без времени":"No timer","15 сек.":"15 sec.","20 сек.":"20 sec.","25 сек.":"25 sec.","30 сек.":"30 sec.","Стандартная викторина":"Standard Quiz","Герои, способности и предметы. Три варианта ответа.":"Heroes, abilities and items. Three choices per question.","Играть":"Play","Правда / ложь":"True / False","Оцени утверждение. Правда слева, ложь справа.":"Decide if the statement is true (left) or false (right).","Дерево талантов":"Talent Tree","Какой из двух талантов принадлежит этому герою?":"Which of these two talents belongs to this hero?","Ежедневные задания":"Daily Challenges","Прогресс обновляется в полночь по местному времени.":"Progress resets at midnight local time.","Сборка предметов":"Item Builds","Отметь нужные компоненты из 10 предметов.":"Pick the required components from 10 items.","Собери заклинание Инвокера из трёх сфер.":"Combine three orbs to create an Invoker spell.","В меню":"Back to menu","Профиль игрока":"Player Profile","Игрок":"Player","И":"P","Никнейм":"Nickname","Сохранить":"Save","Партий завершено":"Games completed","Правильных ответов":"Correct answers","Заданий сегодня":"Challenges today","Лучшие результаты":"Best Scores","Профиль и прогресс хранятся в этом браузере.":"Your profile and progress are stored in this browser.","Режимы":"Modes","Раунд":"Round","Время":"Time","Жизни":"Lives","3 из 3 жизней":"3 of 3 lives","Портрет загаданного героя":"Hero portrait","Герои Dota 2":"Dota 2 Heroes","Вопрос":"Question","Кто изображён на картинке?":"Who is shown in the picture?","Базовые значения: уровни 1 → 4":"Base values: levels 1 → 4","Выбери все прямые компоненты. Свитки-рецепты не учитываются.":"Pick all direct components. Recipe scrolls do not count.","Выбери три сферы. Порядок не важен.":"Choose three orbs. Order does not matter.","Выбранные сферы":"Selected orbs","Убрать последнюю":"Remove last orb","15 секунд на ответ":"15 seconds to answer","Проверить сборку":"Check build","Вызвать":"Invoke","Начать":"Start","Сыграть заново":"Play again","Неофициальная фан-викторина · изображения и данные: Valve":"Unofficial fan quiz · images and game data: Valve"};
if(L.isEnglish){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{
  acceptNode:node=>node.parentElement.closest('script,style')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT
 });
 while(walker.nextNode()){
  const node=walker.currentNode,v=node.nodeValue,localized=strings[v.trim()];
  if(localized)node.nodeValue=v.replace(v.trim(),localized);
 }
 for(const attr of ['aria-label','placeholder','alt']){
  for(const node of document.querySelectorAll('['+attr+']')){
   const localized=strings[node.getAttribute(attr)];if(localized)node.setAttribute(attr,localized);
  }
 }
 for(const el of document.querySelectorAll('[data-en]'))el.textContent=el.dataset.en;
 for(const el of document.querySelectorAll('[data-en-aria]'))el.setAttribute('aria-label',el.dataset.enAria);
 for(const el of document.querySelectorAll('[data-en-placeholder]'))el.placeholder=el.dataset.enPlaceholder;
 document.title='Dota 2 Quiz · Android';
}
if(screen!=='home'&&screen!=='daily')L.mount(document.getElementById('mastAside'));
const screenTitle=document.querySelector('.activity-title').textContent;
if(screen!=='home')document.title=screenTitle+' · Dota 2 Quiz';

const ROUND_LIMIT=15;
function shuffled(items){
 const copy=[...items];
 for(let j=copy.length-1;j>0;j--){
  const k=Math.floor(Math.random()*(j+1));
  [copy[j],copy[k]]=[copy[k],copy[j]];
 }
 return copy;
}
function makeParty(){return window.DOTA_STANDARD_QUIZ?.makeParty()??[];}
function makeTruthParty(){return window.DOTA_TRUE_FALSE?.makeParty()??[];}
 function makeTalentParty(){return window.DOTA_TALENT_ALL?.makeParty(L.isEnglish?'en':'ru',ROUND_LIMIT)??[];}
 // Direct components from Valve's item feed, checked 2026-12-04; recipe scrolls omitted.
const itemNamesRu={"bracer":"Bracer","circlet":"Circlet","gauntlets":"Gauntlets of Strength","wraith_band":"Wraith Band","slippers":"Slippers of Agility","null_talisman":"Null Talisman","mantle":"Mantle of Intelligence","phase_boots":"Phase Boots","boots":"Boots of Speed","chainmail":"Chainmail","blades_of_attack":"Blades of Attack","arcane_boots":"Arcane Boots","ring_of_basilius":"Ring of Basilius","wizard_hat":"Wizard Hat","tranquil_boots":"Tranquil Boots","wind_lace":"Wind Lace","ring_of_regen":"Ring of Regen","spirit_vessel":"Spirit Vessel","urn_of_shadows":"Urn of Shadows","diadem":"Diadem","force_staff":"Force Staff","staff_of_wizardry":"Staff of Wizardry","fluffy_hat":"Fluffy Hat","hurricane_pike":"Hurricane Pike","dragon_lance":"Dragon Lance","lotus_orb":"Lotus Orb","pers":"Perseverance","platemail":"Platemail","energy_booster":"Energy Booster","black_king_bar":"Black King Bar","mithril_hammer":"Mithril Hammer","ogre_axe":"Ogre Axe","manta":"Manta Style","yasha":"Yasha","sphere":"Linken's Sphere","ultimate_orb":"Ultimate Orb","sange":"Sange","belt_of_strength":"Belt of Strength","blade_of_alacrity":"Blade of Alacrity","boots_of_elves":"Band of Elvenskin","kaya":"Kaya","robe":"Robe of the Magi","cyclone":"Eul's Scepter of Divinity","void_stone":"Void Stone","ultimate_scepter":"Aghanim's Scepter","point_booster":"Point Booster","aether_lens":"Aether Lens","veil_of_discord":"Veil of Discord","voodoo_mask":"Voodoo Mask","blade_mail":"Blade Mail","broadsword":"Broadsword","splintmail":"Splintmail","maelstrom":"Maelstrom","gloves":"Gloves of Haste","mjollnir":"Mjollnir","hyperstone":"Hyperstone","radiance":"Radiance","relic":"Sacred Relic","talisman_of_evasion":"Talisman of Evasion","vladmir":"Vladmir's Offering","buckler":"Buckler","lifesteal":"Morbid Mask","assault":"Assault Cuirass","heart":"Heart of Tarrasque","reaver":"Reaver","ring_of_tarrasque":"Ring of Tarrasque","sheepstick":"Scythe of Vyse","mystic_staff":"Mystic Staff","tiara_of_selemene":"Tiara of Selemene","orchid":"Orchid Malevolence","oblivion_staff":"Oblivion Staff","claymore":"Claymore"};
const itemNames=L.isEnglish?{...itemNamesRu,...window.DOTA_ITEMS_EN?.names}:itemNamesRu;
const itemRecipes=[["bracer",["circlet","gauntlets"]],["wraith_band",["circlet","slippers"]],["null_talisman",["circlet","mantle"]],["phase_boots",["boots","chainmail","blades_of_attack"]],["arcane_boots",["boots","ring_of_basilius","wizard_hat"]],["tranquil_boots",["boots","wind_lace","ring_of_regen"]],["spirit_vessel",["urn_of_shadows","diadem"]],["force_staff",["staff_of_wizardry","fluffy_hat"]],["hurricane_pike",["force_staff","dragon_lance"]],["lotus_orb",["pers","platemail","energy_booster"]],["black_king_bar",["mithril_hammer","ogre_axe"]],["manta",["yasha","diadem"]],["sphere",["pers","ultimate_orb"]],["sange",["ogre_axe","belt_of_strength"]],["yasha",["blade_of_alacrity","boots_of_elves"]],["kaya",["staff_of_wizardry","robe"]],["cyclone",["staff_of_wizardry","void_stone","wind_lace"]],["ultimate_scepter",["point_booster","staff_of_wizardry","ogre_axe","blade_of_alacrity"]],["dragon_lance",["blade_of_alacrity","belt_of_strength"]],["aether_lens",["energy_booster","void_stone"]],["veil_of_discord",["voodoo_mask","robe","fluffy_hat"]],["blade_mail",["broadsword","splintmail"]],["maelstrom",["mithril_hammer","gloves"]],["mjollnir",["maelstrom","hyperstone"]],["radiance",["relic","talisman_of_evasion"]],["vladmir",["buckler","ring_of_basilius","lifesteal","blades_of_attack"]],["assault",["buckler","hyperstone","platemail"]],["heart",["reaver","ring_of_tarrasque"]],["sheepstick",["mystic_staff","tiara_of_selemene"]],["orchid",["oblivion_staff","claymore"]]];
const componentPool=[...new Set(itemRecipes.flatMap(([,parts])=>parts))];
const itemAnswerCount=10;
function makeBuildParty(){
 return shuffled(itemRecipes).slice(0,ROUND_LIMIT).map(([image,parts])=>{
  const decoys=shuffled(componentPool.filter(x=>x!==image&&!parts.includes(x)&&itemNames[x]!==itemNames[image]&&!parts.some(y=>itemNames[y]===itemNames[x])));
  const options=[...parts];
  for(const decoy of decoys){
   if(options.length===itemAnswerCount)break;
   if(!options.some(x=>itemNames[x]===itemNames[decoy]))options.push(decoy);
  }
  return {image,parts,options:shuffled(options),kind:'item',label:t("Целевой предмет","Target item"),prompt:itemNames[image]};
 });
}
const orbNames={Q:'Quas',W:'Wex',E:'Exort'};
// Each unique three-orb recipe for Invoker; press order is irrelevant.
const invokeSpells=[
 ['cold_snap','Cold Snap','QQQ'],['ghost_walk','Ghost Walk','QQW'],
 ['ice_wall','Ice Wall','QQE'],['tornado','Tornado','QWW'],
 ['deafening_blast','Deafening Blast','QWE'],['forge_spirit','Forge Spirit','QEE'],
 ['emp','E.M.P.','WWW'],['alacrity','Alacrity','WWE'],
 ['chaos_meteor','Chaos Meteor','WEE'],['sun_strike','Sun Strike','EEE']
];
function makeInvokeParty(){
 return shuffled(invokeSpells).map(([id,prompt,orbs])=>({image:'invoker_'+id,prompt,orbs,options:Object.keys(orbNames),kind:'ability',label:t("Заклинание Инвокера","Invoker spell")}));
}
const modeRoundLimit=key=>key==='invoke'?invokeSpells.length:ROUND_LIMIT;
const modeNames={standard:t("Стандартная викторина","Standard Quiz"),truth:t("Правда / ложь","True / False"),talent:t("Дерево талантов","Talent Tree"),build:t("Сборка предметов","Item Builds"),invoke:'Invoke'};
const modeDecks={standard:makeParty,truth:makeTruthParty,talent:makeTalentParty,build:makeBuildParty,invoke:makeInvokeParty};
let mode='standard', questions=[], chosenItems=new Set(), chosenOrbs=[];

const asset='https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/';
const itemImage=id=>asset+'items/'+id+'.png';
const imageFor=q=>q.kind==='item'?itemImage(q.image):asset+(q.kind==='ability'?'abilities/':'heroes/')+q.image+'.png';
const innateIcon=asset+'icons/innate_icon.png';
const innateIds=new Set(Object.values(window.DOTA_QUIZ_EXTRA?.innates||{}).flat().map(x=>x[0]));
function preload(){for(const q of questions.slice(1))if(q.kind!=='symbol')new Image().src=imageFor(q)}
const $=id=>document.getElementById(id);
let sec=15;
const clock=$('clock'), portrait=$('portrait'), advance=$('advance'), answers=$('answers');
let i=0, lives=3, points=0, state='menu', timer, deadline, timed=true;
function stats(){
 $('round').textContent=String(i+1).padStart(2,'0')+' / '+String(questions.length).padStart(2,'0');
 $('hearts').textContent='♥'.repeat(lives)+'♡'.repeat(3-lives);
 $('hearts').setAttribute('aria-label',lives+t(" из 3 жизней"," of 3 lives"));
}
function displayTime(ms){
 const n=Math.ceil(ms/1000);
 clock.textContent='00:'+String(n).padStart(2,'0');
 clock.classList.toggle('warn',n<=5);
 $('fill').style.transform='scaleX('+ms/(sec*1000)+')';
}
function fallback(on){
 const q=questions[i];
 if(!q||state==='menu')return;
 const symbol=q.kind==='symbol';
 portrait.hidden=on||symbol;
 $('questionSymbol').hidden=!symbol;
 $('questionSymbol').textContent=symbol?q.image:'';
 $('questionSymbol').classList.toggle('spheres',!!q.orbsVisual);
 if(q.orbsVisual){
  for(const key of q.orbsVisual){
   const gem=document.createElement('span');gem.className='orb-gem orb-'+key;
   const icon=document.createElement('img');icon.className='quiz-orb-icon';icon.alt=orbNames[key];
   icon.onerror=()=>{icon.hidden=true;};
   icon.src=asset+'abilities/invoker_'+orbNames[key].toLowerCase()+'.png';
   gem.append(icon);$('questionSymbol').append(gem);
  }
 }
 $('fallback').hidden=!on||symbol;
 $('question').textContent=on?(q.clue||q.prompt):q.prompt;
 $('fallback').textContent=on?t("Изображение недоступно. Можно ответить по тексту.","Image unavailable. You can answer using the text clue."):'';
}
function show(){
 clearInterval(timer); state='idle'; stats();
 $('timerTrack').hidden=!timed;
 if(timed){clock.removeAttribute('aria-label');displayTime(sec*1000)}
 else{clock.textContent='∞';clock.setAttribute('aria-label',t("Без ограничения по времени","No time limit"));clock.classList.toggle('warn',false)}

 $('notice').textContent=timed?sec+t(" сек. на ответ"," sec. to answer"):t("Без ограничения по времени","No time limit"); advance.hidden=false; advance.textContent=t("Начать","Start");
 const q=questions[i];
 const talent=mode==='talent', build=mode==='build', invoke=mode==='invoke';
 chosenItems=new Set();chosenOrbs=[];
 $('invokeControls').hidden=!invoke;
 $('castInvoke').hidden=true;$('castInvoke').disabled=true;
 $('orbSlots').classList.remove('correct','wrong');
 answers.classList.toggle('orb-grid',invoke);
 if(invoke)renderOrbs();
 $('play').classList.toggle('build-play',build);
 $('buildHint').hidden=!build;
 $('checkBuild').hidden=true;$('checkBuild').disabled=true;
 answers.classList.toggle('item-grid',build);
 $('promptType').textContent=mode==='truth'?t("Утверждение","Statement"):talent?t("Дерево талантов","Talent Tree"):build?t("Из чего собирается?","What builds this item?"):invoke?t("Какие сферы вызывают?","Which orbs invoke this spell?"):t("Вопрос","Question");
 $('talentLevel').hidden=!talent;
 if(talent)$('talentLevelText').textContent=t("Уровень ","Level ")+q.level;
 answers.classList.toggle('branches',talent);
 answers.classList.toggle('binary',mode==='truth');
 $('levelSeriesHint').hidden=!q.levelSeries;
 answers.classList.toggle('level-series',!!q.levelSeries);
 $('art').classList.toggle('ability',q.kind==='ability');
 $('chapter').textContent=q.label;
 portrait.alt=q.kind==='ability'?t("Иконка способности","Ability icon"):q.kind==='item'?t("Иконка предмета","Item icon"):t("Портрет героя","Hero portrait");
 fallback(false);
 if(q.kind==='symbol')portrait.removeAttribute('src');else portrait.src=imageFor(q);
 answers.replaceChildren(...q.options.map((name,k)=>{
  const button=document.createElement('button'), letter=document.createElement('span');
  button.type='button';button.className='option';button.disabled=true;
  if(invoke){
   const gem=document.createElement('span');gem.className='orb-gem orb-'+name;gem.textContent=name;gem.setAttribute('aria-hidden','true');
   button.className='option orb-option';button.append(gem,orbNames[name]);button.onclick=()=>addOrb(name);return button;
  }
  if(build){
   const icon=document.createElement('img');icon.src=itemImage(name);icon.alt='';
   const caption=document.createElement('span');caption.textContent=itemNames[name];
   button.className='option item-choice';button.setAttribute('aria-pressed','false');
   button.append(icon,caption);button.onclick=()=>{
    if(state!=='active')return;
    if(chosenItems.has(name))chosenItems.delete(name);else chosenItems.add(name);
    button.setAttribute('aria-pressed',String(chosenItems.has(name)));
    $('checkBuild').disabled=!chosenItems.size;
    $('notice').textContent=t("Выбрано: ","Selected: ")+chosenItems.size;
   };
   return button;
  }
  letter.className='letter';letter.textContent=mode==='truth'?(k===0?'✓':'×'):String.fromCharCode(65+k);
  letter.setAttribute('aria-hidden','true');
  button.append(letter);
  if(q.optionItems?.[name]){
   const icon=document.createElement('img');icon.src=itemImage(q.optionItems[name]);icon.alt='';icon.className='price-option-icon';
   icon.onerror=()=>icon.remove();button.append(icon);
  }
  button.append(name);button.onclick=()=>resolve(k);return button;
 }));
}
portrait?.addEventListener('error',()=>{
 const q=questions[i];
 if(!q||q.kind==='symbol'||state==='menu')return;
 if(q.kind==='ability'&&(q.innate||innateIds.has(q.image))&&portrait.src!==innateIcon){
  portrait.src=innateIcon;return;
 }
 fallback(true);
});
portrait?.addEventListener('load',()=>fallback(false));
function renderOrbs(){
 $('orbSlots').replaceChildren(...Array.from({length:3},(_,n)=>{
  const key=chosenOrbs[n],slot=document.createElement('span');
  slot.className=key?'orb-slot filled orb-'+key:'orb-slot';slot.textContent=key||'·';
  slot.setAttribute('aria-label',key?orbNames[key]:t("Пусто","Empty"));return slot;
 }));
 const full=chosenOrbs.length===3;
 $('castInvoke').disabled=!full;$('undoOrb').disabled=!chosenOrbs.length;
 if(state==='active'){
  for(const button of answers.children)button.disabled=full;
  $('notice').textContent=t("Сфер выбрано: ","Orbs selected: ")+chosenOrbs.length+' / 3';
 }
}
function addOrb(key){
 if(mode!=='invoke'||state!=='active'||chosenOrbs.length>=3)return;
 chosenOrbs.push(key);renderOrbs();
 if(chosenOrbs.length===3)$('castInvoke').focus({preventScroll:true});
}
function start(){
 state='active';deadline=timed?Date.now()+sec*1000:0;
 $('notice').textContent=mode==='build'?t("Выбрано: 0","Selected: 0"):mode==='invoke'?t("Сфер выбрано: 0 / 3","Orbs selected: 0 / 3"):t("Выбери один вариант","Choose one answer");advance.hidden=true;
 $('checkBuild').hidden=mode!=='build';
 $('castInvoke').hidden=mode!=='invoke';
 for(const b of answers.children)b.disabled=false;
 answers.firstElementChild.focus({preventScroll:true});
 if(!timed)return;
 timer=setInterval(()=>{
  const left=Math.max(0,deadline-Date.now());displayTime(left);
  if(!left)resolve(-1);
 },80);
}
const PROFILE_KEY='happyGoat.dotaQuizAndroid.profile.v1';
function localDay(){
 const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function selectedDailyMode(day){
 return ['standard','truth','talent'][Math.floor(Date.parse(day+'T00:00:00Z')/86400000)%3];
}
function newDay(date){return {date,finished:0,correct:0,modeCorrect:0}}
const freshPlayer=()=>({name:"",avatar:'pudge',played:0,correct:0,best:{standard:0,truth:0,talent:0,build:0,invoke:0},daily:newDay(localDay())});
function readPlayer(){
 const base=freshPlayer();
 try{
  const a=JSON.parse(localStorage.getItem(PROFILE_KEY)||'null');
  if(!a||typeof a!=='object')return base;
  const count=x=>Number.isSafeInteger(x)&&x>=0?x:0;
  base.name=typeof a.name==='string'?a.name.trim().slice(0,24):base.name;
  if((base.name==='Игрок'||base.name==='Player')&&!a.customName)base.name='';
  base.customName=Boolean(a.customName);
  if(typeof a.avatar==='string'&&/^[a-z0-9_]{1,48}$/.test(a.avatar))base.avatar=a.avatar;
  base.played=count(a.played);base.correct=count(a.correct);
  for(const key of Object.keys(base.best))base.best[key]=Math.min(modeRoundLimit(key),count(a.best?.[key]));
  if(a.daily?.date===base.daily.date){
   for(const key of ['finished','correct','modeCorrect'])base.daily[key]=count(a.daily[key]);
  }
 }catch{}
 return base;
}
let player=readPlayer();
function checkDay(){
 const today=localDay();
 if(player.daily.date!==today)player.daily=newDay(today);
}
function savePlayer(){
 try{localStorage.setItem(PROFILE_KEY,JSON.stringify(player));return true}catch{return false}
}
function recordAnswer(right,finished){
 player=readPlayer();checkDay();
 if(right){
  player.correct++;player.daily.correct++;
  if(mode===selectedDailyMode(player.daily.date))player.daily.modeCorrect++;
 }
 if(finished){
  player.played++;player.daily.finished++;
  player.best[mode]=Math.max(player.best[mode],points);
 }
 if(savePlayer())window.DOTA_TOKENS?.claimDaily(player.daily);
}
function element(tag,value,cls){
 const node=document.createElement(tag); if(value!==undefined)node.textContent=value;if(cls)node.className=cls;return node;
}
function dailyTasks(){
 checkDay();
 const d=player.daily;
 const modeTask={standard:t("Дай 3 правильных ответа в стандартной викторине","Get 3 answers right in Standard Quiz"),truth:t("Дай 3 правильных ответа в «Правда / ложь»","Get 3 answers right in True / False"),talent:t("Дай 3 правильных ответа в «Дереве талантов»","Get 3 answers right in Talent Tree")};
 return [[t("Заверши одну партию","Finish one game"),d.finished,1],[t("Дай 8 правильных ответов в любых режимах","Get 8 answers right in any mode"),d.correct,8],[modeTask[selectedDailyMode(d.date)],d.modeCorrect,3]];
}
function renderDaily(){
 const tasks=dailyTasks();
 window.DOTA_TOKENS?.refresh(player.daily.date);
 window.DOTA_TOKENS?.claimDaily(player.daily).then(()=>window.DOTA_TOKENS.refresh(player.daily.date));
 const done=tasks.filter(([,value,target])=>value>=target).length;
 for(const id of ['dailySummary','profileDaily','dailyBadge'])if($(id))$(id).textContent=done+' / '+tasks.length;
 $('dailyList')?.replaceChildren(...tasks.map(([label,value,target])=>{
  const li=element('li',undefined,'quest'+(value>=target?' done':''));
  const progress=element('progress');progress.max=target;progress.value=Math.min(value,target);progress.setAttribute('aria-label',label);
  li.append(element('strong',label),element('span',value>=target?t("✓ Готово","✓ Complete"):value+' / '+target,'quest-count'),progress);return li;
 }));
}
function paintProfile(){
 paintAvatar($('profileAvatar'),player.avatar,player.name);
 $('profileTitle').textContent=player.name||t('Игрок','Player');
 $('playedTotal').textContent=player.played;
 $('correctTotal').textContent=player.correct;
 $('bestScores').replaceChildren(...Object.entries(modeNames).map(([key,title])=>{
  const row=element('div');row.append(element('dt',title),element('dd',player.best[key]+' / '+modeRoundLimit(key)));return row;
 }));
}

function resolve(k){
 if(state!=='active')return;
 if(timed&&Date.now()>=deadline){k=-1;displayTime(0)}
 state='answered';clearInterval(timer);
 const q=questions[i], build=mode==='build', invoke=mode==='invoke', good=q.options.indexOf(q.answer);
 const right=k>=0&&(invoke?[...chosenOrbs].sort().join('')===[...q.orbs].sort().join(''):build?chosenItems.size===q.parts.length&&q.parts.every(x=>chosenItems.has(x)):k===good);
 if(right)points++;else lives--;
 recordAnswer(right,!lives||i===questions.length-1);
 stats();
 for(const [j,b] of [...answers.children].entries()){
  b.disabled=true;
  if(invoke)continue;
  if(build?q.parts.includes(q.options[j]):j===good)b.classList.add('correct');
  else if(build?chosenItems.has(q.options[j]):j===k)b.classList.add('wrong');
 }
 const verdict=right?t("Верно!","Correct!"):(k<0?t("Время вышло.","Time is up."):t("Неверно.","Incorrect."));
 $('checkBuild').hidden=true;$('castInvoke').hidden=true;$('undoOrb').disabled=true;
 if(invoke)$('orbSlots').classList.add(right?'correct':'wrong');
 $('notice').textContent=verdict+(invoke?t(" Комбинация: "," Combination: ")+[...q.orbs].map(x=>orbNames[x]).join(' · ')+'.':build?t(" Компоненты: "," Components: ")+q.parts.map(x=>itemNames[x]).join(', ')+'.':q.explanation?' '+q.explanation:(right?'':t(" Ответ: "," Answer: ")+q.answer));
 advance.textContent=!lives||i===questions.length-1?t("Результат","Results"):t("Дальше","Next");advance.hidden=false;
 advance.focus({preventScroll:true});
}
const testAd=$('testAd');
const testAdInterval=3*60*1000;
const testAdKey='dotaQuizAndroid.testAdLastShown.v1';
let testAdLast=0;
if($('testAdLabel'))$('testAdLabel').textContent=t("Тестовая реклама","Test ad");
if($('testAdTitle'))$('testAdTitle').textContent=t("Пауза между партиями","Between matches");
if($('testAdCopy'))$('testAdCopy').textContent=t("Это макет. Рекламная сеть не подключена.","This is a mock ad. No ad network is connected.");
if($('testAdClose'))$('testAdClose').textContent=t("Закрыть рекламу","Close ad");
testAd?.addEventListener('close',()=>{if(state==='finished')$('resultTitle').focus({preventScroll:true});});
function maybeShowTestAd(){
 if(typeof testAd.showModal!=='function'||testAd.open)return;
 const now=Date.now();
 try{
  const saved=Number(localStorage.getItem(testAdKey));
  if(Number.isFinite(saved)&&saved<=now)testAdLast=Math.max(testAdLast,saved);
 }catch{}
 if(testAdLast&&now-testAdLast<testAdInterval)return;
 try{testAd.showModal();}catch{return;}
 testAdLast=now;
 try{localStorage.setItem(testAdKey,String(now));}catch{}
}
advance?.addEventListener('click',()=>{
 if(state==='idle'){start();return}
 if(state!=='answered')return;
 if(lives&&i<questions.length-1){i++;show();start();window.scrollTo(0,0);$('question').focus({preventScroll:true});return}
 state='finished';advance.disabled=true;
 const id=Date.now().toString(36);
 try{sessionStorage.setItem('dotaQuizAndroid.result.v2',JSON.stringify({id,mode,points,total:questions.length,lives}));}catch{}
 const params=new URLSearchParams({id,mode,points,total:questions.length,lives});
 location.replace(path('result/?'+params));

});
function begin(selected){
 const next=modeDecks[selected]();
 $('standardStatus').hidden=true;
 if(!next.length){
  $('standardStatus').textContent=t("Не удалось загрузить вопросы. Обнови страницу и попробуй снова.","Could not load the questions. Refresh and try again.");
  $('standardStatus').hidden=false;
  return;
 }
 mode=selected;i=0;lives=3;points=0;sec=chosenTime;timed=sec>0;
 questions=next;

 window.scrollTo(0,0);show();preload();start();
}
$('undoOrb')?.addEventListener('click',()=>{
 if(mode!=='invoke'||state!=='active'||!chosenOrbs.length)return;
 chosenOrbs.pop();renderOrbs();answers.firstElementChild.focus({preventScroll:true});
});
$('castInvoke')?.addEventListener('click',()=>{if(mode==='invoke'&&chosenOrbs.length===3)resolve(0)});
$('checkBuild')?.addEventListener('click',()=>{if(mode==='build'&&chosenItems.size)resolve(0)});
const avatarImage=hero=>asset+'heroes/'+hero+'.png';
function paintAvatar(node,hero,name){
 const img=element('img');img.alt='';img.src=avatarImage(hero);
 const letter=element('span',Array.from(name||t('Игрок','Player'))[0].toLocaleUpperCase(L.lang));
 letter.hidden=true;
 img.addEventListener('error',()=>{img.hidden=true;letter.hidden=false;});
 node.replaceChildren(img,letter);
}
function setupPersonalization(){
 const heroes=window.DOTA_AVATAR_HEROES||[];
 const lookup=new Map(heroes);
 const form=$('nameForm'),grid=$('avatarGrid'),search=$('avatarSearch'), input=$('playerName');
 let selected=lookup.has(player.avatar)?player.avatar:'pudge';
 input.value=player.name;
 function preview(){
  $('avatarHeroName').textContent=lookup.get(selected)||'Pudge';
  paintAvatar($('avatarPreview'),selected,input.value);
 }
 function pressed(){
  for(const button of grid.children)button.setAttribute('aria-pressed',String(button.dataset.hero===selected));
 }
 function render(){
  const q=search.value.trim().toLowerCase();
  const matches=heroes.filter(([id,name])=>!q||name.toLowerCase().includes(q)||id.replaceAll('_',' ').includes(q));
  grid.replaceChildren(...matches.map(([id,name])=>{
   const button=element('button',undefined,'avatar-choice');button.type='button';button.dataset.hero=id;
   const img=element('img');img.src=avatarImage(id);img.loading='lazy';img.alt='';
   img.addEventListener('error',()=>img.classList.add('avatar-art-missing'));
   button.append(img,element('span',name));return button;
  }));
  $('avatarEmpty').hidden=matches.length>0;
  pressed();
 }
 grid.addEventListener('click',ev=>{
  const button=ev.target.closest('button[data-hero]');
  if(!button)return;
  selected=button.dataset.hero;pressed();preview();$('nameStatus').textContent='';
 });
 search.addEventListener('input',render);
 input.addEventListener('input',()=>{$('nameStatus').textContent='';});
 form.addEventListener('submit',event=>{
  event.preventDefault();
  player=readPlayer();
  player.name=input.value.replace(/\s+/gu,' ').trim().slice(0,24);
  player.customName=Boolean(player.name);
  player.avatar=selected;
  input.value=player.name;
  preview();
  $('nameStatus').textContent=savePlayer()?t("Никнейм и аватар сохранены.","Nickname and avatar saved."):t("Не удалось сохранить изменения.","Could not save your changes.");
 });
 render();preview();
}
function setupCalculator(){
 const choices=$('calculatorChoices'), slots=$('calculatorSlots'), output=$('calculatorResult'), reset=$('calculatorReset');
 const selected=[];
 const keyName={Q:'quas',W:'wex',E:'exort'};
 for(const [key,name] of Object.entries(orbNames)){
  const b=element('button',undefined,'calc-orb orb-'+key);b.type='button';b.dataset.orb=key;
  const picture=element('img');picture.alt='';picture.src=asset+'abilities/invoker_'+keyName[key]+'.png';
  picture.addEventListener('error',()=>{picture.hidden=true;});
  b.append(picture,element('span',name));choices.append(b);
  b.addEventListener('click',()=>{if(selected.length<3){selected.push(key);render();}});
 }
 reset.addEventListener('click',()=>{selected.length=0;render();choices.firstElementChild.focus({preventScroll:true});});
 function render(){
  const count=selected.length;
  for(const b of choices.children)b.disabled=count===3;
  reset.disabled=count===0;
  slots.replaceChildren(...Array.from({length:3},(_,n)=>{
   const key=selected[n];return element('span',key||'○',key?'orb-'+key:'');
  }));
  if(count<3){
   output.textContent=t("Выбрано сфер: ","Orbs selected: ")+count+' / 3';return;
  }
  const normalized=a=>Array.from(a).sort().join('');
  const [id,name]=invokeSpells.find(([, ,combo])=>normalized(combo)===normalized(selected));
  const img=element('img');img.alt='';img.src=asset+'abilities/invoker_'+id+'.png';
  img.addEventListener('error',()=>{img.hidden=true;});
  output.replaceChildren(img,element('strong',name));
 }
 render();
}
const TIMER_KEY='happyGoat.dotaQuizAndroid.timer.v1';
const timeButtons=[...document.querySelectorAll('input[name="roundTime"]')];
const timeValues=[15,20,25,30,0];
let chosenTime=15;
try{
 const saved=localStorage.getItem(TIMER_KEY);
 if(saved==='off')chosenTime=0;
 else if(saved!==null&&saved!==''&&timeValues.includes(Number(saved)))chosenTime=Number(saved);
}catch{}
for(const button of timeButtons){
 button.checked=Number(button.value)===chosenTime;
 button.addEventListener('change',()=>{
  if(!button.checked)return;
  chosenTime=Number(button.value);
  try{localStorage.setItem(TIMER_KEY,String(chosenTime))}catch{}
 });
}
function paintResult(){
 const qs=new URLSearchParams(location.search);
 const key=qs.get('mode'), total=Number(qs.get('total')), score=Number(qs.get('points')), left=Number(qs.get('lives'));
 if(!Object.hasOwn(modeNames,key)||total!==modeRoundLimit(key)||qs.get('points')===null||qs.get('lives')===null||!Number.isInteger(score)||score<0||score>total||!Number.isInteger(left)||left<0||left>3){
  location.replace(path());return;
 }
 document.body.dataset.outcome=left?'complete':'ended';
 $('resultTitle').textContent=left?t("Викторина пройдена","Quiz complete"):t("Жизни закончились","Out of lives");
 const missed=left?total-score:3;
 $('resultSubtitle').textContent=t("Раундов сыграно: ","Rounds played: ")+(score+missed)+' / '+total;
 $('score').textContent=score+' / '+total;
 $('misses').textContent=missed;
 $('resultBest').textContent=player.best[key]+' / '+total;
 $('resultRing').style.setProperty('--score-angle',String(score/total*360)+'deg');
 $('resultMode').textContent=modeNames[key];
 $('restart').href=path('play/'+key+'/');
 $('restart').addEventListener('click',ev=>{
  if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
  ev.preventDefault();location.replace(ev.currentTarget.href);
 });
 $('resultTitle').focus({preventScroll:true});
 try{
  const fresh=JSON.parse(sessionStorage.getItem('dotaQuizAndroid.result.v2')||'null');
  if(fresh&&fresh.id===qs.get('id')&&fresh.mode===key){
   sessionStorage.removeItem('dotaQuizAndroid.result.v2');maybeShowTestAd();
  }
 }catch{}
}
function refreshSaved(){
 if(screen==='profile'){
  player=readPlayer();paintProfile();
 }else if(screen==='home'||screen==='daily'){
  player=readPlayer();renderDaily();
 }else if(screen==='settings'){
  try{const saved=localStorage.getItem(TIMER_KEY);
   chosenTime=saved==='off'?0:saved!==null&&timeValues.includes(Number(saved))?Number(saved):15;}catch{}
  for(const button of timeButtons)button.checked=Number(button.value)===chosenTime;
 }
}
if(screen==='home'||screen==='daily')addEventListener('storage',ev=>{
 if(ev.key===PROFILE_KEY||ev.key===null)refreshSaved();
});
addEventListener('pageshow',ev=>{
 if(screen==='game'&&ev.persisted){location.reload();return;}
 if(ev.persisted)refreshSaved();
});
if(screen==='game'){
 addEventListener('pagehide',()=>clearInterval(timer));
 begin(routeMode);
}else if(screen==='result'){
 state='finished';paintResult();
}else if(screen==='personalization')setupPersonalization();
else if(screen==='calculator')setupCalculator();
else refreshSaved();

