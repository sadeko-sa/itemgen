(function () {
  'use strict';

  var STORAGE_KEY = 'sanctuary-item-forge-stash-v1';
  var currentItem = null;
  var stash = loadStash();
  var activeFilter = 'All';
  var selectedStashId = null;
  var toastTimer = null;

  var bases = [
    { name:'Short Sword', type:'Weapon', slot:'One-Handed Sword', min:2, max:7, speed:0, req:0, dur:24, icon:'sword' },
    { name:'Long Sword', type:'Weapon', slot:'One-Handed Sword', min:3, max:10, speed:0, req:0, dur:44, icon:'sword' },
    { name:'Broad Sword', type:'Weapon', slot:'One-Handed Sword', min:7, max:14, speed:0, req:0, dur:32, icon:'sword' },
    { name:'Scimitar', type:'Weapon', slot:'One-Handed Sword', min:2, max:6, speed:-20, req:0, dur:22, icon:'sword' },
    { name:'War Axe', type:'Weapon', slot:'One-Handed Axe', min:10, max:18, speed:10, req:0, dur:26, icon:'axe' },
    { name:'Battle Axe', type:'Weapon', slot:'Two-Handed Axe', min:12, max:32, speed:10, req:0, dur:40, icon:'axe' },
    { name:'Flail', type:'Weapon', slot:'Mace', min:1, max:24, speed:-10, req:0, dur:30, icon:'mace' },
    { name:'War Hammer', type:'Weapon', slot:'Mace', min:19, max:29, speed:20, req:0, dur:55, icon:'mace' },
    { name:'Long Staff', type:'Weapon', slot:'Staff', min:2, max:8, speed:0, req:0, dur:30, icon:'staff' },
    { name:'Maul', type:'Weapon', slot:'Two-Handed Mace', min:30, max:43, speed:20, req:0, dur:60, icon:'mace' },
    { name:'Crystal Sword', type:'Weapon', slot:'One-Handed Sword', min:5, max:15, speed:0, req:0, dur:20, icon:'sword' },
    { name:'Battle Bow', type:'Weapon', slot:'Bow', min:6, max:12, speed:0, req:0, dur:48, icon:'bow' },
    { name:'Death Mask', type:'Helm', slot:'Helm', defense:MaskRand(54,64), req:55, dur:20, icon:'helm' },
    { name:'Great Helm', type:'Helm', slot:'Helm', defense:30, req:0, dur:40, icon:'helm' },
    { name:'Crown', type:'Helm', slot:'Helm', defense:25, req:0, dur:50, icon:'helm' },
    { name:'Cap', type:'Helm', slot:'Helm', defense:3, req:0, dur:12, icon:'helm' },
    { name:'Full Plate Mail', type:'Armor', slot:'Body Armor', defense:60, req:0, dur:70, icon:'armor' },
    { name:'Breast Plate', type:'Armor', slot:'Body Armor', defense:20, req:0, dur:50, icon:'armor' },
    { name:'Mage Plate', type:'Armor', slot:'Body Armor', defense:225, req:0, dur:60, icon:'armor' },
    { name:'Light Plate', type:'Armor', slot:'Body Armor', defense:90, req:0, dur:60, icon:'armor' },
    { name:'Kite Shield', type:'Shield', slot:'Shield', defense:16, block:8, req:0, dur:30, icon:'shield' },
    { name:'Tower Shield', type:'Shield', slot:'Shield', defense:22, block:24, req:0, dur:60, icon:'shield' },
    { name:'Heraldic Shield', type:'Shield', slot:'Shield', defense:16, block:20, req:0, dur:40, icon:'shield' },
    { name:'Demonhide Gloves', type:'Gloves', slot:'Gloves', defense:28, req:0, dur:12, icon:'gloves' },
    { name:'Heavy Bracers', type:'Gloves', slot:'Gloves', defense:15, req:0, dur:16, icon:'gloves' },
    { name:'War Boots', type:'Boots', slot:'Boots', defense:43, req:0, dur:14, icon:'boots' },
    { name:'Greaves', type:'Boots', slot:'Boots', defense:12, req:0, dur:24, icon:'boots' },
    { name:'Plated Belt', type:'Belt', slot:'Belt', defense:8, req:0, dur:24, icon:'belt' },
    { name:'War Belt', type:'Belt', slot:'Belt', defense:41, req:0, dur:24, icon:'belt' },
    { name:'Ring', type:'Ring', slot:'Ring', req:0, icon:'ring' },
    { name:'Amulet', type:'Amulet', slot:'Amulet', req:0, icon:'amulet' }
  ];
  function MaskRand(a,b){ return Math.floor((a+b)/2); }

  var prefixes = [
    {n:'Sturdy', mods:['Enhanced Defense'], min:1, max:25, types:['Helm','Armor','Shield','Gloves','Boots','Belt']},
    {n:'Strong', mods:['Enhanced Damage'], min:1, max:25, types:['Weapon']},
    {n:'Sharp', mods:['Maximum Damage'], min:1, max:4, types:['Weapon']},
    {n:'Bronze', mods:['Attack Rating'], min:10, max:35, types:['Weapon']},
    {n:'Lapis', mods:['Cold Resistance'], min:5, max:15, types:['Any']},
    {n:'Amber', mods:['Lightning Resistance'], min:5, max:15, types:['Any']},
    {n:'Ruby', mods:['Fire Resistance'], min:5, max:15, types:['Any']},
    {n:'Shimmering', mods:['All Resistances'], min:4, max:8, types:['Any']},
    {n:'Azure', mods:['Mana'], min:5, max:20, types:['Any']},
    {n:'Vigorous', mods:['Life'], min:10, max:25, types:['Any']},
    {n:'Sapphire', mods:['Mana'], min:10, max:30, types:['Any']},
    {n:'Glimmering', mods:['Light Radius'], min:1, max:2, types:['Any']},
    {n:'Feral', mods:['Life Steal'], min:1, max:3, types:['Weapon']},
    {n:'Savage', mods:['Enhanced Damage'], min:20, max:40, types:['Weapon']},
    {n:'Vulpine', mods:['Damage Taken Goes to Mana'], min:7, max:14, types:['Any']},
    {n:'Bitter', mods:['Poison Damage'], min:10, max:35, types:['Weapon']},
    {n:'Prismatic', mods:['All Resistances'], min:8, max:15, types:['Any']},
    {n:'Fortuitous', mods:['Better Chance of Getting Magic Items'], min:10, max: twentyFive(), types:['Any']},
    {n:'Sharkskin', mods:['Enhanced Defense'], min:30, max:60, types:['Gloves','Belt','Boots']},
    {n:'Celestial', mods:['Mana'], min:20, max:40, types:['Ring','Amulet']}
  ];
  function twentyFive(){ return 25; }

  var suffixes = [
    {n:'of the Fox', stat:'Life', min:5, max:15, types:['Any']},
    {n:'of the Wolf', stat:'Life', min:15, max:30, types:['Any']},
    {n:'of Strength', stat:'Strength', min:1, max:10, types:['Any']},
    {n:'of Dexterity', stat:'Dexterity', min:1, max:10, types:['Any']},
    {n:'of the Apprentice', stat:'Faster Cast Rate', min:5, max:10, types:['Ring','Amulet','Any']},
    {n:'of the Mind', stat:'Mana', min:10, max:25, types:['Any']},
    {n:'of Flame', stat:'Fire Resistance', min:8, max:20, types:['Any']},
    {n:'of Frost', stat:'Cold Resistance', min:8, max:20, types:['Any']},
    {n:'of Thunder', stat:'Lightning Resistance', min:8, max:20, types:['Any']},
    {n:'of Balance', stat:'Faster Hit Recovery', min:5, max:10, types:['Any']},
    {n:'of Greed', stat:'Extra Gold', min:20, max:40, types:['Any']},
    {n:'of Fortune', stat:'Magic Find', min:5, max:15, types:['Any']},
    {n:'of the Leech', stat:'Life Steal', min:2, max:5, types:['Weapon','Ring']},
    {n:'of the Bat', stat:'Mana Steal', min:2, max:5, types:['Weapon','Ring']},
    {n:'of Haste', stat:'Increased Attack Speed', min:10, max:20, types:['Weapon','Gloves']},
    {n:'of Remedy', stat:'Poison Length Reduced', min:25, max:50, types:['Any']},
    {n:'of Warding', stat:'All Resistances', min:3, max:10, types:['Any']},
    {n:'of the Glacier', stat:'Cold Damage', min:2, max:8, types:['Weapon']},
    {n:'of the Magus', stat:'Faster Cast Rate', min:10, max:20, types:['Ring','Amulet','Weapon']},
    {n:'of Perfection', stat:'Dexterity', min:10, max:15, types:['Any']}
  ];

  var uniqueTemplates = [
    {name:'The Warden’s Oath', base:'Long Sword', mods:['+30% Enhanced Damage','Adds 4–12 fire damage','7% Life Stolen per Hit','Fire Resistance +20%'], flavor:'A promise sealed in steel.'},
    {name:'Ashen Veil', base:'Death Mask', mods:['+70% Enhanced Defense','+20 to Life','Lightning Resistance +25%','Damage Reduced by 3'], flavor:'Even the dead fear what hides beneath.'},
    {name:'Grasp of the Deep', base:'Demonhide Gloves', mods:['+15 Defense','+20 to Mana','Cold Resistance +30%','10% Increased Attack Speed'], flavor:'The sea keeps what it takes.'},
    {name:'Pilgrim’s Step', base:'War Boots', mods:['+40% Enhanced Defense','+20% Faster Run/Walk','+15 to Dexterity','Fire Resistance +15%'], flavor:'Every road ends somewhere.'},
    {name:'Eye of Cinders', base:'Amulet', mods:['+1 to All Skills','+18 to Energy','Fire Resistance +25%','7% Better Chance of Getting Magic Items'], flavor:'It sees the flame before it is born.'},
    {name:'Band of the Fallen', base:'Ring', mods:['+10 to Strength','+15 to Life','All Resistances +8','5% Mana Stolen per Hit'], flavor:'A last gift from a forgotten hero.'},
    {name:'Bulwark of Dusk', base:'Tower Shield', mods:['+90% Enhanced Defense','+20% Increased Chance of Blocking','All Resistances +15','Damage Reduced by 4'], flavor:'Night itself stands guard.'},
    {name:'Crown of Embers', base:'Crown', mods:['+2 to Fire Skills','+35 Defense','Fire Resistance +35%','+20 to Mana'], flavor:'A crown forged where the world burned.'}
  ];
  var setTemplates = [
    {name:'Griswold’s Resolve',base:'War Hammer',mods:['+25% Enhanced Damage','+15 to Attack Rating','+10 to Strength'],flavor:'A craftsman’s pride endures.'},
    {name:'Aldur’s Watch',base:'Great Helm',mods:['+40 Defense','+15 to Life','Lightning Resistance +20%'],flavor:'The old sentry never sleeps.'},
    {name:'Tal Rasha’s Mark',base:'Amulet',mods:['+1 to All Skills','+10 to Energy','All Resistances +10'],flavor:'The mark of a lost mage.'},
    {name:'Immortal King’s Forge',base:'Maul',mods:['+40% Enhanced Damage','Adds 5–15 fire damage','+20 to Strength'],flavor:'A hammer fit for a king.'},
    {name:'M’avina’s Embrace',base:'Battle Bow',mods:['+30% Enhanced Damage','+20 to Dexterity','+15% Increased Attack Speed'],flavor:'The wind remembers her name.'}
  ];
  var nameFirst = ['Doom','Raven','Storm','Grim','Blood','Dusk','Shadow','Dire','Frost','Ember','Wraith','Viper','Bane','Dread','Kings','Demon','Soul','Gloom','Night','Dawn'];
  var nameSecond = ['Bite','Grasp','Song','Edge','Gaze','March','Fang','Claw','Whisper','Brand','Grin','Shroud','Ward','Crest','Mark','Spire','Heart','Talon','Root','Oath'];
  var flavors = ['The shadows remember its first master.','A relic from a war no one recalls.','It hums softly when evil draws near.','No hand has held it without consequence.','The old runes have not yet faded.','A treasure worth the risk of the descent.','Its history is written in ash.','Somewhere, a forgotten bell is ringing.'];

  function $(id){ return document.getElementById(id); }
  function randomInt(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }
  function pick(array){ return array[randomInt(0,array.length-1)]; }
  function titleCase(s){ return s; }
  function qualityClass(q){ return 'quality-'+q; }
  function loadStash(){
    try { var parsed=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); return Array.isArray(parsed)?parsed.filter(validItem):[]; }
    catch(e){ return []; }
  }
  function validItem(item){
    if(!item||typeof item!=='object'||typeof item.id!=='string'||typeof item.name!=='string'||typeof item.base!=='string')return false;
    if(['Normal','Magic','Rare','Set','Unique'].indexOf(item.quality)===-1)return false;
    if(!Array.isArray(item.mods)||!item.mods.every(function(m){return typeof m==='string';}))return false;
    if(typeof item.icon!=='string'||['sword','axe','mace','staff','bow','helm','armor','shield','gloves','boots','belt','ring','amulet'].indexOf(item.icon)===-1)return false;
    return true;
  }
  function persistStash(){
    try { localStorage.setItem(STORAGE_KEY,JSON.stringify(stash)); }
    catch(e){ showToast('Browser storage is full. Export your stash and remove some items.'); }
  }
  function compatible(entry,type){ return entry.types.indexOf('Any')!==-1 || entry.types.indexOf(type)!==-1; }
  function statValue(entry){ return randomInt(entry.min,entry.max); }
  function getBase(type,quality){
    var pool=bases.filter(function(b){return type==='Any'||b.type===type;});
    if(quality==='Unique'||quality==='Set'){
      var templates=quality==='Unique'?uniqueTemplates:setTemplates;
      var compatibleTemplates=templates.filter(function(t){return pool.some(function(b){return b.name===t.base;});});
      if(compatibleTemplates.length){
        var template=pick(compatibleTemplates);
        return {base:pool.filter(function(b){return b.name===template.base;})[0],template:template};
      }
      var fallbackBase=pick(pool);
      var fallbackTemplate=quality==='Unique'?
        {name:pick(nameFirst)+' '+pick(nameSecond),base:fallbackBase.name,mods:['+'+randomInt(20,45)+'% Enhanced '+(fallbackBase.defense?'Defense':'Damage'), '+'+randomInt(10,25)+' to Life', 'All Resistances +'+randomInt(5,15)],flavor:'An old relic with a story not yet told.'}:
        {name:'Relic of '+pick(nameSecond),base:fallbackBase.name,mods:['+'+randomInt(15,30)+'% Enhanced '+(fallbackBase.defense?'Defense':'Damage'), '+'+randomInt(5,15)+' to Strength'],flavor:'One piece of a greater legacy.'};
      return {base:fallbackBase,template:fallbackTemplate};
    }
    return {base:pick(pool),template:null};
  }
  function rollItem(){
    var chosenQuality=$('qualitySelect').value;
    var chosenType=$('typeSelect').value;
    var level=parseInt($('levelRange').value,10)||1;
    var quality=chosenQuality==='Any'?pick(['Normal','Magic','Magic','Rare','Rare','Set','Unique']):chosenQuality;
    var selected=getBase(chosenType,quality);
    var base=selected.base;
    var mods=[];
    var prefixNames=[]; var suffixNames=[];
    var name='';

    if(quality==='Unique'||quality==='Set'){
      mods=selected.template.mods.slice();
      name=selected.template.name;
    } else if(quality==='Magic'){
      var prefixPool=prefixes.filter(function(p){return compatible(p,base.type)&&level>=p.min;});
      var suffixPool=suffixes.filter(function(s){return compatible(s,base.type);});
      var usePrefix=Math.random()<.78 && prefixPool.length;
      var useSuffix=Math.random()<.78 && suffixPool.length;
      if(!usePrefix&&!useSuffix) usePrefix=prefixPool.length>0;
      if(usePrefix){var mp=pick(prefixPool);prefixNames.push(mp.n);mods.push(mp.mods[0]+' '+statValue(mp));}
      if(useSuffix){var ms=pick(suffixPool);suffixNames.push(ms.n);mods.push(ms.stat+' +'+statValue(ms));}
      name=(prefixNames.length?prefixNames[0]+' ':'')+base.name+(suffixNames.length?' '+suffixNames[0]:'');
    } else if(quality==='Rare'){
      var rarePrefix=prefixes.filter(function(p){return compatible(p,base.type)&&level>=p.min;});
      var rareSuffix=suffixes.filter(function(s){return compatible(s,base.type);});
      var pCount=randomInt(2,3), sCount=randomInt(2,3);
      shuffle(rarePrefix).slice(0,pCount).forEach(function(p){prefixNames.push(p.n);mods.push(p.mods[0]+' '+statValue(p));});
      shuffle(rareSuffix).slice(0,sCount).forEach(function(s){suffixNames.push(s.n);mods.push(s.stat+' +'+statValue(s));});
      name=pick(nameFirst)+' '+pick(nameSecond);
    }

    var defense=base.defense?Math.max(1,base.defense+randomInt(-4,8)):null;
    var damage=base.min!==undefined?{min:base.min,max:base.max}:null;
    if(quality==='Magic'||quality==='Rare'){
      var ed=mods.find(function(m){return m.indexOf('Enhanced Damage')!==-1;});
      var edVal=ed?parseInt(ed.match(/\d+/)[0],10):0;
      if(damage&&edVal){damage.min=Math.round(damage.min*(1+edVal/100));damage.max=Math.round(damage.max*(1+edVal/100));}
      var def=mods.find(function(m){return m.indexOf('Enhanced Defense')!==-1;});
      if(def&&defense){var dv=parseInt(def.match(/\d+/)[0],10);defense=Math.round(defense*(1+dv/100));}
    }
    if(quality==='Normal') name=base.name;
    if(quality==='Normal'&&Math.random()<.25) mods.push('Socketed ('+randomInt(1,Math.min(4,base.type==='Weapon'?4:3))+')');
    var req=Math.max(base.req||0,quality==='Rare'?randomInt(5,Math.max(5,Math.floor(level*.65))):0);
    var item={
      id:createId(),name:name,base:base.name,type:base.type,slot:base.slot,icon:base.icon,quality:quality,level:level,
      requiredLevel:req,durability:base.dur||null,defense:defense,damage:damage,block:base.block||null,
      mods:mods,flavor:selected.template?selected.template.flavor:pick(flavors),createdAt:new Date().toISOString()
    };
    return item;
  }
  function shuffle(arr){
    var copy=arr.slice();
    for(var i=copy.length-1;i>0;i--){var j=randomInt(0,i);var t=copy[i];copy[i]=copy[j];copy[j]=t;}
    return copy;
  }
  function createId(){ return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9); }

  function iconSvg(icon){
    var common='fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
    var paths={
      sword:'<path '+common+' d="M47 8 54 15 25 44 18 37Z"/><path '+common+' d="m18 37-7 7 9 9 7-7M21 51l-6 6M34 25l10 10M47 8l11-3-3 11"/><path '+common+' d="m13 48 8 8"/>',
      axe:'<path '+common+' d="M30 57 39 16M37 24C20 25 12 15 13 7c12-1 23 5 26 16M37 24c10-15 21-17 29-12-1 13-10 20-28 17"/><path '+common+' d="m27 50 12 3"/>',
      mace:'<path '+common+' d="m30 58 14-35M39 22 29 13l9-8 12 8-2 12-12 2Z"/><path '+common+' d="m29 13-6 5 8 9M51 13l7-1-2 8"/>',
      staff:'<path '+common+' d="m27 60 17-47M39 15 35 8l8-5 9 7-3 9-10-4Z"/><path '+common+' d="m31 49 9 3"/>',
      bow:'<path '+common+' d="M20 7c-12 17-12 37 0 54M20 7c22 3 34 17 34 27S42 58 20 61M20 7l34 27-34 27M15 34h48M56 29l7 5-7 5"/>',
      helm:'<path '+common+' d="M12 47V31C12 15 23 6 37 6s25 9 25 25v16l-10 9H22Z"/><path '+common+' d="M12 33h50M24 32l4 15M48 32l-4 15M27 19l10-5 10 5"/>',
      armor:'<path '+common+' d="m24 7 13 6 13-6 12 11-8 15-5-4 3 27H23l3-27-5 4-8-15Z"/><path '+common+' d="M29 15 25 29M45 15l4 14M29 35h16M30 45h14"/>',
      shield:'<path '+common+' d="M37 5 62 14v19c0 14-10 25-25 31C22 58 12 47 12 33V14Z"/><path '+common+' d="m37 14 0 42M19 20l36 0M22 42l30 0M37 14l-7 14 7 7 7-7Z"/>',
      gloves:'<path '+common+' d="M20 55 14 35c-2-8 8-11 11-3l-4-17c-1-7 9-9 11-2l4 14-2-18c0-7 10-8 11-1l2 19 2-10c1-7 10-6 10 1l-1 20-7 20Z"/><path '+common+' d="m26 41 23 0M28 49h22"/>',
      boots:'<path '+common+' d="M26 8h22l-2 29 8 8 10 5v8H11v-7l9-8 6-14Z"/><path '+common+' d="M20 49h38M27 20h19M26 29h19"/>',
      belt:'<path '+common+' d="M8 24h58v18H8Z"/><path '+common+' d="M31 20h13v26H31zM35 27h5v12h-5z"/><path '+common+' d="M14 24v18M59 24v18"/>',
      ring:'<ellipse '+common+' cx="37" cy="37" rx="19" ry="24"/><path '+common+' d="M29 16 37 7l8 9-8 8Z"/><path '+common+' d="M23 48c8 5 20 5 28 0"/>',
      amulet:'<path '+common+' d="M25 9 49 9 58 28 37 61 16 28Z"/><path '+common+' d="M25 9c0 11 24 11 24 0M37 25v23M29 36h16"/>'
    };
    if(!paths[icon]) icon='sword';
    return '<svg viewBox="0 0 74 68" role="img" aria-label="'+icon+' icon">'+paths[icon]+'</svg>';
  }
  function formatItemText(item){
    var lines=[item.name,item.base,item.quality+' item','Item Level: '+item.level];
    if(item.damage) lines.push('Damage: '+item.damage.min+'–'+item.damage.max);
    if(item.defense!==null) lines.push('Defense: '+item.defense);
    item.mods.forEach(function(m){lines.push(m);});
    return lines.join('\n');
  }
  function renderItem(item,container,compact){
    container.innerHTML='';
    var card=document.createElement('div');card.className='item-card';
    if(compact) card.classList.add('compact-card');
    var icon=document.createElement('div');icon.className='item-icon';icon.innerHTML=iconSvg(item.icon);card.appendChild(icon);
    var quality=document.createElement('div');quality.className='item-quality '+qualityClass(item.quality);quality.textContent=item.quality+' item';card.appendChild(quality);
    var name=document.createElement('div');name.className='item-name '+qualityClass(item.quality);name.textContent=item.name;card.appendChild(name);
    var base=document.createElement('div');base.className='item-base';base.textContent=item.base;card.appendChild(base);
    var sep=document.createElement('div');sep.className='item-separator';card.appendChild(sep);
    var stats=document.createElement('div');stats.className='item-stats';
    var statLines=[];
    if(item.damage) statLines.push('One-Hand Damage: '+item.damage.min+' to '+item.damage.max);
    if(item.defense!==null) statLines.push('Defense: '+item.defense);
    if(item.block) statLines.push('Chance to Block: '+item.block+'%');
    if(item.requiredLevel) statLines.push('Required Level: '+item.requiredLevel);
    item.mods.forEach(function(mod){statLines.push(mod);});
    if(!statLines.length) statLines.push('A plain item, waiting for its next owner.');
    stats.textContent=statLines.join('\n');card.appendChild(stats);
    if(item.flavor){var flavor=document.createElement('div');flavor.className='item-flavor';flavor.textContent='“'+item.flavor+'”';card.appendChild(flavor);}
    var meta=document.createElement('div');meta.className='item-meta';
    var level=document.createElement('span');level.textContent='ITEM LEVEL '+item.level;meta.appendChild(level);
    if(item.durability){var dura=document.createElement('span');dura.textContent='DURABILITY '+item.durability;meta.appendChild(dura);}
    card.appendChild(meta);container.appendChild(card);
  }
  function showCurrent(item){
    currentItem=item;
    renderItem(item,$('itemStage'),false);
    $('resultHeading').textContent=item.quality+' find';
    $('resultActions').hidden=false;
    selectedStashId=null;
    renderStash();
  }
  function generate(){showCurrent(rollItem());}
  function saveCurrent(){
    if(!currentItem)return;
    if(stash.some(function(i){return i.id===currentItem.id;})){showToast('This item is already in your stash.');return;}
    stash.unshift(JSON.parse(JSON.stringify(currentItem)));
    persistStash();renderStash();showToast('Item saved to your stash.');
  }
  function removeItem(id){stash=stash.filter(function(i){return i.id!==id;});if(selectedStashId===id)selectedStashId=null;persistStash();renderStash();}
  function renderStash(){
    $('stashCount').textContent=stash.length;
    $('allCount').textContent=stash.length;
    var grid=$('stashGrid');grid.innerHTML='';
    var query=$('stashSearch').value.trim().toLowerCase();
    var filtered=stash.filter(function(item){
      var qualityOk=activeFilter==='All'||item.quality===activeFilter;
      var text=(item.name+' '+item.base+' '+item.quality+' '+item.type).toLowerCase();
      return qualityOk&&(!query||text.indexOf(query)!==-1);
    });
    if(!filtered.length){
      var empty=document.createElement('div');empty.className='stash-empty';
      var symbol=document.createElement('span');symbol.textContent='◇';empty.appendChild(symbol);
      var strong=document.createElement('strong');strong.textContent=stash.length?'No matching items':'Your stash is empty';empty.appendChild(strong);
      var p=document.createElement('p');p.textContent=stash.length?'Try another filter or search term.':'Save an item after generating it. Your collection stays in this browser.';empty.appendChild(p);grid.appendChild(empty);return;
    }
    filtered.forEach(function(item){
      var tile=document.createElement('article');tile.className='stash-item'+(selectedStashId===item.id?' selected':'');tile.tabIndex=0;tile.setAttribute('role','button');tile.setAttribute('aria-label','Show '+item.name);
      var icon=document.createElement('div');icon.className='item-icon';icon.innerHTML=iconSvg(item.icon);tile.appendChild(icon);
      var quality=document.createElement('div');quality.className='item-quality '+qualityClass(item.quality);quality.textContent=item.quality;tile.appendChild(quality);
      var name=document.createElement('div');name.className='item-name '+qualityClass(item.quality);name.textContent=item.name;tile.appendChild(name);
      var base=document.createElement('div');base.className='item-base';base.textContent=item.base;tile.appendChild(base);
      var remove=document.createElement('button');remove.className='remove-item';remove.type='button';remove.textContent='×';remove.title='Remove item';remove.setAttribute('aria-label','Remove '+item.name);remove.addEventListener('click',function(e){e.stopPropagation();removeItem(item.id);showToast('Item removed.');});tile.appendChild(remove);
      function selectTile(){selectedStashId=item.id;currentItem=item;renderItem(item,$('itemStage'),false);$('resultHeading').textContent='From your stash';$('resultActions').hidden=false;renderStash();}
      tile.addEventListener('click',selectTile);tile.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();selectTile();}});
      grid.appendChild(tile);
    });
  }
  function showToast(message){var toast=$('toast');toast.textContent=message;toast.classList.add('show');if(toastTimer)clearTimeout(toastTimer);toastTimer=setTimeout(function(){toast.classList.remove('show');},2500);}
  function downloadJson(){
    var blob=new Blob([JSON.stringify({format:'sanctuary-item-forge',version:1,exportedAt:new Date().toISOString(),items:stash},null,2)],{type:'application/json'});
    var url=URL.createObjectURL(blob);var a=document.createElement('a');a.href=url;a.download='sanctuary-item-stash.json';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);showToast('Stash exported as JSON.');
  }
  function importJson(file){
    if(!file)return;
    var reader=new FileReader();reader.onload=function(){
      try{
        var data=JSON.parse(reader.result);var items=Array.isArray(data)?data:data.items;
        if(!Array.isArray(items))throw new Error('Invalid stash file');
        var valid=items.filter(validItem).map(function(i){var clone=Object.assign({},i);if(!clone.id)clone.id=createId();return clone;});
        if(!valid.length)throw new Error('No valid items found');
        var existing={};stash.forEach(function(i){existing[i.id]=true;});
        valid.forEach(function(i){if(existing[i.id])i.id=createId();stash.push(i);});
        persistStash();renderStash();showToast('Imported '+valid.length+' item(s).');
      }catch(e){showToast('Could not import: invalid JSON stash file.');}
      $('importFile').value='';
    };reader.onerror=function(){showToast('Could not read that file.');};reader.readAsText(file);
  }
  function copyCurrent(){
    if(!currentItem)return;
    var text=formatItemText(currentItem);
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){showToast('Item stats copied.');}).catch(function(){fallbackCopy(text);});}
    else fallbackCopy(text);
  }
  function fallbackCopy(text){
    var area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();
    try{document.execCommand('copy');showToast('Item stats copied.');}catch(e){showToast('Copy is not available in this browser.');}area.remove();
  }

  $('generateButton').addEventListener('click',generate);
  $('rerollButton').addEventListener('click',generate);
  $('saveButton').addEventListener('click',saveCurrent);
  $('copyButton').addEventListener('click',copyCurrent);
  $('levelRange').addEventListener('input',function(){$('levelOutput').value=this.value;});
  $('stashSearch').addEventListener('input',renderStash);
  document.querySelectorAll('.filter-chip').forEach(function(button){button.addEventListener('click',function(){activeFilter=this.getAttribute('data-filter');document.querySelectorAll('.filter-chip').forEach(function(b){b.classList.toggle('active',b===button);});renderStash();});});
  $('exportButton').addEventListener('click',downloadJson);
  $('importButton').addEventListener('click',function(){$('importFile').click();});
  $('importFile').addEventListener('change',function(){importJson(this.files&&this.files[0]);});
  $('helpButton').addEventListener('click',function(){$('helpDialog').showModal();});
  $('clearStashButton').addEventListener('click',function(){if(stash.length)$('confirmDialog').showModal();else showToast('Your stash is already empty.');});
  $('confirmClearButton').addEventListener('click',function(){stash=[];selectedStashId=null;persistStash();renderStash();showToast('Stash cleared.');});

  renderStash();
  generate();
}());
