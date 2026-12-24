{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,q=>'&#'+q.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dq=matchMedia('(prefers-color-scheme:dark)'),dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':dq.matches};
const copy=async(t,b)=>{const o=b.dataset.t??=b.textContent;let ok=1;try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';(b.closest('dialog')||document.body).append(a);a.select();ok=document.execCommand('copy');a.remove()}b.textContent=ok?'Copied':'Copy was blocked';setTimeout(()=>b.textContent=o,1600)};
const D=JSON.parse($('data').textContent),byId={},ids=[];D.forEach(w=>w.p.forEach(p=>{const i=slug(p[0]);byId[i]=p;worldOf[i]=w.c;ids.push(i)}));
const GENRES={
'Platformer':['coyote-time','jump-buffering','jump-from-height-and-time-not-gravity','variable-jump-height','faster-fall-than-rise','head-corner-correction','squash-and-stretch','look-ahead','instant-retry','measure-levels-in-moves'],
'Action and fighting':['action-buffering','hit-stop','early-exits','readable-telegraphs','attack-tokens','knockback-and-recoil','anticipate-on-enemies-not-on-the-player','input-leniency-for-special-moves','layered-effects-on-one-event','risk-pays'],
'Shooter':['late-sampling-for-aim','shaped-stick-response','aim-help','muzzle-flash-and-big-bullets','trauma-based-screen-shake','deaths-worth-more-than-hits','no-attacks-from-off-screen','the-first-shot-misses','play-by-ear','enemies-that-ask-different-questions'],
'Puzzle':['undo-where-it-is-kind','hold-to-repeat','safe-then-risky-then-mixed','teach-by-placement','ease-everything','rising-pitch-for-streaks','never-colour-alone','late-hints','safe-to-leave','consistent-rules'],
'Racing':['speed-changes-the-lens','lean-and-tilt','distinct-surfaces','rubber-banding-with-taste','simple-to-do-hard-to-do-perfectly','see-yourself-improve','steady-frames-over-pretty-frames','meaningful-vibration','instant-retry','speed-that-carries-over'],
'Roguelike':['instant-retry','choices-with-a-cost','powers-that-change-what-you-do','luck-that-feels-lucky','show-the-odds-and-the-intent','say-why-you-failed','enemies-that-ask-different-questions','moments-of-excess-power','pickups-that-fly-to-you','tension-and-release'],
'RPG and adventure':['landmarks','lock-and-key-then-return','secrets-that-pay-for-curiosity','visible-growth','nested-goals','fanfare-in-proportion','menus-with-feel','safe-to-leave','skip-speed-up-turn-off','music-that-follows-the-action'],
'Strategy and cards':['show-the-odds-and-the-intent','undo-where-it-is-kind','choices-with-a-cost','luck-that-feels-lucky','menus-with-feel','count-it-up','skip-speed-up-turn-off','silhouettes-first','ease-everything','nested-goals'],
'Mobile and casual':['playing-within-seconds','few-verbs-deep-use','never-eat-an-input','ease-everything','rising-pitch-for-streaks','count-it-up','fanfare-in-proportion','safe-to-leave','instant-retry','a-sound-for-every-verb']
};
/* ---- sizes ---- */
const fit=(cv,max=1000)=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w)return 0;const k=Math.min(Math.min(devicePixelRatio||1,2),max/w),a=Math.round(w*k),b=Math.round(h*k);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b}return a};
const free=cv=>{cv.width=cv.height=1};
/* ---- build the page ---- */
$('map').innerHTML=D.map((w,i)=>`<a href="#world-${i+1}"><canvas data-w="${i}"></canvas>${esc(w.c)}<small>${w.p.length} patterns</small></a>`).join('');
$('list').innerHTML=D.map((w,i)=>{const n=w.p.length,r=n%3,W0=n-(r===1?4:r===2?2:0);return`<section class="world" id="world-${i+1}"><div class="ban"><canvas data-b="${i}"></canvas><div><h2>${esc(w.c)}</h2><p><span>${esc(w.i)}</span></p></div></div><div class="ps">${w.p.map((p,j)=>{const d=slug(p[0]);return`<article class="pt${j>=W0?' wide':''}" data-id="${d}"><button class="vis" data-open="${d}" aria-label="Watch ${esc(p[0])} large"><canvas data-v="${d}"></canvas></button><header><h3><button data-open="${d}">${esc(p[0])}</button></h3><button class="add" data-add="${d}"></button></header><p>${esc(p[1])}</p><p class="st"><b>Start with</b> ${esc(p[3])}</p></article>`}).join('')}</div></section>`}).join('');
$('gen').insertAdjacentHTML('beforeend',Object.keys(GENRES).map(g=>`<option>${g}</option>`).join(''));
/* ---- still paintings: map tiles and world banners ---- */
const picture=(cv,i,ban)=>{const cw=cv.clientWidth,ch=cv.clientHeight;if(!cw)return;const H=ban?ch/(cw<700?1.35:cw<1000?1.6:2):112,k=ban?.583:.6,W1=H*cw/ch,lw=Math.round(W1*k),lh=Math.round(H*k),m=Math.max(1,Math.min(6,Math.ceil(cw*Math.min(devicePixelRatio||1,2)/lw)));cv.width=lw*m;cv.height=lh*m;const im=pix(lw,lh,k,pal(D[i].c,1),()=>{GT=40+i*13;const gy=H-16;bg(i*170,W1,H,{hz:gy+5,sx:ban?.8:.68,sy:ban?gy-58:H*.42,u:ban?1.15:1,dim:ban});land(-12,gy,W1+24);const X=ban?W1*(W1<260?.82:.74):W1*.42;
 const act=[()=>{corgi(X,gy-24,{air:1,s:1.2});},()=>{corgi(X,gy,{ph:1,flow:1,s:1.2,r:.06});speed(4,.5)},()=>{corgi(X,gy-18,{air:1,s:1.2});key(X-38,gy-22,'A',1,22)},()=>{corgi(X-8,gy,{still:1,s:1.2,hd:.6,r:.16});slime(X+26,gy,{s:1.1,col:'v',fl:0,eye:'x',sx:.8,sy:1.2});lines(3,X+16,gy-14,22);burst(5,X+16,gy-14)},()=>{corgi(X,gy-14,{air:1,s:1.2,sx:.8,sy:1.24});},()=>{corgi(X,gy,{still:1,s:1.1});c.setLineDash([6,5]);rs(X-32,gy-46,64,50,6,'#fff',2.4);c.setLineDash([])},()=>{corgi(X,gy,{still:1,s:1.2,eye:'h'});note(X+26,gy-36,1.5,'#fff');note(X+42,gy-50,1.1,GOLD)},()=>{corgi(X-20,gy,{still:1,s:1.1});slime(X+30,gy,{s:1.7,col:'r',horn:1,ang:1,lk:-1})},()=>{corgi(X,gy,{ph:2,s:1.2});for(let q=0;q<4;q++)coin(X+30+q*15,gy-12-arcY(q/3,20),{p:q})},()=>{corgi(X,gy,{still:1,s:1.2,eye:'h'});flag(X+32,gy,50)},()=>{corgi(X,gy,{still:1,s:1.2,eye:'h'});star(X,gy-54,13,GOLD);confetti(22,X,gy-40,16)},()=>{corgi(X,gy,{still:1,s:1.2});for(let q=0;q<3;q++)heart(X-16+q*17,gy-44,1.3)},()=>{corgi(X-14,gy,{still:1,s:1.1,eye:'h'});corgi(X+20,gy,{still:1,s:.9,f:-1,sc:TEAL,eye:'h'});heart(X+3,gy-42,1.3)},()=>{corgi(X,gy,{still:1,s:1.2});sign(X+36,gy,'v2')}][i];act&&act()});blit(cv.getContext('2d'),im,0,0,m)};
