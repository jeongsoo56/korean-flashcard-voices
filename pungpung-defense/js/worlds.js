// ───────── 여섯 세계: 고유 공격 · 배치 특성 · 공명 · 조합 ─────────
const cap=(v,m)=>v<m?v:m;
// 조건에 맞는 적 하나를 고른다
Game.prototype.pick=function(t,s,R,ok){let best=null,bv=-1e18;const md=t.mode,P=this.geo.paths;for(const e of this.en){if(e.dead||e.hid||!this.sees(s,e))continue;const dx=e.x-t.x,dy=e.y-t.y,d2=dx*dx+dy*dy,r=R+e.r*.6;if(d2>r*r||(ok&&!ok(e,d2)))continue;
  const v=md==='first'?e.d-P[e.p].len:md==='last'?-e.d:md==='close'?-d2:RANKS[e.k]*1e5+(e.fo?5e4:0)+e.d-P[e.p].len;if(v>bv){bv=v;best=e}}return best};
const isAir=e=>e.air,rankOf=e=>RANKS[e.k];
const FIRE2={
cast(t,s,a,i,face){const e=this.target(t,s,s.range);if(!e)return false;face(e);const x=e.x,y=e.y;t.el=((t.el||0)+1)%3;
  for(let m=0;m<3;m++){if(!s.tri&&m!==t.el)continue;const D=s.tri||s.allType?'N':'FCL'[m];
    if(m===0){this.splash(x,y,{r:a.r0*(1+a.fr),dmg:a.dmg+a.fd,dt:D,pc:a.pc,air:a.air,cer:a.cer,fx:{burn:a.bn,t:3,air:a.fd>30?1:0}},t,e);this.emit('spell',t.x,t.y,{x2:x,y2:y,v:'F'})}
    else if(m===1){this.splash(x,y,{r:a.r0*1.15,dmg:a.dmg,dt:D,pc:a.pc+a.ip,air:a.air,cer:a.cer,fx:{freeze:a.fz,slow:.7,st:2,air:a.ia,vul:a.iv||0,vt:4}},t,e);this.emit('spell',t.x,t.y,{x2:x,y2:y,v:'C'})}
    else{let cur=e.dead?this.pick(t,s,s.range):e;const h=[],Q=[t.x,t.y];const A={...a,air:a.air*a.ld,fx:null,spl:null};for(let n=0;n<a.jn&&cur;n++){h.push(cur.id);Q.push(cur.x,cur.y);const px=cur.x,py=cur.y;this.hit(cur,(a.dmg)*a.ld,D,t,A,h);let b=1e9,nx=null;for(const o of this.query(px,py,95,TMP)){if(h.includes(o.id)||!this.sees(s,o))continue;const d=(o.x-px)**2+(o.y-py)**2;if(d<b){b=d;nx=o}}cur=nx}if(Q.length>2)this.emit('bolt',t.x,t.y,{P:Q})}}
  return true},
cone(t,s,a,i,face){const e=this.target(t,s,s.range,true);if(!e)return false;face(e);const g=t.ang,st=dragonStage(t,a),k=1+st*a.gr;let n=a.pc;const L=this.query(t.x,t.y,s.range,[]).sort((p,q)=>q.d-p.d);
  for(const q of L){if(n<=0)break;if(!this.sees(s,q))continue;let d=Math.atan2(q.y-t.y,q.x-t.x)-g;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;if(Math.abs(d)>a.w+.12)continue;n--;this.hit(q,a.dmg*k,a.dt,t,a)}
  this.emit('cone',t.x,t.y,{g,r:s.range,w:a.w,v:a.v});return true},
drain(t,s,a){t.lk??=[];let any=false;for(let i=0;i<a.n;i++){const o=t.lk[i]??={e:null,rp:0};let e=o.e;const R=s.range*1.12+(e?e.r:0);
    if(!e||e.dead||e.hid||!this.sees(s,e)||(e.x-t.x)**2+(e.y-t.y)**2>R*R){if(e){o.rp*=a.keep;o.e=null}e=o.e=this.pick(t,s,s.range,q=>!t.lk.some(z=>z&&z.e===q));if(!e)continue}
    any=true;o.rp=cap(o.rp+a.cd/a.rt,1);const k=1+o.rp*a.ramp,b=t.dmg;this.hit(e,a.dmg*k,a.dt,t,{...a,air:a.air*k});t.bl=(t.bl||0)+t.dmg-b;t.ang=Math.atan2(e.y-t.y,e.x-t.x)}
  t.lk.length=Math.min(t.lk.length,a.n);if(!any)return false;t.lkT=this.time;t.shot=.1;
  if(t.hr!==this.round){t.hr=this.round;t.hc=0}const need=a.heal*(1+this.round*.05);if(t.bl>=need){t.bl-=need;if(t.bl>need)t.bl=need;if(t.hc<8&&this.lives<this.maxLives+60){t.hc++;this.lives++;this.emit('heal',t.x,t.y,{v:1})}}
  this.emit('shoot',t.x,t.y,{v:'drain'});return true},
fence(t,s,a){if(!t.links||!t.links.length)return false;let any=false;for(const q of t.links){const dx=q.x-t.x,dy=q.y-t.y,L2=dx*dx+dy*dy||1;let n=a.pc,hit=false;for(const e of this.en){if(n<=0)break;if(e.dead||e.hid||!this.sees(s,e))continue;const u=clamp(((e.x-t.x)*dx+(e.y-t.y)*dy)/L2,0,1),X=t.x+dx*u-e.x,Y=t.y+dy*u-e.y,R=a.w+e.r;if(X*X+Y*Y>R*R)continue;n--;hit=true;this.hit(e,a.dmg,a.dt,t,a)}
    if(hit){any=true;this.emit('bolt',t.x,t.y,{P:[t.x,t.y,t.x+dx*.33,t.y+dy*.33,t.x+dx*.66,t.y+dy*.66,q.x,q.y]})}}if(any)t.shot=.1;return any},
gear(t,s,a,i){const p=a._p??=Object.assign({},a,{k:'proj'});if(!this.fire(t,s,p,i))return false;const H=s.heat;t.idle=0;t.heat=(t.heat||0)+H.up;
  if(t.heat>=1){t.heat=H.keep?.8:t.trait&&t.trait.on?.5:0;const v=H.vent;this.splash(t.x,t.y,{r:s.range,dt:'N',cer:0,air:0,...v},t);this.emit('pulse',t.x,t.y,{r:s.range,v:'steam'})}return true},
rewind(t,s,a){const L=this.query(t.x,t.y,s.range,[]).filter(e=>this.sees(s,e)&&!e.b.boss&&(e.rw||0)<a.max&&(!e.air||(a.air2&&!e.b.tough))&&e.d>60).sort((p,q)=>q.d-p.d);if(!L.length)return false;let n=a.n;for(const e of L){if(n--<=0)break;e.rw=(e.rw||0)+1;e.kb+=a.back*(e.air?.55:e.k==='ceramic'?.7:1);if(a.dmg)this.hit(e,a.dmg,'N',t,a);if(n>a.n-7)this.emit('rewind',e.x,e.y)}t.shot=.14;this.emit('pulse',t.x,t.y,{r:s.range,v:'time'});return true},
learn(t,s,a){const used=[];t.kn??={};for(let i=0;i<a.n;i++){const e=this.pick(t,s,s.range,q=>!used.includes(q)&&!(this.rocks.length&&this.blocked(t,q)));if(!e)break;used.push(e);const c=t.kn[e.k]||0;if(i===0)t.ang=Math.atan2(e.y-t.y,e.x-t.x);this.emit('tracer',t.x,t.y,{x2:e.x,y2:e.y,v:'laser'});t.kn[e.k]=cap(c+1,a.cap);const m=1+c*a.lr;this.hit(e,a.dmg*m,a.dt,t,m>1&&a.air?{...a,air:a.air*m,crit:null}:a)}
  if(!used.length)return false;t.shot=.12;return true},
drone(){return true},
hack(t,s,a){const max=RANKS.ceramic;const L=this.query(t.x,t.y,s.range,[]).filter(e=>this.sees(s,e)&&!e.air&&RANKS[e.k]<=max&&e.k!=='red').sort((p,q)=>rankOf(q)-rankOf(p)||q.d-p.d).slice(0,a.n);let any=false;
  for(const e of L){const w=this.weight(e.k);if(this.walk.length>58)break;any=true;e.dead=true;this.pops++;t.pops++;t.dmg+=w;const c=w*this.cpp*e.cv;this.cash+=c;this.earned+=c;const W=this.addWalker(t,{hp:(4+w*1.2)*a.hk,dmg:a.dmg+Math.sqrt(w)*.5,v:'hack',sp:90},e.p,e.d);const q=this.walk[this.walk.length-1];if(q)q.bk=e.k;this.emit('hack',e.x,e.y)}
  if(a.ctl){let n=a.cn||1;for(const e of this.query(t.x,t.y,s.range,[]).sort((p,q)=>rankOf(q)-rankOf(p))){if(n<=0)break;if(!e.air||e.dead||e.b.tough||!this.sees(s,e)||e.ccT>0)continue;n--;any=true;e.hkT=a.ctl;e.ccT=a.ctl*2.2;this.emit('hack',e.x,e.y)}}
  if(any)t.shot=.14;return any},
strip(t,s,a){let n=a.n,any=false;for(const e of this.query(t.x,t.y,s.range,[]).sort((p,q)=>q.d-p.d)){if(n<=0)break;if(!(e.camo||e.re||(a.fort&&e.fo)||(a.nim&&!e.nim)||a.fx))continue;n--;any=true;if(e.camo&&!e.b.camo){e.camo=false}e.seen=Math.max(e.seen,2);if(e.re)e.re=false;if(a.fort&&e.fo){e.fo=false;e.hp*=.65;e.mhp*=.65}if(a.nim)e.nim=1;if(a.fx)this.applyFx(e,a.fx,t)}if(any)this.emit('scan',t.x,t.y,{r:s.range});return any},
cannon(t,s,a,i,face){const m2=a.min*a.min,ok=q=>!(t.los&&this.rocks.length&&this.blocked(t,q));const e=this.pick(t,s,s.range,(q,d2)=>d2>m2&&ok(q))||this.pick(t,s,s.range,ok);if(!e)return false;face(e);const D=Math.hypot(e.x-t.x,e.y-t.y),k=D<a.min?.5:1+a.far*clamp(D/s.range,0,1);const[x,y]=this.predict(e,D/a.sp);const g=Math.atan2(y-t.y,x-t.x);
  const o=Math.min(20,D*.5);this.pushProj({x:t.x+Math.cos(g)*o,y:t.y+Math.sin(g)*o,vx:Math.cos(g)*a.sp,vy:Math.sin(g)*a.sp,l:s.range*1.35/a.sp,pc:a.pc,a,t,dmg:a.dmg*k,dt:a.dt,v:a.v,r:a.r,block:t.los});this.emit('shoot',t.x,t.y,{v:'cannon'});return true},
salvo(t,s,a){const used=[];for(let i=0;i<a.n;i++){const e=this.pick(t,s,9999,q=>!used.includes(q))||used[i%Math.max(1,used.length)];if(!e)break;if(!used.includes(e))used.push(e);const T=.75+i*.05,[x,y]=this.predict(e,T);this.pushProj({k:2,x:t.x,y:t.y,sx:t.x,sy:t.y,tx:x,ty:y,T,a,t,v:a.v,r:9})}if(!used.length)return false;t.shot=.2;this.emit('shoot',t.x,t.y,{v:'cannon'});return true},
strike(t,s,a){const A=t.aim,R=a.sr+20;const L=this.query(A.x,A.y,R,[]).filter(e=>this.sees(s,e));if(!L.length)return false;L.sort((p,q)=>rankOf(q)-rankOf(p)||q.d-p.d);
  const ky=A.x+'|'+A.y+'|'+a.sr;if(t.sky!==ky){t.sky=ky;t.spts=[];for(const p of this.geo.paths)for(let i=0;i<p.n;i+=4)if((p.x[i]-A.x)**2+(p.y[i]-A.y)**2<a.sr*a.sr)t.spts.push([p.x[i],p.y[i]])}
  for(let i=0;i<a.n;i++){const T=.5+i*(.7/a.n);let x,y;if(i<L.length*2&&(i%3<2||!t.spts.length))[x,y]=this.predict(L[i%L.length],T);else if(t.spts.length){[x,y]=t.spts[(this.rng()*t.spts.length)|0]}else{x=A.x;y=A.y}this.pushProj({k:2,x:x-60,y:y-60,sx:x-46,sy:y-46,tx:x,ty:y,T,a,t,v:a.v,r:9});if(s.nap&&i%3===0)this.addTrap(t,s.nap,x,y,0,0)}
  this.emit('jet',A.x,A.y);t.shot=.2;return true},
seal(t,s,a,i,face){t.seals??=[];let any=false;for(let n=0;n<a.n;n++){const e=this.pick(t,s,s.range,q=>!q.seal);if(!e||t.seals.length>70)break;if(!any)face(e);any=true;e.seal=1;t.seals.push({e,tm:a.tm,gen:a.gen,a});this.emit('tracer',t.x,t.y,{x2:e.x,y2:e.y,v:'seal'})}return any},
curse(t,s,a,i,face){const L=this.query(t.x,t.y,s.range,[]).filter(e=>this.sees(s,e)&&!(e.lk&&e.lk.till>this.time&&e.lk.bud>0)).sort((p,q)=>q.d-p.d).slice(0,a.n);if(!L.length)return false;face(L[0]);if(L.length<2){this.emit('thread',t.x,t.y,{P:[L[0].x,L[0].y]});if(a.fx)this.applyFx(L[0],a.fx,t);if(!L[0].dead)this.hit(L[0],a.dmg,a.dt,t,{...a,fx:null});return true}const G={m:L,sh:a.share,bud:a.bud,till:this.time+a.life,t};for(const e of L)e.lk=G;const P=[];for(const e of L)P.push(e.x,e.y);this.emit('thread',t.x,t.y,{P});for(const e of [...L])if(!e.dead){if(a.fx)this.applyFx(e,a.fx,t)}const h=L[0];if(!h.dead)this.hit(h,a.dmg,a.dt,t,{...a,fx:null});return true},
nail(t,s,a){const m=t.mode;t.mode='strong';const e=this.pick(t,s,s.range);t.mode=m;if(!e)return false;t.shot=.14;this.hit(e,a.dmg+(e.air?e.mhp*a.pct*(e.b.boss?.12:1):0),a.dt,t,a);this.emit('nail',e.x,e.y);return true},
abduct(t,s,a){const mx=RANKS[a.max],L=this.query(t.x,t.y,s.range,[]).filter(e=>this.sees(s,e));let any=false,n=a.n;for(const e of L.filter(e=>!e.air&&RANKS[e.k]<=mx).sort((p,q)=>rankOf(q)-rankOf(p)||q.d-p.d)){if(n--<=0)break;any=true;const w=this.weight(e.k);e.dead=true;this.pops++;t.pops++;t.dmg+=w;const c=w*this.cpp*e.cv*a.val;this.cash+=c;this.earned+=c;this.emit('abduct',e.x,e.y,{x2:t.x,y2:t.y,b:e.k})}
  let m=a.an||1;for(const e of L.filter(e=>e.air).sort((p,q)=>q.hp-p.hp)){if(m--<=0)break;any=true;this.hit(e,a.dmg+e.mhp*a.pct*(e.b.boss?.1:1),'N',t,a);this.emit('abduct',e.x,e.y,{x2:t.x,y2:t.y})}if(any)t.shot=.16;return any},
well(t,s,a,i,face){const e=this.target(t,s,s.range);if(!e||this.state!=='wave')return false;face(e);const lead=Math.min(this.geo.paths[e.p].len-20,e.d+18);const P=this.geo.paths[e.p],j=clamp((lead/STEP)|0,0,P.n-1);this.addTrap(t,a,P.x[j],P.y[j],lead,e.p);const q=this.traps[this.traps.length-1];if(q){q.wd=lead;q.wp=e.p}this.emit('shoot',t.x,t.y,{v:'well'});return true},
orbital(t,s,a){t.sw??=[];if(t.sw.length>16)return false;let any=false;this.geo.paths.forEach((P,p)=>{let hi=-1;for(const e of this.en)if(e.p===p&&!e.dead&&!e.hid&&this.sees(s,e)&&e.d>hi)hi=e.d;if(hi<0)return;any=true;for(let i=0;i<a.n;i++)t.sw.push({p,d:Math.min(P.len-2,hi+70+i*55),tk:0,a,x:0,y:0})});if(any){t.shot=.2;this.emit('shoot',t.x,t.y,{v:'sat'})}return any},
};
const dragonStage=(t,a)=>Math.min(a.gmax,Math.floor(Math.sqrt((t.pops||0)/45)));
// 매 순간 도는 개별 규칙. 돌려준 값은 공격 속도 배수
const RUN2={
drake(t,s){const g=dragonStage(t,s.atks[0]);if(t.stg!==undefined&&g>t.stg)this.emit('grow',t.x,t.y,{v:g});t.stg=g;return 1},
golem(t,s,dt){t.idle=(t.idle||0)+dt;if(t.idle>1.2)t.heat=Math.max(0,(t.heat||0)-dt*.25);return 1+s.heat.sp*(t.heat||0)},
clock(t,s,dt){if(s.cdAura)for(const q of this.towers)if(q!==t&&Math.hypot(q.x-t.x,q.y-t.y)<=s.range)for(const k in q.abT)if(q.abT[k]>0)q.abT[k]-=dt*s.cdAura;return 1},
doll(){return 1+Math.min(.4,Math.floor(Math.max(0,this.maxLives-this.lives)/5)*.02)},
sat(t,s,dt){if(s.seeAll)for(const e of this.en)e.seen=.25;const W=t.sw;if(!W||!W.length)return 1;const a=s.atks[0];let j=0;for(const w of W){w.d-=a.v0*dt;if(w.d<=0)continue;const P=this.geo.paths[w.p],i=clamp((w.d/STEP)|0,0,P.n-1);w.x=P.x[i];w.y=P.y[i];w.tk-=dt;if(w.tk<=0){w.tk=a.tick;for(const e of this.query(w.x,w.y,a.w,[]))if(this.sees(s,e))this.hit(e,a.dmg,a.dt,t,a)}W[j++]=w}W.length=j;return 1},
mudang(t,s){const G=s.gut,dp=this.pops-(t.lp??this.pops);t.lp=this.pops;if(dp>0)t.gv=Math.min(G.need*2,(t.gv||0)+dp*(t.trait&&t.trait.on?1.3:1));const need=G.need*(1+this.round*.06);t.gq=clamp((t.gv||0)/need,0,1);
  if(t.gv>=need&&this.state==='wave'&&!(t.gutT>this.time)){t.gv=0;t.gutT=this.time+G.t+2;for(const q of this.towers)if(q!==t&&(G.all||Math.hypot(q.x-t.x,q.y-t.y)<=s.range)){q.hm=q.hT>0?Math.max(q.hm,G.mul):G.mul;q.hT=Math.max(q.hT,G.t)}if(G.life)this.lives+=G.life;if(G.dmg)for(const e of (G.wide?[...this.en]:this.query(t.x,t.y,s.range,[])))if(!e.dead&&this.sees(s,e))this.hit(e,G.dmg,'N',t,null);this.emit('gut',t.x,t.y,{r:G.all?900:s.range})}return 1},
seal(t,s,dt){const L=t.seals;if(!L||!L.length)return 1;const out=[];const now=L.splice(0);for(const q of now){q.tm-=dt;const e=q.e;if(!e.dead&&q.tm>0){out.push(q);continue}const x=e.x,y=e.y;e.seal=0;this.splash(x,y,q.a.spl,t,e);if(q.gen>0&&out.length<80){let n=q.a.sn;for(const o of this.query(x,y,95,[])){if(n<=0)break;if(o.dead||o.seal||!this.sees(s,o))continue;n--;o.seal=1;out.push({e:o,tm:q.a.tm*.55,gen:q.gen-1,a:q.a})}}}t.seals=out;return 1},
drone(t,s,dt,k){const a=s.atks[0];t.dr??=[];while(t.dr.length<a.n)t.dr.push({x:t.x,y:t.y,cd:t.dr.length*.07,rt:0,e:null});t.dr.length=a.n;const mv=a.mv*(t.trait&&t.trait.on?1.5:1);const tk=new Set();for(const d of t.dr)if(d.e&&!d.e.dead)tk.add(d.e);
  t.dr.forEach((d,i)=>{d.cd-=k;d.rt-=dt;if(!d.e||d.e.dead||d.e.hid||d.rt<=0&&!d.e.air){d.rt=1.1;const old=d.e;d.e=this.pick(t,s,9999,q=>!tk.has(q))||this.pick(t,s,9999);if(d.e)tk.add(d.e)}
    const e=d.e,g=i/a.n*6.283+this.time*.9,tx=e?e.x+Math.cos(g)*34:t.x+Math.cos(g)*30,ty=e?e.y+Math.sin(g)*30:t.y+Math.sin(g)*22;const dx=tx-d.x,dy=ty-d.y,L=Math.hypot(dx,dy)||1,m=Math.min(L,mv*dt);d.x+=dx/L*m;d.y+=dy/L*m;
    if(e&&d.cd<=0&&(e.x-d.x)**2+(e.y-d.y)**2<85*85){d.cd=a.cd;this.emit('tracer',d.x,d.y,{x2:e.x,y2:e.y,v:'laser'});const x=e.x,y=e.y;this.hit(e,a.dmg,a.dt,t,a);if(a.spl)this.splash(x,y,a.spl,t)}else if(d.cd<0)d.cd=0});return 1},
};
const inWorld=(t,c)=>TW[t.type]&&TW[t.type].cat===c;
const TRAIT2={
wizard(g,x,y){return[g.geo.spots.some(p=>Math.hypot(p.x-x,p.y-y)<26),'마나 샘 · 공격 속도 +35%',rt(.35)]},
drake(g,x,y){return[g.rocks.some(r=>Math.hypot(r.x-x,r.y-y)<r.r+110),'높은 둥지 · 사거리 +20%, 피해 +15%',s=>{s.range*=1.2;s.pre=(s.pre||1)*1.15}]},
vampire(g,x,y){return[g.theme==='night'||g.rocks.some(r=>Math.hypot(r.x-x,r.y-y)<r.r+100),'밤의 귀족 · 공격 속도 +25%',rt(.25)]},
tesla(g,x,y,self,near){const n=near(240,t=>t.type==='tesla').length;return[n>0,`송전망 · 울타리 ${Math.min(2,n)}줄부터`,()=>{}]},
golem(g,x,y){return[g.geo.waterDist(x,y)<90,'냉각수 · 과열 뒤 열 절반 유지',()=>{}]},
clock(g){return[g.round>0&&g.round%5===0,'정각 · 공격 속도 +60%',rt(.6)]},
core(g){const n=Math.min(12,new Set(g.towers.map(t=>t.type)).size);return[n>0,`빅데이터 ${n}종 · 공격 속도 +${n*3}%`,rt(n*.03)]},
drone(g,x,y){return[g.geo.near(x,y)>=130,'은신처 · 드론 이동 +50%',()=>{}]},
glitch(g,x,y,self,near,R){let on=false;for(const p of g.geo.paths)for(let i=0;i<p.n*.4;i+=3)if((p.x[i]-x)**2+(p.y[i]-y)**2<R*R)on=true;return[on,'백도어 · 해킹 속도 +30%',rt(.3)]},
tank(g,x,y){return[g.geo.near(x,y)>=100,'매복 진지 · 피해 +25%',s=>{s.pre=(s.pre||1)*1.25}]},
missile(g,x,y){return[x<90||y<90||x>WW-90||y>WH-90,'후방 기지 · 공격 속도 +20%',rt(.2)]},
radio(g,x,y,self,near){const n=Math.min(3,near(180,t=>inWorld(t,'현대전')).length);return[n>0,`통신망 ${n} · 공격 속도 +${n*10}%`,rt(n*.1)]},
mudang(g,x,y,self,near){return[near(170,t=>t.type==='jangseung'||inWorld(t,'주술')).length>0,'당산나무 · 신명 +30%',()=>{}]},
seal(g,x,y){return[g.geo.waterDist(x,y)<100||g.geo.spots.some(p=>Math.hypot(p.x-x,p.y-y)<26),'음기 · 폭발 범위 +25%',s=>{s.atks[0].spl.r*=1.25}]},
doll(g){const v=Math.min(40,Math.floor(Math.max(0,g.maxLives-g.lives)/5)*2);return[v>0,`원념 · 공격 속도 +${v}%`,()=>{}]},
ufo(g,x,y){return[g.geo.inWater(x,y,-8),'반중력 · 사거리 +20%',s=>{s.range*=1.2}]},
hole(g,x,y,self,near){return[near(160).length>=4,'특이점 · 우물 지속 +30%',s=>{s.atks[0].life*=1.3}]},
sat(g,x,y){return[!g.rocks.some(r=>Math.hypot(r.x-x,r.y-y)<r.r+160),'맑은 하늘 · 공격 속도 +18%',rt(.18)]},
};
// 세계 공명: 같은 세계의 서로 다른 타워가 전장에 모이면 강해진다
const resonance=(g,cat)=>{if(!WORLDS[cat])return 0;return WORLDS[cat].t.filter(id=>g.towers.some(t=>t.type===id)).length};
const RES=[null,null,{rate:.06},{rate:.15,dmg:1.12}];

