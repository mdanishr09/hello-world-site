const $=id=>document.getElementById(id),rtl=['ur','ar','fa'];
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'';
const store={get(){try{return localStorage.getItem('lang')}catch(e){return null}},set(v){try{v?localStorage.setItem('lang',v):localStorage.removeItem('lang')}catch(e){}}};
let cur,rot=0,tilt=20,target=null,drag=null,dots=[];
function detect(){
  const city=zone.split('/').pop();
  let l=L.find(x=>x.tz.includes(city));
  if(l)return[l,`Chosen from your time zone (${zone.replace(/_/g,' ')}).`];
  for(const n of navigator.languages||[]){l=L.find(x=>x.c===n.slice(0,2));if(l)return[l,'Chosen from your browser’s language.']}
  return[L[0],'We couldn’t tell where you are, so here is English.'];
}
function show(l,why){
  cur=l;target=[-l.lon,Math.max(-35,Math.min(35,l.lat))];
  const h=$('hello');h.textContent=l.hi;h.lang=l.c;h.dir=rtl.includes(l.c)?'rtl':'ltr';
  document.title=`${l.hi} | Hello, World!`;
  $('why').textContent=why||`You chose ${l.en}.`;
  $('fact').textContent=l.fact;$('msg').textContent='';
  [...$('langs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===l.c));
  tick();
}
const pick=l=>{store.set(l.c);history.replaceState(null,'','#'+l.c);show(l)};
function tick(){
  $('time').textContent='Your time, written in '+cur.en+': '+new Intl.DateTimeFormat(cur.c,{weekday:'long',hour:'numeric',minute:'2-digit'}).format(new Date());
}
function button(text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b}
L.forEach(l=>{const b=button(l.name,()=>pick(l));b.dataset.c=l.c;b.lang=l.c;b.title=l.en;$('langs').append(b)});
$('auto').onclick=()=>{store.set(null);history.replaceState(null,'',location.pathname);show(...detect())};
$('rand').onclick=()=>{const o=L.filter(x=>x!==cur);pick(o[Math.random()*o.length|0])};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(cur.hi);$('msg').textContent='Copied.'}catch(e){$('msg').textContent='Copy was blocked. Select the greeting and copy it.'}};
$('say').onclick=()=>{
  const s=window.speechSynthesis;
  const v=s&&s.getVoices().find(v=>v.lang.toLowerCase().startsWith(cur.c));
  if(!s||(!v&&s.getVoices().length)){$('msg').textContent=`This device has no ${cur.en} voice.`;return}
  const u=new SpeechSynthesisUtterance(cur.hi);u.lang=cur.c;if(v)u.voice=v;s.cancel();s.speak(u);
};
const root=document.documentElement,system=matchMedia('(prefers-color-scheme:dark)');
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':system.matches;
const syncTheme=()=>$('theme').setAttribute('aria-checked',isDark());
$('theme').onclick=()=>{root.dataset.theme=isDark()?'light':'dark';syncTheme();try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}};
system.addEventListener('change',syncTheme);syncTheme();

