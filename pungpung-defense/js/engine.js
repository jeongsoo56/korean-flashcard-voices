// ───────── 게임 엔진 (화면과 독립) ─────────
const BASE_SPEED=50, CELL=64, GW=18, GH=12;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const cloneAtk=a=>{const o={...a};if(a.fx)o.fx={...a.fx};if(a.spl){o.spl={...a.spl};if(a.spl.fx)o.spl.fx={...a.spl.fx}}if(a.crit)o.crit={...a.crit};if(a.frag)o.frag={...a.frag};return o};
const RANKS={};Object.keys(BL).forEach((k,i)=>RANKS[k]=i);
const REGROW=['red','blue','green','yellow','pink'];
const BOSS_HP={easy:4200,normal:15000,hard:44000,hell:150000};
const EVO_COST=id=>Math.round((TW[id].paths.reduce((a,p)=>a+p[1][4][1],0)/3*.8+12000)/500)*500;
const DOWN={dragon:'fort',fort:'shark',shark:'whale',whale:'ceramic',ghost:'ceramic'};
const MASS=e=>e.b.boss?14:e.b.air?6:e.k==='lead'?3:e.k==='ceramic'?2.4:1;
const SPOT={rate:['바람 명당','공격 속도 +18%'],range:['전망 명당','사거리 +20%'],dmg:['기운 명당','피해 +1과 +12%'],gold:['재물 명당','라운드 수입 +45']};

class Game{
  constructor(o){
    Object.assign(this,{mapId:o.mapId,theme:o.theme||'base',diff:o.diff||'normal',hero:o.hero||null,daily:o.daily||null,quiet:!!o.quiet});
    this.K=o.know||{}; this.mastery=o.mastery||{};
    this.D={...DIFFS[this.diff]}; this.geo=mapGeo(this.mapId,this.theme==='candy'); this.map=MAPS[this.mapId];const TM=this.TM=TIER_MOD[this.map.tier];this.D.hp*=TM.hp;this.D.sp*=TM.sp;this.D.cnt*=TM.cnt;
    this.rocks=this.geo.rocks.map(r=>({...r}));
    this.rng=mulberry(o.seed??((Math.random()*1e9)|0));
    this.towers=[];this.en=[];this.pr=[];this.traps=[];this.walk=[];this.rains=[];this.ev=[];this.queue=[];
    this.round=0;this.time=0;this.wt=0;this.state='idle';this.cash=this.D.cash;this.lives=this.D.lives;this.maxLives=this.lives;
    this.free=false;this.nid=1;this.pops=0;this.airPops=0;this.leaks=0;this.combosOn=new Set();this.typesUsed=new Set();this.stat={dragon:0,boss:0,t5:0};
    this.shield=0;this.revive=0;this.dirty=true;this.earned=0;this.firstBuy=true;
    for(const id in this.K)if(this.K[id]&&KN[id]?.start)KN[id].start(this);
    this.maxLives=this.lives;this.outfit(o);
    this.grid=Array.from({length:GW*GH},()=>[]);this.stamp=0;this.altPath=0;this.cpp=1;
    this.lastRound=this.D.rounds;
  }
  has(f){const c=this._hf||(this._hf={}),v=c[f];return v!==undefined?v:c[f]=KNOW.some(k=>k.flag===f&&this.K[k.id])}
  emit(k,x,y,p){if(!this.quiet&&this.ev.length<260)this.ev.push({k,x,y,...p})}

  // ── 라운드 ──
  roundGroups(r){
    const rng=mulberry(hashStr(this.map.name+this.theme)+r*7919);
    let gs=applyTheme(getRound(r,rng),r,this.theme,rng);
    const m=(1+(this.D.cnt-1)*Math.min(1,(r+1)/24))*(1+Math.max(0,r-20)*.008);for(const g of gs)if(!BL[g.k].air||g.n>=6)g.n=Math.round(g.n*(BL[g.k].air?1+(m-1)*.5:m));
    if(this.map.boss&&r===this.lastRound) gs.push({k:this.map.boss,n:1,dur:1,at:3,camo:false,re:false,fo:false});
    return gs;
  }
  startRound(){
    if(this.state!=='idle')return false;
    this.round++;this.state='wave';this.dirty=true;this.wt=0;this.rTime=0;
    const gs=this.roundGroups(this.round);this.queue=[];let L=0;this.superC=this.round>=48;
    for(const g of gs){for(let i=0;i<g.n;i++)this.queue.push({t:g.at+(g.n>1?g.dur*i/(g.n-1):0),g});L+=g.n*this.weight(g.k)}
    this.queue.sort((a,b)=>a.t-b.t);this.qi=0;
    let c=roundCash(this.round)*(this.theme==='fest'?1.6:1)*(this.has('cash')?1.06:1)*(this.D.inc||1);
    this.cpp=c*.62/L;this.endBonus=c*.38;
    if(this.map.alt)this.altPath=(this.round-1)%this.geo.paths.length;
    this.pathTick=0;this.relRound();this.emit('start',0,0,{r:this.round});return true;
  }
  weight(k){const b=BL[k];if(b.boss)return 60;let ch=b.ch;if(k==='ceramic'&&this.superC)ch=['rainbow'];return (b.air?1+b.hp/10:1)+ch.reduce((a,c)=>a+this.weight(c),0)}
  mk(k,path,d,p={}){
    const b=BL[k];let hp=b.hp;
    if(k==='ceramic'&&this.superC)hp=32;
    if(p.fo)hp=k==='lead'?4:k==='ceramic'?hp*2:b.air?hp*1.7:hp;
    if(b.air){hp*=this.D.hp;if(this.theme==='neon')hp*=1.35;if(this.round>60)hp*=1+(this.round-60)*.012;if(this.round>80)hp*=1+(this.round-80)*.05}
    if(b.air&&this.R('mirror'))hp*=.9;
    if(b.boss)hp=BOSS_HP[this.diff]*(1+.12*(this.map.id-90));
    const e={id:this.nid++,k,b,p:path,d,x:0,y:0,hp,mhp:hp,r:b.r,camo:!!p.camo||!!b.camo,re:!!p.re,fo:!!p.fo,top:p.top||k,rgT:0,sl:1,slT:0,fr:0,st:0,burn:0,bT:0,bA:0,bs:null,vul:0,vT:0,kb:0,cv:p.cv??1,soak:0,ccT:0,seen:0,hid:false,dead:false,air:!!b.air,z:Math.random()*6,face:1,sm:1,shard:0,phase:0,sk:6};
    this.place(e);this.en.push(e);return e;
  }
  place(e){const P=this.geo.paths[e.p];const f=clamp(e.d/STEP,0,P.n-1.001),i=f|0,u=f-i;let x=P.x[i],y=P.y[i];const nx=P.x[i+1],ny=P.y[i+1];
    if(Math.abs(nx-x)+Math.abs(ny-y)<20){x+=(nx-x)*u;y+=(ny-y)*u}if(x!==e.x)e.face=x>e.x?1:-1;e.x=x;e.y=y}

  // ── 메인 스텝 ──
  step(dt){
    if(this.dirty)this.recompute();
    this.time+=dt;
    if(this.state==='wave'){
      this.wt+=dt;
      while(this.qi<this.queue.length&&this.queue[this.qi].t<=this.wt){const {g}=this.queue[this.qi++];
        const np=this.geo.paths.length,p=this.map.alt?this.altPath:(this.pathTick++)%np;
        const e=this.mk(g.k,p,0,{camo:g.camo,re:g.re,fo:g.fo});if(e.b.boss)this.emit('boss',e.x,e.y,{n:e.b.n})}
    }
    this.moveEnemies(dt);this.buildGrid();
    for(let i=0;i<this.towers.length;i++)this.runTower(this.towers[i],dt);
    this.relStep(dt);this.runZones(dt);this.moveProj(dt);this.runTraps(dt);this.runWalkers(dt);
    for(const r of this.rains){r.t-=dt;r.tick-=dt;if(r.tick<=0){r.tick=.5;for(const e of [...this.en])if(!e.dead)this.hit(e,r.dps*.5,'N',r.src,null)}}
    if(this.rains.length)this.rains=this.rains.filter(r=>r.t>0);
    this.sweep();
    // 이번 라운드의 풍선이 모두 잡히거나 빠져나가야 다음 라운드가 온다
    if(this.state==='wave'){if(this.qi>=this.queue.length&&!this.en.length)this.endRound()}
    else if(this.live&&this.state==='idle'&&(this.nextIn-=dt)<=0)this.startRound();
  }
  sweep(){let j=0;for(let i=0;i<this.en.length;i++){const e=this.en[i];if(!e.dead)this.en[j++]=e}this.en.length=j}
  endRound(){
    this.state='idle';this.nextIn=1.6;let c=this.endBonus;if(this.R('pig'))c+=Math.min(160,Math.floor(this.cash*.04));const r=this.round;
    for(const t of this.towers){const s=t.s;let inc=(s.inc||0)*(s.incMul||1);if(t.type==='magpie')inc+=25;
      if(s.bank){const cap=s.bank.cap;t.bank=Math.min(cap,(t.bank||0)*(1+s.bank.rate)+inc);inc=0}
      if(inc>0){c+=inc;t.made=(t.made||0)+inc;this.emit('coin',t.x,t.y,{v:Math.round(inc)})}
      if(s.regen)this.lives+=s.regen;
      if(s.grow&&(t.grown||0)<30){t.grown=(t.grown||0)+1;this.dirty=true}
      if(t.hero)this.heroXp(t,40+r*6);
    }
    this.cash+=c;this.earned+=c;this.traps=this.traps.filter(t=>t.life>40);this.walk.length=0;
    this.emit('end',0,0,{c:Math.round(c),r});
    if(r>=this.lastRound&&!this.free)this.state='won';
  }
  heroXp(t,x){if(this.R('bell'))x*=1.5;t.xp=(t.xp||0)+x;while(t.lv<20&&t.xp>=60+t.lv*28){t.xp-=60+t.lv*28;t.lv++;this.dirty=true;this.emit('levelup',t.x,t.y,{lv:t.lv})}}
  heroTrainCost(t){return t.lv>=20?0:Math.ceil((60+t.lv*28-(t.xp||0))*1.6/5)*5}

