/* Original dynamic city atmosphere and shared camera. */
const clampCity=(n,a,b)=>Math.min(b,Math.max(a,n));
const cityDot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
const cityCross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const cityNorm=a=>a.map(x=>x/(Math.hypot(...a)||1));
const cityMix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const cityRGB=a=>'rgb('+a.map(x=>Math.round(clampCity(x,0,255))).join(',')+')';
const cityTime=(s,f)=>/^\d{2}:\d{2}$/.test(s||'')?clampCity(Number(s.slice(0,2))*60+Number(s.slice(3)),0,1439):f;
function skyPrefs(){data.sky ||= {};return data.sky}
function timeLabel(m){m=((Math.round(m)%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function skyState(prefs={},now=new Date()){
 let rise=cityTime(prefs.sunrise,420),set=cityTime(prefs.sunset,1140);if(set<=rise+60){rise=420;set=1140}
 let minute=prefs.mode==='preview'?clampCity(Number(prefs.minute??720),0,1439):now.getHours()*60+now.getMinutes()+now.getSeconds()/60;
 let day=minute>=rise&&minute<set,span=day?set-rise:1440-(set-rise),progress=day?(minute-rise)/span:((minute-set+1440)%1440)/span;
 let sunElev=day?Math.sin(progress*Math.PI)*.95:-Math.sin(progress*Math.PI)*.62,az=day?Math.PI*.5+progress*Math.PI:Math.PI*1.5+progress*Math.PI;
 let sv=[Math.cos(az)*Math.cos(sunElev),Math.sin(sunElev),Math.sin(az)*Math.cos(sunElev)];
 let delta=Math.min(Math.abs(minute-rise),Math.abs(minute-set));let glow=Math.max(0,1-delta/70);
 let brightness=clampCity((sunElev+.12)/.65,0,1);let night=[9,19,47],nightH=[39,50,82],blue=[50,126,207],pale=[182,217,239];
 let zenith=cityMix(cityMix(night,blue,brightness),[68,60,111],glow*.62);
 let horizon=cityMix(cityMix(nightH,pale,brightness),[245,139,104],glow*.86);
 let ground=cityMix([22,33,55],[142,167,179],brightness);
 let phase=delta<55?(Math.abs(minute-rise)<Math.abs(minute-set)?'Sunrise':'Sunset'):day?'Daylight':'Night';
 return {minute,phase,rise,set,brightness,glow,zenith,horizon,ground,sun:sv,moon:sv.map(x=>-x),sunElev};
}
function skySettings(){let a=skyPrefs();return '<details class="sky-settings panel"><summary>Sky & time settings</summary><div class="sky-fields"><label>Clock<select id="skyMode"><option value="live" '+(a.mode!=='preview'?'selected':'')+'>Local time · automatic</option><option value="preview" '+(a.mode==='preview'?'selected':'')+'>Set a time manually</option></select></label><label>Sunrise<input id="skyRise" type="time" value="'+esc(a.sunrise||'07:00')+'"></label><label>Sunset<input id="skySet" type="time" value="'+esc(a.sunset||'19:00')+'"></label><label>Manual time <output id="skyPreviewLabel">'+timeLabel(a.minute??720)+'</output><input id="skyMinute" type="range" min="0" max="1439" value="'+Number(a.minute??720)+'" '+(a.mode==='preview'?'':'disabled')+'></label></div><p class="muted">Times are in your device’s local timezone. Set a manual time to preview the sky.</p></details>'}
function bindSkySettings(){let mode=document.getElementById('skyMode');if(!mode)return;let p=skyPrefs(),r=document.getElementById('skyRise'),s=document.getElementById('skySet'),m=document.getElementById('skyMinute');mode.onchange=()=>{p.mode=mode.value;m.disabled=p.mode!=='preview';save()};let change=()=>{if(cityTime(s.value,1140)<=cityTime(r.value,420)+60){s.setCustomValidity('Sunset must be at least one hour after sunrise.');s.reportValidity();s.value=p.sunset||'19:00';r.value=p.sunrise||'07:00';s.setCustomValidity('');return}p.sunrise=r.value;p.sunset=s.value;save()};r.onchange=s.onchange=change;m.oninput=()=>{p.minute=+m.value;document.getElementById('skyPreviewLabel').textContent=timeLabel(p.minute)};m.onchange=()=>save()}
function skyStatus(s,renderer){let el=document.getElementById('cityWeather');if(el){let str=s.phase+' · '+timeLabel(s.minute)+' · '+renderer;if(el.textContent!==str)el.textContent=str}}
function cameraBasis(eye,target){let f=cityNorm(target.map((x,i)=>x-eye[i])),r=cityNorm(cityCross(f,[0,1,0])),u=cityCross(r,f);return {f,r,u}}
function makeCityMotion(canvas,sites,worldBlockers){
 let pending=window.cityFocusId;window.cityFocusId='';let focus=sites.find(x=>x.id===pending);
 let angle=.62,elev=.61,dist=focus?Math.max(55,focus.w*2.65):235,center=focus?[focus.x,Math.min(focus.h*.55,15),focus.z]:[0,5,-25],street=false,roofView=false,pos=[0,1.8,17],yaw=Math.PI,pitch=.02,fov=58,drag=null,keyboard=new Set(),held=new Set(),last=performance.now(),bindings=[],cleanup=[];
 const controls=code=>['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyQ','KeyE'].includes(code);
 function focused(){return document.activeElement===canvas}
 const down=e=>{if(!focused()||!controls(e.code))return;e.preventDefault();keyboard.add(e.code)},up=e=>keyboard.delete(e.code),blur=()=>{keyboard.clear();held.clear();drag=null;canvas.classList.remove('looking')};
 let on=(obj,k,f,opts)=>{obj.addEventListener(k,f,opts);cleanup.push(()=>obj.removeEventListener(k,f,opts))};
 on(window,'keydown',down);on(window,'keyup',up);on(window,'blur',blur);on(canvas,'blur',blur);
 on(canvas,'contextmenu',e=>e.preventDefault());
 on(canvas,'pointerdown',e=>{canvas.focus({preventScroll:true});if(e.button!==2&&e.pointerType==='mouse')return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture?.(e.pointerId);canvas.classList.add('looking');e.preventDefault()});
 on(canvas,'pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;if(street){yaw-=dx*.006;pitch=clampCity(pitch-dy*.006,-1.47,1.47)}else{angle-=dx*.007;elev=clampCity(elev+dy*.006,.02,1.48)}});
 let release=e=>{if(drag&&drag.id===e.pointerId){drag=null;canvas.classList.remove('looking')}};on(canvas,'pointerup',release);on(canvas,'pointercancel',release);on(canvas,'lostpointercapture',release);
 function zoom(v){if(street)fov=clampCity(fov+v*.45,27,90);else dist=clampCity(dist+v,22,330)}
 on(canvas,'wheel',e=>{e.preventDefault();canvas.focus({preventScroll:true});zoom(e.deltaY*.10)},{passive:false});
 const setMode=(val,roof=false)=>{street=val;roofView=roof;pos[1]=roof?Math.max(35,...sites.map(b=>b.h+22)):1.8;document.getElementById('orbitMode')?.setAttribute('aria-pressed',String(!street));document.getElementById('streetMode')?.setAttribute('aria-pressed',String(street&&!roof));document.getElementById('citySkyView')?.setAttribute('aria-pressed',String(roof));let keys=document.getElementById('cityWalk');if(keys)keys.hidden=!street||roof;canvas.focus({preventScroll:true})};
 const bind=(id,f)=>{let b=document.getElementById(id);if(b){on(b,'click',()=>{f();canvas.focus({preventScroll:true})})}};
 const rotate=v=>{if(street)yaw+=v;else angle+=v},tilt=v=>{if(street)pitch=clampCity(pitch+v,-1.47,1.47);else elev=clampCity(elev-v,.02,1.48)};
 bind('orbitMode',()=>setMode(false));bind('streetMode',()=>setMode(true));bind('cityLeft',()=>rotate(.28));bind('cityRight',()=>rotate(-.28));bind('cityUp',()=>tilt(.18));bind('cityDown',()=>tilt(-.18));bind('citySkyView',()=>{let state=skyState(skyPrefs()),d=state.sunElev>=-.06?state.sun:state.moon;setMode(true,true);yaw=Math.atan2(d[0],d[2]);pitch=clampCity(Math.asin(d[1])+.08,.02,1.40);});bind('cityNear',()=>zoom(-12));bind('cityFar',()=>zoom(12));bind('citySquare',()=>{pos=[0,1.8,21];yaw=Math.PI;pitch=.10;fov=65;center=[0,6,4];dist=83;angle=.50;elev=.54;setMode(true)});bind('cityRiver',()=>{setMode(false);center=[43,4,-105];dist=108;angle=.92;elev=.53});bind('cityReset',()=>{angle=.62;elev=.61;dist=235;center=[0,5,-25];pos=[0,1.8,17];yaw=Math.PI;pitch=.02;fov=58;setMode(false)});
 for(const b of document.querySelectorAll('[data-city-step]')){let code=b.dataset.cityStep;on(b,'pointerdown',e=>{e.preventDefault();canvas.focus({preventScroll:true});held.add(code);b.setPointerCapture?.(e.pointerId)});let end=()=>held.delete(code);on(b,'pointerup',end);on(b,'pointercancel',end);on(b,'lostpointercapture',end)}
 let blockers=worldBlockers||sites.map(b=>({x:b.x,z:b.z,w:b.w,d:b.d}));
 function free(x,z){return Math.abs(x)<142&&z>-185&&z<119&&(!(z< -109&&z> -143)||Math.abs(x+23)<4.7||Math.abs(x-56.5)<7.5)&&!blockers.some(b=>Math.abs(x-b.x)<b.w/2+.55&&Math.abs(z-b.z)<b.d/2+.55)}
 function frame(now){let dt=Math.min(.055,Math.max(0,(now-last)/1000));last=now;let has=k=>keyboard.has(k)||held.has(k),forward=Number(has('KeyW')||has('ArrowUp'))-Number(has('KeyS')||has('ArrowDown')),side=Number(has('KeyD')||has('ArrowRight'))-Number(has('KeyA')||has('ArrowLeft'));
  if(street){let dx=(Math.sin(yaw)*forward-Math.cos(yaw)*side)*dt*9,dz=(Math.cos(yaw)*forward+Math.sin(yaw)*side)*dt*9;if(!roofView&&free(pos[0]+dx,pos[2]))pos[0]+=dx;if(!roofView&&free(pos[0],pos[2]+dz))pos[2]+=dz;if(has('KeyQ'))pitch=clampCity(pitch+dt,-1.47,1.47);if(has('KeyE'))pitch=clampCity(pitch-dt,-1.47,1.47);let eye=[...pos],target=[pos[0]+Math.sin(yaw)*Math.cos(pitch),pos[1]+Math.sin(pitch),pos[2]+Math.cos(yaw)*Math.cos(pitch)];return {eye,target,basis:cameraBasis(eye,target),fov,street}}
  if(forward||side){center[0]=clampCity(center[0]+(-Math.sin(angle)*forward-Math.cos(angle)*side)*dt*25,-130,130);center[2]=clampCity(center[2]+(-Math.cos(angle)*forward+Math.sin(angle)*side)*dt*25,-170,100)}
  let eye=[center[0]+Math.sin(angle)*Math.cos(elev)*dist,center[1]+Math.sin(elev)*dist,center[2]+Math.cos(angle)*Math.cos(elev)*dist];return {eye,target:[...center],basis:cameraBasis(eye,center),fov:58,street}
 }
 if(focus){let el=document.querySelector('#cityLabels [data-go="'+CSS.escape(focus.id)+'"]');if(el)el.classList.add('city-selected')}
 return {frame,dispose:()=>cleanup.forEach(f=>f()),focus,pending}
}
/* A direction-based original sky illustration. Reused in both renderers. */
function atmospherePainter(){
 let seed=812;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 let stars=Array.from({length:260},()=>{let az=rand()*Math.PI*2,h=rand()*.98+.02,r=Math.sqrt(1-h*h);return {d:[Math.cos(az)*r,h,Math.sin(az)*r],s:.55+rand()*1.3,a:.35+rand()*.65}});
 let clouds=Array.from({length:34},()=>({az:rand()*Math.PI*2,h:.10+rand()*.62,w:.10+rand()*.18,seed:rand()*10}));
 let cache=document.createElement('canvas'),cx=cache.getContext('2d'),key='';
 function projectDir(d,b,w,h,fov){let z=cityDot(d,b.f);if(z<.06)return null;let k=h/(2*Math.tan(fov*Math.PI/360));return [w/2+cityDot(d,b.r)*k/z,h/2-cityDot(d,b.u)*k/z,z,k]}
 function blob(ctx,x,y,rx,ry,color,alpha){ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);let g=ctx.createRadialGradient(0,-.20,.05,0,0,1);g.addColorStop(0,'rgba('+color.join(',')+','+alpha+')');g.addColorStop(.55,'rgba('+color.join(',')+','+alpha*.7+')');g.addColorStop(1,'rgba('+color.join(',')+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.fill();ctx.restore()}
 function draw(ctx,W,H,cam,state){let w=Math.max(1,Math.round(W*.72)),h=Math.max(1,Math.round(H*.72));let b=cam.basis,fov=cam.fov;let next=[w,h,...b.f.map(x=>x.toFixed(3)),...b.r.map(x=>x.toFixed(3)),fov.toFixed(1),Math.floor(state.minute),state.rise,state.set].join('|');if(next!==key){key=next;if(cache.width!==w||cache.height!==h){cache.width=w;cache.height=h}
  let vertical=Math.asin(b.f[1]),half=fov*Math.PI/360;let grad=cx.createLinearGradient(0,0,0,h);for(let j=0;j<=16;j++){let t=j/16,alt=vertical+Math.atan((.5-t)*2*Math.tan(half)),color=alt>=0?cityMix(state.horizon,state.zenith,clampCity(alt/.78,0,1)**.58):cityMix(state.horizon,state.ground,clampCity(-alt/.28,0,1));grad.addColorStop(t,cityRGB(color))}cx.fillStyle=grad;cx.fillRect(0,0,w,h);
  let starOpacity=clampCity(1-state.brightness*2.8-state.glow*.9,0,1);if(starOpacity>.02){for(const s of stars){let q=projectDir(s.d,b,w,h,fov);if(q&&q[0]>-3&&q[0]<w+3&&q[1]>-3&&q[1]<h+3){cx.fillStyle='rgba(226,237,255,'+s.a*starOpacity+')';cx.beginPath();cx.arc(q[0],q[1],s.s*.7,0,Math.PI*2);cx.fill()}}}
  function celestial(d,moon){let p=projectDir(d,b,w,h,fov);if(!p||d[1]<-.1)return;let [x,y,z,k]=p,size=clampCity(k*(moon?.052:.048)/z,9,h*.12);if(x<-size*5||x>w+size*5||y<-size*5||y>h+size*5)return;let gl=cx.createRadialGradient(x,y,size*.65,x,y,size*4);gl.addColorStop(0,moon?'rgba(174,204,255,.26)':'rgba(255,199,115,.67)');gl.addColorStop(.4,moon?'rgba(154,183,249,.10)':'rgba(255,174,105,.20)');gl.addColorStop(1,'rgba(255,170,95,0)');cx.fillStyle=gl;cx.fillRect(x-size*4,y-size*4,size*8,size*8);cx.fillStyle=moon?'#e5e9f1':'#fff2ba';cx.beginPath();cx.arc(x,y,size,0,Math.PI*2);cx.fill();if(moon){cx.save();cx.beginPath();cx.arc(x,y,size,0,Math.PI*2);cx.clip();for(let i=0;i<8;i++){let a=i*2.39;cx.fillStyle='rgba(140,155,185,.15)';cx.beginPath();cx.arc(x+Math.cos(a)*size*.67,y+Math.sin(a)*size*.66,size*(.11+(i%3)*.05),0,Math.PI*2);cx.fill()}cx.restore()}}
  celestial(state.sun,false);celestial(state.moon,true);
  let cloudTop=cityMix([81,98,143],[248,249,245],state.brightness),cloudDark=cityMix([31,45,77],[143,171,199],state.brightness);cloudTop=cityMix(cloudTop,[255,191,168],state.glow*.7);cloudDark=cityMix(cloudDark,[126,83,121],state.glow*.64);cloudTop=cloudTop.map(Math.round);cloudDark=cloudDark.map(Math.round);
  for(let c of clouds){let a=c.az+state.minute*.00065,d=[Math.cos(a)*Math.sqrt(1-c.h*c.h),c.h,Math.sin(a)*Math.sqrt(1-c.h*c.h)],p=projectDir(d,b,w,h,fov);if(!p)continue;let [x,y,z,k]=p,rx=clampCity(k*c.w/z,20,w*.62),ry=rx*.22;if(x+rx<0||x-rx>w||y+ry<0||y-ry>h)continue;for(let j=0;j<8;j++){let dx=(j-3.5)*rx*.21,dy=Math.sin(j*1.7+c.seed)*ry*.28,rr=rx*(.17+.08*Math.sin(j*2.3+c.seed+2)),hr=ry*(.75+.25*Math.cos(j*2+c.seed));blob(cx,x+dx,y+dy+ry*.15,rr*1.45,hr,cloudDark,.6);blob(cx,x+dx,y+dy-ry*.16,rr*1.33,hr*.86,cloudTop,.76)}}
 }
 ctx.drawImage(cache,0,0,W,H);
 }
 return draw;
}
