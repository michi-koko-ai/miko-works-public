'use strict';
const $=q=>document.querySelector(q), main=$('main'), header=$('header');
const portrait=matchMedia('(max-aspect-ratio: 1/1)'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
const freeze=new URLSearchParams(location.search).get('t');
let still=reduce.matches, clearScene=()=>{}, animation, current='', config;
const byId=Object.fromEntries(films.map(v=>[v.id,v]));
const icons={
 film:'M3 4h18v16H3z M3 9h18 M8 4 5 9m9-5-3 5m9-5-3 5M10 12l5 2.5-5 2.5z',
 note:'M9 17V6l11-3v11M9 10l11-3M9 17a3.5 2.7 0 1 0 0 .1M20 14a3.5 2.7 0 1 0 0 .1',
 star:'m12 2 3 6.7 7 .9-5.2 5 1.3 7-6.1-3.4-6.1 3.4 1.3-7-5.2-5 7-.9z',
 snow:'M12 2v20M3.4 7l17.2 10M3.4 17 20.6 7M9 4l3 3 3-3m-6 16 3-3 3 3M4 11l4-1-1-4M17 18l-1-4 4-1m0-2-4-1 1-4M7 18l1-4-4-1',
 cat:'M4 11 3 3l6 4q3-1 6 0l6-4-1 8c5 13-21 13-16 0ZM8 12v1m8-1v1m-5 3 1 1 1-1',
 map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15',
 route:'M7 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0h10a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h10a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0',
 play:'M6 3l14 9-14 9z',pause:'M8 5v14m8-14v14',back:'M20 12H4m7-7-7 7 7 7',
 search:'M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6',
 next:'M4 12h16m-7-7 7 7-7 7'
};
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(i==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(i==='pause'?4:1.7)+'" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[i]+'"/></svg>';
const ports={
 short:['星灯剧场','动画短剧','film','#ffaf94',19,39,32,29,22,31],
 ai:['星屿天文台','AI 动画课','star','#94e6ff',82,36,32,28,78,32],
 music:['樱花音乐台','音乐 MV','note','#ffb5e4',48,57,34,27,48,48],
 winter:['雪夜祭典','节日特辑','snow','#ffe29f',83,63,30,24,78,63],
 cast:['猫咪小屋','角色档案','cat','#aaf1cd',19,79,32,30,23,65]
};
const trails={
 sky:['从鼻尖到星河','一朵樱花换成一颗星，跟着 Koko 在云海里找到鲸鱼。','petal space starwhale whale systems stars'],
 rain:['同一场雨，四种唱法','从修伞铺出发，听原声、看花火，再试着跟唱。','umbrella rainfrog raindrop festival singalong lyrics'],
 night:['追着灯火回家','从窗外的一朵烟花，到北京上空的鱼灯，再到家门口的灯。','mini3 fireworks lantern beijing fifth home'],
 gift:['雪夜礼物列车','先端上一盘饺子，赶上送礼的雪橇，最后拆开 Koko 的礼物。','inn relay winter solstice apple christmas santa nap'],
 mind:['一封寄给明天的信','谁在找线索，谁在保管记忆，谁知道什么时候该叫醒你？','home archive remember memory train'],
 lab:['两只猫的 AI 实验室','从追逐戏里的注意力，到让几个助手一起把事情做完。','spotlight systems bell rest tokyo fifth beat wedding roam boris newyear oven'],
 paw:['Koko 的午觉保卫战','铃铛、蝴蝶、毛线球、小鱼。到底是谁先动了爪子？','mini1 mini2 midnight fish whale nap'],
 day:['双猫的奇妙日常','从回转寿司店开始，沿着集数看完双猫的小冒险。','sushi umbrella submarine inn bookmark midnight space rainfrog lantern relay petal'],
 stage:['今晚，双猫同台','从海边祭典到云端舞台，最后听 Michi 和 Koko 一起唱。','festival stars duet']
};
for(const r of Object.values(trails)) r[2]=r[2].split(' ');
const movies=(g)=>films.filter(v=>!g||g===v.group);
const pad=n=>String(n).padStart(2,'0'), time=s=>Math.floor(s/60)+':'+pad(s%60);
const nav=(h,i,l,active)=>'<a href="#'+h+'" aria-label="'+l+'" title="'+l+'"'+(active?' aria-current="page"':'')+'>'+icon(i)+'<span>'+l+'</span></a>';
function topBar(p){
 header.innerHTML='<a class="brand" href="#map" aria-label="Miko Works 回到海图"><img src="mark.svg" alt="">Miko Works</a><nav aria-label="主菜单">'+(p==='map'?'':nav('map','map','海图'))+nav('all','film','片库',p==='all'||p==='island')+nav('routes','route','航线',p.startsWith('route'))+nav('cast','cat','角色',p==='cast')+(p==='map'?'<button id="motion"></button>':'')+'</nav>';
 if($('#motion')){motionLabel();$('#motion').onclick=()=>{still=!still;motionLabel();animation?.()}}
}
function motionLabel(){
 const b=$('#motion');if(!b)return;
 b.innerHTML=icon(still?'play':'pause');b.title=still?'开启海图动效':'暂停海图动效';b.setAttribute('aria-label',b.title);document.body.classList.toggle('quiet',still||freeze!==null)
}
function harbor(){
 let stops=Object.entries(ports).map(([k,[n,label,i,c,x,y,w,h,mx,my]])=>{
 const count=k==='cast'?2:movies(k).length;
 return '<a class="stop" data-key="'+k+'" href="#'+(k==='cast'?'cast':'island/'+k)+'" style="--x:'+x+'%;--y:'+y+'%;--mx:'+mx+'%;--my:'+my+'%;--w:'+w+'%;--h:'+h+'%;--c:'+c+'" aria-label="'+n+' · '+label+' '+count+'" title="'+label+'"><span class="badge"><span class="emblem">'+icon(i)+'</span>'+n+'<small>'+count+'</small></span></a>'}).join('');
 main.innerHTML='<section class="map"><div class="scene"><picture><source media="(max-aspect-ratio: 1/1)" srcset="art/night.webp"><img fetchpriority="high" src="art/bay.webp" alt="Michi 和 Koko 坐在樱花小船上，海湾里亮起五座小岛的灯。"></picture><canvas aria-hidden="true"></canvas><svg class="trails" aria-hidden="true" viewBox="0 0 1000 1000" preserveAspectRatio="none"></svg>'+stops+'<a class="skipper" href="#cast" aria-label="认识船上的 Michi 和 Koko"></a></div><div class="skytitle"><h1>星潮群岛</h1><span>Michi &amp; Koko</span></div><div class="dock"><button class="gold" id="random">'+icon('play')+'随机放映</button><a class="glass" href="#routes">'+icon('route')+'选择航线</a></div><div class="mapcredit"><b>'+films.length+' Films</b>双猫动画放映馆</div></section>';
 $('#random').onclick=()=>go('#watch/'+films[Math.floor(Math.random()*films.length)].id);
 if(config) startSea();
}
function startSea(){
 const c=$('canvas'),ctx=c.getContext('2d'),svg=$('.trails'), host=$('.scene');
 let w,h,handle,prev=-1e5,epoch=performance.now(),pausedAt=0,active='',since=0;
 const tau=2*Math.PI,sin=Math.sin,cos=Math.cos,fract=x=>x-Math.floor(x),rnd=n=>fract(sin(n*87.72+4.18)*9512.271);
 const curve={
 short:['M395 801 C342 734 500 625 300 528 Q213 483 188 386','M183 776 C306 679 536 688 486 570 S373 477 237 444 Q119 425 220 310'],
 ai:['M739 827 C939 802 533 665 635 468 Q667 383 820 348','M837 765 C730 674 421 708 490 554 S870 492 780 312'],
 music:['M392 802 Q332 602 480 566','M189 789 C253 662 574 685 480 474'],
 winter:['M739 828 Q932 726 830 621','M836 771 Q977 708 780 623'],
 cast:['M374 848 Q249 896 190 783','M182 785 Q48 748 230 642']
 };
 function guide(key){
  active=key;since=performance.now();
  const d=key?curve[key][+portrait.matches]:'';
  svg.innerHTML=key?'<defs><mask id="wake" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><path d="'+d+'" pathLength="1000" stroke="white" stroke-width="24" fill="none" stroke-dasharray="1000" stroke-dashoffset="1000"/></mask></defs><path mask="url(#wake)" d="'+d+'" stroke="#ffe69a" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linecap="round" fill="none" stroke-dasharray="3 7"/><circle r="6" fill="#fffde2"/>':'';
  if(key){svg.style.opacity=0;svg.style.filter='drop-shadow(0 0 4px #ffa945)'}
  if(still||freeze!==null)draw(freeze!==null?+freeze:pausedAt)
 }
 for(let el of document.querySelectorAll('.stop')){
  for(let e of ['pointerenter','focus'])el.addEventListener(e,()=>guide(el.dataset.key));
  for(let e of ['pointerleave','blur'])el.addEventListener(e,()=>guide(''))
 }
 function draw(ms){
  const t=fract(ms/config.loop),m=portrait.matches;
  ctx.clearRect(0,0,w,h);
  const shine=(x,y,r,col,s=1)=>{
   ctx.beginPath();ctx.fillStyle=col;
   for(let j=0;j<8;j++){let a=tau*j/8,l=j%2?r*.21:r;ctx.lineTo(x+cos(a)*l*s,y+sin(a)*l)}
   ctx.closePath();ctx.fill()
  };
  for(let i=0;i<132;i++){
   let x=rnd(i),y=rnd(320+i),sky=y<(m?.12:.064),water=m?(y>.306&&y<.477&&(x<.22||x>.8))||(y>.62&&y<.71&&x>.5)||(y>.64&&y<.74&&x<.32):(y>.378&&y<.44&&(x<.31||x>.65))||(y>.56&&y<.65&&x>.39&&x<.53)||(y>.63&&y<.76&&x>.8)||(y>.78&&y<.91&&x<.36&&x>.14);
   if(!(sky||water))continue;
   let z=Math.pow(.5+.5*cos(tau*(rnd(i+485)+t*(4+i%7))),4);
   ctx.globalAlpha=z*.88;shine(w*x,(y+.002*sin(t*tau*5+i))*h,sky?3.7:2.3,'#fff6ca',water?3.5:1)
  }
  const beam=fract(3*t);
  ctx.globalAlpha=.9*Math.sin(Math.PI*beam)**3;
  let xx=(.78-.36*beam)*w,yy=(.005+beam*(m?.12:.08))*h;
  let g=ctx.createLinearGradient(xx,yy,xx+100,yy-30);g.addColorStop(0,'#fff1b7');g.addColorStop(1,'#feacdc00');
  ctx.strokeStyle=g;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+100,yy-30);ctx.stroke();shine(xx,yy,4,'#fff0c9');
  for(let i=0;i<16;i++){
   let a=i*tau/16,r=m?.055:.033;
   ctx.globalAlpha=.5+.5*sin(tau*6*t-i*.7854);
   shine(w*((m?.923:.942)+r*cos(a)),h*(m?.545:.48)+w*r*sin(a),2.7,'#fff2ae')
  }
  for(let i=0;i<3;i++){
   let u=fract(t*5+i/3);ctx.globalAlpha=.84*sin(u*Math.PI);
   ctx.fillStyle='#fff1bc';ctx.font='bold '+Math.max(13,w*.014)+'px Georgia';
   ctx.fillText(i===0?'♫':'♪',w*((m?.56:.55)+.024*sin(u*tau)),h*((m?.36:.31)-u*.12))
  }
  for(let i=1;i<=20;i++){
   let u=fract(rnd(i)+t*(2+i%3)),a=u*tau*2+i;
   let x=rnd(i+61)*(m?.175:.28)+.032*sin(a)+(m?.046:.09)*u;
   ctx.save();ctx.translate((i%2?x:1-x)*w,(.11+.92*u)*h);ctx.rotate(a*.5);
   ctx.globalAlpha=.86*sin(u*Math.PI);ctx.fillStyle=i%2?'#ffc6d4':'#ffe3ef';ctx.beginPath();ctx.ellipse(0,0,2.3+3*rnd(i+84),.7+1.6*Math.abs(cos(a)),0,0,tau);ctx.fill();ctx.restore()
  }
  ctx.globalAlpha=1;
  if(active){
   let path=svg.querySelector("mask path"),dot=svg.lastElementChild;
   let u=still?1:Math.min(1,Math.max(0,((freeze!==null?ms:performance.now()-since)-config.lead)/config.reveal)),pt=path.getPointAtLength(path.getTotalLength()*(1-(1-u)**3));
   path.setAttribute('stroke-dashoffset',1000*(1-u)**3);
   dot.setAttribute('cx' ,pt.x);dot.setAttribute('cy',pt.y);svg.style.opacity=still?1:Math.min(1,.3+u*4)
  }
 }
 function tick(now){if(now-prev>=config.frame){pausedAt=now-epoch;draw(pausedAt);prev=now}handle=requestAnimationFrame(tick)}
 function play(){
  cancelAnimationFrame(handle);
  if(document.hidden)return;
  if(still||freeze!==null){draw(freeze!==null?+freeze:pausedAt);return}
  epoch=performance.now()-pausedAt;prev=-1e5;handle=requestAnimationFrame(tick)
 }
 function size(){
  w=host.clientWidth;h=host.clientHeight;let ratio=Math.min(devicePixelRatio,2);
  c.width=w*ratio;c.height=h*ratio;ctx.scale(ratio,ratio);guide(active);draw(freeze===null?pausedAt:+freeze)
 }
 const observer=new ResizeObserver(size);observer.observe(host);animation=play;size();play();
 document.addEventListener('visibilitychange',play);
 clearScene=()=>{cancelAnimationFrame(handle);observer.disconnect();document.removeEventListener('visibilitychange',play);animation=null}
}
const back=(hash='#map',title='返回海图')=>'<a class="back" href="'+hash+'">'+icon('back')+title+'</a>';
function frame(title,content,sub='',prev=back()){
 document.title=title+' · Miko Works';
 main.innerHTML='<section class="page">'+prev+'<div class="heading"><div><div class="eyebrow">'+sub+'</div><h1>'+title+'</h1></div></div>'+content+'<footer><a href="#map">'+icon('map')+' 返回星潮群岛</a><span>Miko Works · AI 辅助创作</span></footer></section>';
}
function card(k,r='',info=''){
 const v=byId[k];return '<a class="card" href="#watch/'+k+(r?'/'+r:'')+'"><div class="poster"><img loading="lazy" width="640" height="360" src="covers/'+k+'.jpg" alt=""><i>'+icon('play')+'</i><time>'+time(v.sec)+'</time></div><strong>'+v.title+'</strong><small>'+(info?info+' · ':'')+v.tag+'</small></a>'
}
const grid=(keys,r)=>'<div class="grid">'+keys.map(k=>card(k,r)).join('')+'</div>';
let term='',shortOnly=false;
function library(group){
 const subset=movies(group),label=group?ports[group][0]:'全部影片';
 const opt=(k,s)=>'<a href="#'+(k?'island/'+k:'all')+'" '+(k===group?'aria-current="page"':'')+'>'+s+'</a>';
 frame(label,'<div class="toolbar"><div class="filters">'+opt('','全部')+Object.keys(ports).slice(0,4).map(k=>opt(k,ports[k][1])).join('')+'</div><label class="search">'+icon('search')+'<input type="search" placeholder="搜片名、主题或版本" aria-label="搜索影片"></label></div><div class="counts"><span role="status"></span><label><input type="checkbox"> 只看 1 分钟以内</label></div><div id="results"></div>','Miko Cinema · '+subset.length+' 部');
 const input=$('input[type=search]'),box=$('input[type=checkbox]');
 input.value=term;box.checked=shortOnly;
 function refresh(){
  term=input.value;shortOnly=box.checked;
  let hits=subset.filter(v=>(!shortOnly||v.sec<=60)&&(v.title+v.tag+ports[v.group][1]).toLowerCase().includes(term.trim().toLowerCase()));
  $('.counts span').textContent=hits.length+' 部 · '+time(hits.reduce((a,v)=>a+v.sec,0));
  $('#results').innerHTML=hits.length?grid(hits.map(v=>v.id)):'<p class="empty">这座岛上没找到匹配的影片。<button class="glass">清除筛选</button></p>';
  if($('.empty button'))$('.empty button').onclick=()=>{input.value='';box.checked=false;refresh()}
 }
 input.oninput=box.onchange=refresh;refresh()
}
function routes(){
 frame('选一条航线','<div class="voyages">'+Object.entries(trails).map(([r,[n,d,keys]],i)=>'<a class="voyage" href="#route/'+r+'"><div class="strip">'+[0,Math.floor(keys.length/2),keys.length-1].map(j=>'<img alt="" loading="lazy" src="covers/'+keys[j]+'.jpg">').join('')+'</div><div class="ticket"><div class="eyebrow">航线 '+pad(i+1)+' · '+keys.length+' 站 · '+time(keys.reduce((s,k)=>s+byId[k].sec,0))+'</div><h2>'+n+' '+icon('next')+'</h2><p>'+d+'</p></div></a>').join('')+'</div>','Star Ferry · '+Object.keys(trails).length+' 条主题航线')
}
function route(r){
 let [n,d,keys]=trails[r];
 frame(n,'<p class="intro">'+d+'</p><a class="gold" href="#watch/'+keys[0]+'/'+r+'">'+icon('play')+'从第一站连播</a><div class="chain">'+keys.map((k,i)=>'<div class="station"><b>'+pad(i+1)+'</b>'+card(k,r,ports[byId[k].group][1])+'</div>').join('')+'</div>','航线 '+pad(Object.keys(trails).indexOf(r)+1)+' · '+keys.length+' 站',back('#routes','所有航线'))
}
function cast(){
 frame('猫咪小屋','<div class="portrait"><img src="art/cat01.webp" alt="左边是长毛三花 Michi，右边是深色虎斑 Koko"><div><div class="eyebrow">Michi works, Koko sleeps.</div><h2>一只忙着找线索，<br>一只忙着找枕头。</h2><p>只要玩具一响，两双耳朵都会转过来。</p><a class="gold" href="#watch/fish">'+icon('play')+'看《弹簧小鱼》</a></div></div><div class="bios"><article><h2>Michi</h2><p>奶白底的长毛三花，额头的白纹把橘色和灰褐色分开。听见铃铛，先歪头，接着整只猫都扑了过去。到了台上，话筒也归 Michi 管。</p><a href="#route/stage">跟 Michi 上舞台 '+icon('next')+'</a></article><article><h2>Koko</h2><p>金绿色眼睛，深棕灰长毛虎斑。个头稍大，下巴的毛色浅。总能在最热闹的时候睡着。梦里，星星会变成一头鲸鱼。</p><a href="#route/paw">保卫 Koko 的午觉 '+icon('next')+'</a></article></div><h2>双猫同台</h2><a class="concert" href="#watch/duet/stage"><img loading="lazy" src="art/cat02.webp" alt="播放我们家的两颗星合唱版"><span class="gold">'+icon('play')+'听双猫合唱</span></a>','Michi &amp; Koko · 角色档案')
}
function watch(k,r){
 let v=byId[k],related=Object.keys(trails).filter(x=>trails[x][2].includes(k));
 if(!related.includes(r))r='';
 const line=r||related[0], [name,,keys]=trails[line],idx=keys.indexOf(k),next=keys[idx+1],after=keys.slice(idx+1).concat(keys.slice(0,idx)).slice(0,3);
 let auto=!!(r&&next);
 const info=r?'第 '+(idx+1)+' / '+keys.length+' 站 · '+name:ports[v.group][1];
 let source='films/'+k+'.mp4';
 document.title=v.title+' · '+v.tag+' · Miko Works';
 main.innerHTML='<section class="page viewer">'+(r?back('#route/'+r,'返回航线'):back('#island/'+v.group,'返回'+ports[v.group][0]))+'<div class="screen"><video '+(v.vertical?'data-tall ':'')+'controls playsinline autoplay preload="metadata" aria-label="'+v.title+'" poster="covers/'+k+'.jpg" src="'+source+'"></video><button class="gold" hidden id="start">'+icon('play')+'播放影片</button><a href="'+source+'" class="glass" id="fallback" hidden>打开 MP4</a></div><div class="details"><div><div class="eyebrow">'+info+'</div><h1>'+v.title+'</h1><p>'+v.tag+' · '+time(v.sec)+'　<a href="#cast">Michi &amp; Koko '+icon('cat')+'</a></p></div><div class="actions">'+(next?'<a class="gold" href="#watch/'+next+'/'+line+'">下一站 '+icon('next')+'</a><label><input type="checkbox" '+(auto?'checked':'')+'> 自动连播</label>':'<a class="glass" href="#routes">换条航线 '+icon('route')+'</a>')+'</div></div><div class="filters">'+related.map(x=>'<a href="#route/'+x+'">'+icon('route')+' '+trails[x][0]+'</a>').join('')+'</div><h2>沿着「'+name+'」看</h2>'+grid(after,line)+'<footer>'+back()+'<a href="#all">全部影片 '+icon('next')+'</a></footer></section>';
 let player=$('video'),start=$('#start'),toggle=$('.actions input');
 if(toggle)toggle.onchange=()=>{auto=toggle.checked};
 player.onended=()=>{if(auto&&next)go('#watch/'+next+'/'+line)};
 player.onerror=()=>{start.hidden=true;$('#fallback').hidden=false};
 player.onplaying=()=>{start.hidden=true};
 const begin=()=>player.play().catch(()=>{if(player.isConnected&&!player.error&&player.paused)start.hidden=false});
 start.onclick=begin;begin();
 clearScene=()=>{player.onerror=player.onended=player.onplaying=null;player.pause();player.removeAttribute('src');player.load()}
}
function go(hash){
 if(hash===current)return;
 if(/^#(all|island)/.test(hash)){term='';shortOnly=false}
 history.replaceState({scroll:scrollY,term,shortOnly},'',location.href);history.pushState(null,'',hash);render()
}
function render(){
 const h=location.hash||'#map';if(current===h)return;current=h;
 clearScene();clearScene=()=>{};
 let [p,k,r]=h.slice(1).split('/');
 const valid=(obj,key)=>Object.hasOwn(obj,key);
 if(history.state){term=history.state.term||'';shortOnly=!!history.state.shortOnly}
 let view;
 if(p==='watch'&&valid(byId,k))view=()=>watch(k,r);
 else if(p==='all'||(p==='island'&&valid(ports,k)&&k!=='cast'))view=()=>library(p==='all'?'':k);
 else if(p==='route'&&valid(trails,k))view=()=>route(k);
 else if(p==='routes')view=routes;
 else if(p==='cast')view=cast;
 else {p='map';view=harbor}
 document.body.classList.toggle('home',p==='map');
 document.title='星潮群岛 · Miko Works';
 topBar(p);view();main.focus({preventScroll:true});scrollTo(0,history.state?.scroll||0);
}
document.addEventListener('click',e=>{
 let a=e.target.closest('a[href^="#"]');
 if(!a||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();go(a.getAttribute('href'))
});
history.scrollRestoration='manual';
window.addEventListener('popstate',render);window.addEventListener('hashchange',render);
reduce.addEventListener('change',()=>{still=reduce.matches;motionLabel();animation?.()});
render();
fetch('motion.json').then(r=>r.json()).then(data=>{
 config=data;const s=document.documentElement.style;
 for(let [k,v] of Object.entries({fast:data.tap,enter:data.enter,turn:data.reveal}))s.setProperty('--'+k,v+'ms');
 s.setProperty('--ease',data.ease);if($('.scene'))startSea()
}).catch(()=>{if($('#motion'))$('#motion').hidden=true});