/* ---- top bar ---- */
{const x=$('face').getContext('2d');rows(x,HEAD,0,1,SPC);x.fillStyle=INK;x.fillRect(6,7,1,2);const nav=$('menu').parentElement,set=v=>{nav.classList.toggle('open',v);$('menu').ariaExpanded=v;$('menu').textContent=v?'Close':'Menu'};$('menu').onclick=()=>set(!nav.classList.contains('open'));$('links').onclick=e=>{if(e.target.closest('a'))set(false)};addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})}
/* ---- the scene player: only what is on screen is drawn, a few per frame ---- */
const T0=performance.now(),vis=new Map(),still=new Set();let turn=0,busy=8;
const io=new IntersectionObserver(es=>es.forEach(e=>{const cv=e.target;if(e.isIntersecting){if(cv.dataset.v)vis.set(cv,{t0:performance.now(),d:0});else still.add(cv)}else{vis.delete(cv);still.delete(cv);free(cv)}}),{rootMargin:'160px 0px'});
document.querySelectorAll('canvas[data-v],canvas[data-w],canvas[data-b]').forEach(q=>io.observe(q));
const pose=i=>Math.floor(V[i][0]*.52);
const fitL=cv=>{const w=cv.clientWidth;if(!w)return 0;const m=Math.max(1,Math.min(6,Math.ceil(w*Math.min(devicePixelRatio||1,2)/LWp)));if(cv.width!==LWp*m){cv.width=LWp*m;cv.height=CHp*m}return w};
const drawCard=(cv,s,now)=>{if(!fitL(cv))return;const i=cv.dataset.v;paint(i,cv,calm?pose(i):Math.floor(Math.max(0,now-s.t0)*.06)%V[i][0]);s.d=1};
/* ---- opening picture ---- */
const hero=Game($('sky'),{hero:1,calm,world:()=>'Forgiveness'});
let heroOn=false,gameOn=false,crtOn=false,arcOn=false;const obs=new IntersectionObserver(es=>es.forEach(e=>{const v=e.isIntersecting,i=e.target.id;if(i==='sky')heroOn=v;if(i==='game')gameOn=v;if(i==='crt')crtOn=v;if(i==='arc')arcOn=v}));['sky','game','crt','arc'].forEach(i=>obs.observe($(i)));
if(calm)for(let i=0;i<34;i++)hero.step();
/* ---- the playable level ---- */
let AC;const wake=()=>{try{AC??=new(window.AudioContext||webkitAudioContext)();AC.resume()}catch{}};
window.tone=(f,t,d,ty='square',v=.05,a=0)=>{if(!AC)return;const n=AC.currentTime+a,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f*(.97+Math.random()*.06),n);o.frequency.exponentialRampToValueAtTime(t,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0005,n+d);o.connect(g).connect(AC.destination);o.start(n);o.stop(n+d)};
window.thud=(v=.2,d=.12)=>{if(!AC)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n)**2;const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();f.frequency.value=900;s.buffer=b;g.gain.value=v;s.connect(f).connect(g).connect(AC.destination);s.start()};
const g0=$('game'),msg=t=>{if(game.live)$('msg').textContent=t},game=Game(g0,{calm,say:t=>msg(t)}),KEYS=Object.keys(game.S);
const FEEL={'coyote-time':'coyote','jump-buffering':'buffer','head-corner-correction':'corner','variable-jump-height':'height','faster-fall-than-rise':'grav','hang-time-at-the-top':'grav','quick-start-quicker-stop':'accel','squash-and-stretch':'squash','follow-through':'squash','landings-and-turns-that-cost-dust':'dust','directional-particles':'dust','hit-stop':'stop','trauma-based-screen-shake':'shake','look-ahead':'cam','a-sound-for-every-verb':'snd','rising-pitch-for-streaks':'snd'};
let focus=null;const mode=()=>{const n=KEYS.filter(k=>game.S[k]).length;$('raw').ariaPressed=n===0;$('pol').ariaPressed=n>=11;$('one').hidden=!focus;if(focus){const v=game.S[focus[0]];$('one').textContent=`${focus[1]}: ${v?'on':'off'}`;$('one').ariaPressed=!!v}};
const setAll=v=>KEYS.forEach(k=>game.S[k]=v&&!(k==='shake'&&calm)?1:0);
const start=()=>{wake();if(!game.live){game.reset();game.live=true;$('go').textContent='Restart';$('msg').textContent='Help Scully reach the flag.'}g0.focus({preventScroll:true})};
$('go').onclick=()=>{game.live=false;start()};g0.onclick=start;const back=()=>{if(game.live)g0.focus({preventScroll:true})};
$('raw').onclick=()=>{setAll(0);mode();$('msg').textContent='Everything is off. It runs, but it does not care about you.';back()};$('pol').onclick=()=>{setAll(1);mode();$('msg').textContent='Everything is on. Same level, same Scully.';back()};$('one').onclick=()=>{game.S[focus[0]]^=1;mode();back()};
const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',Space:'j',ArrowUp:'j',KeyW:'j',KeyZ:'j'};
g0.addEventListener('keydown',e=>{if(e.code==='Escape')return g0.blur();if(e.code==='Enter')return start();const k=KM[e.code];if(!k||e.ctrlKey||e.metaKey)return;e.preventDefault();if(!game.live)return start();if(!e.repeat){game.key[k]=1;if(k==='j')game.press()}});
addEventListener('keyup',e=>{const k=KM[e.code];if(k&&game.live)game.key[k]=0});g0.addEventListener('blur',()=>{if(game.live)game.key.l=game.key.r=game.key.j=0});
document.querySelectorAll('#pad button').forEach(b=>{const k=b.dataset.k,up=()=>{b.classList.remove('on');if(game.live)game.key[k]=0};b.addEventListener('pointerdown',e=>{e.preventDefault();if(!game.live)start();b.classList.add('on');game.key[k]=1;if(k==='j')game.press()});['pointerup','pointercancel','pointerleave'].forEach(n=>b.addEventListener(n,up));b.addEventListener('contextmenu',e=>e.preventDefault())});
/* ---- jump maker ---- */
const jv=()=>{const h=+$('jh').value,t=+$('jt').value,f=+$('jf').value,r=+$('jr').value,g=2*h/t**2,v=2*h/t,td=Math.sqrt(2*h/(g*f));return{h,t,f,r,g,v,td,dist:r*(t+td)}};
const code=()=>{const q=jv();$('ojh').textContent=q.h.toFixed(1);$('ojt').textContent=q.t.toFixed(2)+' s';$('ojf').textContent=q.f.toFixed(1)+'×';$('ojr').textContent=q.r;$('jcode').textContent=`// tiles and seconds, y up\ngravity      = ${q.g.toFixed(2)}\njump_speed   = ${q.v.toFixed(2)}\nfall_gravity = ${(q.g*q.f).toFixed(2)}\nrun_speed    = ${q.r.toFixed(1)}`};
['jh','jt','jf','jr'].forEach(i=>$(i).addEventListener('input',()=>{code();if(calm)drawArc(performance.now())}));code();$('jcopy').onclick=e=>copy($('jcode').textContent,e.currentTarget);
const drawArc=now=>{const cv=$('arc');if(!cv.clientWidth)return;const q=jv(),m=Math.max(2,Math.min(6,Math.ceil(cv.clientWidth*Math.min(devicePixelRatio||1,2)/224)));if(cv.width!==224*m){cv.width=224*m;cv.height=126*m}const im=pix(224,126,.7,pal('Movement',1),()=>{GT=now*.06;const gy=152,u=Math.min(250/Math.max(q.dist+1.4,7),112/(q.h+1.1));bg(0,320,180,{hz:gy+4,u:1.4,sy:60});al(.38,()=>{for(let i=0;i<320/u+1;i++)ln(34+i*u,10,34+i*u,gy,'#fff',.8);for(let i=1;i<gy/u;i++)ln(0,gy-i*u,320,gy-i*u,'#fff',.8)});land(-12,gy,344);const Y=s=>s<q.t?q.v*s-q.g*s*s/2:Math.max(0,q.h-q.g*q.f*(s-q.t)**2/2),A=q.t+q.td,cyc=A+.7,s=calm?q.t*.8:Math.max(0,(now/1000)%cyc-.35);for(let i=0;i<=20;i++){const z=i/20*A;el(34+q.r*z*u,gy-Y(z)*u-3,2.2,2.2,0,z>q.t?ROSE:'#fff')}const z=Math.min(s,A),inA=z>0&&z<A;corgi(34+q.r*z*u,gy-Y(z)*u,{air:inA,still:!inA,s:cl(Math.round(u*1.25/26*4)/4,.5,1)});pill(`Clears ${q.dist.toFixed(1)} tiles in ${A.toFixed(2)} s`,234,18,INK,'#fff',11)});blit(cv.getContext('2d'),im,0,0,m)};
/* ---- television ---- */
const SHOW=['coyote-time','moves-that-chain','hit-stop','speed-that-carries-over','moments-of-excess-power','readable-telegraphs','end-on-a-high'];let ch=0,cT=0;
const drawTV=()=>{const id=SHOW[ch];if(cT>=V[id][0]){cT=0;ch=(ch+1)%SHOW.length}const cv=$('crt'),im=lanePix(id,cT,1);c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);blit(c,im,-Math.round(lerp(8,96,cT/V[id][0])),0,1);if(cT<7){c.setTransform(1,0,0,1,0,0);for(let i=0;i<150;i++){c.fillStyle=Math.random()>.5?'#ddd':'#333';c.fillRect(Math.random()*94,Math.random()*70,7,1)}}cT++};
/* ---- main loop ---- */
let last=0,acc=0,gT=0,frame=0;
const tickAll=now=>{requestAnimationFrame(tickAll);const dt=Math.min(100,now-last);last=now;acc+=dt;let n=0;while(acc>=16.6){acc-=16.667;n++}n=Math.min(n,4);frame++;
 try{if(dlg.open)return stage(now,dt);
 if(heroOn){if(!calm)for(let i=0;i<n;i++)hero.step();if(!calm||frame%30===1)hero.draw()}
 if(gameOn){if(!calm||game.live)for(let i=0;i<n;i++)game.step();game.draw()}
 if(arcOn&&(!calm||frame%30===1))drawArc(now);if(crtOn&&n&&(!calm||cT<60))drawTV();
 for(const cv of still){cv.dataset.w!=null?picture(cv,+cv.dataset.w,0):picture(cv,+cv.dataset.b,1);still.delete(cv);if(performance.now()-now>10)break}
 const q=[...vis];if(q.length){const t=performance.now();for(let i=0;i<q.length&&performance.now()-t<busy;i++){const[cv,s]=q[turn++%q.length];if(!calm||!s.d)drawCard(cv,s,now)}}}catch(e){console.error(e)}};