const cv=$('globe'),g=cv.getContext('2d'),rad=Math.PI/180,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function project(lat,lon,R){
  const a=lat*rad,o=(lon+rot)*rad,t=tilt*rad;
  const x=Math.cos(a)*Math.sin(o),y=Math.sin(a),z=Math.cos(a)*Math.cos(o);
  return[R+x*R*.88,R-(y*Math.cos(t)-z*Math.sin(t))*R*.88,y*Math.sin(t)+z*Math.cos(t)];
}
let frame=0,visible=true;
function draw(){
  if(target){const d=((target[0]-rot)%360+540)%360-180;rot+=d*(still?1:.08);tilt+=(target[1]-tilt)*(still?1:.08);if(Math.abs(d)<.3)target=null}
  else if(!drag&&!still)rot+=.08;
  const w=cv.clientWidth,dpr=devicePixelRatio||1;
  if(cv.width!==Math.round(w*dpr))cv.width=cv.height=Math.round(w*dpr);
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,w);
  const R=w/2;
  g.fillStyle='#2b4acb';g.beginPath();g.arc(R,R,R*.88,0,7);g.fill();
  g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1;
  const line=pts=>{g.beginPath();let on=false;for(const[a,o]of pts){const[x,y,z]=project(a,o,R);if(z>0){on?g.lineTo(x,y):g.moveTo(x,y);on=true}else on=false}g.stroke()};
  for(let a=-60;a<=60;a+=30)line(Array.from({length:73},(_,i)=>[a,i*5]));
  for(let o=0;o<360;o+=30)line(Array.from({length:37},(_,i)=>[i*5-90,o]));
  dots=[];
  for(const l of L){
    const[x,y,z]=project(l.lat,l.lon,R);if(z<=0)continue;
    dots.push({x,y,l});
    g.fillStyle=l===cur?'#ffb627':'#fff';g.beginPath();g.arc(x,y,l===cur?9:5,0,7);g.fill();
    if(l===cur){g.font='600 16px system-ui';g.textAlign='center';g.fillStyle='#fff';const half=g.measureText(l.name).width/2+4;g.fillText(l.name,Math.max(half,Math.min(w-half,x)),Math.max(18,y-16))}
  }
  cancelAnimationFrame(frame);
  if(visible)frame=requestAnimationFrame(draw);
}
cv.onpointerdown=e=>{drag={x:e.clientX,start:e.clientX};target=null;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(drag){rot+=(e.clientX-drag.x)*.4;drag.x=e.clientX}};
cv.onpointerup=e=>{
  if(drag&&Math.abs(e.clientX-drag.start)<6){
    const b=cv.getBoundingClientRect(),dist=d=>Math.hypot(d.x-(e.clientX-b.left),d.y-(e.clientY-b.top));
    const near=dots.slice().sort((a,c)=>dist(a)-dist(c))[0];
    if(near&&dist(near)<22)pick(near.l);
  }
  drag=null;
};
cv.onpointercancel=()=>drag=null;

let streak=0,best=0;
try{best=+localStorage.getItem('best')||0}catch(e){}
function quiz(){
  const mix=a=>a.sort(()=>Math.random()-.5);
  const answer=L[Math.random()*L.length|0];
  const others=mix(L.filter(l=>l.hi!==answer.hi)).slice(0,3);
  $('q').textContent=answer.hi;$('q').dir='auto';$('q').lang=answer.c;
  $('opts').replaceChildren(...mix([answer,...others]).map(l=>button(l.en,()=>{
    const ok=l===answer;streak=ok?streak+1:0;best=Math.max(best,streak);
    try{localStorage.setItem('best',best)}catch(e){}
    $('score').textContent=ok?`Correct. Streak: ${streak}. Best: ${best}`:`That was ${answer.en}. Try this one.`;
    quiz();
  })));
}
new IntersectionObserver(([e])=>{const was=visible;visible=e.isIntersecting;if(visible&&!was)draw()}).observe(cv);
cv.onkeydown=e=>{const m={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,8],ArrowDown:[0,-8]}[e.key];
  if(!m)return;e.preventDefault();target=null;rot+=m[0];tilt=Math.max(-60,Math.min(60,tilt+m[1]))};
$('find').oninput=e=>{const q=e.target.value.trim().toLowerCase();let n=0;
  for(const b of $('langs').children){const l=L.find(x=>x.c===b.dataset.c);b.hidden=!(l.en+' '+l.name).toLowerCase().includes(q);n+=!b.hidden}
  $('none').hidden=n>0};
$('share').onclick=async()=>{const url=location.href.split('#')[0]+'#'+cur.c;
  try{if(navigator.share)await navigator.share({title:cur.hi,url});else{await navigator.clipboard.writeText(url);$('msg').textContent='Link copied.'}}
  catch(e){if(e.name!=='AbortError')$('msg').textContent='Couldn’t share. Copy the address: '+url}};
const linked=()=>L.find(x=>x.c===location.hash.slice(1));
addEventListener('hashchange',()=>{const l=linked();if(l)show(l,'Opened from a link.')});
const saved=L.find(x=>x.c===store.get());
linked()?show(linked(),'Opened from a link.'):saved?show(saved,'Your saved choice.'):show(...detect());
quiz();draw();setInterval(tick,30000);