COMBOS.push(...[
 ['stormkite','폭풍을 부르는 자',{wizard:(s,a)=>{a.jn+=4},tesla:rt(.18)},'마법사 번개 연쇄 +4 · 테슬라 공격 속도 +18%'],
 ['dragonrider','용과 이무기',{drake:two(dm(1),pr(4)),imugi:rt(.18)},'새끼 용 피해 +1, 관통 +4 · 이무기 공격 속도 +18%'],
 ['bloodmoon','붉은 달',{vampire:rt(.2),rabbit:dm(1)},'뱀파이어 공격 속도 +20% · 달토끼 피해 +1'],
 ['steamtank','증기 기관 전차',{golem:s=>{s.heat.up*=1.25},tank:rt(.18)},'골렘 열 +25% · 전차 공격 속도 +18%'],
 ['chrono','시간의 마법',{clock:(s)=>{s.atks[1].n+=4},wizard:rt(.15)},'시계공 되감기 +4 · 마법사 공격 속도 +15%'],
 ['cloud','클라우드 서버',{core:rt(.15),drone:(s,a)=>{a.n+=1}},'코어 공격 속도 +15% · 드론 +1'],
 ['hackback','드론 탈취',{glitch:rt(.18),drone:dm(1)},'해커 공격 속도 +18% · 드론 피해 +1'],
 ['spotter','포병 관측',{radio:(s,a)=>{a.n+=2},tank:s=>{s.range*=1.12}},'관제사 폭탄 +2 · 전차 사거리 +12%'],
 ['firecontrol','사격 통제 장치',{missile:(s,a)=>{a.n+=1},core:dm(1)},'미사일 +1 · 코어 피해 +1'],
 ['ritual','저주의 굿판',{mudang:s=>{s.gut.need*=.8},doll:(s,a)=>{a.n+=2}},'무당 필요 신명 -20% · 제웅이 묶는 풍선 +2'],
 ['yinyang','부적과 여우불',{seal:pr(5),fox:rt(.15)},'부적 관통 +5 · 구미호 공격 속도 +15%'],
 ['village','당산제',{mudang:rt(.2),jangseung:s=>{s.range*=1.15}},'무당 공격 속도 +20% · 장승 범위 +15%'],
 ['contact','미지와의 조우',{ufo:rt(.15),sat:rt(.12)},'접시 공격 속도 +15% · 위성 공격 속도 +12%'],
 ['cluster','뭉치면 터진다',{hole:s=>{s.atks[0].life+=.4},mole:dm(2)},'우물 지속 +0.4초 · 두더지 피해 +2'],
 ['airstrike','중력 표적',{hole:s=>{s.atks[0].r*=1.12},radio:dm(1)},'우물 범위 +12% · 관제사 피해 +1'],
 ['penguins','펭귄의 꿈',{sat:dm(1),penguin:s=>{s.range*=1.15}},'위성 피해 +1 · 펭귄 사거리 +15%'],
 ['turing','튜링 테스트',{core:rt(.12),golem:rt(.12)},'코어·골렘 공격 속도 +12%'],
 ['ghosthack','귀신 들린 회로',{glitch:(s,a)=>{a.hk*=1.5},seal:rt(.15)},'해킹된 풍선 체력 +50% · 부적 공격 속도 +15%'],
 ['party','원정대',{wizard:two(dm(1),rt(.18)),drake:two(dm(1),rt(.18)),vampire:two(dm(1),rt(.18))},'셋 모두 피해 +1, 공격 속도 +18%',1],
 ['factory','태엽 공장',{tesla:s=>{for(const a of s.atks)a.dmg+=2},golem:two(dm(2),rt(.15)),clock:rt(.3)},'테슬라·골렘 피해 +2, 셋 모두 강화',1],
 ['skynet','스카이넷',{core:two(dm(2),rt(.15)),drone:(s,a)=>{a.n+=2;a.dmg+=1},glitch:rt(.3)},'코어 피해 +2 · 드론 +2 · 해커 공격 속도 +30%',1],
 ['combined','합동 작전',{tank:two(dm(4),rt(.15)),missile:(s,a)=>{a.n+=2},radio:(s,a)=>{a.n+=3}},'전차 피해 +4 · 미사일 +2 · 폭탄 +3',1],
 ['coven','백귀야행',{mudang:s=>{s.gut.t+=2},seal:(s,a)=>{a.n+=1},doll:(s,a)=>{a.share=Math.min(1,a.share+.15)}},'굿판 +2초 · 부적 +1장 · 저주 전달 +15%',1],
 ['cosmos','은하 삼총사',{ufo:(s,a)=>{a.n+=3},hole:s=>{s.atks[0].dmg+=3},sat:rt(.25)},'납치 +3 · 우물 피해 +3 · 위성 공격 속도 +25%',1],
].map(([id,n,mod,d,tri])=>({id,n,mod,d,tri:!!tri,set:Object.keys(mod)})));
ACH.push(...[
 ['evo36','만신전 위의 만신전','전설 진화 36종 모두',1000,S=>[Object.keys(S.evos).length,36]],
 ['combo56','궁합의 신','조합 56개 모두 발견',400,S=>[Object.keys(S.combos).length,56]],
 ['res1','세계 공명','한 세계의 타워 3종을 한 판에 모으기',40,S=>[Object.keys(S.res||{}).length,1]],
 ['res6','차원 여행자','여섯 세계 모두 공명시키기',250,S=>[Object.keys(S.res||{}).length,6]],
].map(([id,n,d,gem,f])=>({id,n,d,gem,f})));
