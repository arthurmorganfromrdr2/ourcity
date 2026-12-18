const roomSpecs={
'Home':['Directorate','office','Daily briefing','Operations','Personnel registry','Personnel'],
'Operations':['Central Operations Command','command','Directive terminal','Operations','Strategic display','Strategic planning'],
'Personnel':['Kremlin · Personnel registry','archive','Dossier cabinet','Personnel','Communications desk','Communications'],
'Strategic planning':['Strategic planning chamber','command','Campaign board','Strategic planning','Research desk','Research & development'],
'Scroll of Doom':['Cathedral · Reading room','library','Reading desk','Scroll of Doom','Reference shelves','Reference archive'],
'Reference archive':['Cathedral · Reference library','library','Reference shelves','Reference archive','Reading room','Scroll of Doom'],
'Hospital':['Central Medical Hospital','clinic','Maintenance desk','Hospital','Personal reference','Scroll of Doom'],
'Education':['Education institute','classroom','Study desk','Education','Research library','Reference archive'],
'Research & development':['Research laboratory','lab','Project workstation','Research & development','Campaign board','Strategic planning'],
'Recreation':['Recreation lounge','lounge','Hobby cabinet','Recreation','Reading room','Scroll of Doom'],
'Inventory':['Ministry of Abundance','archive','Inventory shelves','Inventory','Dispatch office','Operations'],
'Communications':['Communications bureau','command','Message terminal','Communications','Personnel archive','Personnel'],
'Custom databases':['Municipal records office','archive','Record cabinet','Custom databases','Reference archive','Reference archive'],
'Railway station':['Central Railway Station','station','News and radio','Railway station','City exit','Home']};
function roomScene(v){if(v==='Operations')return operationScene();let r=roomSpecs[v];if(!r||v==='Home')return '';return `<div class="room-stage" data-kind="${r[1]}"><div class="room-sign"><small>INTERIOR / ${r[1].toUpperCase()}</small><h2>${esc(r[0])}</h2></div><button class="room-hotspot first" data-room-open="${esc(r[3])}">◈ ${esc(r[2])}</button><button class="room-hotspot second" data-room-open="${esc(r[5])}">◈ ${esc(r[4])}</button><div class="room-bottom"><button data-go="Home">← Return to city</button><button data-room-toggle>Hide / show workspace</button></div></div>`}
function roomSetup(){let main=$('#main'),r=roomSpecs[view];main.classList.toggle('interior',!!r&&view!=='Home');main.dataset.kind=r?.[1]||'';main.classList.remove('room-closed');}
document.addEventListener('click',e=>{let b=e.target.closest('[data-room-open],[data-room-toggle]');if(!b)return;if(b.hasAttribute('data-room-toggle'))$('#main').classList.toggle('room-closed');else if(b.dataset.roomOpen===view){activeWorkspace='';render();$('#main').classList.remove('room-closed');}else go(b.dataset.roomOpen)});
