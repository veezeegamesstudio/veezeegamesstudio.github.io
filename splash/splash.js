/* Заставка студії VEEZEE — стиль Supercell (S, 2026-12-12): темний багряний градієнт, біла назва, літери з'являються по одній, знизу дрібне «presents» (лише в іграх).
   VeeZeeSplash.start({font:'anton'|'lilita', presents:true|false, mute:bool, snd:'b1'|'b2'|'b3'|'d1'|'d2'|'d3'|'e1'|'e2'|'e3', anim:'zoom'|'seq', look:'bold'|'luxe', fill:'white'|'gold'|'chrome'|'outline', font:'anton'|'cinzel'|'bebas'|'bungee'|'oswald'|'lilita', getCtx:fn→AudioContext гри (необов'язково), sfx:'url'(необов'язково), base:'splash/', onDone:fn}) — onDone рівно 1 раз; збій шрифту → системний запасний, збій не блокує гру.
   Шрифти локально: splash/fonts/anton.woff2 (Anton, Vernon Adams, OFL), lilita-one.woff2 (Lilita One, Juan Montoreano, OFL). Тривалість 2,8 с, тап — пропуск. */
(function(){
var SPLASH_FONT='anton'; /* 'anton' | 'lilita' — єдине місце зміни шрифту за замовчуванням */
var DUR=2800;
var FONTS={anton:{fam:'VZ Anton',file:'fonts/anton.woff2',fb:'Impact,"Arial Narrow",sans-serif',w:400,sp:.07,k:1.0,pk:.2},
 cinzel:{fam:'VZ Cinzel',file:'fonts/cinzel.woff2',fb:'Georgia,serif',w:700,sp:.1,k:1,pk:.2},
 bebas:{fam:'VZ Bebas',file:'fonts/bebas.woff2',fb:'Impact,sans-serif',w:400,sp:.1,k:1,pk:.24},
 bungee:{fam:'VZ Bungee',file:'fonts/bungee.woff2',fb:'Impact,sans-serif',w:400,sp:.03,k:1,pk:.2},
 oswald:{fam:'VZ Oswald',file:'fonts/oswald.woff2',fb:'Impact,sans-serif',w:700,sp:.08,k:1,pk:.2},
 lilita:{fam:'VZ Lilita',file:'fonts/lilita-one.woff2',fb:'"Arial Rounded MT Bold","Trebuchet MS",sans-serif',w:400,sp:.035,k:1.2,pk:.21}};
var st=document.createElement('style');st.textContent='#vz-splash{position:fixed;inset:0;z-index:2147483000;overflow:hidden;touch-action:manipulation;background:#0a0306}';document.head.appendChild(st);
function zcl(x){return x<0?0:x>1?1:x}
function zsm(x){x=zcl(x);return x*x*(3-2*x)}
function eo(x){x=zcl(x);return 1-Math.pow(1-x,3)}
function eb(x){x=zcl(x);var c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}
function loadFont(F,base){return new Promise(function(res){var to=setTimeout(function(){res(false)},1200);
 try{var ff=new FontFace(F.fam,'url('+base+F.file+')',{weight:'400'});ff.load().then(function(f){document.fonts.add(f);clearTimeout(to);res(true)},function(){clearTimeout(to);res(false)})}catch(e){clearTimeout(to);res(false)}})}
/* ТИМЧАСОВИЙ звук (синтез, WebAudio): зловісний «розбитий» удар. Варіанти o.snd: 'a' піаніно (дрон з мінорною секундою), 'b' тритон (дрон + низький бум), 'c' мінімал (лише різ і кластер). ≤2,5 с, помірна гучність; заміна файлом ChatGPT — o.sfx */
var SND={
 b1:{dr:[65.41,92.5],dt:12,dg:.55,rs:'rev',hit:1.45,cl:[],bm:.8,bf:32,nz:.9,rv:1.7,g:.17},
 b2:{dr:[55,77.78],dt:16,dg:.7,rs:'rev',hit:1.5,cl:[130.81,185],cg:.6,bm:1,bf:28,nz:.6,rv:2,g:.17},
 b3:{dr:[73.42,103.83],dt:10,dg:.5,rs:'up',hit:1.4,cl:[392,554.37],cg:.7,bm:.6,bf:40,nz:.8,rv:1.8,g:.16},
 d1:{dr:[55,82.41],dt:9,dg:.45,rs:'rev',hit:1.5,cl:[],bm:.7,bf:34,nz:.3,rv:2.2,g:.17,pad:[146.83,174.61,220,261.63,329.63],gong:[110,1,176,.7,239,.5,318,.35,441,.2]},
 d2:{dr:[49,69.3],dt:6,dg:.35,rs:'rev',hit:1.5,cl:[],bm:.9,bf:30,nz:.4,rv:2,g:.17,beat:[.55,.95],gong:[98,1,156,.6,214,.45,301,.3]},
 e1:{dr:[41.2,55],dt:8,dg:.4,rs:'rev',hit:1.5,cl:[],bm:.8,bf:30,nz:.3,rv:2.4,g:.17,bell:[[.1,110],[.75,110],[1.5,110]],pad:[110,116.54,164.81,207.65]},
 e2:{dr:[43.65,65.41],dt:18,dg:.55,rs:'rev',hit:1.5,cl:[],bm:1,bf:26,nz:.5,rv:2.2,g:.17,choir:[[98,.3],[103.83,.3],[146.83,.3],[155.56,.3]]},
 e3:{dr:[41.2],dt:6,dg:.35,rs:'rev',hit:1.55,cl:[],bm:.9,bf:28,nz:.4,rv:2.4,g:.17,notes:[[.1,329.63],[.45,311.13],[.8,246.94],[1.15,311.13]],bell:[[1.55,82.41]]},
 d3:{dr:[55,82.41,110],dt:14,dg:.5,rs:'up',hit:1.35,cl:[],bm:1,bf:30,nz:.5,rv:1.8,g:.16,brass:[55,82.41,110,164.81]}};
function chime(v,hv,gc){
 try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;var P=SND[v]||SND.d3,ac=null,own=false;try{ac=gc&&gc()}catch(e){}if(!ac){ac=new AC();own=true}if(hv)P=Object.assign({},P,{hit:1.5,cl:[],bm:0,nz:0,brass:null,gong:null});if(ac.state==='suspended'&&ac.resume)ac.resume().catch(function(){});
  var T=ac.currentTime+.05,sr=ac.sampleRate,M=ac.createGain();M.gain.value=P.g;var cp=ac.createDynamicsCompressor();M.connect(cp);cp.connect(ac.destination);
  /* ревербація: згенерований імпульс (спадний шум) */
  var il=Math.floor(sr*P.rv),ib=ac.createBuffer(2,il,sr),ch,i;for(ch=0;ch<2;ch++){var d=ib.getChannelData(ch);for(i=0;i<il;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/il,2.6)}
  var cv=ac.createConvolver();cv.buffer=ib;var rg=ac.createGain();rg.gain.value=.55;cv.connect(rg);rg.connect(M);
  var bus=ac.createGain();bus.connect(M);bus.connect(cv);
  var nb=ac.createBuffer(1,sr*2,sr),nd=nb.getChannelData(0);for(i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  function env(g,t,pk,at,dc){g.gain.setValueAtTime(0,T+t);g.gain.linearRampToValueAtTime(pk,T+t+at);g.gain.exponentialRampToValueAtTime(.0005,T+t+at+dc)}
  var H=P.hit;
  /* дрон: детюновані пили, фільтр відкривається до удару */
  P.dr.forEach(function(f,k){[-P.dt,P.dt].forEach(function(c){var o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=f*2;o.detune.value=c;
   fl.type='lowpass';fl.Q.value=2;fl.frequency.setValueAtTime(120,T);fl.frequency.exponentialRampToValueAtTime(700,T+H);
   g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(P.dg*.5,T+H*.9);g.gain.linearRampToValueAtTime(0,T+H+.25);o.connect(fl);fl.connect(g);g.connect(bus);o.start(T);o.stop(T+H+.3)})});
  /* різ/riser: шум з фільтром, що росте (up) або зворотна тарілка (rev) */
  var rs=ac.createBufferSource(),rf=ac.createBiquadFilter(),rg2=ac.createGain();rs.buffer=nb;rs.loop=true;rf.type=P.rs==='up'?'bandpass':'highpass';rf.Q.value=P.rs==='up'?4:.7;
  rf.frequency.setValueAtTime(P.rs==='up'?300:1500,T+.2);rf.frequency.exponentialRampToValueAtTime(P.rs==='up'?5200:7500,T+H);
  rg2.gain.setValueAtTime(0,T+.2);rg2.gain.exponentialRampToValueAtTime(.45,T+H-.02);rg2.gain.linearRampToValueAtTime(0,T+H+.02);rs.connect(rf);rf.connect(rg2);rg2.connect(bus);rs.start(T+.2);rs.stop(T+H+.05);
  /* розбитий удар: дисонансний кластер + шум, довгий спад */
  P.cl.forEach(function(f,k){['triangle','sine'].forEach(function(ty,j){var o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f*(j?2:1);o.detune.value=(k%2?1:-1)*9;
   env(g,H,(j?.07:.14)*(P.cg||1),.006,1.0+k*.06);o.connect(g);g.connect(bus);o.start(T+H);o.stop(T+H+1.3)})});
  var ns=ac.createBufferSource(),nf=ac.createBiquadFilter(),ng=ac.createGain();ns.buffer=nb;nf.type='bandpass';nf.frequency.value=2400;nf.Q.value=.6;env(ng,H,.5*P.nz,.003,.35);ns.connect(nf);nf.connect(ng);ng.connect(bus);ns.start(T+H);ns.stop(T+H+.5);
  if(P.bm){var bo=ac.createOscillator(),bg=ac.createGain();bo.type='sine';bo.frequency.setValueAtTime(70,T+H);bo.frequency.exponentialRampToValueAtTime(P.bf,T+H+.8);env(bg,H,.8*P.bm,.004,.9);bo.connect(bg);bg.connect(M);bo.start(T+H);bo.stop(T+H+1)}
  if(P.pad){P.pad.forEach(function(f,k){var o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;o.detune.value=(k%2?1:-1)*11;fl.type='lowpass';fl.frequency.setValueAtTime(260,T);fl.frequency.exponentialRampToValueAtTime(1400,T+H);
   g.gain.setValueAtTime(0,T+.3);g.gain.linearRampToValueAtTime(.06,T+H);g.gain.linearRampToValueAtTime(0,T+H+.6);o.connect(fl);fl.connect(g);g.connect(bus);o.start(T+.3);o.stop(T+H+.7)})}
  if(P.gong){for(var q=0;q<P.gong.length;q+=2){var go=ac.createOscillator(),gg=ac.createGain();go.type='sine';go.frequency.value=P.gong[q];env(gg,H,.22*P.gong[q+1],.01,1.3+(P.gong.length-q)*.05);go.connect(gg);gg.connect(bus);go.start(T+H);go.stop(T+H+1.6)}}
  if(P.beat){P.beat.forEach(function(bt){var bo=ac.createOscillator(),bg=ac.createGain();bo.type='sine';bo.frequency.setValueAtTime(80,T+bt);bo.frequency.exponentialRampToValueAtTime(38,T+bt+.2);env(bg,bt,.6,.005,.3);bo.connect(bg);bg.connect(M);bo.start(T+bt);bo.stop(T+bt+.4)})}
  if(P.brass){P.brass.forEach(function(f,k){[-8,8].forEach(function(c){var o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;o.detune.value=c;fl.type='lowpass';fl.frequency.setValueAtTime(2400,T+H);fl.frequency.exponentialRampToValueAtTime(200,T+H+1.2);
   env(g,H,.09,.02,1.2);o.connect(fl);fl.connect(g);g.connect(bus);o.start(T+H);o.stop(T+H+1.4)})})}
  if(P.bell){P.bell.forEach(function(b){[1,2.01,2.76,4.07,5.4].forEach(function(r,k){var o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=b[1]*r;env(g,b[0],.2/(k+1),.005,1.5-k*.15);o.connect(g);g.connect(bus);o.start(T+b[0]);o.stop(T+b[0]+1.6)})})}
  if(P.notes){P.notes.forEach(function(n){var o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();o.type='triangle';o2.type='sine';o.frequency.value=n[1];o2.frequency.value=n[1]*2.003;env(g,n[0],.16,.004,.8);o.connect(g);o2.connect(g);g.connect(bus);o.start(T+n[0]);o.stop(T+n[0]+.9);o2.start(T+n[0]);o2.stop(T+n[0]+.9)})}
  if(P.choir){P.choir.forEach(function(c,k){var o=ac.createOscillator(),lf=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain(),f1=ac.createBiquadFilter(),f2=ac.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(c[0]*2.4,T+.1);o.frequency.exponentialRampToValueAtTime(c[0]*2,T+H+.3);lf.frequency.value=5.2+k*.4;lg.gain.value=c[0]*.03;lf.connect(lg);lg.connect(o.frequency);
   f1.type='bandpass';f1.frequency.value=650;f1.Q.value=5;f2.type='bandpass';f2.frequency.value=1080;f2.Q.value=6;var s1=ac.createGain();s1.gain.value=1;
   g.gain.setValueAtTime(0,T+.1);g.gain.linearRampToValueAtTime(.5,T+H*.85);g.gain.linearRampToValueAtTime(0,T+H+.6);o.connect(f1);o.connect(f2);f1.connect(g);f2.connect(g);g.connect(bus);o.start(T+.1);lf.start(T+.1);o.stop(T+H+.7);lf.stop(T+H+.7)})}
  if(hv){var nbr=function(t,dur,type,f,q,pk,at){var s2=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s2.buffer=nb;s2.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;env(g,t,pk,at,dur);s2.connect(fl);fl.connect(g);g.connect(bus);s2.start(T+t);s2.stop(T+t+dur+at+.05)},
   osc=function(t,f,pk,at,dc,ty,f2){var o=ac.createOscillator(),g=ac.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,T+t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+t+dc);env(g,t,pk,at,dc);o.connect(g);g.connect(bus);o.start(T+t);o.stop(T+t+at+dc+.05)},k;
   if(hv==='glass'){nbr(H,.5,'highpass',5000,.7,.6,.002);for(k=0;k<14;k++)osc(H+k*.018+Math.random()*.02,2200+Math.random()*7000,.07,.002,.35+Math.random()*.4);osc(H,70,.5,.004,.6,'sine',35)}
   else if(hv==='gong'){[110,176,239,318,441,560].forEach(function(f,k){osc(H,f,.28/(k+1)*1.6,.012,2-k*.15)});nbr(H,.3,'bandpass',900,.5,.25,.004)}
   else if(hv==='taiko'){osc(H,90,.9,.004,.5,'sine',40);osc(H+.2,80,.7,.004,.5,'sine',36);osc(H+.45,70,.9,.004,.9,'sine',30);nbr(H,.12,'bandpass',300,.8,.4,.002);nbr(H+.45,.12,'bandpass',260,.8,.4,.002)}
   else if(hv==='thunder'){nbr(H,1.1,'lowpass',220,.7,.9,.03);nbr(H,.18,'highpass',3000,.5,.5,.002);osc(H,45,.6,.02,1.0,'sine',28)}
   else if(hv==='choir'){[98,116.54,155.56,196].forEach(function(f,k){var o=ac.createOscillator(),g=ac.createGain(),a=ac.createBiquadFilter(),b=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=f*2;o.detune.value=(k-1.5)*8;a.type='bandpass';a.frequency.value=700;a.Q.value=5;b.type='bandpass';b.frequency.value=1100;b.Q.value=6;env(g,H,.5,.03,1.1);o.connect(a);o.connect(b);a.connect(g);b.connect(g);g.connect(bus);o.start(T+H);o.stop(T+H+1.3)});osc(H,40,.5,.01,.9,'sine',30)}
   else if(hv==='laser'){osc(H,7000,.3,.002,.35,'sawtooth',150);osc(H+.02,3500,.2,.002,.5,'square',90);osc(H+.05,60,.6,.01,.9,'sine',28);nbr(H,.1,'highpass',6000,.5,.3,.001)}
   else if(hv==='bell'){[1,2.01,2.76,4.07,5.4,6.8].forEach(function(r,k){osc(H,98*r,.3/(k+1)*1.5,.004,2.2-k*.2)});[98,123.47,147].forEach(function(f){var o=ac.createOscillator(),g=ac.createGain(),fl=ac.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;fl.type='lowpass';fl.frequency.value=600;env(g,H,.12,.03,1.2);o.connect(fl);fl.connect(g);g.connect(bus);o.start(T+H);o.stop(T+H+1.3)})}
   else if(hv==='clock'){[0,.14,.26,.36,.44].forEach(function(d,k){nbr(H-.5+d,.03,'bandpass',3200+k*300,3,.5,.001);nbr(H-.5+d+.07,.03,'bandpass',2400,3,.3,.001)});osc(H+.1,82.41,.5,.01,1.8,'sine');osc(H+.1,164.82,.2,.01,1.4,'sine');osc(H+.1,247.5,.1,.01,1,'sine');nbr(H+.1,.2,'bandpass',1200,1,.2,.003)}
   else if(hv==='whoosh'){nbr(H-.35,.4,'bandpass',900,1.2,.5,.3);osc(H,55,.9,.006,1.2,'sine',27);nbr(H,.25,'lowpass',400,.7,.6,.003);osc(H,1760,.06,.002,.5)}
   else if(hv==='silence'){osc(H,50,.7,.004,.35,'sine',34)}}
  M.gain.setValueAtTime(P.g,T+2.2);M.gain.linearRampToValueAtTime(0,T+2.6);
  return {pause:function(){try{M.gain.setValueAtTime(M.gain.value,ac.currentTime);M.gain.linearRampToValueAtTime(0,ac.currentTime+.1);setTimeout(function(){try{if(own)ac.close()}catch(e){}},250)}catch(e){}}};}catch(e){return null}}
function start(o){
 var done=false,raf=0,t0=0,pres=o.presents===true,gone=false,aud=null;
 var key=FONTS[o.font]?o.font:SPLASH_FONT,F=FONTS[key];
 var base=(o.base||'splash/').replace(/flock\/?$/,'');
 var rm=o.rm!=null?o.rm:(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 var root=document.createElement('div');root.id='vz-splash';document.body.appendChild(root);
 var cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';root.appendChild(cv);
 var cx=cv.getContext('2d'),W=0,H=0,dpr=1,fam=F.fb,bg=null;
 var LET='VEEZEE'.split(''),look=o.look||'bold',zoom=o.anim!=='seq',fl=o.fill||'outline';
 var FILL={gold:['#fff3c4','#f0c050','#a8701c','#f5d27a'],chrome:['#ffffff','#cfd6e0','#69758a','#eaf0f7']};
 function fillSt(h){if(!FILL[fl])return look==='luxe'?'#fff6e0':'#fff';var g=cx.createLinearGradient(0,-h/2,0,h/2),c=FILL[fl];g.addColorStop(0,c[0]);g.addColorStop(.45,c[1]);g.addColorStop(.55,c[2]);g.addColorStop(1,c[3]);return g}
 var dirty=true,bgA=null,bgG=null,bgV=null,SP=[],MT=null;
 function mk(w,h){var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*dpr));c.height=Math.max(1,Math.round(h*dpr));var x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);return [c,x]}
 function size(){W=root.clientWidth||innerWidth;H=root.clientHeight||innerHeight;dpr=Math.max(1,Math.min(window.devicePixelRatio||1,3,Math.sqrt(9e6/(W*H))));cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);dirty=true}
 /* кеш: фон (градієнт, світіння, віньєтка) і спрайти літер малюються ОДИН раз при старті/зміні розміру; у кадрі лише drawImage */
 function prep(){dirty=false;var a,g,v,gy=H*.46,gr=Math.max(W,H)*.55,k;
  a=mk(W,H);g=a[1].createLinearGradient(0,0,0,H);g.addColorStop(0,'#08020a');g.addColorStop(.5,'#3b0814');g.addColorStop(1,'#8a1226');a[1].fillStyle=g;a[1].fillRect(0,0,W,H);bgA=a[0];
  a=mk(W,H);g=a[1].createRadialGradient(W/2,gy,0,W/2,gy,gr);g.addColorStop(0,'rgba(255,60,70,.34)');g.addColorStop(.5,'rgba(190,30,50,.12)');g.addColorStop(1,'rgba(120,10,30,0)');a[1].fillStyle=g;a[1].fillRect(0,0,W,H);bgG=a[0];
  a=mk(W,H);v=a[1].createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.78);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');a[1].fillStyle=v;a[1].fillRect(0,0,W,H);bgV=a[0];
  var tw=Math.min(W*.74,Math.max(W,H)*.5);cx.font=F.w+' 100px '+fam;var m100=0,q;for(q=0;q<LET.length;q++)m100+=cx.measureText(LET[q]).width;m100+=100*F.sp*(LET.length-1);
  var fs=100*tw/m100,sp=fs*F.sp,capH=fs*.72,ws=[],tot=0;cx.font=F.w+' '+fs+'px '+fam;for(q=0;q<LET.length;q++){var m=cx.measureText(LET[q]).width;ws.push(m);tot+=m}tot+=sp*(LET.length-1);
  SP=[];var pad=fs*.35;for(q=0;q<LET.length;q++){var sw=ws[q]+pad*2,sh=capH+pad*2,L=mk(sw,sh),lx=L[1];lx.font=F.w+' '+fs+'px '+fam;lx.textAlign='center';lx.textBaseline='alphabetic';
   lx.shadowColor=(look==='luxe'?'rgba(255,215,140,.6)':'rgba(255,50,60,.6)');lx.shadowBlur=fs*(fl==='outline'?.12:.18);
   if(fl==='outline'){lx.strokeStyle='#fff';lx.lineWidth=Math.max(1.5,fs*.03);lx.strokeText(LET[q],sw/2,sh/2+capH/2)}
   else{var fg=FILL[fl];if(fg){var gr2=lx.createLinearGradient(0,pad,0,pad+capH);gr2.addColorStop(0,fg[0]);gr2.addColorStop(.45,fg[1]);gr2.addColorStop(.55,fg[2]);gr2.addColorStop(1,fg[3]);lx.fillStyle=gr2}else lx.fillStyle=look==='luxe'?'#fff6e0':'#fff';lx.fillText(LET[q],sw/2,sh/2+capH/2)}
   SP.push({c:L[0],w:sw,h:sh})}
  MT={fs:fs,sp:sp,capH:capH,ws:ws,tot:tot,ty:H*.46}}
 function render(t){
  if(dirty)prep();
  cx.setTransform(dpr,0,0,dpr,0,0);cx.globalAlpha=1;cx.drawImage(bgA,0,0,W,H);
  var ap=zsm(t/.6);cx.globalAlpha=ap;cx.drawImage(bgG,0,0,W,H);cx.globalAlpha=1;cx.drawImage(bgV,0,0,W,H);
  var fs=MT.fs,sp=MT.sp,capH=MT.capH,ws=MT.ws,tot=MT.tot,ty=MT.ty,i,x=(W-tot)/2;
  for(i=0;i<LET.length;i++){
   var s=.45+i*.085,p=zcl((t-s)/.5),a=zsm(p/.7),yo=(1-eb(p))*fs*.35,sc=1+(1-eo(p))*.18,S=SP[i];
   if(zoom){s=.4+i*.1;p=zcl((t-s)/.75);a=zsm(p/.5);yo=0;sc=.22+.78*eo(p)+.04*Math.sin(p*3.1416)*(1-p)}
   if(a>0){var cxl=zoom?W/2+(x+ws[i]/2-W/2)*sc:x+ws[i]/2;
    if(zoom&&p<1){for(var gk=3;gk>=1;gk--){var gs=sc*(1-gk*.06);cx.globalAlpha=a*(1-p)*.16;cx.drawImage(S.c,W/2+(x+ws[i]/2-W/2)*gs-S.w*gs/2,ty-S.h*gs/2,S.w*gs,S.h*gs)}}
    cx.globalAlpha=a;cx.drawImage(S.c,cxl-S.w*sc/2,ty+yo-S.h*sc/2,S.w*sc,S.h*sc);cx.globalAlpha=1}
   x+=ws[i]+sp}
  if(look==='luxe'){var lw=tot*1.12*eo((t-.3)/1.0),ly1=ty-capH/2-fs*.28,ly2=ty+capH/2+fs*.28;cx.save();cx.globalAlpha=.85*zsm((t-.3)/.4);
   [ly1,ly2].forEach(function(yy){var lg=cx.createLinearGradient(W/2-lw/2,0,W/2+lw/2,0);lg.addColorStop(0,'rgba(230,190,110,0)');lg.addColorStop(.5,'rgba(255,225,160,1)');lg.addColorStop(1,'rgba(230,190,110,0)');cx.fillStyle=lg;cx.fillRect(W/2-lw/2,yy,lw,Math.max(1,fs*.012))});cx.restore()}
  /* блиск: світла смуга проходить по літерах (повторний прохід тексту градієнтом) */
  var sh=zcl((t-1.45)/.7);
  if(sh>0&&sh<1){var x0=(W-tot)/2,bx=x0-fs+(tot+2*fs)*eo(sh),gg=cx.createLinearGradient(bx-fs*.45,0,bx+fs*.45,0);
   gg.addColorStop(0,'rgba(255,200,200,0)');gg.addColorStop(.5,'rgba(255,170,170,.9)');gg.addColorStop(1,'rgba(255,200,200,0)');
   cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=Math.sin(sh*Math.PI);cx.fillStyle=gg;cx.font=F.w+' '+fs+'px '+fam;cx.textAlign='left';
   var xx=x0;if(fl==='outline'){cx.strokeStyle=gg;cx.lineWidth=Math.max(1.5,fs*.03)*1.6}for(i=0;i<LET.length;i++){if(fl==='outline')cx.strokeText(LET[i],xx,ty+capH/2);else cx.fillText(LET[i],xx,ty+capH/2);xx+=ws[i]+sp}cx.restore()}
  /* presents */
  if(pres){var pa=zsm((t-1.5)/.7);if(pa>0){var ps=fs*F.pk;cx.save();cx.globalAlpha=pa*.78;cx.font=F.w+' '+ps+'px '+fam;cx.fillStyle='#ffd9d6';cx.textAlign='center';
   var txt='presents',sp2=ps*.28,ww=0,j;for(j=0;j<txt.length;j++)ww+=cx.measureText(txt[j]).width+sp2;ww-=sp2;var px=W/2-ww/2;cx.textAlign='left';
   for(j=0;j<txt.length;j++){cx.fillText(txt[j],px,ty+capH/2+ps*1.9+(1-pa)*ps*.5);px+=cx.measureText(txt[j]).width+sp2}cx.restore()}}
  /* вхід і вихід у чорне/ тло гри */
  var ov=Math.max(1-zsm(t/.35),zsm((t-(DUR/1000-.4))/.4));
  if(ov>0){cx.fillStyle='#08020a';cx.globalAlpha=ov;cx.fillRect(0,0,W,H);cx.globalAlpha=1}}
 function rmv(){if(gone)return;gone=true;function end(){if(root.parentNode)root.parentNode.removeChild(root);if(o.onDone)o.onDone()}if(o.wait&&o.wait.then)o.wait.then(end,end);else end()} /* o.wait: заставка тримається на екрані, поки готове завантаження під нею */
 function fin(skip){if(done)return;done=true;cancelAnimationFrame(raf);window.removeEventListener('resize',size);if(aud){try{aud.pause()}catch(e){}}
  if(skip){root.animate([{opacity:getComputedStyle(root).opacity},{opacity:0}],{duration:150,fill:'forwards'}).onfinish=rmv;setTimeout(rmv,300)}else rmv()}
 function loop(){var t=(performance.now()-t0)/1000;if(t>=DUR/1000){fin();return}render(t);raf=requestAnimationFrame(loop)}
 size();window.addEventListener('resize',size);var dq=window.matchMedia&&matchMedia('(resolution: '+(window.devicePixelRatio||1)+'dppx)');if(dq&&dq.addEventListener)dq.addEventListener('change',size);if(o.skippable===true)root.addEventListener('pointerdown',function(){fin(true)}); /* за замовчуванням БЕЗ пропуску: заставка маскує завантаження */
 loadFont(F,base).then(function(ok){if(done)return;fam=ok?'"'+F.fam+'",'+F.fb:F.fb;
  if(o.seek!=null){render(o.seek);document.title='ready';return}
  if(rm){render(2.2);setTimeout(function(){fin()},900);return}
  if(o.mute!==true){if(o.sfx){try{aud=new Audio(o.sfx);aud.volume=.8;aud.play().catch(function(){})}catch(e){}}else aud=chime(o.snd||'d3',o.hit,o.getCtx)}
  t0=performance.now();loop()});
 return {skip:function(){fin(true)}}}