  // ── 풍선 이동 ──
  moveEnemies(dt){
    const G=this.geo,base=BASE_SPEED*this.D.sp*(this.theme==='volcano'?1.12:this.theme==='winter'?.9:1)*(this.has('slow')?.98:1)*(this.R('sand')?.96:1)*(this.round>80?1+Math.min(.6,(this.round-80)*.015):1);
    const peek=this.has('peek')&&(this.time%1)<.25;const rgk=this.has('regrow')?.6:1;
    const arr=this.en,n=arr.length;
    for(let i=0;i<n;i++){const e=arr[i];if(e.dead)continue;
      if(e.slT>0){e.slT-=dt;if(e.slT<=0){e.sl=1;e.soak=0}}
      if(e.vT>0){e.vT-=dt;if(e.vT<=0)e.vul=0}
      if(e.ccT>0)e.ccT-=dt; if(e.seen>0)e.seen-=dt; if(peek)e.seen=Math.max(e.seen,.05);
      if(e.bT>0){e.bT-=dt;e.bA+=e.burn*dt;if(e.bA>=1&&(e.bA>=e.hp||e.bA>e.burn*.45)){const q=Math.floor(e.bA);e.bA-=q;this.hit(e,q,'N',e.bs,null);if(e.dead)continue}}
      if(e.re&&!e.air&&!e.noRe&&e.k!==e.top){e.rgT+=dt*rgk;if(e.rgT>2.6){e.rgT=0;const i=REGROW.indexOf(e.k);const nk=i<0||i===4?e.top:(RANKS[e.top]<=RANKS[REGROW[i+1]]?e.top:REGROW[i+1]);if(i>=0){e.k=nk;e.b=BL[nk];e.r=e.b.r;e.hp=e.mhp=nk==='ceramic'?5:e.b.hp;e.cv=0}}}
      e.noRe=false;
      if(e.b.boss)this.bossThink(e,dt);
      let v=base*e.b.sp*e.sl*e.sm; e.sm=1;
      if(e.fr>0){e.fr-=dt;v=0;if(e.fr<=0&&e.fs){e.sl=Math.min(e.sl,e.fs);e.slT=Math.max(e.slT,e.fst);e.fs=0}}
      if(e.st>0){e.st-=dt;v=0}
      if(e.hkT>0){e.hkT-=dt;v*=-.7}
      for(let q=0;q<G.fast.length;q++){const z=G.fast[q];if(z[0]===e.p&&e.d>z[1]&&e.d<z[2])v*=1.6}
      for(let q=0;q<G.mud.length;q++){const z=G.mud[q];if(z[0]===e.p&&e.d>z[1]&&e.d<z[2])v*=.65}
      e.hid=false;for(let q=0;q<G.tun.length;q++){const z=G.tun[q];if(z[0]===e.p&&e.d>z[1]&&e.d<z[2])e.hid=true}
      if(e.kb>0){const m=Math.min(e.kb,520*dt);e.kb-=m;e.d=Math.max(0,e.d-m)}else e.d=Math.max(0,e.d+v*dt);
      const len=G.paths[e.p].len;
      if(e.d>=len){this.leak(e);continue}
      this.place(e);
    }
  }
  leak(e){e.dead=true;let c=e.b.boss?1e9:Math.min(9999,rbe(e.k)+(e.b.air?0:0));this.leaks+=1;
    if(this.shield>0&&!e.air){this.shield--;this.emit('shield',e.x,e.y);return}
    this.lives-=c;this.emit('leak',e.x,e.y,{c});
    if(this.lives<=0&&this.state!=='lost'){if(this.revive&&c<1e8){this.revive=0;this.lives=25;for(const q of this.en)if(!q.air)q.dead=true;this.emit('revive',500,320)}else{this.lives=0;this.state='lost';this.emit('lost',0,0)}}}
  bossThink(e,dt){
    e.sk-=dt;const ph=Math.floor((1-e.hp/e.mhp)*5);const up=ph>e.phase;if(up)e.phase=ph;const lvl=DIFF_IDS.indexOf(this.diff);
    if(e.k==='king'&&up){const k=['ceramic','whale','shark','fort'][lvl],n=[8,4,3,2][lvl];for(let i=0;i<n;i++)this.mk(k,e.p,Math.max(0,e.d-20-i*24),{cv:0});this.emit('bskill',e.x,e.y,{n:'부하 소환'})}
    if(e.k==='storm'&&(e.sk<=0||up)){e.sk=8;[...this.towers].filter(t=>Math.hypot(t.x-e.x,t.y-e.y)<430).sort((a,b)=>b.spent-a.spent).slice(0,2+lvl).forEach(t=>{t.stun=Math.max(t.stun||0,3.2);this.emit('strike',t.x,t.y)})}
    if(e.k==='witch'){for(const t of this.towers)if(Math.hypot(t.x-e.x,t.y-e.y)<190)t.chill=.3;if(up){for(const t of this.towers)if(Math.hypot(t.x-e.x,t.y-e.y)<260)t.stun=2.5;this.emit('bskill',e.x,e.y,{n:'서리 숨결'})}}
    if(e.k==='thief'){if(e.sk<=0){e.sk=5;const s=Math.floor(this.cash*.06);this.cash-=s;if(s)this.emit('steal',e.x,e.y,{v:s})}if(up)e.dash=2.2;if(e.dash>0){e.dash-=dt;e.sm=4.5}}
    if(e.k==='shade'){if(e.sk<=0){e.sk=4.5;e.camo=!e.camo}if(up){e.camo=true;e.d+=60}}
  }
  buildGrid(){
    for(const c of this.grid)c.length=0;
    for(const e of this.en){if(e.dead||e.hid)continue;const x0=clamp(((e.x-e.r+64)/CELL)|0,0,GW-1),x1=clamp(((e.x+e.r+64)/CELL)|0,0,GW-1),y0=clamp(((e.y-e.r+64)/CELL)|0,0,GH-1),y1=clamp(((e.y+e.r+64)/CELL)|0,0,GH-1);
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)this.grid[y*GW+x].push(e)}
  }
  query(x,y,r,out){out.length=0;const st=++this.stamp;const x0=clamp(((x-r+64)/CELL)|0,0,GW-1),x1=clamp(((x+r+64)/CELL)|0,0,GW-1),y0=clamp(((y-r+64)/CELL)|0,0,GH-1),y1=clamp(((y+r+64)/CELL)|0,0,GH-1);
    for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){const c=this.grid[gy*GW+gx];for(let i=0;i<c.length;i++){const e=c[i];if(e.sp===st||e.dead)continue;e.sp=st;const dx=e.x-x,dy=e.y-y,R=r+e.r;if(dx*dx+dy*dy<R*R)out.push(e)}}return out}

  // ── 피해 ──
  sees(s,e){return !e.camo||e.seen>0||(s&&s.camo)}
  hit(e,dmg,dt,t,a,kids){
    if(e.dead)return false;const s=t&&t.s;
    if(dt!=='N'&&!(s&&s.allType)&&!e.nim&&e.b.im.includes(dt)&&!(e.k==='ceramic')){if(a&&this.rng()<.15){const[hx,hy]=this.hdir(e,t);this.emit('tink',e.x,e.y,{dx:hx,dy:hy,b:e.k})}return false}
    let d=dmg;if(a){if(e.air)d+=a.air||0;if(e.k==='ceramic')d+=a.cer||0;if(a.camoMul&&e.camo)d*=a.camoMul;if(s&&s.dmgMul)d*=s.dmgMul;
      if(a.crit){a.cc=(a.cc||0)+1;if(a.cc>=a.crit.every){a.cc=0;d*=a.crit.mul;this.emit('crit',e.x,e.y,{v:Math.round(d)})}}
      if(this.critK&&this.rng()<.04){d*=3}
      if(a.exec&&e.air&&!e.b.boss&&e.hp<e.mhp*a.exec)d=Math.max(d,e.hp)}
    if(e.b.boss&&t&&this.R('scale'))d*=1.2;
    if(e.vul&&d>0)d+=e.vul;
    if(a&&a.fx)this.applyFx(e,a.fx,t);
    if(d<=0)return true;
    const dealt=Math.min(d,e.hp);if(t)t.dmg+=dealt;
    const lk=e.lk;if(lk&&!this._sh&&a!==null&&lk.bud>0&&lk.till>this.time){this._sh=true;lk.bud--;const q=Math.max(1,d*lk.sh);for(const o of [...lk.m])if(o!==e&&!o.dead)this.hit(o,q,'N',lk.t,null);this._sh=false;if(e.dead)return true}
    e.hp-=d;
    if(a){const[hx,hy]=this.hdir(e,t),J=Math.min(1,.3+.1*d)/MASS(e);e.hx=hx;e.hy=hy;e.hj=Math.min(1.4,(e.hj||0)+J);if(e.hp>0)this.shove(e,J)}else e.hj=0;
    if(e.hp<=0)this.pop(e,-e.hp,dt,t,a,kids);
    return true;
  }
  // 힘의 방향: 투사체는 날아온 쪽, 폭발은 한가운데, 나머지는 타워에서 바깥쪽
  hdir(e,t){let x=1,y=0;const p=this.HP,q=this.HS;if(q){x=e.x-q.x;y=e.y-q.y}else if(p){if(p.vx!==undefined){x=p.vx;y=p.vy}else{x=e.x-p.x;y=e.y-p.y}}else if(t){x=e.x-t.x;y=e.y-t.y}const L=Math.hypot(x,y);return L>.01?[x/L,y/L]:[0,-1]}
  // 마주 쏘면 뒤로 밀리고, 뒤에서 쏘면 앞으로 밀린다. 한 풍선이 밀리는 총량은 정해져 있다
  shove(e,J){if(e.b.boss||e.hx===undefined)return;const b=e.pb??40;if(b<=0)return;const P=this.geo.paths[e.p],i=clamp((e.d/STEP)|0,0,P.n-2),tx=P.x[i+1]-P.x[i],ty=P.y[i+1]-P.y[i],L=Math.hypot(tx,ty);if(L<.01||L>20)return;const u=(e.hx*tx+e.hy*ty)/L;let m=u*J*(u<0?8:3);m=clamp(m,-b,b);e.pb=b-Math.abs(m);e.d=clamp(e.d+m,0,P.len-2)}
  applyFx(e,f,t){
    if(e.dead)return;const L=this.ccMul||1,s=t&&t.s,Q=(s&&s.fxMul)||1;
    const canAir=!e.air||(f.air&&!e.b.tough);
    if(f.freeze&&canAir&&e.b.im!=='C'&&!(e.air&&e.ccT>0)){const q=f.freeze*L*Q*(e.air?.6:1);if(q>e.fr)e.fr=q;if(e.air)e.ccT=q+2;if(f.slow){e.fs=f.slow;e.fst=(f.st||2)*L}if(f.shard)e.shard=t}
    else if(f.slow&&!f.freeze){const m=e.air?(e.b.tough?1:(f.airSlow||(f.air?(1+f.slow)/2:1))):f.slow;if(m<1){if(m<=e.sl){e.sl=m;e.slT=Math.max(e.slT,(f.st||2)*L*Q)}if(f.soak)e.soak=1}}
    if(f.stun&&canAir&&!(e.air&&e.ccT>0)){const q=f.stun*L;if(q>e.st)e.st=q;if(e.air)e.ccT=q+1.6}
    if(f.burn&&(!e.air||f.air)){const b=f.burn*((s&&s.dotMul)||1);if(b>=e.burn||e.bT<=0){e.burn=b;e.bs=t}e.bT=Math.max(e.bT,(f.t||3)*Q);if(f.soak)e.soak=1}
    if(f.vul){if(f.vul>=e.vul||e.vT<=0)e.vul=f.vul;e.vT=Math.max(e.vT,f.vt||4)}
    if(f.knock&&!e.air&&e.kb<30)e.kb+=f.knock*(e.k==='ceramic'?.45:1);
    if(f.knockAir&&e.air&&!e.b.tough&&e.ccT<=0){e.kb+=f.knockAir;e.ccT=.5}
  }
  pop(e,over,dt,t,a,kids){
    e.dead=true;this.pops++;const c=e.cv*this.cpp*(e.air?1+e.b.hp/10:1);this.cash+=c;this.earned+=c;
    if(t){t.pops++;if(a&&a.gold||(t.type==='raccoon'&&t.s.atks[0]&&t.s.atks[0].gold)){this.cash+=1}}
    if(e.air){this.airPops++;if(e.k==='dragon')this.stat.dragon++;if(e.b.boss){this.stat.boss++;this.emit('bossdie',e.x,e.y)}
      for(const q of this.towers)if(q.s.hunt&&(q.kills||0)<40){q.kills=(q.kills||0)+1;q.s.dmgMul=(1+(q.kills)*.015)*(q.baseMul||1)}
      this.emit('airpop',e.x,e.y,{r:e.r,c:e.b.c,b:e.k,dx:e.hx||0,dy:e.hy||0,j:e.hj||0,fd:e.fd})}
    else this.emit('pop',e.x,e.y,{c:e.b.c,b:e.k,r:e.r,dx:e.hx||0,dy:e.hy||0,j:Math.min(1.6,(e.hj||0)+over*.05),cm:e.camo,re:e.re});
    if(e.shard&&e.fr>0){const s=e.shard;for(let i=0;i<3;i++){const g=this.rng()*6.28;this.pushProj({x:e.x,y:e.y,vx:Math.cos(g)*420,vy:Math.sin(g)*420,l:.28,pc:2,a:SHARD,t:s,dmg:1+((s.s.atks[0]&&s.s.atks[0].dmg)||1)/3,dt:'N',v:'icebit',r:6})}}
    let ch=e.b.ch;if(e.k==='ceramic'&&this.superC)ch=RAIN1;const n=ch.length;if(!n)return;
    for(let i=0;i<n;i++){
      const off=(i-(n-1)/2)*(e.air?26:12);
      const c=this.mk(ch[i],e.p,Math.max(0,e.d+off),{camo:e.camo&&(!e.air||e.k==='ghost'),re:e.re||e.k==='ghost'&&true,fo:e.fo&&(BL[ch[i]].air||ch[i]==='ceramic'),top:e.re?(REGROW.includes(e.top)||e.air?ch[i]:ch[i]):ch[i],cv:e.cv});
      if(e.re&&REGROW.includes(ch[i])&&REGROW.includes(e.top))c.top=e.top;
      c.seen=e.seen;if(e.soak){c.sl=e.sl;c.slT=e.slT;c.burn=e.burn;c.bT=e.bT;c.bs=e.bs;c.soak=1;c.vul=e.vul;c.vT=e.vT}
      if(e.hj){c.hx=e.hx;c.hy=e.hy;c.pb=e.pb;this.shove(c,Math.min(1,e.hj))}c.born=1;c.bj=e.hj||0;
      if(kids)kids.push(c.id);
      if(e.nim)c.nim=1;if(e.rw)c.rw=e.rw;if(e.lk&&i===0&&e.lk.m.length<60){c.lk=e.lk;e.lk.m.push(c)}
      if(over>0&&!e.air&&!c.air)this.hit(c,over,dt,t,null,kids);
    }
  }
  splash(x,y,sp,t,ex){
    const list=this.query(x,y,sp.r,[]);let pc=sp.pc;const s=t&&t.s,H0=this.HS;this.HS={x,y};
    for(const e of list){if(pc<=0)break;if(!this.sees(s,e)&&e!==ex)continue;pc--;this.hit(e,sp.dmg,sp.dt,t,sp)}
    this.HS=H0;
    this.emit('boom',x,y,{r:sp.r,v:sp.dt});
  }
  frag(x,y,f,t,ex){const o=this.rng()*6;for(let i=0;i<f.n;i++){const g=o+i/f.n*6.283;const sp=f.spl?230:480;this.pushProj({x,y,vx:Math.cos(g)*sp,vy:Math.sin(g)*sp,l:f.spl?.24:.26,pc:f.pc,a:f,t,dmg:f.dmg,dt:f.dt,v:f.spl?'minib':'spine',r:6,ex:!!f.spl})}}

  // ── 투사체 ──
  pushProj(p){if(this.pr.length>700)return;p.h=[];p.k=p.k||0;p.age=0;this.pr.push(p)}
  moveProj(dt){
    const P=this.pr,G=this.grid;let j=0;const N0=P.length;
    for(let i=0;i<P.length;i++){const p=P[i];p.age+=dt;let alive=true;
      if(p.k===2){ // 곡사
        const u=p.age/p.T;p.x=p.sx+(p.tx-p.sx)*Math.min(1,u);p.y=p.sy+(p.ty-p.sy)*Math.min(1,u);p.h0=Math.sin(Math.min(1,u)*Math.PI)*Math.min(70,p.T*110);
        if(u>=1){this.splash(p.tx,p.ty,p.a.spl,p.t);if(p.a.frag)this.frag(p.tx,p.ty,p.a.frag,p.t);alive=false}
      }else{const v2=p.k===1?0:Math.hypot(p.vx,p.vy)*dt,ns=v2>20?Math.ceil(v2/(p.r+9)):1,h=dt/ns;for(let sb=0;sb<ns&&alive;sb++){
        if(p.k===1){const u=p.age/p.T;if(u>=1){alive=false}else{const al=p.L*Math.sin(Math.PI*u),la=p.L*.36*Math.sin(2*Math.PI*u)*p.side;p.x=p.ox+p.cx*al-p.cy*la;p.y=p.oy+p.cy*al+p.cx*la;if(!p.back&&u>.5){p.back=1;p.h.length=0}}}
        else{
          if(p.home){p.ht=(p.ht||0)-dt;if(p.ht<=0||!p.hg||p.hg.dead){p.ht=.12;p.hg=null;let b=170*170;const q=this.query(p.x,p.y,130,TMP2);for(const e of q){if(p.h.includes(e.id)||!this.sees(p.t.s,e))continue;const d=(e.x-p.x)**2+(e.y-p.y)**2;if(d<b){b=d;p.hg=e}}}
            if(p.hg){const s=Math.hypot(p.vx,p.vy),g=Math.atan2(p.hg.y-p.y,p.hg.x-p.x),c=Math.atan2(p.vy,p.vx);let q=g-c;while(q>Math.PI)q-=6.283;while(q<-Math.PI)q+=6.283;const m=clamp(q,-9*dt,9*dt)+c;p.vx=Math.cos(m)*s;p.vy=Math.sin(m)*s}}
          if(p.roll){const f=1-.7*h;p.vx*=f;p.vy*=f}p.x+=p.vx*h;p.y+=p.vy*h;p.l-=h;if(p.l<=0||p.x<-60||p.x>WW+60||p.y<-60||p.y>WH+60){alive=false;if(p.ex)this.splash(p.x,p.y,p.a.spl,p.t)}
        }
        if(alive&&p.k!==1&&p.block){for(const r of this.rocks)if((p.x-r.x)**2+(p.y-r.y)**2<(r.r*.8)**2){alive=false;break}}
        if(alive){
          const x0=clamp(((p.x-p.r+64)/CELL)|0,0,GW-1),x1=clamp(((p.x+p.r+64)/CELL)|0,0,GW-1),y0=clamp(((p.y-p.r+64)/CELL)|0,0,GH-1),y1=clamp(((p.y+p.r+64)/CELL)|0,0,GH-1);
          for(let gy=y0;gy<=y1&&alive;gy++)for(let gx=x0;gx<=x1&&alive;gx++){const c=G[gy*GW+gx];
            for(let q=0;q<c.length;q++){const e=c[q];if(e.dead)continue;const dx=e.x-p.x,dy=e.y-p.y,R=p.r+e.r;if(dx*dx+dy*dy>R*R||p.h.includes(e.id)||!this.sees(p.t.s,e))continue;
              p.h.push(e.id);
              if(p.ex){this.splash(p.x,p.y,p.a.spl,p.t,e);alive=false;break}
              this.HP=p;const ok=this.hit(e,p.dmg,p.dt,p.t,p.a,p.h);this.HP=null;
              if(p.a.spl&&!p.a.lob)this.splash(p.x,p.y,p.a.spl,p.t,e);
              if(!ok&&p.r<14){alive=false;break}
              if(--p.pc<=0){alive=false;break}
            }}
        }}
      }
      if(alive)P[j++]=p;
    }
    P.length=j;
  }
  // ── 덫 · 소환수 ──
  addTrap(t,a,x,y,d,p){let c=0;for(const q of this.traps)if(q.t===t&&q.a===a)c++;if(c>=45||this.traps.length>420)return;
    this.traps.push({t,a,x,y,sx:t.x,sy:t.y,age:0,pc:Math.round(a.pc*(1+(t.s.trapEnd?.5*clamp(d/this.geo.paths[p].len,0,1):0))),mp:a.pc,life:a.life,h:[],tick:0,z:Math.random()*6})}
  runTraps(dt){
    const T=this.traps;let j=0;if(this.state!=='wave')return;
    for(let i=0;i<T.length;i++){const q=T[i];q.age+=dt;q.life-=dt;let alive=q.life>0;
      if(a0(q)&&alive)this.wellPull(q,dt);
      if(!alive&&q.a.nova&&q.life<=0)this.splash(q.x,q.y,q.a.nova,q.t);
      if(alive&&q.age>.25){const a=q.a;if(a.tick){q.tick-=dt;if(q.tick<=0){q.tick=a.tick;const L=this.query(q.x,q.y,a.r,TMP);for(const e of L)if(this.sees(q.t.s,e))this.hit(e,a.dmg,a.dt,q.t,a)}}
        else{const L=this.query(q.x,q.y,a.r*.6,TMP);for(const e of L){if(q.pc<=0)break;if(q.h.includes(e.id))continue;q.h.push(e.id);if(this.hit(e,a.dmg,a.dt,q.t,a))q.pc--}
          if(q.pc<=0){alive=false;if(a.boom)this.splash(q.x,q.y,a.boom,q.t)}}}
      if(alive)T[j++]=q}
    T.length=j;
  }
  wellPull(q,dt){const a=q.a,R=a.r;for(const e of this.en){if(e.dead||e.p!==q.wp||e.b.boss||(e.air&&(!a.pa||e.b.tough))||(e.gw||0)>7)continue;const o=q.wd-e.d;if(Math.abs(o)>R)continue;e.gw=(e.gw||0)+dt;e.sm=Math.min(e.sm,e.air?.45:.12);const m=(e.air?.35:1)*a.pull*dt;e.d+=clamp(o,-m,m)}}
  addWalker(t,w,p,d){if(this.walk.length>60)return;this.walk.push({t,p,d,hp:w.hp,mhp:w.hp,dmg:w.dmg,dt:w.dt||'N',v:w.v,sp:w.sp||85,x:0,y:0,h:[],r:w.hp>1000?34:15,hx:0,a:{fx:w.fx||null,air:0,cer:0}})}
  runWalkers(dt){
    const W=this.walk;let j=0;
    for(let i=0;i<W.length;i++){const w=W[i];w.d-=w.sp*dt;let alive=w.d>0&&w.hp>0;if(alive){this.place(w);w.hx-=dt;if(w.hx<=0){w.hx=.12;const L=this.query(w.x,w.y,w.r,TMP);for(const e of L){if(w.hp<=0)break;if(e.hid)continue;const h=Math.min(e.hp,w.dmg);if(this.hit(e,w.dmg,w.dt,w.t,w.a))w.hp-=Math.max(1,Math.min(h,w.dmg))}}}
      if(alive&&w.hp>0)W[j++]=w}
    W.length=j;
  }

  // ── 타워 ──
  def(type){return TW[type]||HEROES[type]}
  price(type){const d=this.def(type);let c=d.cost*this.D.cost*(1-this.gDisc());if(this.firstBuy&&this.has('first')&&!d.hero)c*=.7;return Math.round(c/5)*5}
  gDisc(){let x=0;for(const t of this.towers)if(t.s&&t.s.disc)x=Math.max(x,t.s.disc);return x}
  upCost(t,p){const i=t.up[p];if(i>=5||t.hero)return 0;let k=1-this.gDisc();let ad=0;for(const q of this.towers)if(q!==t&&q.s&&q.s.aura&&q.s.aura.disc&&Math.hypot(q.x-t.x,q.y-t.y)<=q.s.range)ad=Math.max(ad,q.s.aura.disc);k*=1-ad;if(this.has('disc'))k*=.96;if(this.R('mortar'))k*=.95;if(this.half>0)k*=.5;
    return Math.round(TW[t.type].paths[p][1][i][1]*this.D.cost*k/5)*5}
  // 한 길은 5단계, 다른 한 길은 2단계까지. 나머지 하나는 잠긴다
  canPath(t,p){if(t.hero||t.evo)return 'max';const u=t.up,i=u[p];if(i>=5)return 'max';const others=[0,1,2].filter(q=>q!==p);
    if(i===0&&others.every(q=>u[q]>0))return 'lock';if(i>=2&&others.some(q=>u[q]>2))return 'lock';
    const need=TIER_MASTERY[i];if((this.mastery[t.type]??99)<need)return 'mastery'+need;
    if(i===4&&this.towers.some(q=>q!==t&&q.type===t.type&&!q.evo&&q.up[p]===5))return 'one';return 'ok'}
  upgrade(t,p,freeBuy){if(this.canPath(t,p)!=='ok')return false;const c=this.upCost(t,p);if(!freeBuy&&this.cash<c)return false;if(!freeBuy){this.cash-=c;if(this.half>0)this.half--}t.up[p]++;t.spent+=c;if(t.up[p]===5){this.stat.t5++;const L=TW[t.type].paths[p][1][4];if(t.type==='goblin'&&p===2)this.lives+=50}
    this.dirty=true;this.recompute();this.emit('morph',t.x,t.y,{t,p,tier:t.up[p],from:t.up.map((v,i)=>i===p?v-1:v)});return true}
  evoInfo(t){if(t.hero||t.evo)return null;const my=t.up.indexOf(5);if(my<0)return null;const mate=this.towers.find(q=>q!==t&&q.type===t.type&&!q.evo&&q.up.includes(5)&&q.up.indexOf(5)!==my);
    const cost=Math.round(EVO_COST(t.type)*this.D.cost*(this.has('evo')?.8:1)/50)*50;return{mate,cost,dup:this.towers.some(q=>q.type===t.type&&q.evo),mastery:(this.mastery[t.type]??99)>=EVO_MASTERY,def:TW[t.type].evo}}
  evolve(t){const i=this.evoInfo(t);if(!i||!i.mate||i.dup||!i.mastery||this.cash<i.cost)return false;this.cash-=i.cost;const all=this.towers.filter(q=>q.type===t.type);
    t.spent+=i.cost+i.mate.spent;t.dmg+=i.mate.dmg;t.pops+=i.mate.pops;t.evo=true;t.deg=clamp(Math.floor(1+t.spent/3500+t.dmg/9000),1,100);
    this.removeTower(i.mate);this.dirty=true;this.recompute();this.emit('evolve',t.x,t.y,{n:i.def[0]});return true}
  canPlace(type,x,y,ignore){
    const d=this.def(type);if(x<20||y<20||x>WW-20||y>WH-20)return false;
    if(d.hero&&this.towers.some(t=>t.hero))return false;
    const rock=this.rocks.find(r=>Math.hypot(r.x-x,r.y-y)<r.r+TOWER_R-6);
    if(rock&&!(d.perch&&Math.hypot(rock.x-x,rock.y-y)<rock.r))return false;
    const w=this.geo.inWater(x,y,-8),wt=this.geo.inWater(x,y,14);if(d.water&&!w&&!(d.both&&!wt))return false;if(!d.water&&wt)return false;
    if(this.geo.near(x,y)<PATH_R+TOWER_R-5)return false;
    for(const t of this.towers)if(t!==ignore&&Math.hypot(t.x-x,t.y-y)<TOWER_R*1.85)return false;
    return true;
  }
  buy(type,x,y,free){const c=this.price(type);if(!free&&(this.cash<c||!this.canPlace(type,x,y)))return null;if(!free)this.cash-=c;const d=this.def(type);
    const t={id:this.nid++,type,x,y,up:[0,0,0],spent:c,dmg:0,pops:0,cd:[],mode:'first',hero:!!d.hero,lv:1,xp:0,abT:{},hm:1,hT:0,ang:0,face:1,shot:0,orb:0,stun:0,evo:false,deg:0,aim:null,born:this.time,pl:0};
    if(!d.hero){this.firstBuy=false;this.typesUsed.add(type)}else{t.lv=this.heroLv();this.hx=t}if(type==='reaper'||d.mode0)t.mode='strong';
    this.towers.push(t);
    if(d.aim){let b=null,bd=1e9;for(const p of this.geo.paths)for(let i=0;i<p.n;i+=4){const q=(p.x[i]-x)**2+(p.y[i]-y)**2;if(q<bd){bd=q;b=[p.x[i],p.y[i]]}}t.aim={x:b[0],y:b[1]}}
    this.dirty=true;this.recompute();this.emit('place',x,y,{});return t}
  sellValue(t){let k=this.theme==='candy'?1:this.has('sell')?.8:.7;if(k<1&&this.towers.some(q=>q.s&&q.s.sellUp))k=Math.min(.95,k+.1);return Math.floor(t.spent*k+(t.bank||0))}
  sell(t){this.cash+=this.sellValue(t);this.removeTower(t);this.emit('sell',t.x,t.y,{})}
  removeTower(t){this.towers=this.towers.filter(q=>q!==t);this.traps=this.traps.filter(q=>q.t!==t);this.dirty=true;if(this.towers.length)this.recompute()}
  rockCost(){return [350,500,800,1200,1200][this.map.tier]}
  clearRock(r){const c=this.rockCost();if(this.cash<c||this.towers.some(t=>Math.hypot(t.x-r.x,t.y-r.y)<r.r))return false;this.cash-=c;this.rocks=this.rocks.filter(q=>q!==r);this.emit('boom',r.x,r.y,{r:r.r,v:'B'});this.rockV=(this.rockV||0)+1;return true}

  // 배치 특성: {on, label, f}
  trait(type,x,y,self,range){
    const near=(R,f=()=>true)=>this.towers.filter(t=>t!==self&&Math.hypot(t.x-x,t.y-y)<=R&&f(t));
    const wd=()=>this.geo.waterDist(x,y);const G=this.geo;
    const cover=R=>{let n=0;for(const p of G.paths)for(let i=0;i<p.n;i+=3)if((p.x[i]-x)**2+(p.y[i]-y)**2<R*R)n+=3;return n*STEP/(2*R)};
    const pct=v=>Math.round(v*100)+'%';
    const X=TRAIT2[type];if(X){const[on,label,f]=X(this,x,y,self,near,range);return{on,label,f}}
    switch(type){
      case'squirrel':{const n=Math.min(5,near(120,t=>t.type===type).length);return{on:n>0,label:`무리 ${n}마리 · 공격 속도 +${n*6}%`,f:rt(n*.06)}}
      case'rabbit':{const v=clamp((cover(range)-.9)/1.4,0,1)*.3;return{on:v>.05,label:`굽잇길 · 공격 속도 +${pct(v)}`,f:rt(v)}}
      case'hedgehog':{const v=clamp((cover(range)-.75)/1.3,0,1)*.45;return{on:v>.05,label:`굽이 명당 · 공격 속도 +${pct(v)}`,f:rt(v)}}
      case'penguin':{const on=wd()<90;return{on,label:'물가의 바람 · 사거리 +22%',f:s=>{s.range*=1.22}}}
      case'spider':{const on=x<80||y<80||x>WW-80||y>WH-80||this.rocks.some(r=>Math.hypot(r.x-x,r.y-y)<r.r+80);return{on,label:'구석의 명수 · 효과 시간 +50%',f:s=>{s.fxMul=1.5}}}
      case'owl':{const on=this.rocks.some(r=>Math.hypot(r.x-x,r.y-y)<r.r);return{on,label:'높은 횃대 · 피해 +30%',f:s=>{s.perch=1;for(const a of s.atks){a.dmg*=1.3;a.air*=1.3}}}}
      case'turtle':{const on=near(160,t=>t.type===type).length>0;return{on,label:'함대 · 사거리 +15%',f:s=>{s.range*=1.15}}}
      case'elephant':{const on=wd()<90;return{on,label:'물 만난 코끼리 · 피해 +25%',f:s=>{s.pre=(s.pre||1)*1.25}}}
      case'tiger':{const on=!near(260,t=>t.type===type).length;return{on,label:'산군의 영역 · 피해 +30%',f:s=>{s.pre=(s.pre||1)*1.3}}}
      case'fox':{const on=!near(90).length;return{on,label:'고독한 여우 · 피해 +1, 관통 +3',f:s=>{s.atks[0].dmg+=1;s.atks[0].pc+=3}}}
      case'imugi':{const on=wd()<90;return{on,label:'승천의 꿈 · 연쇄 +3',f:s=>{s.atks[0].pc+=3}}}
      case'goblin':{const v=Math.min(.24,Math.floor(this.cash/1000)*.02);return{on:v>0,label:`금 욕심 · 공격 속도 +${pct(v)}`,f:()=>{}}}
      case'raccoon':{const n=Math.min(8,near(range).length);return{on:n>0,label:`이웃 ${n} · 공격 속도 +${n*4}%`,f:rt(n*.04)}}
      case'bear':{const on=G.near(x,y)>=130;return{on,label:'조용한 산골 · 수입 +12%',f:inc(.12)}}
      case'jangseung':{const on=near(200,t=>t.type===type&&Math.hypot(t.x-x,t.y-y)>=60).length>0;return{on,label:'대장군과 여장군 · 효과 +20%',f:s=>{for(const k of['rng','rate'])if(s.aura[k])s.aura[k]*=1.2}}}
      case'beaver':{let m=0;for(const p of G.paths)for(let i=0;i<p.n;i+=3)if((p.x[i]-x)**2+(p.y[i]-y)**2<range*range)m=Math.max(m,i/p.n);return{on:m>.5,label:`길의 ${pct(m)} 지점 · 덫 관통 최대 +${pct(m*.5)}`,f:()=>{},always:s=>{s.trapEnd=1}}}
      case'mole':return{on:true,label:'곡사 · 바위 너머 공격',f:()=>{}};
      case'magpie':return{on:true,label:'반가운 소식 · 라운드마다 엽전 +25',f:()=>{}};
    }
    return{on:false,label:'',f:()=>{}};
  }
  combosFor(t){const R=COMBO_R*(this.has('combo')?1.2:1);if(t.hero)return[];return COMBOS.filter(c=>c.set.includes(t.type)&&c.set.every(k=>k===t.type||this.towers.some(q=>q.type===k&&Math.hypot(q.x-t.x,q.y-t.y)<=R)))}
  baseStats(t){
    const d=this.def(t.type);const s={range:d.range,atks:d.atks.map(a=>cloneAtk({dmg:1,pc:1,n:1,spr:.2,air:0,cer:0,sp:600,r:9,...a})),abs:[],aura:d.aura?{...d.aura}:null,camo:false,inc:d.inc||0,heat:d.heat?{...d.heat,vent:{...d.heat.vent}}:null,gut:d.gut?{...d.gut}:null,incMul:1,los:!d.ground};
    s.atks.forEach(a=>{if(a.k==='lob')a.lob=1});
    if(t.hero)d.lv(s,s.atks[0],t.lv);
    else{for(let p=0;p<3;p++)for(let i=0;i<t.up[p];i++)d.paths[p][1][i][3](s,s.atks[0]);
      if(t.evo){d.evo[2](s,s.atks[0]);s.evo=1}
      const B=mulberry(1);s.atks.forEach(a=>{if(a.k==='lob')a.lob=1;a.air=a.air||0;a.cer=a.cer||0});}
    return s;
  }
  recompute(){
    this.dirty=false;this.critK=this.has('crit');this.ccMul=this.has('cc')?1.2:1;
    const ks=KNOW.filter(k=>k.stat&&this.K[k.id]);const hg=this.towers.some(t=>t.type==='dangun')?new Set(this.towers.filter(t=>!t.hero).map(t=>this.def(t.type).cat)).size:0;
    for(const t of this.towers){const s=t.own=this.baseStats(t);
      for(const k of ks)k.stat(t,s,s.atks[0]);
      if(!t.hero){const tr=this.trait(t.type,t.x,t.y,t,s.range);if(tr.on)tr.f(s,s.atks[0]);if(tr.always)tr.always(s);t.trait=tr;
        const res=resonance(this,this.def(t.type).cat);t.res=res;if(RES[res]){rt(RES[res].rate)(s);if(RES[res].dmg)s.pre=(s.pre||1)*RES[res].dmg}
        t.combos=this.combosFor(t);for(const c of t.combos){c.mod[t.type](s,s.atks[0]);if(!this.combosOn.has(c.id)){this.combosOn.add(c.id);this.emit('combo',t.x,t.y,{c})}}
        const m=this.mastery[t.type]||0;if(m&&m<50)rt(m*.006)(s)}
      const th=this.theme;
      if(th==='winter'){if(s.range<5000)s.range*=.92;if(t.type==='penguin')for(const a of s.atks){if(a.fx&&a.fx.freeze)a.fx.freeze*=1.5}}
      if(th==='night'&&['owl','fox','rabbit'].includes(t.type))rt(.2)(s);
      if(th==='rain'){if(t.type==='imugi'||t.type==='elephant')dm(1)(s);for(const a of s.atks)if(a.spl)a.spl.r*=.85}
      if(th==='volcano')for(const a of s.atks){if('BF'.includes(a.dt)&&a.dmg)a.dmg+=1;if(a.spl&&'BF'.includes(a.spl.dt))a.spl.dmg+=1}
    }
    for(const t of this.towers)if(t.type==='tesla'){const f=t.own.atks[1];t.links=this.towers.filter(q=>q!==t&&q.type==='tesla'&&Math.hypot(q.x-t.x,q.y-t.y)<=f.link).sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y)).slice(0,f.n)}
    for(const t of this.towers){const s=t.s=t.own;const au={};
      for(const q of this.towers){if(q===t)continue;const o=q.own,dist=Math.hypot(q.x-t.x,q.y-t.y);const src=[o.aura&&(!o.aura.cat||o.aura.cat===this.def(t.type).cat)?o.aura:null,o.brew];
        for(let i=0;i<2;i++){const A=src[i];if(!A||dist>o.range)continue;const key=q.type+i;const b=au[key]??={};for(const k in A)if(typeof A[k]==='number')b[k]=Math.max(b[k]||0,A[k])}
        if(o.global&&o.global.type===t.type){(au['g'+q.type]??={}).rate=o.global.rate}}
      let rate=(this.enl.atk||0)*.01+hg*.03*starPow(this.star),rng=(this.R('glass')?.05:0)+(this.skyT>this.time?.35:0),dmg=hg>=5?1:0,pc=0,air=this.R('scale')?2:0,inc=0,cam=0,al=0;for(const k in au){const b=au[k];rate+=b.rate||0;rng+=b.rng||0;dmg+=b.dmg||0;pc+=b.pc||0;air+=b.air||0;inc+=b.inc||0;cam|=b.camo||0;al|=b.all||0}
      let mul=s.pre||1;
      for(const p of this.geo.spots)if(Math.hypot(p.x-t.x,p.y-t.y)<26){const m=(this.has('spot')?1.5:1)+(this.R('map')?.5:0);t.spot=p.k;if(p.k==='rate')rate+=.18*m;if(p.k==='range')rng+=.2*m;if(p.k==='dmg'){dmg+=1;mul*=1+.12*m}if(p.k==='gold')s.inc+=45*m}
      if(t.evo)mul*=1+t.deg/100;if(s.grow)mul*=1+(t.grown||0)*.02;t.baseMul=mul;if(s.hunt)mul*=1+(t.kills||0)*.015;
      s.dmgMul=mul;s.rateUp=rate;s.aur={rate,rng,dmg,pc,air,cam,al};
      if(s.range<5000)s.range*=1+rng;if(cam)s.camo=true;if(al)s.allType=true;if(t.type==='bear'&&inc)s.incMul*=1+inc;
      for(const a of s.atks){a.cd/=1+rate;if(a.dmg)a.dmg+=dmg;a.air+=air;a.pc+=pc;if(a.spl){a.spl.dmg+=dmg;a.spl.air=(a.spl.air||0)+air;a.spl.pc+=pc*2}if(a.len)a.len*=1+rng;if(a.boom)a.boom={...a.boom,dmg:a.boom.dmg+dmg};if(a.nova)a.nova={...a.nova,dmg:a.nova.dmg+dmg*2}}
      t.los=s.los&&!s.perch;
      // 덫·소환수가 쓸 길 위 지점
      if(s.atks.some(a=>a.k==='trap'||a.k==='walker')){t.tp=[];this.geo.paths.forEach((p,pi)=>{for(let i=0;i<p.n;i+=3){if((p.x[i]-t.x)**2+(p.y[i]-t.y)**2<s.range**2){const d=i*STEP;if(!this.geo.tun.some(z=>z[0]===pi&&d>z[1]&&d<z[2]))t.tp.push([p.x[i],p.y[i],d,pi])}}});if(s.smart)t.tp.sort((a,b)=>b[2]-a[2])}
    }
  }
  blocked(t,e){for(let i=0;i<this.rocks.length;i++){const r=this.rocks[i];const dx=e.x-t.x,dy=e.y-t.y,L=dx*dx+dy*dy;let u=((r.x-t.x)*dx+(r.y-t.y)*dy)/L;if(u<=0||u>=1)continue;const px=t.x+dx*u-r.x,py=t.y+dy*u-r.y,R=r.r*.8;if(px*px+py*py<R*R)return true}return false}
  target(t,s,range,noLos){
    let best=null,bv=-1e18;const R0=range,md=t.mode,los=t.los&&!noLos&&this.rocks.length,paths=this.geo.paths;
    for(let i=0;i<this.en.length;i++){const e=this.en[i];if(e.dead||e.hid||!(!e.camo||e.seen>0||s.camo))continue;const dx=e.x-t.x,dy=e.y-t.y,R=R0+e.r*.6,d2=dx*dx+dy*dy;if(d2>R*R)continue;
      let v;if(md==='first')v=e.d-paths[e.p].len;else if(md==='last')v=-e.d;else if(md==='close')v=-d2;else v=RANKS[e.k]*1e5+(e.fo?5e4:0)+e.d-paths[e.p].len;
      if(v>bv&&!(los&&this.blocked(t,e))){bv=v;best=e}}
    return best;
  }
  runTower(t,dt){
    const s=t.s;if(!s)return;t.shot=Math.max(0,t.shot-dt);
    if(t.stun>0){t.stun-=dt;return}
    let k=dt;if(t.hT>0){t.hT-=dt;k*=t.hm;if(t.hT<=0)t.hm=1}
    if(t.chill>0){t.chill-=dt;k*=.45}
    if(t.type==='goblin')k*=1+Math.min(.24,Math.floor(this.cash/1000)*.02);
    if(s.wrath){k*=1+s.wrath*(t.wr||0);t.wr=Math.max(0,(t.wr||0)-dt*.12)}
    const cdk=(this.has('cd')?.9:1)/(1+(this.enl.spi||0)*.02);for(const a of s.abs)if(t.abT[a.id]>0)t.abT[a.id]-=dt/cdk;
    if(s.slowField||s.noRegrow||s.reveal||s.fieldVul){const L=this.query(t.x,t.y,s.range,TMP);for(const e of L){if(s.noRegrow)e.noRe=true;if(s.reveal)e.seen=.2;if(s.fieldVul){e.vul=Math.max(e.vul,s.fieldVul);e.vT=Math.max(e.vT,.2)}if(s.slowField){if(!e.air)e.sm=Math.min(e.sm,s.slowField);else if(s.slowAir&&!e.b.tough)e.sm=Math.min(e.sm,s.slowAir)}}}
    const Q=RUN2[t.type];if(Q)k*=Q.call(this,t,s,dt,k);
    k*=this.runSig(t,s,k);
    t.orb+=k*4;for(let i=0;i<s.atks.length;i++)if(s.atks[i].k==='orbit')this.orbits(t,s,s.atks[i],dt);t.pl+=k*.9*(Math.min(1.5,1));t.beam=0;
    if(!this.en.length){for(let i=0;i<s.atks.length;i++)if((t.cd[i]||0)>0)t.cd[i]-=k;return}
    for(let i=0;i<s.atks.length;i++){const a=s.atks[i];let c=(t.cd[i]||0)-k;let g=0;while(c<=0&&g++<6){if(this.fire(t,s,a,i)){c+=a.cd;if(s.wrath&&i===0)t.wr=Math.min(1,(t.wr||0)+.08)}else{c=.04;break}}t.cd[i]=c}
  }
  // 달마다 다른 풍선을 맡아, 그 거리까지 궤도를 옮긴다. 맡을 풍선이 없으면 가까이 돌아온다
  orbits(t,s,a,dt){const Q=t.oR??=[],T=t.oT??=[];Q.length=T.length=a.n;t.oC=(t.oC||0)-dt;const re=t.oC<=0;if(re)t.oC=.12;let L=null;
    for(let i=0;i<a.n;i++){let e=T[i];if(re||e&&e.dead){L??=this.query(t.x,t.y,s.range,[]).filter(e=>this.sees(s,e)).sort((p,q)=>q.d-p.d);e=T[i]=L.length?L[Math.floor(i*L.length/a.n)]:null}
      const to=e?clamp(Math.hypot(e.x-t.x,e.y-t.y),30,s.range):Math.min(a.rad,s.range),c=Q[i]===undefined?a.rad:Q[i],m=520*dt;Q[i]=c+clamp(to-c,-m,m)}}
  planePos(t,i,n){const c=t.aim||t,u=t.pl+i/n*6.283,R=t.s.range>400?170:155;return[clamp(c.x+Math.cos(u)*R*1.15,20,WW-20),clamp(c.y+Math.sin(u*(1))*R*.78,20,WH-20),u]}
  fire(t,s,a,idx){
    const face=e=>{t.face=e.x>=t.x?1:-1;t.ang=Math.atan2(e.y-t.y,e.x-t.x);t.shot=.14};
    switch(a.k){
      case'proj':case'boom':case'radial':case'lob':{
        const e=this.target(t,s,s.range,a.k!=='proj');if(!e)return false;face(e);
        if(a.k==='radial'){const o=this.time*1.7;for(let i=0;i<a.n;i++){const g=o+i/a.n*6.283;this.pushProj({x:t.x,y:t.y,vx:Math.cos(g)*a.sp,vy:Math.sin(g)*a.sp,l:s.range*1.15/a.sp,pc:a.pc,a,t,dmg:a.dmg,dt:a.dt,v:a.v,r:a.r})}this.emit('shoot',t.x,t.y,{v:a.v,g:t.ang});return true}
        if(a.k==='lob'){const D=Math.hypot(e.x-t.x,e.y-t.y),T=D/a.sp+.12;const[x,y]=this.predict(e,T);this.pushProj({k:2,x:t.x,y:t.y,sx:t.x,sy:t.y,tx:x,ty:y,T,a,t,v:a.v,r:9});this.emit('shoot',t.x,t.y,{v:a.v,g:t.ang});return true}
        const D=Math.hypot(e.x-t.x,e.y-t.y);
        if(a.k==='boom'){for(let i=0;i<a.n;i++){const L=clamp(D*1.15,s.range*.6,s.range*1.1),sd=i%2?-1:1;let u=Math.asin(Math.min(1,D/L))/Math.PI;for(let q=0;q<3;q++)u=Math.asin(Math.min(1,D/L/Math.hypot(1,.72*Math.cos(Math.PI*u))))/Math.PI;const g=t.ang+(i-(a.n>>1))*.5-sd*Math.atan(.72*Math.cos(Math.PI*u));this.pushProj({k:1,x:t.x,y:t.y,ox:t.x,oy:t.y,cx:Math.cos(g),cy:Math.sin(g),L,side:sd,T:a.T,pc:a.pc,a,t,dmg:a.dmg,dt:a.dt,v:a.v,r:a.r})}this.emit('shoot',t.x,t.y,{v:a.v,g:t.ang});return true}
        const[x,y]=this.predict(e,D/a.sp);const g=Math.atan2(y-t.y,x-t.x);
        const ev=a.n%2?0:(t.alt=!t.alt)?.5:-.5;for(let i=0;i<a.n;i++){const q=g+(a.n>1?((i+ev)/(a.n-1)-.5)*a.spr*(a.n>2?2:1):0);this.pushProj({x:t.x+Math.cos(q)*10,y:t.y+Math.sin(q)*10,vx:Math.cos(q)*a.sp,vy:Math.sin(q)*a.sp,l:a.life||s.range*1.3/a.sp,pc:a.pc,a,t,dmg:a.dmg,dt:a.dt,v:a.v,r:a.r,home:a.home,block:t.los})}
        this.emit('shoot',t.x,t.y,{v:a.v,g:t.ang});return true}
      case'pulse':case'claw':{
        const L=this.query(t.x,t.y,s.range,[]);const V=L.filter(e=>this.sees(s,e));if(!V.length)return false;
        if(V.length>a.pc||a.k==='claw')V.sort(t.mode==='strong'?(p,q)=>RANKS[q.k]-RANKS[p.k]||q.d-p.d:(p,q)=>q.d-p.d);
        face(V[0]);let n=a.pc;for(const e of V){if(n--<=0)break;this.hit(e,a.dmg,a.dt,t,a)}
        this.emit(a.k,t.x,t.y,{r:s.range,v:a.v,g:t.ang});return true}
      case'orbit':{const Q=t.oR;if(!Q)return false;const h=[],ar=Math.min(6.283,4*a.cd+.12);
        for(const e of this.query(t.x,t.y,s.range+a.r,[]))if(this.sees(s,e)){const D=Math.hypot(e.x-t.x,e.y-t.y),R=a.r+e.r,g=Math.atan2(e.y-t.y,e.x-t.x);for(let i=0;i<a.n;i++){if(Math.abs(D-(Q[i]||a.rad))>R)continue;let b=(t.orb+i/a.n*6.283-g)%6.283;if(b<0)b+=6.283;const w=Math.min(1.5,R/Math.max(20,D));if(b<=ar+w||b>=6.283-w){h.push([i,e]);break}}}
        const n=Array(a.n).fill(a.pc);for(const[i,e]of h)if(!e.dead&&n[i]-->0)this.hit(e,a.dmg,a.dt,t,a);return true}
      case'hit':{const e=this.target(t,s,s.range);if(!e)return false;face(e);let cur=e,px=t.x,py=t.y;const h=[e.id];const nb=(a.bounce||0)+1;
        for(let i=0;i<nb&&cur;i++){this.emit('tracer',px,py,{x2:cur.x,y2:cur.y,v:a.v});px=cur.x;py=cur.y;this.hit(cur,a.dmg,a.dt,t,a,h);if(a.frag&&i===0)this.frag(px,py,a.frag,t);if(i+1<nb){let b=200*200,nx=null;const q=this.query(px,py,190,TMP);for(const o of q){if(h.includes(o.id)||!this.sees(s,o))continue;const d=(o.x-px)**2+(o.y-py)**2;if(d<b){b=d;nx=o}}if(nx)h.push(nx.id);cur=nx}}
        return true}
      case'chain':{const e=this.target(t,s,s.range);if(!e)return false;face(e);let cur=e,px=t.x,py=t.y;const h=[e.id],P=[px,py];
        for(let i=0;i<a.pc&&cur;i++){P.push(cur.x,cur.y);px=cur.x;py=cur.y;this.hit(cur,a.dmg,a.dt,t,a,h);if(i===0&&a.spl)this.splash(px,py,a.spl,t);let b=1e9,nx=null;const q=this.query(px,py,a.jump,TMP);for(const o of q){if(h.includes(o.id)||!this.sees(s,o))continue;const d=(o.x-px)**2+(o.y-py)**2;if(d<b){b=d;nx=o}}if(nx)h.push(nx.id);cur=nx}
        this.emit('bolt',t.x,t.y,{P});return true}
      case'beam':{const g=Math.atan2(t.aim.y-t.y,t.aim.x-t.x);t.ang=g;t.face=Math.cos(g)>=0?1:-1;let any=false;t.beams=[];
        for(let i=0;i<a.n;i++){const q=g+(a.n>1?(i/(a.n-1)-.5)*a.spr*2:0),cx=Math.cos(q),cy=Math.sin(q);const L=[];for(const e of this.en){if(e.dead||e.hid||!this.sees(s,e))continue;const dx=e.x-t.x,dy=e.y-t.y,al=dx*cx+dy*cy;if(al<0||al>a.len)continue;if(Math.abs(dx*cy-dy*cx)<a.w+e.r*.8){e._al=al;L.push(e)}}
          let end=a.len;if(L.length){any=true;L.sort((p,q)=>p._al-q._al);let n=a.pc;for(const e of L){if(n--<=0){end=e._al;break}this.hit(e,a.dmg,a.dt,t,a);if(a.spl&&n===a.pc-1)this.splash(e.x,e.y,a.spl,t)}}t.beams.push([q,end])}
        if(any){t.beam=1;t.beamT=this.time;t.shot=.14;this.emit('shoot',t.x,t.y,{v:'water'})}return any}
      case'ace':{for(let i=0;i<a.n;i++){const[x,y,u]=this.planePos(t,i,a.n);let g0=u,bd=a.sp*.62+10;bd*=bd;for(const e of this.query(x,y,a.sp*.62,TMP))if(this.sees(s,e)){const d=(e.x-x)**2+(e.y-y)**2;if(d<bd){bd=d;const[X,Y]=this.predict(e,Math.sqrt(d)/a.sp);g0=Math.atan2(Y-y,X-x)}}for(let q=0;q<a.shots;q++){const g=g0+q/a.shots*6.283;this.pushProj({x,y,vx:Math.cos(g)*a.sp,vy:Math.sin(g)*a.sp,l:.62,pc:a.pc,a,t,dmg:a.dmg,dt:a.dt,v:a.v,r:a.r,home:a.home})}}return true}
      case'acebomb':{const n=s.atks[0].n||1;let any=false;for(let i=0;i<n;i++){const[x,y]=this.planePos(t,i,n);const L=this.query(x,y,165,TMP).filter(e=>this.sees(s,e));if(L.length){any=true;const e=L[0];const T=.35,[tx,ty]=this.predict(e,T);this.pushProj({k:2,x,y,sx:x,sy:y,tx,ty,T,a,t,v:'bomb',r:8})}}return any}
      case'trap':{if(this.state!=='wave'||!t.tp||!t.tp.length)return false;const i=s.smart?Math.floor(this.rng()**2.2*t.tp.length):Math.floor(this.rng()*t.tp.length),p=t.tp[i];this.addTrap(t,a,p[0]+(this.rng()-.5)*14,p[1]+(this.rng()-.5)*14,p[2],p[3]);t.shot=.14;t.face=p[0]>=t.x?1:-1;return true}
      case'wall':{const e=this.target(t,s,s.range);if(!e)return false;this.addTrap(t,a,e.x,e.y,0,0);return true}
      case'walker':{if(!t.tp||!t.tp.length)return false;let b=t.tp[0];for(const p of t.tp)if(p[2]>b[2])b=p;const o=t.tp.filter(p=>p[3]===(this.nid%this.geo.paths.length));for(const p of o)if(b[3]!==p[3]||p[2]>b[2])b=p;this.nid++;this.addWalker(t,a,b[3],b[2]);return true}
      case'shrink':{const L=this.query(t.x,t.y,s.range,[]).filter(e=>this.sees(s,e)&&e.k!=='red'&&!e.b.boss);const S=L.filter(e=>!e.air).sort((p,q)=>RANKS[q.k]-RANKS[p.k]).slice(0,a.n);if(a.air){const A=L.filter(e=>e.air&&!e.b.tough).sort((p,q)=>RANKS[q.k]-RANKS[p.k])[0];if(A)S.push(A)}if(!S.length)return false;
        for(const e of S){const nk=e.air?DOWN[e.k]:'red';const c=this.mk(nk,e.p,e.d,{cv:e.cv});c.top=nk;e.dead=true;t.dmg+=e.hp;t.pops++;const w=(this.weight(e.k)-this.weight(nk))*this.cpp*e.cv;this.cash+=w;this.earned+=w;this.emit('poof',e.x,e.y)}return true}
    }
    const F=FIRE2[a.k];return F?F.call(this,t,s,a,idx,face):true;
  }
  predict(e,T){if(e.fr>0||e.st>0)return[e.x,e.y];const v=BASE_SPEED*this.D.sp*e.b.sp*e.sl*e.sm;const P=this.geo.paths[e.p];const i=clamp(Math.round((e.d+v*T)/STEP),0,P.n-1);if(Math.hypot(P.x[i]-e.x,P.y[i]-e.y)>v*T*1.3+30)return[e.x,e.y];return[P.x[i],P.y[i]]}

  // ── 기술 ──
  abilities(){const o={};for(const t of this.towers)for(const a of (t.s?t.s.abs:[])){const k=t.type+a.id;const r=Math.max(0,t.abT[a.id]||0);const q=o[k]??={key:k,t,a,n:0,ready:0,cd:1e9};q.n++;if(r<=0){q.ready++;q.t=t;q.a=a}q.cd=Math.min(q.cd,r)}return Object.values(o)}
  useAbility(t,a){
    if((t.abT[a.id]||0)>0||this.state!=='wave')return false;t.abT[a.id]=a.cd*(t.hero&&this.star>=3?.85:1);this.cast(t,a);if(this.R('fan'))for(const q of this.towers){q.hm=q.hT>0?Math.max(q.hm,1.3):1.3;q.hT=Math.max(q.hT,4)}
    this.emit('ability',t.x,t.y,{a,type:t.type});return true;
  }
  cast(t,a){const E=()=>this.en.filter(e=>!e.dead);
    const haste=(T,m,d)=>{T.hm=T.hT>0?Math.max(T.hm,m):m;T.hT=Math.max(T.hT,d)};
    switch(a.k){
      case'haste':for(const q of this.towers)if(a.scope==='all'||(a.scope==='self'&&q===t)||(a.scope==='type'&&q.type===t.type)||(a.scope==='near'&&Math.hypot(q.x-t.x,q.y-t.y)<=t.s.range))haste(q,a.mul,a.t);break;
      case'nuke':{let L=E();if(a.target==='air')L=L.filter(e=>e.air);if(a.target==='strong')L=L.sort((p,q)=>RANKS[q.k]-RANKS[p.k]||q.hp-p.hp).slice(0,1);for(const e of L)this.hit(e,a.dmg,'N',t,null);break}
      case'freeze':for(const e of E()){if(!e.b.tough){const q=e.air?a.t/2:a.t;if(a.roar)e.st=Math.max(e.st,q);else e.fr=Math.max(e.fr,q)}this.hit(e,a.dmg,'N',t,null)}if(a.haste)for(const q of this.towers)if(q.type===a.haste)haste(q,3,a.t);break;
      case'webAll':for(const e of E())this.applyFx(e,{slow:.45,st:a.t,vul:a.vul,vt:a.t,air:1,soak:1},t);break;
      case'push':for(const e of E()){if(!e.air||(a.air&&!e.b.tough))e.kb+=e.air?a.d*.5:a.d;if(a.dmg)this.hit(e,a.dmg,'N',t,null)}break;
      case'rain':this.rains.push({t:a.t,dps:a.dps,tick:0,src:t});break;
      case'cash':this.cash+=a.n;this.earned+=a.n;t.made=(t.made||0)+a.n;this.emit('coin',t.x,t.y,{v:a.n});break;
      case'lives':this.lives+=a.n;for(const q of this.towers)haste(q,a.haste,a.t);break;
      case'summon':for(let i=0;i<a.n;i++){const p=i%this.geo.paths.length;this.addWalker(t,{hp:a.hp,dmg:a.dmg,v:a.v,sp:95},p,this.geo.paths[p].len-10-i*26)}break;
      case'carpet':this.geo.paths.forEach((P,pi)=>{for(let i=6;i<P.n;i+=Math.max(14,Math.round(P.n*this.geo.paths.length/55)))this.traps.push({t,a:t.s.atks[0],x:P.x[i],y:P.y[i],sx:t.x,sy:t.y,age:0,pc:t.s.atks[0].pc,mp:t.s.atks[0].pc,life:30,h:[],tick:0,z:0})});break;
      default:if(HAB[a.k])HAB[a.k].call(this,t,a,E,haste);
    }
  }
  // ── 저장 ──
  save(){return{v:1,mapId:this.mapId,theme:this.theme,diff:this.diff,hero:this.hero,daily:this.daily,round:this.round,cash:Math.floor(this.cash),lives:this.lives,free:this.free,pops:this.pops,airPops:this.airPops,leaks:this.leaks,shield:this.shield,revive:this.revive,earned:this.earned,stat:this.stat,combos:[...this.combosOn],types:[...this.typesUsed],rocks:this.rocks,firstBuy:this.firstBuy,star:this.star,rel:this.rel,enl:this.enl,sup:this.sup,half:this.half,again:this.again,
    towers:this.towers.map(t=>({type:t.type,x:t.x,y:t.y,up:t.up,spent:t.spent,dmg:Math.round(t.dmg),pops:t.pops,mode:t.mode,lv:t.lv,xp:t.xp,evo:t.evo,deg:t.deg,aim:t.aim,bank:t.bank,made:t.made,kills:t.kills,grown:t.grown,kn:t.kn}))}}
  static load(o,opt){const g=new Game({...opt,mapId:o.mapId,theme:o.theme,diff:o.diff,hero:o.hero,daily:o.daily,star:o.star||0,rel:o.rel||[],enl:o.enl||{},sup:o.sup||[]});Object.assign(g,{round:o.round,cash:o.cash,lives:o.lives,free:o.free,pops:o.pops,airPops:o.airPops,leaks:o.leaks,shield:o.shield,revive:o.revive,earned:o.earned,stat:o.stat,rocks:o.rocks,half:o.half||0,again:o.again||0});g.combosOn=new Set(o.combos);
    for(const q of o.towers){const t=g.buy(q.type,q.x,q.y,true);Object.assign(t,q,{aim:q.aim||t.aim})}
    g.typesUsed=new Set(o.types);g.firstBuy=o.firstBuy;g.ev=[];g.dirty=true;g.recompute();return g}
}
const a0=q=>q.a.pull&&q.wd!==undefined;
const TMP=[],TMP2=[],RAIN1=['rainbow'],SHARD={air:0,cer:0,fx:null,spl:null};
