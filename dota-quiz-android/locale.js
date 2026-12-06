/* Shared language preference for the Happy Goat site and the Dota guide. */
(() => {
 'use strict';
 const key='happyGoat.dotaQuizAndroid.language.v1';
 const page=new URL(location.href);
 const valid=value=>value==='ru'||value==='en';
 const requested=page.searchParams.get('lang');
 let saved=null;
 try { saved=localStorage.getItem(key); } catch {}
 const lang=valid(requested)?requested:valid(saved)?saved:'ru';
 try { if(valid(requested))localStorage.setItem(key,lang); } catch {}
 document.documentElement.lang=lang;
 const isEnglish=lang==='en';
 const t=(ru,en)=>isEnglish?en:ru;
 function url(href,language=lang){
  const next=new URL(href,location.href);
  if(next.origin!==page.origin)return href;
  if(href.startsWith('#'))return href;
  next.searchParams.set('lang',language);
  return next.pathname+next.search+next.hash;
 }
 function mount(parent){
  if(!parent||parent.querySelector(':scope > .hg-language'))return null;
  if(!document.getElementById('hg-language-css')){
   const css=document.createElement('style');css.id='hg-language-css';
   css.textContent='.hg-language{display:inline-flex;flex:0 0 auto;align-items:center;gap:2px;padding:3px;border:1px solid #d5d9e2;border-radius:10px;background:#f6f7fa;color:#303848;white-space:nowrap;line-height:1}.hg-language a{display:inline-flex;align-items:center;justify-content:center;min-width:36px;min-height:36px;margin:0;padding:4px 7px;border:0;border-radius:7px;background:transparent;color:inherit;text-decoration:none;font:750 12px/1 system-ui,sans-serif;letter-spacing:.045em}.hg-language a[aria-current="true"]{background:#242d3e;color:#fff}.hg-language a:not([aria-current]):hover{background:#e7eaf1;color:#202837}.hg-language a:focus-visible{outline:2px solid #345b98;outline-offset:2px}';
   document.head.append(css);
  }
  const control=document.createElement('nav');control.className='hg-language';
  control.setAttribute('aria-label',t('Язык страницы','Page language'));
  for(const [code,label] of [['ru','Русский'],['en','English']]){
   const link=document.createElement('a');link.textContent=code.toUpperCase();link.lang=code;
   link.hreflang=code;link.setAttribute('aria-label',label);
   link.href=url(location.href,code);
   if(code===lang)link.setAttribute('aria-current','true');
   // Hash routes change without a reload, so compute the current route at activation.
   link.addEventListener('pointerdown',()=>{link.href=url(location.href,code)});
   link.addEventListener('click',event=>{
    link.href=url(location.href,code);
    if(code===lang&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey)event.preventDefault();
   });
   control.append(link);
  }
  const refresh=()=>[...control.children].forEach(link=>{link.href=url(location.href,link.hreflang)});
  addEventListener('hashchange',refresh);addEventListener('popstate',refresh);
  parent.append(control);
  return control;
 }
 window.DOTA_LOCALE={lang,isEnglish,t,mount,url};
})();
