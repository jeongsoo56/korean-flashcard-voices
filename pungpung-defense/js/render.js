// ───────── 전투 화면 렌더러 ─────────
const _bk=new Map();function baked(k,sz,f){let s=_bk.get(k);if(s)return s;s=document.createElement('canvas');s.width=s.height=Math.ceil(sz*2.4);const c=s.getContext('2d');c.scale(2.4,2.4);c.translate(sz/2,sz/2);c.lineJoin='round';f(c);s=litCanvas(s,{r1:.02,r2:.05});_bk.set(k,s);return s}
class View{
  constructor(cv){this.cv=cv;this.c=cv.getContext('2d');this.map=document.createElement('canvas');this.fx=[];this.amb=[];this.shake=0;this.ghost=null;this.sel=null;this.t=0}
  setGame(g){this.g=g;this.fx=[];this.key='';this.sel=null;this.ghost=null;this.biome=biomeOf(g.map,g.theme);const n=UI.low?10:26;this.amb=Array.from({length:n},()=>({x:Math.random(),y:Math.random(),v:.5+Math.random(),p:Math.random()*6}));
    const a={night:'fire',rain:'rain',fest:'confetti'}[g.theme]||BIOME[this.biome].air;this.air=a;this.resize()}
  resize(){const b=this.cv.parentElement.getBoundingClientRect();if(!b.width||!this.g)return;const dpr=Math.min(UI.low?1.5:2.5,window.devicePixelRatio||1);this.swap=b.height>b.width;const W=this.swap?WH:WW,H=this.swap?WW:WH;this.s=Math.min(b.width/W,b.height/H);this.cw=W*this.s;this.ch=H*this.s;this.dpr=dpr;this.k=this.s*dpr;
    this.cv.width=Math.round(this.cw*dpr);this.cv.height=Math.round(this.ch*dpr);this.cv.style.width=this.cw+'px';this.cv.style.height=this.ch+'px';this.key='';this.W=W;this.H=H}
  pj(x,y){return this.swap?[y,x]:[x,y]}
  toWorld(cx,cy){const r=this.cv.getBoundingClientRect();const x=(cx-r.left)/this.s,y=(cy-r.top)/this.s;return this.swap?[y,x]:[x,y]}
  ang(a){return this.swap?Math.PI/2-a:a}
  bake(){const key=this.k.toFixed(3)+this.swap+(this.g.rockV||0);if(key===this.key)return;this.key=key;renderMap(this.map,this.g.geo,this.g.theme,this.k,this.swap,{rocks:1,rockList:this.g.rocks})}
  add(f){if(this.fx.length<(UI.low?90:240))this.fx.push(f)}
  consume(){ // 엔진 사건 → 효과와 소리
    const g0=this.g,ev=this.g.ev;for(const e of ev){const[x,y]=e.x!==undefined?this.pj(e.x,e.y):[0,0];
      switch(e.k){
        case'pop':this.add({k:'pop',x,y,l:.2,m:.2,c:e.c,r:Math.random()*6});this.kill(x,y);SND.play('pop',this.cb);break;
        case'airpop':{const R=e.r;FX.boom(x,y,R*1.5,e.c[0]==='#'?e.c:'#ff9a3a','#fff3c0');for(let i=FX.c(14);i--;){const a=Math.random()*T2,v=120+Math.random()*260;FX.p(x,y,Math.cos(a)*v,Math.sin(a)*v-70,.7+Math.random()*.5,30,16,i%2?'shard':'shardb',e.c,0,{vr:(Math.random()-.5)*22,dr:1.4,g:420})}FX.ring(x,y,R*3.4,'#ffe9a0',.5);this.text(x,y-10,'펑!',30,'#ffe06a',.8);this.kill(x,y);this.kick(7);this.punch(.02);if(R>30)this.slow(.15,.07);vib(18);SND.play('airpop');break}
        case'boom':this.add({k:'boom',x,y,l:.26,m:.26,r:e.r,c:e.v==='C'?'#bfeaff':e.v==='F'?'#ff7a2e':'#ffb347'});SND.play('boom');break;
        case'pulse':this.add({k:e.v==='fire'?'firering':'ring',x,y,l:.32,m:.32,r:e.r,c:e.v==='ice'?'#c9f2ff':e.v==='quake'?'#d9b48a':e.v==='steam'?'#f4f4f8':e.v==='time'?'#ffe89a':'#ff9a3a'});SND.play(e.v==='ice'?'ice':'boom');break;
        case'claw':this.add({k:'claw',x,y,l:.18,m:.18,r:e.r,a:this.ang(e.g)});SND.play('claw');break;
        case'bolt':{const Q=[];for(let i=0;i<e.P.length;i+=2)Q.push(this.pj(e.P[i],e.P[i+1]));this.add({k:'bolt',Q,l:.16,m:.16});SND.play('bolt');break}
        case'tracer':{const[X,Y]=this.pj(e.x2,e.y2);this.add({k:'tracer',x,y,X,Y,l:.12,m:.12,c:{dark:'#c08bff',laser:'#6af0ff',seal:'#ffd24a'}[e.v]||'#fff2b0'});SND.play('tracer');break}
        case'shoot':this.muzzle(e,x,y);SND.play('shoot');break;case'tink':this.add({k:'pop',x,y,l:.14,m:.14,c:'#dfe6ea',r:0});SND.play('tink');break;
        case'crit':this.text(x,y-12,e.v,17,'#ffdf4a',.6);break;
        case'coin':this.text(x,y-24,'+'+fmt(e.v),18,'#ffe06a',1.1);this.coinFly(x,y,e.v);SND.play('coin');break;
        case'steal':this.text(x,y-40,'-'+fmt(e.v),22,'#ff7a6a',1.2);break;
        case'leak':this.text(clamp(x,40,this.W-40),clamp(y,40,this.H-40),e.c>=1e9?'!!':'-'+e.c,22,'#ff5a4a',.9);this.kick(9);vib(40);SND.play('leak');UI.hurt();break;
        case'shield':this.text(clamp(x,40,this.W-40),clamp(y,40,this.H-40),'막음',18,'#a8e4ff',.8);break;
        case'place':setTimeout(()=>{if(UI.g!==g0)return;FX.dust(x,y+16,12,1.1);FX.ring(x,y+12,46,'#ffe9b0',.35);this.kick(4);vib(12);SND.play('place')},190);break;
        case'morph':this.morphFx(e,x,y);break;case'sig':this.sigFx(e,x,y);break;
        case'evolve':this.shake=16;this.punch(.07);this.slow(.2,.5);FX.confetti(x,y,60,420);vib(60);for(let i=0;i<40;i++)this.add({k:'bit',x,y,vx:Math.cos(i*.157)*(160+i*7),vy:Math.sin(i*.157)*(160+i*7),l:1.2,m:1.2,c:i%2?'#ffe06a':'#fff'});this.add({k:'ring',x,y,l:1,m:1,r:260,c:'#ffe06a'});SND.play('big');break;
        case'levelup':this.text(x,y-34,'영웅 '+e.lv+'레벨',17,'#a8f0ff',1.2);this.add({k:'ring',x,y,l:.5,m:.5,r:56,c:'#a8f0ff'});break;
        case'combo':UI.comboFound(e.c);this.add({k:'ring',x,y,l:.7,m:.7,r:COMBO_R,c:'#ff9fd0'});SND.play('combo');break;
        case'strike':this.add({k:'bolt',Q:[[x+20,y-190],[x-10,y-110],[x+12,y-60],[x,y]],l:.35,m:.35});this.text(x,y-30,'기절',16,'#ffe25a',1);SND.play('bolt');break;
        case'bskill':this.text(this.W/2,this.H*.3,e.n,30,'#ff8a7a',1.6);SND.play('boss');break;
        case'boss':UI.bossIntro(e.n);this.shake=10;SND.play('boss');break;case'bossdie':this.shake=20;this.punch(.09);this.slow(.18,1);for(let i=0;i<5;i++)FX.ring(x,y,90+i*60,i%2?'#ffd24a':'#fff',.8,i*.12);FX.confetti(x,y,90,560);this.add({k:'flash',c:'#fff'});vib([40,40,90]);this.text(x,y,'격파!',40,'#ffe06a',2);SND.play('win');break;
        case'ability':this.shake=5;this.add({k:'flash',l:.35,m:.35,c:e.a.k==='freeze'&&!e.a.roar?'#bfeaff':e.a.k==='haste'?'#ffe9a0':'#fff'});SND.play('ability');break;
        case'poof':this.add({k:'pop',x,y,l:.3,m:.3,c:'#c9a4f0',r:0});break;case'sell':SND.play('sell');break;case'start':SND.play('start');UI.roundStart();break;case'end':SND.play('end');UI.roundEnd(e);UI.roundFx(e);break;case'revive':UI.toast('기사회생! 목숨 25로 부활했습니다');SND.play('big');break;
        default:this.consume2(e,x,y);
      }}ev.length=0}
  text(x,y,t,sz,c,l){this.add({k:'text',x,y,t:String(t),sz,c,l,m:l})}
  draw(dt){
    const g=this.g,c=this.c;if(!g||!this.k)return;this.t+=dt;this.bake();this.consume();const k=this.k;
    this.cam(dt);this.comboUi();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.cv.width,this.cv.height);c.setTransform(k,0,0,k,this.ox*this.dpr,this.oy*this.dpr);
    const spr=(s,x,y,w)=>c.drawImage(s,x-w/2,y-w/2,w,w);
    // 물 반짝임
    if(!UI.low&&dt)for(const w of g.geo.water)if(Math.random()<FX.q*w[2]*w[3]*dt/2600){const a=Math.random()*T2,q=Math.sqrt(Math.random())*.85,[x,y]=this.pj(w[0]+Math.cos(a)*w[2]*q,w[1]+Math.sin(a)*w[3]*q);FX.p(x,y,0,0,.9,4,26,'star','#fff',1,{r:0,a:.8})}
    this.under2(c,g);
    // 순간이동 문 회전
    for(const p of g.geo.paths)for(const j of p.jump)for(const i of[j-1,j]){const[x,y]=this.pj(p.x[i],p.y[i]);c.strokeStyle='#fff';c.lineWidth=2.6;c.globalAlpha=.8;c.beginPath();c.arc(x,y,22,this.t*3,this.t*3+2);c.stroke();c.beginPath();c.arc(x,y,22,this.t*3+3.1,this.t*3+5.1);c.stroke();c.globalAlpha=1}
    // 진행 방향 화살표(대기 중)
    if(g.state==='idle'&&g.round<1||g.state==='idle'&&this.t%8<0){}
    if(g.state==='idle'){const act=g.map.alt?[g.round%g.geo.paths.length]:g.geo.paths.map((_,i)=>i);for(const pi of act){const p=g.geo.paths[pi];for(let q=0;q<4;q++){const d=((this.t*90+q*70)%280);const i=Math.min(p.n-2,((d+34)/STEP)|0);const[x,y]=this.pj(p.x[i],p.y[i]),[X,Y]=this.pj(p.x[i+1],p.y[i+1]);c.save();c.translate(x,y);c.rotate(Math.atan2(Y-y,X-x));c.globalAlpha=.75*(1-d/280);c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(12,0);c.lineTo(-7,-10);c.lineTo(-2,0);c.lineTo(-7,10);c.closePath();c.fill();c.stroke();c.restore()}}}
    // 선택한 타워 사거리
    const circ=(x,y,r,ok)=>{const[X,Y]=this.pj(x,y);c.beginPath();c.arc(X,Y,r,0,T2);c.fillStyle=ok?'rgba(255,255,255,.2)':'rgba(230,60,50,.26)';c.fill();c.strokeStyle=ok?'rgba(255,255,255,.85)':'#e2483d';c.lineWidth=2.4;c.stroke()};
    const S=this.sel;if(S&&S.s&&S.s.range<5000&&!g.def(S.type).noRange&&!g.def(S.type).aim)circ(S.x,S.y,S.s.range,true);
    if(S){for(const m of(S.combos||[]))for(const id of m.set){if(id===S.type)continue;const q=g.towers.find(t=>t.type===id&&Math.hypot(t.x-S.x,t.y-S.y)<=COMBO_R*1.2);if(q){const[a,b]=this.pj(S.x,S.y),[x,y]=this.pj(q.x,q.y);c.strokeStyle='#ff9fd0';c.lineWidth=4;c.setLineDash([8,6]);c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke();c.setLineDash([])}}
      if(S.aim){const[x,y]=this.pj(S.aim.x,S.aim.y),[a,b]=this.pj(S.x,S.y);c.strokeStyle='#fff';c.lineWidth=2.4;c.setLineDash([6,6]);c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke();c.setLineDash([]);c.beginPath();c.arc(x,y,13,0,T2);c.moveTo(x-20,y);c.lineTo(x+20,y);c.moveTo(x,y-20);c.lineTo(x,y+20);c.stroke()}}
    // 덫과 불의 벽
    for(const q of g.traps){if(q.a.v==='well')continue;const u=Math.min(1,q.age/.25);const wx=q.sx+(q.x-q.sx)*u,wy=q.sy+(q.y-q.sy)*u;const[x,y0]=this.pj(wx,wy),y=y0-Math.sin(u*Math.PI)*30;
      if(q.a.v==='firewall'){const R=q.a.r;for(let i=0;i<5;i++){const a=q.z+i*1.257,h=18+Math.sin(this.t*13+i*2+q.z)*7;c.fillStyle=i%2?'#ff9a3a':'#ff6a2a';c.globalAlpha=.8;c.beginPath();c.moveTo(x+Math.cos(a)*R*.6-7,y+Math.sin(a)*R*.35+6);c.quadraticCurveTo(x+Math.cos(a)*R*.6,y+Math.sin(a)*R*.35-h,x+Math.cos(a)*R*.6+7,y+Math.sin(a)*R*.35+6);c.fill()}c.globalAlpha=1}
      else{const f=clamp(q.pc/q.mp,.3,1),v=q.a.v;c.save();c.translate(x,y);c.rotate(q.z);blit(c,baked('trap'+v+Math.ceil(4*f),44,c=>{const F=Math.ceil(4*f);c.fillStyle='#8a5a30';c.strokeStyle=INK;c.lineWidth=1.8;c.beginPath();c.rect(-11,-4,22,8);c.fill();c.stroke();c.fillStyle=v==='spikes'?'#dfe6ec':v==='mine'?'#e2483d':'#ff9a3a';for(let i=0;i<F;i++){c.beginPath();c.moveTo(-10+i*6,-3);c.lineTo(-7+i*6,-12);c.lineTo(-4+i*6,-3);c.fill();c.stroke()}}),-22,-22,44);c.restore()}}
    for(const w of g.walk){const[x,y]=this.pj(w.x,w.y);c.globalAlpha=.86;if(this.walk2(c,w,x,y)){c.globalAlpha=1;continue}if(w.v==='clone')spr(towerSprite('hong',null,false,1,96),x,y-6,44);else{const big=w.v==='soulship',r=big?30:13;c.fillStyle='rgba(120,220,255,.35)';c.beginPath();c.arc(x,y,r*1.6,0,T2);c.fill();c.fillStyle='#e6fbff';c.beginPath();c.moveTo(x-r,y+r*.9);c.quadraticCurveTo(x-r*1.1,y-r*1.3,x,y-r*1.2);c.quadraticCurveTo(x+r*1.1,y-r*1.3,x+r,y+r*.9);c.lineTo(x+r*.4,y+r*.5);c.lineTo(x,y+r*1.1);c.lineTo(x-r*.4,y+r*.5);c.closePath();c.fill();c.strokeStyle='#3a7a9a';c.lineWidth=2;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(x-r*.35,y-r*.3,r*.16,0,T2);c.arc(x+r*.35,y-r*.3,r*.16,0,T2);c.fill()}c.globalAlpha=1}
    // 풍선
    const E=g.en,bs=Math.min(2.6,k);
    for(let i=E.length-1;i>=0;i--){const e=E[i];if(e.dead)continue;const[x,y]=this.pj(e.x,e.y);if(e.hid){c.globalAlpha=.0;c.globalAlpha=1;continue}
      const air=e.air,dmg=air?Math.min(3,((1-e.hp/e.mhp)*4)|0):e.k==='ceramic'?Math.min(2,((1-e.hp/e.mhp)*3)|0):0;const s=balloonSprite(e.k,{camo:e.camo,re:e.re,fo:e.fo&&(air||e.k==='ceramic'||e.k==='lead'),dmg},bs);const w=s.half*2;const bob=air?Math.sin(this.t*2+e.z)*3:Math.sin(this.t*6+e.z)*1.5;
      if(air){c.drawImage(SHD(),x+8-e.r*1.2,y+e.r*.95-e.r*.42,e.r*2.4,e.r*.84);const dir=this.swap?(e.lx!==undefined&&Math.abs(e.y-e.lx)>.02?(e.y>e.lx?1:-1):e.fd||1):e.face;e.lx=e.y;e.fd=dir;c.save();c.translate(x,y+bob-6);if(dir<0)c.scale(-1,1);blit(c,s,-w/2,-w/2,w);c.restore()}
      else{c.drawImage(SHD(),x-e.r*.9+3,y+e.r*.5,e.r*1.8,e.r*.75);const q=this.t*7+e.z*2,sq=Math.sin(q)*.05,gr=e.d<46?.35+.65*e.d/46:1,fl=e.flash>0?.14:0;c.save();c.translate(x,y+bob-4+e.r);c.rotate(Math.sin(q*.5)*.09);c.scale((1+sq+fl)*gr,(1-sq-fl)*gr);blit(c,s,-w/2,-w/2-e.r,w);c.restore()}
      if(e.flash>0){e.flash-=dt;if(air&&!UI.low){const m=whiteSprite(s);c.globalAlpha=.55;c.save();c.translate(x,y+bob-6);if(e.fd<0)c.scale(-1,1);c.drawImage(m,-w/2,-w/2,w,w);c.restore();c.globalAlpha=1}}
      if(e.fr>0){const r=e.r*(air?1.05:1.2);blit(c,baked('ice',60,c=>{const p=[];for(let q=0;q<6;q++)p.push([Math.cos(q*1.047+.3)*27,Math.sin(q*1.047+.3)*27]);c.beginPath();p.forEach(q=>c.lineTo(...q));c.closePath();const G=c.createLinearGradient(-20,-26,20,26);G.addColorStop(0,'rgba(240,252,255,.85)');G.addColorStop(.5,'rgba(150,215,255,.5)');G.addColorStop(1,'rgba(90,170,240,.75)');c.fillStyle=G;c.fill();c.strokeStyle='#fff';c.lineWidth=2.4;c.stroke();c.globalAlpha=.8;c.lineWidth=1.4;c.beginPath();c.moveTo(-14,-8);c.lineTo(-4,-18);c.moveTo(-15,2);c.lineTo(2,-15);c.stroke()}),x-r*1.1,y-4-r*1.1,r*2.2)}
      else if(e.sl<1){c.strokeStyle='rgba(245,240,250,.85)';c.lineWidth=1.6;c.beginPath();c.moveTo(x-e.r*.8,y);c.lineTo(x+e.r*.8,y-6);c.moveTo(x-e.r*.7,y-10);c.lineTo(x+e.r*.7,y+5);c.stroke()}
      if(e.st>0){c.fillStyle='#ffe25a';for(let q=0;q<3;q++){const a=this.t*6+q*2.09;c.beginPath();c.arc(x+Math.cos(a)*e.r*.7,y-e.r-6+Math.sin(a)*3,2.6,0,T2);c.fill()}}
      if(e.bT>0&&!UI.low){c.fillStyle=e.soak?'#8ed05a':'#ff8a2e';c.globalAlpha=.8;c.beginPath();c.arc(x+Math.sin(this.t*9+e.z)*e.r*.5,y-e.r*.6-((this.t*30+e.z*9)%12),2.8,0,T2);c.fill();c.globalAlpha=1}
      if(air&&(e.hp<e.mhp||e.b.boss)){const bw=e.r*1.6,by=y-e.r*1.12-10;c.fillStyle=INK;c.fillRect(x-bw/2-2,by-2,bw+4,9);c.fillStyle='#6a4a52';c.fillRect(x-bw/2,by,bw,5);c.fillStyle=e.b.boss?'#ff5a4a':'#7fe06a';c.fillRect(x-bw/2,by,bw*clamp(e.hp/e.mhp,0,1),5)}}
    // 타워
    const T=[...g.towers].sort((a,b)=>this.pj(a.x,a.y)[1]-this.pj(b.x,b.y)[1]);const px=Math.ceil(clamp(76*k,60,220)/8)*8;
    for(const t of T){const[x,y]=this.pj(t.x,t.y);let big=(t.hero?t.lv>=20?1.14:1:t.evo?1.62:FORMSIZE[Math.max(...t.up)])*76,mf=null,mw=0;const big0=big;if(t.mo){const T=t.mo.T,L=.55+T*.09,u=(this.t-t.mo.at)/L;if(u>=1)t.mo=null;else if(u<.45){mf=t.mo.from;mw=Math.min(1,u/.3);big*=1-.12*Math.sin(u/.45*Math.PI)}else{mw=Math.max(0,1-(u-.45)/.3);big*=1+.45*Math.sin((u-.45)/.55*Math.PI)*(1-u)}}const bounce=t.shot>0?1+t.shot*.55:1+Math.sin(this.t*2.4+t.id)*.012;
      {const q=big/76;c.drawImage(SHD(),x-25*q,y+(17-11)*q,56*q,24*q)}
      if(t===S){c.strokeStyle='#ffe06a';c.lineWidth=3;c.beginPath();c.ellipse(x,y+17*big/76,25*big/76,11*big/76,0,0,T2);c.stroke()}
      const dir=Math.cos(this.ang(t.ang))>=0?1:-1;const s=towerSprite(t.type,t.hero?null:mf||t.up,t.evo,t.hero?t.lv:1,clamp(Math.ceil(big0*k/24)*24,72,264));if(t.vt===undefined)t.vt=this.t+(g.time-t.born>.3?Math.random()*.25:0);const du=(this.t-t.vt)/.42,dy=du<1?-(1-easeBounce(clamp(du,0,1)))*150:0,dq=du>.36&&du<1.3?Math.sin((du-.36)*14)*.2*(1.3-du):0;c.save();c.translate(x,y+14+dy);if(du<0)c.globalAlpha=0;if(dq)c.scale(1+dq,1-dq);c.scale((t.shot>0||t.ang)?dir*(2-bounce):1*(2-bounce),bounce);blit(c,s,-big/2,-big/2-14*big/76,big);if(mw){c.globalAlpha=mw;c.drawImage(whiteSprite(s),-big/2,-big/2-14*big/76,big,big);c.globalAlpha=1}c.restore();c.globalAlpha=1;
      if(t.hT>0){c.strokeStyle='#ffd23a';c.lineWidth=2.4;c.globalAlpha=.8;c.beginPath();c.ellipse(x,y+16,24+Math.sin(this.t*12)*3,10,0,0,T2);c.stroke();c.globalAlpha=1}
      if(t.stun>0){c.font='700 15px Jua,sans-serif';c.textAlign='center';{const q=textSprite('기절',15,'#ffe25a');c.drawImage(q,x-q.w/2,y-42-q.h/2,q.w,q.h)}}else if(t.chill>0){c.fillStyle='rgba(170,230,255,.45)';c.beginPath();c.arc(x,y,24,0,T2);c.fill()}
      const o=t.s&&t.s.atks.find(a=>a.k==='orbit');if(o)for(let i=0;i<o.n;i++){const a=t.orb+i/o.n*T2;const[X,Y]=this.pj(t.x+Math.cos(a)*o.rad,t.y+Math.sin(a)*o.rad);c.save();c.translate(X,Y);c.rotate(this.t*9);spr(shotSprite(o.v,k),0,0,52*o.r/14);c.restore()}
      if(t.bank>1)this.out2(c,fmt(Math.floor(t.bank)),x,y-30)}
    // 물줄기
    for(const t of g.towers)if(t.beams&&g.time-(t.beamT||-9)<.12){const a=t.s.atks[0];for(const[q,L]of t.beams){const[x,y]=this.pj(t.x,t.y),[X,Y]=this.pj(t.x+Math.cos(q)*L,t.y+Math.sin(q)*L);const hot=a.v==='hot';for(const[w,col]of[[a.w*2.1,hot?'rgba(255,150,70,.35)':'rgba(120,205,255,.38)'],[a.w*1.25,hot?'#ff9a4a':'#5cc0f2'],[a.w*.5,'#fff']]){c.strokeStyle=col;c.lineWidth=w*(1+Math.sin(this.t*40)*.08);c.lineCap='round';c.beginPath();c.moveTo(x,y-6);c.lineTo(X,Y);c.stroke()}c.fillStyle='#fff';for(let i=0;i<3;i++){c.beginPath();c.arc(X+(Math.random()-.5)*26,Y+(Math.random()-.5)*26,2+Math.random()*3,0,T2);c.fill()}}}
    // 투사체
    for(const p of g.pr){let[x,y]=this.pj(p.x,p.y);if(p.h0)y-=p.h0;const s=shotSprite(p.v,k);let a;if(p.k===2)a=this.ang(Math.atan2(p.ty-p.sy,p.tx-p.sx))+(p.v==='rocket'||p.v==='missile'?0:p.age*8);else if(p.k===1)a=p.age*16;else a=p.v==='gust'?p.age*10:this.ang(Math.atan2(p.vy,p.vx));if(p.h0>4){const[X,Y]=this.pj(p.x,p.y);c.drawImage(SHD(),X-9,Y-4.5,18,9)}
      const base={gust:16,bigacorn:16,moon:13,bluemoon:13,mill:14,wave:20,net:13,orb:10,cog:11,shell:10,rail:10,rivet:9}[p.v];const w=52*(base?clamp(p.r/base,.8,3.2):1);const tt=p.t&&!p.t.hero&&p.t.up?Math.max(...p.t.up):0;if(tt>=3&&g.pr.length<90&&Math.random()<FX.q*.7){const M=MORPH[p.t.type][p.t.up.indexOf(tt)];FX.p(x,y,0,0,.2,10+tt*5,4,'glow',M.c,1,{a:.7})}if(tt>=2){const M=MORPH[p.t.type][p.t.up.indexOf(tt)],l=8+tt*7,ta=p.k===2?this.ang(Math.atan2(p.ty-p.sy,p.tx-p.sx)):p.k===1?a:this.ang(Math.atan2(p.vy,p.vx));FX.now(x-Math.cos(ta)*l*.7,y-Math.sin(ta)*l*.7,l*2.6+10,ta,'streak',M.c,.9)}c.save();c.translate(x,y);c.rotate(a);blit(c,s,-w/2,-w/2,w);c.restore()}
    // 까치
    for(const t of g.towers){if(!t.s)continue;for(const a of t.s.atks)if(a.k==='ace')for(let i=0;i<a.n;i++){const[wx,wy,u]=g.planePos(t,i,a.n);const[x,y]=this.pj(wx,wy);const[nx]=g.planePos({...t,pl:t.pl+.1},i,a.n);const[X]=this.pj(nx,g.planePos({...t,pl:t.pl+.1},i,a.n)[1]);const f=X>=x?1:-1,fl=Math.sin(this.t*16+i)*.5;c.drawImage(SHD(),x-9,y+27,34,14);const gold=t.evo,wi=Math.round((fl+.5)*5),W=52;c.save();c.translate(x,y);c.scale(f*1.05,1.05);blit(c,baked('mag'+(gold?1:0)+wi,W*1.6,c=>{const fl=wi/5-.5;const q=P(c);q.p('M-10,0 L-32,-4 L-28,5Z',gold?'#a33a24':'#1d3a5c');q.e(0,0,14,9,gold?'#c4502a':'#22303f');q.e(3,4,9,4.6,gold?'#ffd65a':'#fff',0,0);q.e(13,-5,7,6.4,gold?'#c4502a':'#22303f');q.p('M19,-6 l9,3 l-9,2Z','#e0a030',1,1.4);q.e(15,-6,1.8,1.8,'#fff',0,0);q.p(`M-6,-2 Q${-10},${-26*fl-8} ${8},${-24*fl-12} Q8,-6 6,-1Z`,gold?'#ff9a3a':'#2f5f9a');}),-W*.8,-W*.8,W*1.6);c.restore()}}
    this.over2(c,g);this.drawFx(dt);this.drawAmb(dt);
    // 비 내리는 기술(불사조·연꽃)
    for(const r of g.rains){c.fillStyle=r.src.type==='shim'?'rgba(255,180,210,.10)':'rgba(255,130,40,.12)';c.fillRect(-600,-600,this.W+1200,this.H+1200);for(let i=0;i<2;i++)this.add({k:'bit',x:Math.random()*this.W,y:Math.random()*this.H,vx:20,vy:160,l:.5,m:.5,c:r.src.type==='shim'?'#ffb3cf':'#ff9a3a'})}
    // 배치 미리보기
    const G=this.ghost;if(G){const d=g.def(G.type),ok=G.ok;for(const t of g.towers){const[x,y]=this.pj(t.x,t.y);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.5;c.beginPath();c.arc(x,y,TOWER_R,0,T2);c.stroke()}
      const R=d.range<5000&&!d.noRange?d.range:44;circ(G.x,G.y,R,ok);if(d.aim){}
      const own=new Set(g.towers.map(t=>t.type));for(const m of COMBOS){if(!m.set.includes(G.type))continue;for(const q of g.towers)if(m.set.includes(q.type)&&q.type!==G.type&&Math.hypot(q.x-G.x,q.y-G.y)<=COMBO_R){const[a,b]=this.pj(G.x,G.y),[x,y]=this.pj(q.x,q.y);c.strokeStyle='#ff9fd0';c.lineWidth=4;c.setLineDash([8,6]);c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke();c.setLineDash([])}}
      const[x,y]=this.pj(G.x,G.y);c.globalAlpha=.88;spr(towerSprite(G.type,d.hero?null:[0,0,0],false,1,px),x,y,76);c.globalAlpha=1;c.fillStyle=ok?'rgba(80,220,120,.35)':'rgba(230,60,50,.4)';c.beginPath();c.arc(x,y,TOWER_R+2,0,T2);c.fill()}
  }
  end2(dt){FX.frame(dt,this.c)}
  out(c,t,x,y,f){c.lineWidth=4;c.strokeStyle=INK;c.lineJoin='round';c.strokeText(t,x,y);c.fillStyle=f;c.fillText(t,x,y)}
  out2(c,t,x,y){c.font='700 14px Jua,sans-serif';c.textAlign='center';this.out(c,t,x,y,'#ffe06a')}
  drawFx(dt){const c=this.c;let j=0;const F=this.fx;
    for(let i=0;i<F.length;i++){const f=F[i];f.l-=dt;if(f.l<=0)continue;F[j++]=f;const u=1-f.l/f.m;
      switch(f.k){
        case'pop':{c.save();c.translate(f.x,f.y-4);c.rotate(f.r);c.strokeStyle=f.c;c.lineWidth=3.4*(1-u)+.6;c.lineCap='round';c.beginPath();for(let q=0;q<7;q++){const a=q*.898,r=7+u*13;c.moveTo(Math.cos(a)*r,Math.sin(a)*r);c.lineTo(Math.cos(a)*(r+6),Math.sin(a)*(r+6))}c.stroke();if(u<.4){c.fillStyle='#fff';c.beginPath();c.arc(0,0,9*(1-u*2),0,T2);c.fill()}c.restore();break}
        case'ring':if(f.late&&f.l>f.m)break;c.globalAlpha=1-u;c.strokeStyle=f.c;c.lineWidth=7*(1-u)+1;c.beginPath();c.arc(f.x,f.y,f.r*(.25+u*.75),0,T2);c.stroke();c.fillStyle=f.c;c.globalAlpha=(1-u)*.22;c.fill();c.globalAlpha=1;break;
        case'firering':c.globalAlpha=1-u;for(let q=0;q<16;q++){const a=q*.3927+u,r=f.r*(.3+u*.7);c.fillStyle=q%2?'#ffd65a':'#ff7a2e';c.beginPath();c.arc(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r,11*(1-u)+3,0,T2);c.fill()}c.globalAlpha=1;break;
        case'boom':c.globalAlpha=(1-u)*.85;c.fillStyle=f.c;c.beginPath();c.arc(f.x,f.y,f.r*(.45+u*.55),0,T2);c.fill();c.fillStyle='#fff6d8';c.beginPath();c.arc(f.x,f.y,f.r*(.45-u*.4),0,T2);c.fill();c.globalAlpha=1;break;
        case'claw':c.save();c.translate(f.x,f.y);c.rotate(f.a);c.globalAlpha=1-u;c.strokeStyle='#fff';c.lineCap='round';for(const o of[-.32,0,.32]){c.lineWidth=5.5*(1-u)+1;c.beginPath();c.arc(0,0,f.r*(.62+o*.5),-1+u,.1+u*1.1);c.stroke()}c.restore();c.globalAlpha=1;break;
        case'bolt':c.globalAlpha=1-u*.7;for(const[w,col]of[[7,'rgba(130,200,255,.5)'],[2.8,'#fff']]){c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.beginPath();const Q=f.Q;c.moveTo(Q[0][0],Q[0][1]-10);for(let q=1;q<Q.length;q++){const[a,b]=Q[q-1],[x,y]=Q[q];c.lineTo((a+x)/2+(Math.random()-.5)*20,(b+y)/2+(Math.random()-.5)*20);c.lineTo(x,y)}c.stroke()}c.globalAlpha=1;break;
        case'tracer':c.globalAlpha=1-u;c.strokeStyle=f.c;c.lineWidth=3.4*(1-u)+.5;c.beginPath();c.moveTo(f.x,f.y-6);c.lineTo(f.X,f.Y);c.stroke();c.globalAlpha=1;break;
        case'bit':f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=260*dt;c.globalAlpha=1-u;c.fillStyle=f.c;c.beginPath();c.arc(f.x,f.y,4.4*(1-u*.6),0,T2);c.fill();c.globalAlpha=1;break;
        case'text':{const s=textSprite(f.t,Math.round(f.sz*1.05),f.c),z=u<.18?easeBack(u/.18):1;c.globalAlpha=Math.min(1,(1-u)*3);const w=s.w*z,h=s.h*z;c.drawImage(s,f.x-w/2,f.y-(1-Math.pow(1-u,2))*34-h/2,w,h);c.globalAlpha=1;break}
        case'cfly':{const X=(118-this.ox)/this.s,Y=(-6-this.oy)/this.s,q=u*u*(3-2*u),sx=f.x+Math.cos(f.a)*34*Math.min(1,u*4),sy=f.y+Math.sin(f.a)*26*Math.min(1,u*4);c.drawImage(propSprite('coin','#ffd24a'),sx+(X-sx)*q-13,sy+(Y-sy)*q-13,26,26);if(u>.94&&!f.d){f.d=1;UI.bump('#h-c')}break}
        case'flash':c.globalAlpha=(1-u)*.4;c.fillStyle=f.c;c.fillRect(0,0,this.W,this.H);c.globalAlpha=1;break;
        case'pillar':case'pp':case'fall':case'link':case'dash':case'ray':this.fx3(c,f,u,dt);break;default:this.fx2(c,f,u);
      }}F.length=j}
  drawAmb(dt){if(UI.reduce)return;const c=this.c,W=this.W,H=this.H,k=this.air;
    for(const a of this.amb){a.p+=dt;const x=a.x*W,y=a.y*H;
      const fall=(vx,vy)=>{a.x+=vx*a.v*dt/W;a.y+=vy*a.v*dt/H;if(a.y>1.03){a.y=-.03;a.x=Math.random()}if(a.y<-.05){a.y=1.02;a.x=Math.random()}if(a.x>1.04)a.x=-.03;if(a.x<-.04)a.x=1.03};
      switch(k){
        case'petal':case'maple':case'leaf':fall(22,24);FX.now(x,y,13+a.v*4,a.p*1.4,'petal',k==='petal'?'#ffc4d8':k==='maple'?'#e8642e':'#8cc458',.95,0);break;
        case'snow':fall(-9+Math.sin(a.p)*16,38);FX.now(x,y,5+a.v*6,a.p,a.v>1.1?'flake':'disc','#fff',.92,0);break;
        case'ember':fall(8+Math.sin(a.p*2)*14,-34);FX.now(x,y,14+a.v*5,0,'glow','#ff9a3c',.55+Math.sin(a.p*6)*.4);break;
        case'fire':a.x+=Math.sin(a.p*.7+a.v*9)*.0004;a.y+=Math.cos(a.p*.6+a.v*5)*.0004;{const l=.35+Math.sin(a.p*2.2)*.35;FX.now(x,y,30,0,'glow','#d8ff80',l*.7);FX.now(x,y,9,0,'glow','#ffffd0',l+.25)}break;
        case'rain':fall(-60,520);FX.now(x,y,30,1.68,'streak','#c8e6ff',.6);break;
        case'confetti':fall(8+Math.sin(a.p*3)*20,34);FX.now(x,y,13,a.p*3,'conf',['#ff6a8a','#ffd24a','#6ad0f0','#8ae07a'][(a.v*8|0)%4],.9,0);break;
        case'sand':fall(70,5);FX.now(x,y,26,.07,'streak','#fff0c0',.35);break;
        case'bird':if(a.v>1.25){fall(38,3);c.strokeStyle='rgba(60,70,90,.55)';c.lineWidth=2;const w=Math.sin(a.p*7)*4;c.beginPath();c.moveTo(x-8,y-w);c.quadraticCurveTo(x-3,y-3,x,y);c.quadraticCurveTo(x+3,y-3,x+8,y-w);c.stroke()}break;
      }}}
}
const fmt=n=>{n=Math.floor(n);return n>=1e8?(n/1e8).toFixed(1)+'억':n>=1e6?Math.floor(n/1e4)+'만':n>=1e5?(n/1e4).toFixed(1)+'만':n.toLocaleString('ko-KR')};
