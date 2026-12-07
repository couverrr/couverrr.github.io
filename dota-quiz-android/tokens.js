/* Local prototype wallet. It has no network calls or real advertising SDK. */
(() => {
 const key='happyGoat.dotaQuizAndroid.tokens.v1';
 const dailyAmount=10, adAmount=2, adWait=180000, watchTime=5000;
 const t=window.DOTA_LOCALE.t;
 function read(){
  let stored;
  try {stored=JSON.parse(localStorage.getItem(key)||'null');} catch{}
  const count=v=>Number.isSafeInteger(v)&&v>=0?v:0;
  return {balance:count(stored?.balance),day:/^\d{4}-\d{2}-\d{2}$/.test(stored?.day)?stored.day:'',adAt:count(stored?.adAt)};
 }
 function commit(change){
  const apply=()=>{
   try{
    const wallet=read();
    if(!change(wallet))return 'already';
    localStorage.setItem(key,JSON.stringify(wallet));
    return 'saved';
   }catch{return 'unavailable';}
  };
  if(navigator.locks?.request)return navigator.locks.request(key,apply).catch(()=>apply());
  return Promise.resolve(apply());
 }
 function claimDaily(daily){
  if(!daily||daily.finished<1||daily.correct<8||daily.modeCorrect<3||daily.date<=read().day)return Promise.resolve();
  return commit(w=>{
   if(daily.date<=w.day)return false;
   w.day=daily.date;w.balance+=dailyAmount;return true;
  });
 }
 function remaining(w){return w.adAt?Math.max(0,adWait-Math.max(0,Date.now()-w.adAt)):0;}
 function claimAd(){
  return commit(w=>{
   if(remaining(w)>0)return false;
   w.adAt=Date.now();w.balance+=adAmount;return true;
  });
 }
 function node(tag,cls,label){
  const el=document.createElement(tag);if(cls)el.className=cls;if(label!==undefined)el.textContent=label;return el;
 }
 const mast=document.getElementById('mastAside');
 let refresh=()=>{};
 if(mast&&['home','daily'].includes(document.body.dataset.activity)){
  function coin(){
   const img=node('img','token-coin');img.src='/dota-quiz-android/icons/token.svg';img.alt='';img.width=24;img.height=24;return img;
  }
  const format=new Intl.NumberFormat(window.DOTA_LOCALE.lang);
  const pill=node('button','token-pill');pill.id='tokenBalance';pill.type='button';
  pill.setAttribute('aria-haspopup','dialog');pill.setAttribute('aria-controls','tokenWallet');
  const smallBalance=node('span');pill.append(coin(),smallBalance);mast.replaceChildren(pill);
  const dailyNote=node('p','token-daily-note');dailyNote.id='tokenDailyNote';dailyNote.setAttribute('role','status');
  document.getElementById('dailyList')?.after(dailyNote);
  const dialog=node('dialog','token-dialog');dialog.id='tokenWallet';
  dialog.setAttribute('aria-labelledby','tokenTitle');
  const box=node('div','token-box');
  const head=node('header','token-head');
  const title=node('h2','',t('Жетоны','Tokens'));title.id='tokenTitle';
  const close=node('button','token-close','×');close.type='button';
  close.setAttribute('aria-label',t('Закрыть','Close'));close.autofocus=true;
  head.append(title,close);
  const total=node('div','token-total'), bigBalance=node('strong');total.append(coin(),bigBalance);
  const hint=node('p','token-hint',t('За все три ежедневных задания начисляется +10 жетонов один раз в день.','Complete all three daily challenges to earn +10 tokens once a day.'));
  const explanation=node('p','token-hint',t('Тестовая реклама: +2 жетона за полный просмотр, не чаще одного раза в 3 минуты.','Test ad: +2 tokens for watching to the end, at most once every 3 minutes.'));
  const ad=node('div','token-demo');ad.hidden=true;
  ad.append(node('b','',t('Тестовая реклама','Test ad')),node('p','',t('Это макет. Рекламная сеть не подключена.','This is a mock ad. No ad network is connected.')));
  const progress=node('progress');progress.max=watchTime;progress.value=0;
  progress.setAttribute('aria-label',t('Просмотр','Playback progress'));ad.append(progress);
  const status=node('p','token-status');status.setAttribute('role','status');
  const action=node('button','token-action');action.type='button';
  box.append(head,total,hint,explanation,ad,status,action);dialog.append(box);document.body.append(dialog);

  let dailyDate='', phase='wallet', started=0, interval=0;
  function paint(){
   const wallet=read(), amount=format.format(wallet.balance);
   smallBalance.textContent=amount;bigBalance.textContent=amount;
   pill.setAttribute('aria-label',t('Жетоны: ','Tokens: ')+amount);
   const received=Boolean(dailyDate&&wallet.day===dailyDate);
   dailyNote.textContent=received?t('✓ Награда за день: +10 жетонов получено','✓ Daily reward: +10 tokens earned'):t('+10 жетонов за все три задания','+10 tokens for completing all three challenges');
   dailyNote.classList.toggle('earned',received);
   if(!dialog.open)return;
   if(phase==='view'){
    const elapsed=performance.now()-started;progress.value=Math.min(watchTime,elapsed);
    action.disabled=elapsed<watchTime;
    action.textContent=action.disabled?t('Осталось ','Time left: ')+Math.ceil((watchTime-elapsed)/1000)+t(' сек.',' sec.') : t('Получить +2 жетона','Collect +2 tokens');
    return;
   }
   if(phase==='saving'){action.disabled=true;return;}
   if(phase==='done'||phase==='error'){action.textContent=t('Готово','Done');action.disabled=false;return;}
   const wait=Math.ceil(remaining(wallet)/1000);
   action.disabled=wait>0;
   if(wait){
    const time=Math.floor(wait/60)+':'+String(wait%60).padStart(2,'0');
    action.textContent=t('Следующий просмотр через ','Watch again in ')+time;
   }else action.textContent=t('Смотреть рекламу · +2','Watch ad · +2');
  }
  refresh=date=>{if(date)dailyDate=date;paint();};
  addEventListener('storage',ev=>{if(ev.key===key||ev.key===null)paint();});
  pill.addEventListener('click',()=>{
   if(dialog.open)return;
   phase='wallet';ad.hidden=true;status.textContent='';
   dialog.showModal();paint();
   clearInterval(interval);interval=setInterval(paint,220);
  });
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{clearInterval(interval);pill.focus({preventScroll:true});});
  addEventListener('pagehide',()=>{if(dialog.open)dialog.close();clearInterval(interval);});
  action.addEventListener('click',async()=>{
   if(!dialog.open||action.disabled)return;
   if(phase==='done'||phase==='error'){dialog.close();return;}
   if(phase==='wallet'){
    if(remaining(read())>0){paint();return;}
    phase='view';started=performance.now();ad.hidden=false;progress.value=0;paint();return;
   }
   if(phase!=='view'||performance.now()-started<watchTime)return;
   phase='saving';paint();
   const result=await claimAd();
   if(!dialog.open||phase!=='saving'){paint();return;}
   phase=result==='saved'?'done':'error';ad.hidden=true;
   status.textContent=result==='saved'?t('+2 жетона начислено','+2 tokens earned'):
    result==='already'?t('Награда за недавний просмотр уже получена.','A recent ad reward has already been collected.'):
    t('Не удалось сохранить жетоны в этом браузере.','Could not save your tokens in this browser.');
   paint();
  });
  paint();
 }
 window.DOTA_TOKENS={claimDaily,refresh};
})();