window.VeeZeeSplash={start:function(o){o=o||{};var fired=false,od=o.onDone;
 function once(){if(fired)return;fired=true;if(od)try{od()}catch(e){}}
 o.onDone=once;try{start(o)}catch(e){var r=document.getElementById('vz-splash');if(r)r.remove();once()}}};
})();

/* VeeSplash.run({mode:'game'|'app', preload:()=>Promise, onDone}) — заставка НЕ пропускається; preload стартує паралельно, onDone — після ОБОХ (мінімум тривалість заставки І готовність preload). mode 'app': лише перший запуск після встановлення (localStorage vzSplashSeen), інакше одразу preload→onDone без заставки. */
(function(){
window.VeeSplash={run:function(o){o=o||{};var done=o.onDone,pre=null,fin=false;
 function once(){if(fin)return;fin=true;if(done)try{done()}catch(e){}}
 try{pre=o.preload?Promise.resolve(o.preload()):null}catch(e){pre=null}
 var seen=false;try{seen=!!localStorage.getItem('vzSplashSeen')}catch(e){}
 if(o.mode==='app'){ if(seen||!window.VeeZeeSplash){ if(pre)pre.then(once,once);else once(); return null }
  try{localStorage.setItem('vzSplashSeen','1')}catch(e){} }
 if(!window.VeeZeeSplash){ if(pre)pre.then(once,once);else once(); return null }
 var p={font:'anton',fill:'outline',snd:'d3',presents:false,base:'splash/'};for(var k in o)if(k!=='mode'&&k!=='preload'&&k!=='onDone')p[k]=o[k];
 p.wait=pre;p.onDone=once;
 return window.VeeZeeSplash.start(p)}};
})();
