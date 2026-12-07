{
 const L=window.DOTA_LOCALE;
 if(L){
  document.documentElement.lang=L.lang;
  L.mount(document.getElementById("guide-languages"));

  if(L.isEnglish){
   document.title="Dota 2 Guide · Heroes, Items and Creeps";
   for(const node of document.querySelectorAll("[data-en]"))node.textContent=node.dataset.en;
   for(const node of document.querySelectorAll("[data-en-aria]"))node.setAttribute("aria-label",node.dataset.enAria);
   for(const node of document.querySelectorAll("[data-en-placeholder]"))node.placeholder=node.dataset.enPlaceholder;
   const blocks={"hero-catalog-source":"Hero roster, stats and talents from <a href=\"https://www.dota2.com/heroes\">Valve’s game data</a>.","items-source":"Current items, excluding removed items and standalone recipe scrolls. Scrolls are listed in item recipes. Sources: <a href=\"https://www.dota2.com/datafeed/itemlist?language=english\">Valve’s item list</a> and <a href=\"https://github.com/SteamDatabase/GameTracking-Dota2/blob/master/game/dota/pak01_dir/scripts/npc/items.txt\">game files</a>.","creeps-source":"Sources: <a href=\"https://www.dota2.com/patches/7.42\">7.42 patch notes</a>, <a href=\"https://www.dota2.com/patches/7.42a\">7.42a</a> and <a href=\"https://github.com/SteamDatabase/GameTracking-Dota2/blob/master/game/dota/pak01_dir/scripts/npc/npc_units.txt\">game data</a>. Excludes summoned units and limited-time modes.","guide-footer":"Unofficial guide · Valve data: <a href=\"https://www.dota2.com/hero/sniper\">Sniper</a> · <a href=\"https://www.dota2.com/datafeed/itemdata?item_id=36&amp;language=english\">Magic Wand</a>"};
   for(const [id,html] of Object.entries(blocks))if(document.getElementById(id))document.getElementById(id).innerHTML=html;
  }
 }
}

window.DOTA_GUIDE_ACTIVITY.mount();
