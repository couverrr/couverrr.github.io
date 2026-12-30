/* Happy Goat privacy pages. The language pill uses the same layout as the main site's locale control. */
(() => {
 'use strict';
 const main=document.querySelector('[data-policy-switcher]');
 const parent=document.getElementById('site-language');
 if(!main||!parent)return;
 const panels=[...main.querySelectorAll('section[data-policy-language]')];
 const codes=panels.map(panel=>panel.dataset.policyLanguage);
 if(!codes.length)return;
 const normalize=value=>value==='pt-BR'||value==='pt-br'?'pt':value;
 const valid=value=>codes.includes(value);
 const key='happyGoat.language.v1';
 let saved=null;
 try { saved=normalize(localStorage.getItem(key)); } catch {}
 const page=new URL(location.href);
 const requested=normalize(page.searchParams.get('lang'));
 const anchor=normalize(page.hash.slice(1));
 const selected=valid(requested)?requested:valid(anchor)?anchor:valid(saved)?saved:valid('ru')?'ru':codes[0];
 if(valid(requested)||valid(anchor)){ try{localStorage.setItem(key,selected)}catch{} }
 if(valid(anchor)){
  page.searchParams.set('lang',selected); page.hash='';
  try{history.replaceState(null,'',page.pathname+page.search)}catch{}
 }
 const dict={ru:{name:'Русский',nav:'Язык страницы',lang:'ru'},en:{name:'English',nav:'Page language',lang:'en'},pt:{name:'Português (Brasil)',nav:'Idioma da página',lang:'pt-BR'}};
 document.documentElement.lang=dict[selected].lang;
 main.dataset.policyActive=selected;
 for(const panel of panels){panel.hidden=panel.dataset.policyLanguage!==selected}
 // Original legal copy is kept unchanged; the shared English metadata retains its language.
 const heading=main.querySelector(':scope > h1');
 if(heading)heading.lang='en';
 const meta=heading?.nextElementSibling;
 if(meta?.matches('p'))meta.lang='en';
 if(selected!=='en'){
  const title=selected==='ru'?'Политика конфиденциальности':'Política de privacidade';
  const app=heading?.textContent?.trim().replace(/:\s*Privacy policy$/i,'');
  document.title=title+(app?' — '+app:'')+' | Happy Goat';
 }
 const css=document.createElement('style');css.id='hg-language-css';
 css.textContent=".hg-language{display:inline-flex;flex:0 0 auto;align-items:center;gap:2px;padding:3px;border:1px solid #d5d9e2;border-radius:10px;background:#f6f7fa;color:#303848;white-space:nowrap;line-height:1}.hg-language a{display:inline-flex;align-items:center;justify-content:center;min-width:36px;min-height:36px;margin:0;padding:4px 7px;border:0;border-radius:7px;background:transparent;color:inherit;text-decoration:none;font:750 12px/1 system-ui,sans-serif;letter-spacing:.045em}.hg-language a[aria-current=\"true\"]{background:#242d3e;color:#fff}.hg-language a:not([aria-current]):hover{background:#e7eaf1;color:#202837}.hg-language a:focus-visible{outline:2px solid #345b98;outline-offset:2px} .hg-privacy .policy-document[data-policy-active] > section[data-policy-language]{margin:0!important;padding:0!important;border:0!important} .hg-privacy .policy-document[data-policy-active] > section[data-policy-language] h2:first-child{margin-top:28px;border-top:1px solid var(--privacy-border);padding-top:26px}@media(max-width:600px){ .hg-privacy .policy-document[data-policy-active] > section[data-policy-language] h2:first-child{margin-top:25px;padding-top:21px}}";
 document.head.append(css);
 const control=document.createElement('nav');control.className='hg-language';
 control.setAttribute('aria-label',dict[selected].nav);
 function url(code){
  const next=new URL(location.href);
  next.searchParams.set('lang',code);
  if(valid(normalize(next.hash.slice(1))))next.hash='';
  return next.pathname+next.search+next.hash;
 }
 // Order, dimensions and active colors match the existing site language control.
 for(const code of ['ru','en','pt'].filter(valid)){
  const link=document.createElement('a');link.textContent=code.toUpperCase();link.lang=dict[code].lang;
  link.hreflang=dict[code].lang;link.setAttribute('aria-label',dict[code].name);
  link.href=url(code);
  if(code===selected)link.setAttribute('aria-current','true');
  link.addEventListener('pointerdown',()=>{link.href=url(code)});
  link.addEventListener('click',event=>{
   link.href=url(code);
   if(code===selected&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey)event.preventDefault();
  });
  control.append(link);
 }
 const refresh=()=>[...control.children].forEach(link=>{link.href=url(normalize(link.hreflang))});
 addEventListener('hashchange',refresh);addEventListener('popstate',refresh);
 parent.append(control);
})();