/* repaint stills when their size changes or fonts arrive */
const again=()=>{document.querySelectorAll('canvas[data-w],canvas[data-b]').forEach(q=>{const b=q.getBoundingClientRect();if(b.bottom>-160&&b.top<innerHeight+160)still.add(q)});vis.forEach(s=>s.d=0)};let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(again,120)});const bro=new ResizeObserver(again);document.querySelectorAll('.ban').forEach(b=>bro.observe(b));document.fonts?.ready.then(again);
/* ---- large view ---- */
const dlg=$('dlg');let cur=null,pt=0,play=!calm,rate=1;
const stage=(now,dt)=>{if(!fitL($('big')))return;const n=V[cur][0];if(play){pt=(pt+dt*.06*rate)%n;$('scrub').value=Math.floor(pt)}paint(cur,$('big'),Math.floor(pt))};
const fillD=i=>{cur=i;const p=byId[i];pt=calm?pose(i):0;$('scrub').max=V[i][0]-1;$('scrub').value=pt;$('dn').textContent=p[0];$('df').textContent=p[1];$('dd').innerHTML=[['How to build it',p[2]],['Start with',p[3]],['Take care',p[5]],['Examples',p[4]],['Effort',EFFORT[p[6]]],['World',worldOf[i]]].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');$('dplay').hidden=!FEEL[i];$('dcp').textContent='Copy for an agent';delete $('dcp').dataset.t;marks();dlg.scrollTop=0};
const open=i=>{fillD(i);if(!dlg.open)dlg.showModal();try{history.replaceState(null,'','#'+i)}catch{}},shown=()=>ids.filter(i=>!document.querySelector(`[data-id="${i}"]`).hidden),move=d=>{const s=shown(),k=s.indexOf(cur);open(s[(k+d+s.length)%s.length])};
$('x').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.addEventListener('close',()=>{free($('big'));try{history.replaceState(null,'','#patterns')}catch{}});
$('pp').onclick=()=>{play=!play;$('pp').textContent=play?'Pause':'Play'};if(calm)$('pp').textContent='Play';$('slow').onclick=()=>{rate=rate===1?.25:1;$('slow').ariaPressed=rate!==1};$('scrub').oninput=e=>{play=false;$('pp').textContent='Play';pt=+e.target.value};$('pv').onclick=()=>move(-1);$('nx').onclick=()=>move(1);
dlg.addEventListener('keydown',e=>{if(e.target.id==='scrub')return;if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)});
$('dcp').onclick=e=>copy(one(byId[cur]),e.currentTarget);$('dadd').onclick=()=>flip(cur);
$('dplay').onclick=()=>{const i=cur;focus=[FEEL[i],byId[i][0]];setAll(1);game.S[focus[0]]=0;mode();dlg.close();$('play').scrollIntoView();$('msg').textContent=`${byId[i][0]} is off and everything else is on. Press Play, then switch it back on.`};
/* ---- picks and search ---- */
let pick=new Set();try{pick=new Set(JSON.parse(localStorage.gj||'[]').filter(i=>byId[i]))}catch{}
const marks=()=>{document.querySelectorAll('.add').forEach(b=>{const y=pick.has(b.dataset.add);b.ariaPressed=y;b.textContent=y?'✓':'+';b.ariaLabel=(y?'Remove from brief: ':'Add to brief: ')+byId[b.dataset.add][0]});if(cur)$('dadd').textContent=pick.has(cur)?'Remove from brief':'Add to brief';$('tray').hidden=!pick.size;$('tn').textContent=pick.size+(pick.size===1?' pattern':' patterns');try{localStorage.gj=JSON.stringify([...pick])}catch{}};
const flip=i=>{pick.has(i)?pick.delete(i):pick.add(i);marks()};
const filter=()=>{const w=$('q').value.toLowerCase().trim().split(/\s+/);let n=0;D.forEach((q,i)=>{const sec=$('world-'+(i+1));let k=0;q.p.forEach((p,j)=>{const s=(q.c+' '+p.slice(0,6).join(' ')).toLowerCase(),y=w.every(z=>s.includes(z)),a=sec.querySelector('.ps').children[j];a.hidden=!y;a.style.display=y?'':'none';k+=y});sec.style.display=k?'':'none';sec.querySelector('.ban').style.display=w[0]?'none':'';n+=k});$('cnt').textContent=n+(n===1?' pattern':' patterns');$('none').hidden=n>0};
let was='';$('q').addEventListener('input',()=>{filter();if(!was&&$('q').value)$('tool').scrollIntoView({block:'start',behavior:'instant'});was=$('q').value});
$('gen').onchange=e=>{const g=e.target.value;if(g){pick=new Set(GENRES[g]);marks()}};
$('list').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.add)flip(b.dataset.add);if(b.dataset.open)open(b.dataset.open)});
$('tc').onclick=e=>copy(guide(D,pick),e.currentTarget);$('tx').onclick=()=>{pick.clear();$('gen').value='';marks()};
$('full').onclick=e=>copy(guide(D),e.currentTarget);$('cask').onclick=e=>copy($('ask').textContent,e.currentTarget);$('gsz').textContent=`About ${Math.round(guide(D).split(/\s+/).length/100)*100} words of plain Markdown. Works with any agent that reads files.`;
marks();filter();mode();
const go=()=>{const i=location.hash.slice(1);if(byId[i])open(i)};addEventListener('hashchange',go);go();
const h=window.claude?.hot;h?.snapshot?.(()=>({q:$('q').value,j:['jh','jt','jf','jr'].map(i=>$(i).value)}));h?.ready?.(d=>{if(!d)return;if(d.q){$('q').value=d.q;filter()}d.j?.forEach((v,i)=>$(['jh','jt','jf','jr'][i]).value=v);code()});
requestAnimationFrame(tickAll);
}
