/* Original, shared architectural and landscape model. Coordinates are metres in the fictional city. */
const districtSeasons={
 winter:{name:'Winter · bare trees & snow',grass:'#cbd7df',path:'#969fa9',road:'#46515f',stone:'#b5bcc3',leaf:['#d2dee8','#9fbbca','#b1c9d1']},
 spring:{name:'Spring · cherry blossoms',grass:'#617c57',path:'#8c8a79',road:'#3e4650',stone:'#999d9e',leaf:['#efb5cf','#d97a9e','#f5cedd','#bb7191','#e89cb7']},
 summer:{name:'Summer · green canopy',grass:'#476c48',path:'#938c76',road:'#3a444d',stone:'#9b9e98',leaf:['#365d3e','#648653','#497348','#76935b','#294e38']},
 autumn:{name:'Autumn · golden & crimson',grass:'#7e7652',path:'#a19478',road:'#45484f',stone:'#a5a3a0',leaf:['#c88a3c','#b34f32','#dbad4e','#9c553c','#e4c36c']}
};
function districtSeason(){return districtSeasons[data.citySeason]?data.citySeason:'winter'}
function districtSeasonSettings(){return '<details class="panel district-settings"><summary>Landscape & seasons</summary><div class="season-grid">'+Object.entries(districtSeasons).map(([k,v])=>'<button data-season="'+k+'" class="season-choice '+(districtSeason()===k?'selected':'')+'" aria-pressed="'+(districtSeason()===k)+'"><span class="season-swatch" style="--s1:'+v.grass+';--s2:'+v.leaf[0]+';--s3:'+v.leaf[1]+'"></span><span>'+v.name+'</span></button>').join('')+'</div><p class="muted">Season changes trees, grass, landscaping and snow on the rooftops. Your selection is saved locally.</p><button id="restoreCivicLayout">Restore landmark positions</button><p class="muted">Repositions the eight original landmarks around the square and railway; keeps their architecture, colors, rooms and records.</p></details>'}
function bindDistrictSettings(){for(const b of document.querySelectorAll('[data-season]'))b.onclick=async()=>{data.citySeason=b.dataset.season;let pending=save();render();document.querySelector('.district-settings')?.setAttribute('open','');let ok=await pending;cityFeedback(ok?'Season saved.':'Season changed; storage unavailable. Export a backup.',ok)};let reset=document.getElementById('restoreCivicLayout');if(reset)reset.onclick=()=>{if(!confirm('Restore the original landmarks to the new civic layout? Custom buildings and all room records will remain.'))return;for(let [name,id,x,z,w,d,h,style,rotation] of builtinSites){let b=expStore().buildings[id];if(b)Object.assign(b,{x,z,w,d,h,rotation})}save();render()}}
function districtColor(hex,factor=1,offset=0){if(!/^#[0-9a-f]{6}$/i.test(hex))return hex;return '#'+hex.slice(1).match(/../g).map(v=>Math.round(Math.max(0,Math.min(255,parseInt(v,16)*factor+offset))).toString(16).padStart(2,'0')).join('')}
function districtSeed(seed=1){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const districtPosters=[
 {title:['КОТ ЗНАЕТ','СЛИШКОМ','МНОГО'],footer:'МУНИЦИПАЛЬНАЯ БДИТЕЛЬНОСТЬ',icon:'cat',red:'#9b363b'},
 {title:['СНАЧАЛА ЧАЙ','ПОТОМ ДЕЛА'],footer:'СОВЕТ ГОРОДСКОГО БЫТА',icon:'cup',red:'#aa4240'},
 {title:['МЕДВЕДЬ','НЕ ОПАЗДЫВАЕТ'],footer:'ДИСЦИПЛИНА • В ЕЗДЕ',icon:'bear',red:'#a53b3f'},
 {title:['ПОРЯДОК','НАЧИНАЕТСЯ','С МАЛОГО'],footer:'ГОРОДСКАЯ СЛУЖБА',icon:'star',red:'#913338'},
 {title:['ВСЁ В ПОРЯДКЕ','ДАЖЕ КОГДА','НЕТ'],footer:'ОТДЕЛ ОПТИМИЗМА',icon:'sun',red:'#a33a3e'}
];
function makePosterTexture(index){
 let p=districtPosters[index%districtPosters.length],c=document.createElement('canvas');c.width=360;c.height=510;let x=c.getContext('2d');
 x.fillStyle=p.red;x.fillRect(0,0,360,510);x.fillStyle='#eadbc5';x.fillRect(14,14,332,482);x.fillStyle='#122739';x.fillRect(22,22,316,466);
 x.fillStyle=p.red;x.beginPath();x.moveTo(22,22);x.lineTo(338,22);x.lineTo(338,254);x.lineTo(22,325);x.closePath();x.fill();
 x.strokeStyle='#e9d4af';x.lineWidth=3;for(let i=0;i<9;i++){x.beginPath();x.moveTo(180,147);x.lineTo(26+i*38,24);x.stroke()}
 x.fillStyle='#e8d6b5';x.beginPath();x.arc(180,147,93,0,Math.PI*2);x.fill();x.strokeStyle='#142b3a';x.fillStyle='#142b3a';x.lineWidth=10;
 if(p.icon==='cat'){x.beginPath();x.moveTo(117,185);x.lineTo(117,90);x.lineTo(154,122);x.quadraticCurveTo(180,112,207,122);x.lineTo(244,90);x.lineTo(244,185);x.quadraticCurveTo(180,237,117,185);x.fill();x.fillStyle='#e8d6b5';for(let q of [154,206]){x.beginPath();x.ellipse(q,158,9,13,0,0,Math.PI*2);x.fill()}x.fillRect(170,182,20,5)}
 else if(p.icon==='cup'){x.fillRect(118,120,106,72);x.beginPath();x.arc(224,153,32,-Math.PI/2,Math.PI/2);x.stroke();x.fillRect(100,201,157,9);for(let q of [143,179,215]){x.beginPath();x.moveTo(q,107);x.bezierCurveTo(q-19,87,q+20,80,q,65);x.stroke()}}
 else if(p.icon==='bear'){for(let q of [[127,104,30],[232,104,30],[180,148,64]]){x.beginPath();x.arc(...q,0,Math.PI*2);x.fill()}x.fillStyle='#e8d6b5';for(let q of [157,203]){x.beginPath();x.arc(q,143,7,0,Math.PI*2);x.fill()}x.beginPath();x.ellipse(180,168,17,12,0,0,Math.PI*2);x.fill()}
 else{for(let i=0;i<12;i++){let a=i*Math.PI/6;x.beginPath();x.moveTo(180+55*Math.cos(a),147+55*Math.sin(a));x.lineTo(180+80*Math.cos(a),147+80*Math.sin(a));x.stroke()}x.beginPath();x.arc(180,147,42,0,Math.PI*2);x.fill()}
 x.textAlign='center';x.textBaseline='middle';x.fillStyle='#eadbc5';x.font='bold 36px sans-serif';p.title.forEach((s,i)=>{let w=x.measureText(s).width;x.save();x.translate(180,315+i*42);if(w>293)x.scale(293/w,1);x.fillText(s,0,0);x.restore()});x.fillStyle='#b7b8ad';x.font='bold 14px sans-serif';x.fillText(p.footer,180,468,298);
 let r=districtSeed(index+90);for(let i=0;i<2200;i++){x.fillStyle=r()<.5?'rgba(255,232,204,.045)':'rgba(0,0,0,.04)';x.fillRect(r()*360,r()*510,r()*2+.5,r()*2+.5)}
 return c
}
function buildDistrict(sites,season='winter'){
 const S=districtSeasons[season]||districtSeasons.winter,winter=season==='winter',R=districtSeed(7251),faces=[],marks=[],blockers=[],posters=[],world={faces,marks,blockers,posters,season};let transform=p=>p;
 const gray='#adb3b5',stone='#929da3',seam='#72797b',iron='#2c3d49',glass='#28445a',rail='#8a969f',wood='#665044',water='#375c72',darkwater='#274b60';
 function F(v,col,kind='solid',texture){faces.push({v:v.map(transform),col,kind,texture})}
 function B(x,y,z,w,h,d,c,top=c,kind='solid'){if(w<=0||h<=0||d<=0)return;let x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,y1=y+h,a=[x0,y,z0],b=[x1,y,z0],e=[x1,y,z1],f=[x0,y,z1],A=[x0,y1,z0],Q=[x1,y1,z0],E=[x1,y1,z1],L=[x0,y1,z1];if(h>5.5&&Math.max(w,d)>7&&kind==='solid'){
   // Divide the building walls into masonry courses so the offline renderer
   // resolves projecting sills, cornices and upper windows at oblique angles.
   let rows=Math.ceil(h/1.4);
   for(let [p,q] of [[a,b],[b,e],[e,f],[f,a]]){
    let cols=Math.ceil(Math.hypot(q[0]-p[0],q[2]-p[2])/3.5);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
     let P=(u,v)=>[p[0]+(q[0]-p[0])*u,y+h*v,p[2]+(q[2]-p[2])*u];
     let i0=i/cols,i1=(i+1)/cols,j0=j/rows,j1=(j+1)/rows;
     let tone=districtColor(c,1+((i*17+j*13)%7-3)*.006);
     F([P(i0,j0),P(i0,j1),P(i1,j1),P(i1,j0)],tone,kind)
    }
   }
  }else{F([a,A,Q,b],c,kind);F([b,Q,E,e],c,kind);F([e,E,L,f],c,kind);F([f,L,A,a],c,kind)}
  F([A,L,E,Q],top,kind)}
 function rect(x,y,z,w,d,col,kind='ground'){F([[x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2]],col,kind)}
 function cylinder(x,y,z,r0,r1,h,col,n=10,kind='solid'){lathe(x,y,z,[[0,r0],[h,r1]],col,n,kind)}
 function lathe(x,y,z,profile,col,n=12,kind='solid'){for(let j=0;j<profile.length-1;j++){let [y0,r0]=profile[j],[y1,r1]=profile[j+1];for(let i=0;i<n;i++){let a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;F([[x+Math.cos(a)*r0,y+y0,z+Math.sin(a)*r0],[x+Math.cos(a)*r1,y+y1,z+Math.sin(a)*r1],[x+Math.cos(b)*r1,y+y1,z+Math.sin(b)*r1],[x+Math.cos(b)*r0,y+y0,z+Math.sin(b)*r0]],districtColor(col,.92+(i%3)*.045),kind)}}let [yy,rr]=profile.at(-1);if(rr>.02)F(Array.from({length:n},(_,i)=>[x+Math.cos(-i*2*Math.PI/n)*rr,y+yy,z+Math.sin(-i*2*Math.PI/n)*rr]),col,kind)}
 function beam(a,b,r0,r1,col,n=5,kind='solid'){let f=cityNorm(b.map((v,i)=>v-a[i])),up=Math.abs(f[1])>.95?[1,0,0]:[0,1,0],r=cityNorm(cityCross(f,up)),u=cityCross(r,f);let pt=(p,t,rad)=>p.map((v,i)=>v+rad*(Math.cos(t)*r[i]+Math.sin(t)*u[i]));for(let i=0;i<n;i++){let t=i*2*Math.PI/n,q=(i+1)*2*Math.PI/n;F([pt(a,t,r0),pt(b,t,r1),pt(b,q,r1),pt(a,q,r0)],districtColor(col,.88+(i%3)*.055),kind)}}
 function local(x,z,rot,fn){let prev=transform,c=Math.cos(rot),s=Math.sin(rot);transform=p=>prev([x+p[0]*c+p[2]*s,p[1],z-p[0]*s+p[2]*c]);fn();transform=prev}
 function faceAt(z,x0,y0,x1,y1,col,kind='solid'){F([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],col,kind)}
 function archWindow(x,y,z,w,h,trim,light,pointed=false){let r=w/2,base=h-r,inner=w*.35;B(x,y-.14,z+.05,w+.34,.15,.34,trim);B(x,y,z+.04,w+.27,base+.03,.19,trim);faceAt(z+.15,x-inner,y+.12,x+inner,y+base+.03,light,'window');let top=(t,r)=>pointed?Math.sin(t)*r*(1+.43*Math.sin(t)):Math.sin(t)*r;
 for(let i=0;i<10;i++){let a=i*Math.PI/10,b=(i+1)*Math.PI/10,outer=r+.16;F([[x+Math.cos(a)*outer,y+base+top(a,outer),z+.18],[x+Math.cos(b)*outer,y+base+top(b,outer),z+.18],[x+Math.cos(b)*inner,y+base+top(b,inner),z+.19],[x+Math.cos(a)*inner,y+base+top(a,inner),z+.19]],districtColor(trim,1+(i%2)*.07));F([[x,y+base,z+.16],[x+Math.cos(a)*inner,y+base+top(a,inner),z+.16],[x+Math.cos(b)*inner,y+base+top(b,inner),z+.16]],light,'window')}
 B(x,y+.16,z+.19,.09,base+.45,.07,districtColor(trim,.64));B(x,y+base*.58,z+.19,w*.72,.07,.07,districtColor(trim,.64))}
 function sash(x,y,z,w,h,trim,light,decoration=true){B(x,y-.10,z+.035,w+.34,h+.24,.21,trim);faceAt(z+.145,x-w*.41,y+.04,x+w*.41,y+h-.10,light,'window');B(x,y+.04,z+.17,.08,h-.11,.08,districtColor(trim,.62));B(x,y+h*.56,z+.17,w*.83,.075,.08,districtColor(trim,.62));B(x,y-.17,z+.14,w+.54,.16,.42,trim);if(decoration)B(x,y+h+.14,z+.07,w+.45,.16,.28,trim)}
 function windowColor(p,idx){return idx%7===0||idx%11===0?p.windows:glass}
 function quoins(x,z,h,trim){for(let y=.8;y<h-.6;y+=1.1)B(x,y,z,.55+(Math.floor(y)%2)*.2,.48,.24,trim)}
 function steps(x,z,w,n=4){for(let i=0;i<n;i++)B(x,.07,z+i*.55,w+(n-i)*.38,.17*(n-i),.7,districtColor(stone,1.10))}
 function column(x,y,z,h,r,trim){B(x,y,z,r*2.8,.23,r*2.8,trim);cylinder(x,y+.23,z,r*1.07,r*.84,h-.71,trim,8);cylinder(x,y+h-.48,z,r*.87,r*1.3,.25,trim,8);B(x,y+h-.23,z,r*2.65,.23,r*2.65,trim)}
 function cornice(x,y,z,w,d,trim,roof){B(x,y,z,w+.20,.22,d+.20,trim);B(x,y+.22,z,w+.7,.28,d+.7,trim);B(x,y+.50,z,w+.95,.16,d+.95,roof);if(winter)B(x,y+.67,z,w+.85,.09,d+.85,'#d5e0e9')}
 function gabled(x,y,z,w,d,rise,roof,trim){let l=x-w/2,r=x+w/2,a=z-d/2,b=z+d/2,Y=y+rise;F([[l,y,a],[r,y,a],[x,Y,a]],trim);F([[r,y,b],[l,y,b],[x,Y,b]],trim);F([[l,y,a],[x,Y,a],[x,Y,b],[l,y,b]],roof);F([[x,Y,a],[r,y,a],[r,y,b],[x,Y,b]],districtColor(roof,.84));if(winter){F([[l+.18,y+.12,a+.10],[x,Y+.12,a+.10],[x,Y+.12,b-.10],[l+.18,y+.12,b-.10]],'#d7e0e8');F([[x,Y+.12,a+.10],[r-.18,y+.12,a+.10],[r-.18,y+.12,b-.10],[x,Y+.12,b-.10]],'#c7d5df')}}
 function hip(x,y,z,w,d,rise,roof){let l=x-w/2,r=x+w/2,a=z-d/2,b=z+d/2,rx=Math.max(.6,w*.22);let P=[x-rx,y+rise,z],Q=[x+rx,y+rise,z];F([[l,y,a],[r,y,a],Q,P],roof);F([[r,y,b],[l,y,b],P,Q],districtColor(roof,.88));F([[l,y,b],[l,y,a],P],districtColor(roof,.93));F([[r,y,a],[r,y,b],Q],districtColor(roof,.82));if(winter){let col='#cbd7df';F([[l+.22,y+.09,a+.22],[r-.22,y+.09,a+.22],[Q[0],Q[1]+.1,Q[2]],[P[0],P[1]+.1,P[2]]],col);F([[r-.22,y+.09,b-.22],[l+.22,y+.09,b-.22],[P[0],P[1]+.1,P[2]],[Q[0],Q[1]+.1,Q[2]]],districtColor(col,.9))}}
 function balustrade(x,y,z,w,c){B(x,y,z,w,.2,.45,c);B(x,y+.79,z,w,.18,.45,c);for(let i=-w/2+.30;i<w/2;i+=.63)cylinder(x+i,y+.2,z,.17,.11,.59,c,6)}
 function door(x,y,z,w,h,p,arched=false){if(arched)archWindow(x,y,z,w,h,p.trim,p.door);else{B(x,y,z,w+.46,h+.34,.24,p.trim);faceAt(z+.13,x-w/2,y+.10,x+w/2,y+h,p.door);B(x,y+.10,z+.16,.10,h-.10,.08,p.trim)}for(let s of [-1,1])B(x+s*.21,y+h*.47,z+.21,.08,.30,.08,p.metal)}
 function poster(x,y,z,w,h,id){let tex=id%districtPosters.length;B(x,y-.08,z,w+.14,h+.16,.12,iron);F([[x-w/2,y+h,z+.08],[x+w/2,y+h,z+.08],[x+w/2,y,z+.08],[x-w/2,y,z+.08]],'#ffffff','poster',tex)}
 function masonry(w,d,h,p,style){B(0,0,0,w,h,d,p.facade);B(0,0,0,w+.5,.62,d+.5,districtColor(p.trim,.83));for(let y=1.2;y<h-.9;y+=3.4){B(0,y-.18,0,w+.08,.14,d+.08,districtColor(p.trim,.83))}
  for(let k=0;k<4;k++){let front=k%2===0,ww=front?w:d,dd=front?d:w,rotation=k*Math.PI/2;local(0,0,rotation,()=>{let z=dd/2,span=ww*.42,cols=Math.max(2,Math.floor(ww/3.25));for(let row=0,y=1.28;y+2.1<h-.48;row++,y+=3.38){for(let i=0;i<cols;i++){let x=-(span)+(2*span)*(i+.5)/cols;if(row===0&&Math.abs(x)<1.6&&k===0)continue;let light=windowColor(p,i+row*cols+k*11);if(row===0&&['empire','neoclassical','residential','kremlin','industrial'].includes(style))archWindow(x,y,z,1.55,2.20,p.trim,light);else sash(x,y,z,1.44,1.98,p.trim,light,style!=='constructivist'&&style!=='futurist')}}quoins(-ww/2+.28,z,h,p.trim);quoins(ww/2-.28,z,h,p.trim)})}
  cornice(0,h,0,w,d,p.trim,p.roof)}
 function empire(b,p,w,d,h){let wingH=h*.72,towerW=w*.43,towerD=d*.77;
  local(-w*.28,0,0,()=>masonry(w*.44,d,wingH,p,'empire'));local(w*.28,0,0,()=>masonry(w*.44,d,wingH,p,'empire'));
  masonry(towerW,towerD,h,p,'empire');let z=d/2+1.15;B(0,0,z,w*.47,.64,3,p.trim);steps(0,z+2.0,w*.43,5);
  for(let i=0;i<6;i++)column(-w*.2+i*w*.08,.64,z+1.02,wingH*.65,.35,p.trim);
  B(0,wingH*.65+.64,z,w*.49,.65,3.6,p.trim);balustrade(0,wingH*.65+1.34,z+1.65,w*.46,p.trim);door(0,.65,towerD/2,3.2,4.1,p,true);
  for(let x of [-w*.31,w*.31])poster(x,.9,d/2+.28,1.8,2.55,x<0?0:3);
  B(0,h+.66,0,towerW*.88,2.0,towerD*.80,p.facade);
  for(let k=0;k<4;k++)local(0,0,k*Math.PI/2,()=>{let ww=k%2?towerD*.8:towerW*.88,dd=k%2?towerW*.88:towerD*.8;for(let j=0;j<3;j++)sash((j-1)*ww*.27,h+.96,dd/2,.73,1.24,p.trim,windowColor(p,j+k*3),false)});
  cornice(0,h+2.67,0,towerW*.88,towerD*.8,p.trim,p.roof);B(0,h+3.35,0,towerW*.57,3.1,towerD*.50,p.facade);
  for(let k=0;k<4;k++)local(0,0,k*Math.PI/2,()=>{let ww=k%2?towerD*.5:towerW*.57,dd=k%2?towerW*.57:towerD*.5;for(let j=-1;j<=1;j++)archWindow(j*ww*.24,h+3.7,dd/2,.80,2.02,p.trim,windowColor(p,j+2+k))});
  cornice(0,h+6.45,0,towerW*.57,towerD*.50,p.trim,p.roof);cylinder(0,h+7.13,0,2.0,.4,5.7,p.roof,8);beam([0,h+12.7,0],[0,h+15.5,0],.12,.045,p.metal,6);return h+15.6
 }
 function classical(b,p,w,d,h){let mainH=h*.87;masonry(w,d,mainH,p,'neoclassical');let z=d/2+1.2;steps(0,z+2,w*.64,4);B(0,.67,z,w*.67,.55,3.8,p.trim);for(let i=0;i<6;i++)column(-w*.28+i*w*.112,1.22,z+1.3,mainH*.71,.42,p.trim);B(0,mainH*.71+1.22,z,w*.72,.70,4.3,p.trim);gabled(0,mainH*.71+1.92,z,w*.75,4.6,2.75,p.roof,p.trim);door(0,.7,d/2,2.8,4.00,p,true);hip(0,mainH+.68,0,w+.75,d+.75,h*.16,p.roof);for(let x of [-w*.36,w*.36])poster(x,.83,d/2+.22,1.65,2.35,3);return mainH+h*.16+.7}
 function fortress(b,p,w,d,h){let mainH=h*.65;masonry(w*.84,d*.76,mainH,p,'kremlin');let tx=w*.39,tz=d*.34,tw=w*.20,td=d*.21,th=h*.95;
 for(let x of [-tx,tx])for(let z of [-tz,tz])local(x,z,0,()=>{B(0,0,0,tw,th,td,p.facade);B(0,0,0,tw+.35,.6,td+.35,p.trim);for(let y=2;y<th-1;y+=3.3){archWindow(0,y,td/2,1.4,2.2,p.trim,windowColor(p,Math.floor(y)));local(0,0,Math.PI,()=>archWindow(0,y,td/2,1.4,2.2,p.trim,glass))}cornice(0,th,0,tw,td,p.trim,p.roof);for(let i=-tw/2+.3;i<tw/2;i+=.8){B(i,th+.66,td/2,.47,.65,.5,p.trim);B(i,th+.66,-td/2,.47,.65,.5,p.trim)}cylinder(0,th+1.3,0,tw*.56,.08,h*.51,p.roof,4);cylinder(0,th+1.3+h*.51,0,.19,.09,1.25,p.metal,6)});
 B(0,1,d*.39,w*.70,mainH*.40,.55,p.facade);for(let i=-w*.34;i<w*.34;i+=1.15)B(i,1+mainH*.40,d*.39,.63,.65,.64,p.trim);door(0,.65,d*.40,3,4.35,p,true);steps(0,d*.40+1.8,4.4,4);poster(-w*.22,.80,d*.39+.39,1.65,2.25,0);poster(w*.22,.80,d*.39+.39,1.65,2.25,4);return th+1.3+h*.51+1.25}
 function onion(x,y,z,r,h,p){let profile=[[0,r*.36],[h*.10,r*.65],[h*.26,r*.96],[h*.43,r],[h*.57,r*.88],[h*.70,r*.64],[h*.83,r*.33],[h*.95,r*.08],[h,.015]];lathe(x,y,z,profile,p.metal,20);for(let i=0;i<10;i++){let a=i*Math.PI*2/10;for(let j=0;j<profile.length-1;j++){let [yy,rr]=profile[j],[qy,qr]=profile[j+1];beam([x+Math.cos(a)*(rr+.035),y+yy,z+Math.sin(a)*(rr+.035)],[x+Math.cos(a)*(qr+.035),y+qy,z+Math.sin(a)*(qr+.035)],.04,.035,districtColor(p.metal,1.38),4)}}beam([x,y+h,z],[x,y+h+1.6,z],.085,.055,p.metal,6);beam([x-.46,y+h+1.13,z],[x+.46,y+h+1.13,z],.065,.065,p.metal,5)}
 function cathedral(b,p,w,d,h,gothic=false){let nave=h*.76;B(0,0,0,w*.58,nave,d*.92,p.facade);B(0,0,-d*.07,w*.96,nave*.68,d*.44,p.facade);B(0,0,0,w*.63,.55,d*.97,p.trim);for(let s of [-1,1])local(s*w*.29,0,s*Math.PI/2,()=>{for(let z of [-d*.29,0,d*.29])archWindow(z,nave*.20,.03,2.0,nave*.57,p.trim,windowColor(p,Math.floor(z+30)),gothic)});
  cornice(0,nave,0,w*.59,d*.93,p.trim,p.roof);gabled(0,nave+.65,0,w*.64,d*.94,h*.23,p.roof,p.trim);
  if(gothic){for(let x of [-w*.31,w*.31])local(x,d*.33,0,()=>{let r=w*.19;B(0,0,0,r,nave+h*.53,r,p.facade);for(let y=2;y<nave+h*.53-2;y+=3.9)archWindow(0,y,r/2,1.3,2.7,p.trim,p.windows,true);for(let a of [-1,1])B(a*r/2,0,r/2,.45,nave+h*.53,.45,p.trim);cornice(0,nave+h*.53,0,r,r,p.trim,p.roof);cylinder(0,nave+h*.53+.65,0,r*.72,.02,h*.66,p.roof,8);beam([0,nave+h*1.19+.65,0],[0,nave+h*1.19+2.0,0],.075,.04,p.metal,5)});for(let q of [-1,1])for(let z of [-d*.31,0,d*.31])local(q*w*.29,z,0,()=>{B(q*.9,0,0,1.3,nave*.77,1.1,p.trim);beam([q*1.3,nave*.73,0],[0,nave*.98,0],.31,.25,p.trim,5)});cylinder(0,nave+h*.18,0,1.25,.02,h*.68,p.roof,8);archWindow(0,nave*.55,d*.466,3.1,3,p.trim,p.windows,true);door(0,.45,d*.466,2.6,4.9,p,true);steps(0,d*.49+1.3,4.3,4);return nave+h*1.2+2}
  let towers=[[0,-d*.04,w*.18,h*.31,h*.65],[-w*.28,-d*.22,w*.106,h*.23,h*.43],[w*.28,-d*.22,w*.106,h*.23,h*.43],[-w*.28,d*.23,w*.106,h*.22,h*.40],[w*.28,d*.23,w*.106,h*.22,h*.40]];
  for(let [x,z,r,th,dh] of towers){let start=nave*.80;local(x,z,0,()=>{cylinder(0,start,0,r*1.03,r*1.03,th,p.facade,12);cylinder(0,start+th-.35,0,r*1.17,r*1.17,.35,p.trim,12);for(let i=0;i<8;i++)local(0,0,i*Math.PI/4,()=>archWindow(0,start+.28,r*1.04,.58,Math.max(1.3,th-.65),p.trim,p.windows));onion(0,start+th,0,r*1.2,dh,p)})}
  // Round apse, side entrance and a stone portico.
  cylinder(0,0,-d*.47,w*.18,w*.18,nave*.62,p.facade,14);cylinder(0,nave*.62,-d*.47,w*.20,.02,h*.25,p.roof,14);B(0,.44,d*.53,w*.42,.6,2.1,p.trim);door(0,1.0,d*.465,2.7,4.3,p,true);for(let q of [-1,1])column(q*w*.17,.83,d*.53+1.0,4.2,.32,p.trim);gabled(0,5.03,d*.53,w*.45,2.8,1.8,p.roof,p.trim);steps(0,d*.53+2.2,w*.39,5);return nave*.8+h*.31+h*.65+1.6
 }
 function brutalist(b,p,w,d,h,style){let mainH=h*.89;B(0,0,0,w*.82,mainH,d*.86,p.facade);B(0,0,0,w+.38,.45,d+.38,p.trim);for(let side of [-1,1])local(side*w*.35,0,0,()=>{B(0,0,0,w*.23,h,d*.94,districtColor(p.facade,.86));cornice(0,h,0,w*.23,d*.94,p.trim,p.roof)});
  for(let k=0;k<4;k++)local(0,0,k*Math.PI/2,()=>{let ww=k%2?d*.86:w*.82,dd=k%2?w*.82:d*.86,z=dd/2;for(let y=1.6;y<mainH-1;y+=3.1){faceAt(z+.07,-ww*.45,y,ww*.45,y+1.55,style==='futurist'?'#315b73':glass,'window');B(0,y+1.62,z+.15,ww*.92,.33,.48,p.trim);for(let i=-ww*.43;i<=ww*.44;i+=2.6)B(i,y,z+.17,.15,1.58,.16,p.trim)}for(let i=-ww*.43;i<ww*.45;i+=4.2)B(i,0,z+.40,.42,mainH,.65,p.trim)});
  cornice(0,mainH,0,w*.82,d*.86,p.trim,p.roof);B(0,h+.1,0,w*.39,2.8,d*.48,p.roof);cornice(0,h+2.9,0,w*.39,d*.48,p.trim,p.roof);B(0,.5,d*.58,w*.52,.65,4.1,p.roof);for(let x of [-w*.21,w*.21])column(x,0,d*.61,3.5,.22,p.trim);B(0,3.5,d*.58,w*.57,.6,4.4,p.trim);if(style==='futurist'){faceAt(d*.58+2.22,-w*.28,3.56,w*.28,3.8,p.windows,'emissive')}door(0,.65,d*.431,3.3,3.15,p);poster(-w*.39,.7,d*.475+.17,1.65,2.30,1);poster(w*.39,.7,d*.475+.17,1.65,2.30,4);return h+3.6}
 function residential(b,p,w,d,h){masonry(w,d,h*.86,p,'residential');hip(0,h*.86+.65,0,w+.7,d+.7,h*.27,p.roof);for(let s of [-1,1])B(s*w*.26,h*.96,0,.75,h*.26,1.2,p.facade);for(let x of [-w*.27,0,w*.27]){B(x,h*.87+.7,d*.30,2.5,1.9,2.0,p.facade);gabled(x,h*.87+2.6,d*.30,2.8,2.3,1.3,p.roof,p.trim);sash(x,h*.87+.9,d*.30+1.05,1.2,1.31,p.trim,glass)}door(0,.4,d/2,2.2,3.3,p,true);steps(0,d/2+1.2,3.5,3);poster(-w*.37,.73,d/2+.22,1.65,2.3,2);return h*1.15+1}
 function station(b,p,w,d,h){let wingH=h*.70;local(-w*.27,0,0,()=>masonry(w*.45,d,wingH,p,'industrial'));local(w*.27,0,0,()=>masonry(w*.45,d,wingH,p,'industrial'));B(0,0,0,w*.32,h,d*.89,p.facade);cornice(0,h,0,w*.32,d*.89,p.trim,p.roof);for(let y=1.4;y<h-1;y+=3.5)archWindow(0,y,d*.447,2.7,2.8,p.trim,p.windows);gabled(0,h+.68,0,w*.37,d*.95,2.9,p.roof,p.trim);door(0,.55,d*.447,3.2,4.2,p,true);steps(0,d*.46+1.6,w*.45,4);
  // Clock with raised rim and tick marks.
  let z=d*.49,cy=h+.95;cylinder(0,h+.68,-d*.34,1.23,.05,3.4,p.roof,8);let ring=Array.from({length:24},(_,i)=>[Math.cos(i*Math.PI/12)*1.14,cy+Math.sin(i*Math.PI/12)*1.14,z]);F(ring,'#d9d2b6');for(let i=0;i<12;i++){let a=i*Math.PI/6;beam([Math.cos(a)*.87,cy+Math.sin(a)*.87,z+.02],[Math.cos(a)*1.04,cy+Math.sin(a)*1.04,z+.02],.045,.045,p.door,4)}beam([0,cy,z+.05],[-.36,cy+.59,z+.05],.047,.03,p.door,4);beam([0,cy,z+.05],[.78,cy-.21,z+.05],.044,.02,p.door,4);poster(-w*.34,.7,d/2+.23,1.8,2.55,2);poster(w*.34,.7,d/2+.23,1.8,2.55,4);return h+4.1}
 // Land parcels: two banks, dark river between them, stepped retaining walls, promenades.
 rect(0,-.11,6,300,230,S.grass);rect(0,-.11,-170,300,56,S.grass);
 rect(0,-1.15,-126,300,34,water,'water');for(let z of [-109.7,-142.1]){B(0,-1.18,z,300,1.28,1.1,stone);B(0,.10,z,300,.20,1.6,gray);rect(0,.04,z+(z>-120?2:-2),300,5.2,S.path)}
 for(let i=0;i<95;i++){let x=-147+R()*294,z=-140+R()*29,len=1+R()*8;rect(x,-1.137+R()*.003,z,len,.10+R()*.27,districtColor(water,.86+R()*.34),'water')}
 // Boulevards and sidewalks. Paved square is a single coherent open public space.
 function road(x,z,w,d,axis){rect(x,.01,z,w+2.9,d+2.9,S.path);rect(x,.026,z,w,d,S.road);let len=axis==='z'?d:w;for(let u=-len/2+3;u<len/2-3;u+=8){if(axis==='z')rect(x,.031,z+u,.15,3.1,'#a9a89b');else rect(x+u,.031,z,3.1,.15,'#a9a89b')}}
 for(let x of [-26,25,73,-73])road(x,-3,7.6,210,'z');for(let z of [-60,34,67])road(0,z,213,7.8,'x');
 road(-23,-89,7.7,36,'z');road(-23,-160,7.7,39,'z');
 // Granite square, geometric paving, low planter islands and a fountain.
 rect(0,.065,5,45,44,S.stone);rect(0,.078,5,42,41,districtColor(S.stone,.90));
 for(let i=-20;i<=20;i+=2.5)rect(i,.085,5,.065,40,seam);for(let i=-14;i<=24;i+=2.5)rect(0,.086,i,40,.065,seam);
 for(let x of [-20,20])rect(x,.093,5,.5,41,districtColor(S.stone,1.22));for(let z of [-15,25])rect(0,.093,z,40,.5,districtColor(S.stone,1.22));
 // Circular fountain with rim, basin and center column, frozen surface in winter.
 cylinder(0,.09,4,4.4,4.4,.42,districtColor(stone,1.15),24);cylinder(0,.51,4,3.93,3.93,.06,winter?'#b6ccd9':'#457e98',24,winter?'solid':'water');
 for(let i=0;i<24;i++){let a=i*Math.PI/12,b=(i+1)*Math.PI/12;let r=4.28;beam([Math.cos(a)*r,.55,4+Math.sin(a)*r],[Math.cos(b)*r,.55,4+Math.sin(b)*r],.17,.17,gray,5)}
 cylinder(0,.57,4,1.03,.68,.83,gray,12);cylinder(0,1.4,4,.66,.37,.8,gray,12);cylinder(0,2.2,4,1.18,.36,.22,stone,12);if(!winter){beam([0,2.39,4],[0,3.7,4],.045,.035,'#b4d9df',5,'water');for(let i=0;i<8;i++){let a=i*Math.PI/4;beam([0,3.37,4],[Math.cos(a)*2.8,.57,4+Math.sin(a)*2.8],.035,.025,'#91bbca',4,'water')}}
 function planter(x,z,w,d){B(x,.10,z,w,.37,d,districtColor(S.stone,.73));rect(x,.48,z,w-.38,d-.38,S.grass,'solid')}
 for(let x of [-14,14])for(let z of [-7,16])planter(x,z,6.1,4.5);
 // Rail corridor beside the station. Tracks exit the far map edge; bridge spans the river.
 const trackX=[53,60];function railLine(x,z0,z1,y){for(let z=z0;z<z1;z+=1.65)B(x,y,z,2.5,.12,.29,'#6b5b52');for(let q of [-.78,.78])B(x+q,y+.12,(z0+z1)/2,.12,.15,z1-z0,rail)}
 rect(56.5,.035,-84,17,54,'#777675');rect(56.5,.04,-164,17,42,'#777675');for(let x of trackX){railLine(x,-110,-52,.05);railLine(x,-188,-142,.05)}
 B(56.5,-.40,-126,16,.46,34,stone);for(let x of trackX)railLine(x,-142,-110,.06);
 for(let z of [-136,-126,-116]){B(56.5,-1.1,z,9,1.05,2.5,districtColor(stone,.88));for(let x of [49.0,64.0])B(x,-1.15,z,1.05,4.6,1.0,stone)}
 for(let x of [49,64]){beam([x,.42,-142],[x,.42,-110],.17,.17,iron,5);beam([x,3.5,-142],[x,3.5,-110],.18,.18,iron,5);for(let z=-142;z<-110;z+=4){beam([x,.45,z],[x,3.5,z+2],.13,.13,iron,4);beam([x,3.5,z+2],[x,.45,z+4],.13,.13,iron,4);beam([x,.45,z],[x,3.5,z],.10,.10,iron,4)}}
 for(let z=-142;z<=-110;z+=8)beam([49,3.5,z],[64,3.5,z],.13,.13,iron,5);
 // Separate stone road bridge with sidewalks and ornamental lamps.
 B(-23,-.25,-126,10.6,.45,34,stone);rect(-23,.21,-126,7.6,34,S.road,'solid');for(let x of [-28,-18]){B(x,.20,-126,.48,.60,34,stone);for(let z=-141;z<=-111;z+=3.5)B(x,.80,z,.66,.30,.66,gray)}
 for(let z of [-136,-126,-116]){B(-23,-1.1,z,9.8,.95,2.2,stone);B(-23,-1.1,z,3,1.08,3.2,gray)}
 // Station platforms and glazed shed.
 for(let x of [48.8,56.5,64.25]){let w=x===56.5?3.7:2.65;B(x,.04,-83,w,.55,44,districtColor(S.stone,.87));rect(x,.597,-83,w-.18,43.8,S.path,'solid');for(let sign of [-1,1])rect(x+sign*(w/2-.14),.61,-83,.10,43.6,'#e2b549','solid')}
 for(let z=-103;z<=-63;z+=6.6){for(let x of [47.6,65.5])B(x,.57,z,.27,5.1,.27,iron);let points=Array.from({length:10},(_,i)=>{let a=i*Math.PI/9;return [56.55+9*Math.cos(a),5.55+3.9*Math.sin(a),z]});for(let i=0;i<9;i++)beam(points[i],points[i+1],.125,.125,iron,5)}
 for(let i=0;i<12;i++){let a=i*Math.PI/12,b=(i+1)*Math.PI/12;let x0=56.55+9*Math.cos(a),x1=56.55+9*Math.cos(b),y0=5.55+3.9*Math.sin(a),y1=5.55+3.9*Math.sin(b);F([[x0,y0,-104],[x1,y1,-104],[x1,y1,-62],[x0,y0,-62]],i%3===0?'#486571':'#637b86','roofGlass');beam([x0,y0,-104],[x0,y0,-62],.10,.10,iron,5)}
 // A parked train: three connected cars, roof curvature, doors, windows, bogies and carriage stripe.
 for(let z of [-98,-85,-72]){let x=53,col='#354c5d';B(x,.54,z,2.72,2.95,12.45,col);B(x,3.49,z,2.85,.35,12.5,'#929ca4');B(x,.92,z,2.77,.19,12.48,'#a43f43');for(let s of [-1,1]){for(let dz=-4.5;dz<=4.5;dz+=1.85){let xx=x+s*1.375;F([[xx,1.64,z+dz-.70],[xx,1.64,z+dz+.70],[xx,2.73,z+dz+.70],[xx,2.73,z+dz-.70]],'#e2ab6f','emissive')}for(let dz of [-5.4,5.4]){B(x+s*1.40,1.10,z+dz,.10,2.2,1.0,'#a2a9ae');B(x+s*1.466,1.95,z+dz,.09,.85,.68,glass)}}for(let dz of [-4.3,4.3])B(x,.20,z+dz,2.35,.40,2.2,iron)}
 // The landmark models use the same local coordinates for all custom styles.
 for(let b of sites){let {x,z,w,d,h,palette:p,style}=b,rotation=(b.rotation||0)*Math.PI/180,top;
  local(x,z,rotation,()=>{rect(0,.04,0,w+5.2,d+5.2,S.path);B(0,.04,0,w+2.2,.23,d+2.2,districtColor(S.stone,.87));if(style==='empire')top=empire(b,p,w,d,h);else if(style==='kremlin')top=fortress(b,p,w,d,h);else if(style==='neoclassical')top=classical(b,p,w,d,h);else if(style==='ecclesiastical'||style==='gothic')top=cathedral(b,p,w,d,h,style==='gothic');else if(['brutalist','constructivist','futurist'].includes(style))top=brutalist(b,p,w,d,h,style);else if(style==='industrial')top=station(b,p,w,d,h);else top=residential(b,p,w,d,h)});
  marks.push({id:b.id,name:b.name,p:[x,top+1.7,z]});let a=Math.abs(Math.cos(rotation)),s=Math.abs(Math.sin(rotation));blockers.push({x,z,w:w*a+d*s+2,d:d*a+w*s+2})
 }
 // Perimeter housing blocks, kept clear of user buildings, river, rail, and central square.
 function occupied(x,z,r=0){return blockers.some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.d/2+r)}
 for(let x of [-101,-58,-12,92,108])for(let z of [-82,-47,15,49,91]){if(occupied(x,z,10)||Math.abs(x)<28&&z<31&&z>-62||x>43&&x<69&&z<-52)continue;let w=12+R()*4,d=10+R()*3,h=7+R()*8,p={facade:['#827b72','#8b8580','#6b7b83','#8c9188'][Math.floor(R()*4)],roof:'#354750',trim:'#adb1ac',metal:'#685d4f',door:'#3b4549',windows:'#ddb87f'};local(x,z,0,()=>{B(0,0,0,w,h,d,p.facade);cornice(0,h,0,w,d,p.trim,p.roof);hip(0,h+.68,0,w+.5,d+.5,2.7,p.roof);for(let k=0;k<4;k++)local(0,0,k*Math.PI/2,()=>{let ww=k%2?d:w,dd=k%2?w:d;for(let y=1.3;y<h-2;y+=3.0)for(let xx=-ww/2+1.5;xx<ww/2-1;xx+=2.8){B(xx,y,dd/2+.025,1.22,1.74,.14,p.trim);faceAt(dd/2+.11,xx-.50,y+.10,xx+.50,y+1.66,R()<.18?p.windows:glass,'window')}})});blockers.push({x,z,w,d})}
 // Layered trees: tapered bark limbs, secondary branches, delicate twigs and irregular crown clusters.
 function crown(cx,cy,cz,rx,ry,rz,col){let rings=[[-.80,.45],[-.32,.88],[.23,1],[.68,.67],[1,.05]],n=7,phase=R()*Math.PI*2;let pts=rings.map(([y,r],j)=>Array.from({length:n},(_,i)=>{let a=i*2*Math.PI/n+phase+(j%2)*.20,rr=r*(.86+R()*.28);return[cx+Math.cos(a)*rx*rr,cy+ry*y,cz+Math.sin(a)*rz*rr]}));for(let j=0;j<pts.length-1;j++)for(let i=0;i<n;i++){let k=(i+1)%n;F([pts[j][i],pts[j+1][i],pts[j+1][k],pts[j][k]],districtColor(col,.83+R()*.23),'foliage')}F(pts[0].slice().reverse(),districtColor(col,.72),'foliage')}
 function tree(x,z,size=1,evergreen=false,detail=false){
  // Earth rings, mulch and layered contact shading are geometry, not sprites.
  let radius=(evergreen?1.5:1.18)*size;
  for(let [r,y,col] of [[radius,.012,districtColor(S.grass,.85)],[radius*.72,.018,winter?'#a5b6c0':'#665b45']])F(Array.from({length:12},(_,i)=>[x+Math.cos(-i*Math.PI/6)*r,y,z+Math.sin(-i*Math.PI/6)*r]),col,'ground');
  let rr=districtSeed(Math.floor((x+200)*173+(z+200)*17)),height=(4.9+rr()*2.2)*size,trunk='#6a5141',baseR=.22*size;let offX=(rr()-.5)*.50,offZ=(rr()-.5)*.50;
  beam([x,0,z],[x+offX,height*.63,z+offZ],baseR,.09*size,trunk,6);beam([x+offX,height*.63,z+offZ],[x+offX*.6,height*.98,z+offZ*.5],.10*size,.025*size,trunk,5);
  if(evergreen){for(let j=0;j<3;j++){let y=height*(.21+j*.20),r=height*(.31-j*.065);cylinder(x,y,z,r,.05,height*.54,winter?'#6a8c85':'#365c48',10,'foliage');if(winter)cylinder(x,y+.2,z,r*.91,.03,height*.50,'#c1d0dc',10,'foliage')}return}
  for(let i=0;i<7;i++){let a=i*2.399+rr()*.38,yy=height*(.34+rr()*.26),length=size*(1.65+rr()*.8),A=[x+offX*.6,yy,z+offZ*.6],C=[x+Math.cos(a)*length*.7,yy+height*.22,z+Math.sin(a)*length*.7],D=[x+Math.cos(a)*length,Math.min(height*1.09,yy+height*.40),z+Math.sin(a)*length];beam(A,C,.12*size,.065*size,trunk,5);beam(C,D,.064*size,.027*size,trunk,4);
   for(let k=0;k<2;k++){let angle=a+(k?-.8:.9),E=[C[0]+Math.cos(angle)*length*.65,C[1]+height*(.17+rr()*.1),C[2]+Math.sin(angle)*length*.65];beam(C,E,.045*size,.014*size,trunk,4);if(!winter&&detail){let color=S.leaf[(i+k+1)%S.leaf.length];crown(E[0],E[1]-.18*size,E[2],.66*size,.62*size,.66*size,color)}if(winter){let twig=[E[0]+Math.cos(angle+.4)*.50*size,E[1]+.68*size,E[2]+Math.sin(angle+.4)*.5*size];beam(E,twig,.018*size,.006*size,trunk,3);beam([C[0],C[1]+.063*size,C[2]],[E[0],E[1]+.022*size,E[2]],.043*size,.013*size,'#c4d5df',3)}}
   if(!winter){let color=S.leaf[(i+Math.floor(rr()*S.leaf.length))%S.leaf.length];crown(D[0],D[1]-.35*size,D[2],1.16*size,.92*size,1.18*size,color)}
  }
  if(!winter){crown(x+offX,height*.93,z+offZ,1.35*size,1.1*size,1.36*size,S.leaf[0]);crown(x+offX*.3,height*.78,z,1.25*size,1.1*size,1.27*size,S.leaf[2])}
  else{for(let i=0;i<4;i++){let a=i*Math.PI*.5;beam([x+Math.cos(a)*.12,.12,z+Math.sin(a)*.12],[x+Math.cos(a)*.57,.04,z+Math.sin(a)*.57],.13,.03,'#859297',4)}}
 }
 function bench(x,z,rot=0){local(x,z,rot,()=>{for(let a of [-.75,.75]){B(a,.08,0,.17,.62,.63,iron);beam([a,.69,-.29],[a,1.12,-.35],.075,.075,iron,4)}for(let j=0;j<4;j++)B(0,.62,-.27+j*.17,2,.12,.13,wood);for(let j=0;j<3;j++)B(0,.83+j*.13,-.35,2,.11,.14,wood)})}
 function lamp(x,z,rot=0,posterId=-1){local(x,z,rot,()=>{cylinder(0,.06,0,.24,.18,.40,iron,8);cylinder(0,.46,0,.12,.075,3.8,iron,8);beam([0,4.08,0],[.57,4.42,0],.09,.065,iron,6);B(.65,4.33,0,.38,.43,.38,'#e3bf87','#e2c388','emissive');cylinder(.65,4.77,0,.32,.04,.26,iron,6);if(posterId>=0){beam([-.12,3.14,0],[1.08,3.14,0],.055,.055,iron,4);poster(.53,1.80,.025,1.03,1.28,posterId);local(.53,0,Math.PI,()=>poster(0,1.8,.09,1.03,1.28,posterId))}})}
 for(let x of [-14,14])for(let z of [-7,16])tree(x,z,1.03,false,true);
 for(let x of [-20,20])for(let z of [-13,0,12,23]){lamp(x,z,x<0?0:Math.PI,(Math.floor(z+13)+Math.abs(x))%5);if(z===0||z===12)bench(x*.88,z,x<0?Math.PI/2:-Math.PI/2)}
 for(let z of [-94,-80,-67,-47,-33,39,54,76,91])for(let x of [-32,31])if(!occupied(x,z,3)&&!(x>40&&z<-52)){tree(x,z,.77+R()*.30);lamp(x+(x>0?2:-2),z+3,0,Math.abs(Math.floor(z))%5===0?Math.abs(Math.floor(z))%5:-1)}
 for(let x of [-89,-58,-45,-10,6,40,84,101])for(let z of [40,76])if(!occupied(x,z,4)){tree(x,z,.88+R()*.28,(Math.floor(x+z)%5===0));if(z===40)bench(x,z+2.4,Math.PI)}
 for(let x of [-108,-92,-77,-60,-46,-8,8,24,84,102])if(!occupied(x,-103,4)){tree(x,-103,.76+R()*.25,Math.abs(x)%3===0);if(x%2===0)lamp(x+2,-104,Math.PI/2,2)}
 for(let x of [-106,-78,-46,-11,16,34,83,113])tree(x,-153,.83+R()*.36,true);
 for(let z of [-105,-146]){lamp(-28.6,z,0,1);lamp(-17.5,z,Math.PI,4)}
 for(let z of [-58,-73,-90,-104])lamp(45.5,z,Math.PI/2,z===-73?2:-1);
 // Public gardens occupy the remaining civic parcels instead of empty fields.
 // Each is a small composition of path, flower borders and staggered grove.
 function garden(cx,cz,w,d,id){
   if(occupied(cx,cz,Math.min(w,d)*.45))return;
   rect(cx,.006,cz,w,d,districtColor(S.grass,1.08));
   for(let x of [cx-w/2+.3,cx+w/2-.3])rect(x,.022,cz,.52,d,S.path);
   for(let z of [cz-d/2+.3,cz+d/2-.3])rect(cx,.022,z,w,.52,S.path);
   rect(cx,.027,cz,w,.95,S.path);rect(cx,.028,cz,.95,d,S.path);
   for(let sx of [-1,1])for(let sz of [-1,1]){
     let x=cx+sx*w*.29,z=cz+sz*d*.30;
     if(occupied(x,z,3)||[25,-26,73,-73].some(q=>Math.abs(q-x)<6))continue;
     tree(x,z,.78+R()*.27,(id+sx+sz)%4===0);
     // Ground-cover beds with seasonal underplantings.
     for(let i=0;i<3;i++){let bx=x+(i-1)*1.3,bz=z+sz*2.3;
      if(winter)rect(bx,.031,bz,1.1,.6,'#e1e7ec');else crown(bx,.36,bz,.52,.31,.56,districtColor(S.leaf[(id+i)%S.leaf.length],.80))}
    }
    if(id%2===0){bench(cx-1.8,cz+1.5,0);bench(cx+1.8,cz-1.5,Math.PI)}
 }
 for(let [i,g] of [[-115,-60,18,21],[-112,27,22,18],[-92,-25,20,22],[-55,-75,19,20],[-56,21,19,16],[-6,51,24,18],[15,89,19,22],[48,83,24,20],[91,-62,22,19],[91,20,19,20],[115,57,20,20],[-107,74,19,17],[-42,95,20,20]].entries())garden(...g,i);
 // A continuous landscaped promenade on the far bank; evergreen groves beyond it.
 for(let x=-135;x<=135;x+=12){if(Math.abs(x+23)<12||Math.abs(x-56.5)<15)continue;tree(x,-178,.85+R()*.30,true);if(x%24===9)tree(x+3,-166,.94,false)}
 // Irregular clusters on the near riverbank, set back from the retaining wall.
 for(let x=-133;x<=133;x+=10){if(Math.abs(x+23)<11||Math.abs(x-56.5)<17||occupied(x,-96,3))continue;tree(x,-96,.68+R()*.24,x%3===0)}
 // Low planting strips and snow banks/leaf litter.
 for(let i=0;i<105;i++){let x=-111+R()*222,z=-101+R()*196;if(occupied(x,z,2)||Math.abs(x)<24&&z>-20&&z<26||[25,-26,73,-73].some(q=>Math.abs(q-x)<6)||[-60,34,67].some(q=>Math.abs(q-z)<6)||x>43&&x<69&&z<-52)continue;let col=winter?'#dae4eb':season==='spring'?'#d69abb':season==='autumn'?'#bd8043':'#4e7850';rect(x,.018,z,.7+R()*1.5,.4+R()*.9,districtColor(col,.83+R()*.3))}
 return world
}
