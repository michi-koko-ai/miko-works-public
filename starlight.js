'use strict';

const skySymbols={
 rain:'M7 15H6a4 4 0 1 1 1-8 6 6 0 0 1 11.6 1 3.6 3.6 0 1 1 0 7H17M9 14l-2 5m6-4-2 6m6-5-1 3',
 flame:'M12 2c1 6-8 7-8 13a8 7 0 0 0 16 0c0-3-2-6-3-7l-2 3c1-4 0-6-3-9Zm0 20c-4-1-3-5 0-8 3 3 4 7 0 8Z',
 book:'M12 6C9 4 6 4 2 4v15q6 0 10 2 4-2 10-2V4q-6 0-10 2v15',
 lab:'M8 3h8m-6 0v7l-6 8q-2 3 2 3h12q4 0 2-3l-6-8V3M7 14q3-1 5 0t5 0',
 swap:'M3 8h17l-4-4m5 12H4l4 4',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 left:'m14 6-6 6 6 6',right:'m10 6 6 6-6 6'
};
function connections(k,line,next){
 const all=connectionsFor(k), route=trails[line], i=route[2].indexOf(k);
 const carry=next?'<a class="linkstory" href="#watch/'+next+'/'+line+'/star"><div><span>下一站　'+byId[next].title+' · '+byId[next].tag+'</span><p>'+bridges[line][i]+'</p></div>'+icon('play')+'</a>':
 '<a class="linkstory" href="#sky/'+line+'/'+k+'"><div><span>抵达终点　'+route[0]+'</span><p>回到星图选一条新航线。</p></div>'+icon('star')+'</a>';
 return '<section class="crossings">'+carry+'<div class="filters">'+
 [line,...all.filter(x=>x!==line)].map(x=>'<a href="#sky/'+x+'/'+k+'">'+icon(line===x?'star':'swap')+' '+(line===x?'定位到星图':'换乘 · '+trails[x][0])+'</a>').join('')+'</div></section>';
}
const shortName={
 raindrop:'雨点 · 原声',lyrics:'雨点 · 等门',festival:'雨点 · 祭典',singalong:'雨点 · 跟唱',
 stars:'两颗星 · 舞台',duet:'两颗星 · 合唱',submarine:'失重午餐',inn:'旅馆的雪脚印',sushi:'最后一贯寿司',
 bookmark:'逃跑的书签',midnight:'午夜毛线球',mini2:'鼻尖的蝴蝶',starwhale:'把星星还给鲸鱼',lantern:'妖怪夜行街',
 winter:'最大的那只',christmas:'追着星光过圣诞',santa:'谁给送礼的送礼',nap:'多睡一会儿',newyear:'谁订了三十条鱼',
 archive:'第八张调卷单',oven:'最后一炉',spotlight:'谁追谁？',boris:'一鱼两单',rest:'等一口气',systems:'星鱼怎么送',train:'有票才叫醒我'
};
function skyNode(k,line,number,focus){
 const v=byId[k],label=shortName[k]||v.title,branches=connectionsFor(k).filter(x=>x!==line);
 return '<a class="pin'+(focus===k?' located':'')+'" data-film="'+k+'" href="#watch/'+k+'/'+line+'/star" aria-label="播放 '+v.title+' · '+v.tag+'，第 '+number+' 站" title="'+v.title+' · '+v.tag+'">'+
 '<span class="window"><img alt="" src="covers/'+k+'.jpg"><b>'+icon('play')+'</b></span>'+
 '<span class="caption"><strong>'+label+'</strong><small>'+pad(number)+'　'+time(v.sec)+(branches.length?' '+icon('swap'):'')+'</small></span></a>';
}
function skyMap(line,target){
 const ids=Object.keys(skyIndex),which=ids.indexOf(line),[name,,keys]=trails[line];
 const focus=keys.includes(target)?target:'';
 const pages=Math.ceil(keys.length/6),split=Math.ceil(keys.length/pages);
 const start=keys.indexOf(focus)>=split?split:0;
 const shown=keys.slice(start,start+split),total=keys.reduce((s,id)=>s+byId[id].sec,0);
 const browse=(dir)=>'<a class="turn" aria-label="'+(dir<0?'上一条航线':'下一条航线')+'" href="#sky/'+ids[(which+dir+ids.length)%ids.length]+'">'+icon(dir<0?'left':'right')+'</a>';
 document.title=name+' · 星鲸夜航 · Miko Works';
 const index=ids.map(r=>'<a href="#sky/'+r+'" aria-label="'+trails[r][0]+'" title="'+trails[r][0]+'" '+(r===line?'aria-current="page"':'')+'>'+icon(skyIndex[r][1])+'<span>'+skyIndex[r][0]+'</span></a>').join('');
 const onward=pages>1?'<a class="more-stars" href="#sky/'+line+'/'+keys[start?0:split]+'">'+(start?icon('left')+' 前 '+split+' 站':'后 '+(keys.length-split)+' 站 '+icon('right'))+'</a>':'';
 const switches=focus?connectionsFor(focus).filter(r=>r!==line):[];
 const hint=switches.length?'<a class="switch-route" href="#sky/'+switches[0]+'/'+focus+'">'+icon('swap')+' 在《'+(shortName[focus]||byId[focus].title)+'》换乘「'+trails[switches[0]][0]+'」</a>':skyIndex[line][2];
 main.innerHTML='<section class="starmap">'+
 '<picture class="horizon"><source media="(max-aspect-ratio: 9/8)" srcset="art/whale-tall.webp"><img src="art/whale.webp" alt="Michi 和 Koko 坐在星鲸背上，追着发光的小鱼穿过夜空。" fetchpriority="high"></picture>'+
 '<a class="pilots" href="#cast" aria-label="认识 Michi 和 Koko"></a>'+
 '<section class="starlead"><div class="nightname">'+icon('moon')+' 星鲸夜航 <i></i> '+pad(which+1)+' / '+pad(ids.length)+'</div><h1>'+name+'</h1><p>'+hint+'</p></section>'+
 '<section class="skyports" aria-label="点亮星星播放，每一颗星是一部影片"><canvas aria-hidden="true"></canvas>'+shown.map((k,i)=>skyNode(k,line,start+i+1,focus)).join('')+'</section>'+
 '<div class="boarding"><a class="gold" href="#watch/'+keys[0]+'/'+line+'/tour">'+icon('play')+'连播 '+keys.length+' 部 <time>'+time(total)+'</time></a>'+onward+'<a class="listLink" href="#route/'+line+'">完整片单 '+icon('next')+'</a></div>'+
 '<div class="rails">'+browse(-1)+'<div class="linebar" aria-label="切换主题航线">'+index+'</div>'+browse(1)+'</div></section>';
 const field=$('.skyports'),compact=matchMedia('(max-aspect-ratio:9/8)');
 function places(){
  const coords=starLayout(shown.length,compact.matches);
  field.querySelectorAll('.pin').forEach((a,i)=>{
   a.style.left=coords[i][0]*100+'%';a.style.top=coords[i][1]*100+'%';
  });
 }
 places();compact.addEventListener('change',places);
 const rail=$('.linebar'),active=$('.linebar [aria-current]');
 function center(){rail.scrollLeft=active.offsetLeft-rail.offsetLeft+(active.offsetWidth-rail.clientWidth)/2}
 center();
 const keypress=e=>{
  if(e.altKey||e.ctrlKey||e.shiftKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;
  e.preventDefault();go('#sky/'+ids[(which+(e.key==='ArrowRight'?1:-1)+ids.length)%ids.length]);
 };
 window.addEventListener('keydown',keypress);window.addEventListener('resize',center);
 clearScene=()=>{compact.removeEventListener('change',places);window.removeEventListener('keydown',keypress);window.removeEventListener('resize',center)};
 if(config)startStars();
}

// Coordinates are the centres of the film windows, in fractions of the chart.
// Bend the right turn outside the third label and keep the comet away from the text.
function starLayout(count,compact){
 const six=compact?[[.166,.20],[.5,.135],[.834,.19],[.834,.635],[.5,.70],[.166,.63]]:
                    [[.148,.245],[.476,.128],[.788,.233],[.84,.645],[.514,.755],[.182,.66]];
 const list={
  3:[[.17,.455],[.50,.247],[.83,.477]],
  4:[[.28,.17],[.70,.20],[.72,.655],[.29,.696]],
  5:[[.166,.21],[.5,.128],[.821,.22],[.695,.683],[.283,.656]],
  6:six
 };
 return list[count]||six.slice(0,count)
}
function stellarPath(points,width,height){
 const arcs=[],samples=[];
 let length=0,prev;
 for(let j=1;j<points.length;j++){
  const [x,y]=points[j-1], [u,v]=points[j];
  let a,b;
  if(v-y>height*.31){
   const edge=width*1.032;
   a=[edge,y-height*.025]; b=[edge,v-height*.035];
  }else{
   const offset=height*(j%2?-.051:.056);
   a=[x+.34*(u-x),y+offset];b=[u-.36*(u-x),v+offset];
  }
  arcs.push([x,y,...a,...b,u,v]);
  for(let q=0;q<=70;q++){
   const t=q/70,s=1-t;
   const calc=(f,l,r,g)=>s*s*s*f+3*s*s*t*l+3*s*t*t*r+t*t*t*g;
   const xx=calc(x,a[0],b[0],u), yy=calc(y,a[1],b[1],v);
   if(prev)length+=Math.hypot(xx-prev.x,yy-prev.y);
   prev={x:xx,y:yy,at:length};samples.push(prev)
  }
 }
 function point(p){
  let low=0,high=samples.length-1;
  while(low<high){const mid=(low+high)>>1;if(samples[mid].at<length*p)low=mid+1;else high=mid}
  const b=samples[low],a=samples[low-1];
  if(!a||b.at===a.at)return b;
  const f=(length*p-a.at)/(b.at-a.at);
  return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f}
 }
 return {arcs,samples,length,point}
}
function drawStars(ctx,chart,ms,rest,tokens){
 const {width:w,height:h,arcs,samples,point,length}=chart, tau=Math.PI*2;
 ctx.clearRect(0,0,w,h);
 function glint(x,y,r,color){
  ctx.fillStyle=color;ctx.beginPath();
  for(let j=0;j<8;j++){
   let a=j*tau/8,l=j%2?r*.23:r;
   ctx.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l)
  }
  ctx.closePath();ctx.fill()
 }
 function trace(p){
  ctx.beginPath();ctx.moveTo(samples[0].x,samples[0].y);
  if(p>=1)for(let arc of arcs)ctx.bezierCurveTo(...arc.slice(2));
  else{
   for(let a of samples){if(a.at>length*p)break;ctx.lineTo(a.x,a.y)}
   const tip=point(p);ctx.lineTo(tip.x,tip.y);
  }
  ctx.stroke()
 }
 const fraction=(n)=>n-Math.floor(n),seed=(i)=>fraction(Math.sin(i*73.231+48)*4725.911);
 const t=(ms%tokens.loop)/tokens.loop;
 for(let i=0;i<48;i++){
  const r=.5+.5*Math.sin(tau*(t*(i%3+2)+seed(i)));
  ctx.globalAlpha=.16+r*.52;glint(seed(i+91)*w,seed(i+180)*h,1+2.2*r,'#ebecff')
 }
 if(!arcs.length){ctx.globalAlpha=1;return}
 const progress=rest?1:Math.min(1,Math.max(0,(ms-tokens.lead)/tokens.trace));
 ctx.globalAlpha=1;ctx.lineCap='round';ctx.lineWidth=1.25;ctx.strokeStyle='#b2cdf35e';ctx.setLineDash([2,5]);trace(1);ctx.setLineDash([]);
 const gold=ctx.createLinearGradient(0,0,w,h);
 gold.addColorStop(0,'#fee0a5');gold.addColorStop(.57,'#fda2a4');gold.addColorStop(1,'#a9eaff');
 ctx.shadowColor='#ffa358';ctx.shadowBlur=7;ctx.strokeStyle=gold;ctx.lineWidth=1.45;trace(progress);
 ctx.shadowBlur=0;
 for(let [i,arc] of arcs.entries()){
  const a=samples[i*71+35];
  if(a.at>length*progress)break;
  glint(a.x,a.y,5,'#fff0b6');
 }
 if(rest)return;
 const phase=progress<1?progress:((ms-tokens.trace-tokens.lead)%tokens.flight)/tokens.flight;
 for(let i=14;i>=0;i--){
  let p=phase-i*.003;if(p<0)continue;
  const a=point(p);
  ctx.globalAlpha=(1-i/15)*Math.min(1,phase*24,(1-phase)*18);
  ctx.shadowColor='#ffce65';ctx.shadowBlur=i===0?16:5;
  glint(a.x,a.y,i===0?10:2.7-i*.12,i===0?'#fffde1':'#ffdf88')
 }
 ctx.globalAlpha=1;ctx.shadowBlur=0
}
function startStars(){
 const host=$('.skyports'),canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d');
 const pins=[...host.querySelectorAll('.pin')],previous=clearScene;
 const small=matchMedia('(max-aspect-ratio:9/8)');
 let frame,chart,pos=still?config.trace+config.lead:0,start=performance.now(),last=-Infinity,stopped=false;
 function paint(){
  const reduced=still&&reduce.matches&&freeze===null;
  drawStars(ctx,chart,freeze!==null?Number(freeze)||0:pos,reduced,config)
 }
 function size(){
  const width=host.clientWidth,height=host.clientHeight,dpr=Math.min(devicePixelRatio,2);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.scale(dpr,dpr);
  const points=starLayout(pins.length,small.matches).map(([x,y],i)=>{
   return [x*width,y*height]
  });
  chart={width,height,...stellarPath(points,width,height)};paint()
 }
 function tick(now){
  if(stopped||document.hidden)return;
  if(now-last>=config.frame){pos=now-start;last=now;paint()}
  frame=requestAnimationFrame(tick)
 }
 function play(){
  cancelAnimationFrame(frame);
  if(stopped||document.hidden)return;
  if(still&&reduce.matches)pos=Math.max(pos,config.trace+config.lead);
  if(still||freeze!==null){paint();return}
  start=performance.now()-pos;last=-Infinity;frame=requestAnimationFrame(tick)
 }
 const resize=new ResizeObserver(size);
 resize.observe(host);small.addEventListener('change',size);
 animation=play;size();play();document.addEventListener('visibilitychange',play);
 clearScene=()=>{stopped=true;previous();cancelAnimationFrame(frame);resize.disconnect();small.removeEventListener('change',size);document.removeEventListener('visibilitychange',play);animation=null}
}
