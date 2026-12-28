// ───────── 영웅의 고유 능력 · 새 영웅 · 유물 · 깨달음 · 출전 준비 ─────────
const COPYABLE=new Set(['proj','boom','radial','lob','pulse','claw','hit','chain']);
Object.assign(HEROES,{
admiral:{ n:'이순신', role:'집중 포격 지휘관', cost:620, range:190, gem:900, c:'#3b5b8c', cat:'영웅', water:true, both:true,
  d:'열두 척이면 충분하다. 가장 센 적을 짚어 주면 온 함대가 그놈부터 무너뜨린다.',
  atks:[{k:'lob',cd:1.35,dmg:0,dt:'B',sp:560,v:'bomb',spl:{r:44,dmg:2,dt:'B',pc:20}}],
  lv:(s,a,L)=>{a.spl.dmg+=Math.floor(L/2);a.spl.pc+=L*2;a.spl.air=L*2;a.cd*=Math.pow(.96,L-1);a.spl.r+=L;if(L>=5){a.dt=a.spl.dt='N';s.camo=true}if(L>=13)a.spl.fx={stun:.3};if(L>=20){a.spl.dmg+=40;a.spl.air+=160;a.spl.r+=14}if(L>=8)A(s,{...a,cd:a.cd*1.3,spl:{...a.spl}});
    if(L>=3)AB(s,'crane','학익진',48,{k:'haste',scope:'all',mul:1.35+L*.02,t:9});if(L>=10)AB(s,'geobuk','거북선 돌격',55,{k:'ram',hp:L*150,dmg:14+L*3,v:'geobuk'});if(L>=16)AB(s,'myeong','명량',80,{k:'multi',list:[{k:'push',d:420,dmg:0,air:1},{k:'nuke',target:'all',dmg:L*170}]})},
  steps:{3:'기술 「학익진」: 모든 타워가 9초간 빨라진다',5:'은신 탐지, 모든 풍선 관통',8:'포를 하나 더 쏜다',10:'기술 「거북선 돌격」: 길을 거슬러 들이받는다',13:'포탄이 기절시킨다',16:'기술 「명량」: 물살로 전부 밀어내고 포격',20:'피해 +40, 비행선 피해 +160'}},
wukong:{ n:'손오공', role:'기술을 훔치는 원숭이', cost:650, range:140, gem:1200, c:'#e0912e', cat:'영웅',
  d:'한 번 보면 다 따라 한다. 곁에 둔 타워가 강할수록 오공도 강해진다.',
  atks:[{k:'claw',cd:.8,dmg:3,pc:10,dt:'N',v:'claw',air:3}],
  lv:(s,a,L)=>{s.camo=true;a.dmg+=L;a.air+=L*3;a.pc+=L;s.range*=1+L*.015;a.cd*=Math.pow(.965,L-1);if(L>=8)a.fx={knock:18};if(L>=20){a.dmg+=60;a.air+=180}
    if(L>=3)AB(s,'hair','털 분신',45,{k:'summon',n:5+(L>>1),hp:20*L,dmg:3+L*2,v:'clone'});if(L>=10)AB(s,'staff','여의봉',60,{k:'freeze',t:2.2,dmg:L*70,roar:1});if(L>=16)AB(s,'sage','제천대성',85,{k:'multi',list:[{k:'haste',scope:'self',mul:5,t:12},{k:'haste',scope:'near',mul:2,t:12}]})},
  steps:{3:'기술 「털 분신」: 분신 떼가 길을 거슬러 달린다',8:'여의봉이 풍선을 튕겨 낸다',10:'기술 「여의봉」: 온 땅을 내리쳐 기절',13:'훔친 공격이 더 빨라진다',16:'기술 「제천대성」: 자신 5배, 주변 2배 속도',20:'피해 +60, 비행선 피해 +180'}},
dragoon:{ n:'용기사 시엘', role:'전장을 나는 용', cost:640, range:9999, gem:1500, c:'#c0392b', cat:'영웅', ground:true, noRange:true,
  d:'은빛 용을 타고 맵 전체를 난다. 어디에 놓아도 가장 앞선 풍선을 쫓아가 불을 뿜는다.',
  atks:[{k:'fly',cd:.32,dmg:2,pc:10,dt:'N',r:62,v:'fire',fx:{burn:1,t:3}}],
  lv:(s,a,L)=>{a.dmg+=Math.floor(L*.7);a.air+=L*2;a.pc+=L;a.r+=L*1.6;a.cd*=Math.pow(.98,L-1);a.fx={burn:1+L*.7,t:3,air:L>=12?1:0};s.fly=170+L*7;if(L>=5)s.camo=true;if(L>=20){a.dmg+=30;a.air+=90}
    if(L>=3)AB(s,'dive','급강하',35,{k:'nuke',target:'strong',dmg:L*L*14+200});if(L>=10)AB(s,'inferno','불바다',60,{k:'rain',dps:L*20,t:9});if(L>=16)AB(s,'roar','용의 포효',80,{k:'multi',list:[{k:'freeze',t:3,dmg:L*60,roar:1},{k:'haste',scope:'self',mul:3,t:12}]})},
  steps:{3:'기술 「급강하」: 가장 강한 적에 꽂힌다',5:'은신 탐지',10:'기술 「불바다」: 9초간 온 맵이 탄다',12:'비행선도 불태운다',16:'기술 「용의 포효」: 모두 얼어붙고 용은 3배로 날뛴다',20:'피해 +30, 비행선 피해 +90'}},
eve:{ n:'초지능 이브', role:'기술 자동 지휘', cost:680, range:210, gem:1900, c:'#2fb5a8', cat:'영웅',
  d:'전장의 모든 기술을 대신 눌러 준다. 레이저와 방전으로 직접 싸우기도 한다.',
  atks:[{k:'learn',cd:.36,dmg:3,pc:1,dt:'N',n:4,cap:60,lr:.02,v:'laser',air:3}],
  lv:(s,a,L)=>{s.camo=true;a.dmg+=L;a.air+=L*4;a.cd*=Math.pow(.97,L-1);a.n=4+(L>=4)+(L>=7)*2+(L>=13)+(L>=20)*2;a.cap=60+L*5;A(s,{k:'chain',cd:1.2*Math.pow(.97,L-1),dmg:3+L*.8|0,pc:7+(L>>1),jump:95,dt:'N',v:'bolt',air:L*3});if(L>=20){a.dmg+=24;a.air+=100}
    if(L>=3)AB(s,'over','오버클럭',45,{k:'haste',scope:'all',mul:1.4,t:6+L*.3});if(L>=10)AB(s,'hackall','시스템 장악',60,{k:'freeze',t:4,dmg:L*25});if(L>=16)AB(s,'reboot','전체 재가동',95,{k:'reset',mul:1.6,t:8})},
  steps:{3:'기술 「오버클럭」: 모든 타워 1.4배 속도',4:'레이저 5줄',7:'레이저 7줄',10:'기술 「시스템 장악」: 4초간 전부 멈춘다',13:'레이저 8줄',16:'기술 「전체 재가동」: 모든 타워의 기술을 즉시 충전',20:'레이저 10줄, 피해 +24'}},
chrono:{ n:'시간술사 모라', role:'새는 풍선 되감기', cost:650, range:180, gem:2400, c:'#8a63c9', cat:'영웅',
  d:'이미 뚫린 순간도 없던 일로 만든다. 문을 나선 풍선이 다시 입구에 서 있다.',
  atks:[{k:'proj',cd:.8,dmg:2,pc:6,dt:'N',sp:540,r:14,v:'cog',n:1,spr:.4,fx:{slow:.6,st:2,air:1}}],
  lv:(s,a,L)=>{s.camo=true;a.dmg+=Math.floor(L*.8);a.air+=L*3;a.pc+=L;a.cd*=Math.pow(.965,L-1);a.n=1+(L>=6)+(L>=12)+(L>=20)*2;if(L>=20){a.dmg+=22;a.air+=90}
    if(L>=3)AB(s,'stop','시간 정지',45,{k:'freeze',t:3+L*.12,dmg:L*4});if(L>=10)AB(s,'back','되감기',60,{k:'back',p:.45});if(L>=16)AB(s,'eon','영원의 틈',90,{k:'multi',list:[{k:'back',p:.7},{k:'freeze',t:4,dmg:L*50}]})},
  steps:{3:'기술 「시간 정지」: 풍선이 멈춘다',6:'톱니 2개',10:'기술 「되감기」: 모두 온 길의 절반을 되돌아간다',12:'톱니 3개',16:'기술 「영원의 틈」: 거의 처음으로 되돌리고 멈춘다',20:'톱니 5개, 피해 +22'}},
yeomra:{ n:'염라대왕', role:'혼백 군단의 왕', cost:700, range:185, gem:3000, c:'#7d1f2d', cat:'영웅',
  d:'이 전장에서 터진 모든 풍선의 넋이 그의 병사가 된다. 많이 잡을수록 군단이 커진다.',
  atks:[{k:'chain',cd:1,dmg:5,pc:6,dt:'N',jump:120,v:'bolt',air:8}],
  lv:(s,a,L)=>{s.camo=true;a.dmg+=L*1.5|0;a.air+=L*6;a.pc+=L>>1;a.cd*=Math.pow(.965,L-1);if(L>=7)a.exec=.08;if(L>=13)a.fx={vul:4,vt:4,air:1};if(L>=20){a.dmg+=70;a.air+=260;a.exec=.15}
    if(L>=3)AB(s,'judge','심판',45,{k:'exec',x:.25+L*.01,dmg:L*30});if(L>=10)AB(s,'hell','지옥문',65,{k:'rain',dps:L*34,t:10});if(L>=16)AB(s,'army','백귀야행',90,{k:'multi',list:[{k:'summon',n:14,hp:L*70,dmg:20+L*4,v:'soldier'},{k:'exec',x:.45,dmg:L*120}]})},
  steps:{3:'기술 「심판」: 체력이 얼마 남지 않은 비행선을 모두 처형',7:'체력 8% 이하 비행선을 즉시 처형',10:'기술 「지옥문」: 10초간 온 맵에 큰 피해',13:'사슬에 맞으면 받는 피해 +4',16:'기술 「백귀야행」: 혼백 14기와 대심판',20:'피해 +70, 비행선 피해 +260'}},
stella:{ n:'은하 여제 스텔라', role:'별자리 진형', cost:720, range:230, gem:4000, c:'#5a55d6', cat:'영웅',
  d:'타워 둘과 자신을 별로 이어 삼각형을 그린다. 그 안에 든 풍선은 별의 무게에 짓눌리고, 쏘아 올린 별은 적을 스스로 찾아간다.',
  atks:[{k:'proj',cd:.7,dmg:4,pc:6,dt:'N',sp:520,r:12,v:'orb',home:1,n:2,spr:.8,air:6}],
  lv:(s,a,L)=>{s.camo=true;a.dmg+=L;a.air+=L*5;a.pc+=L>>1;a.cd*=Math.pow(.97,L-1);a.n=2+(L>=6)+(L>=12)+(L>=20)*3;if(L>=8)A(s,{k:'orbit',cd:.2,dmg:3+L,pc:12,dt:'N',n:L>=14?4:2,rad:70,r:18,v:'orb',air:L*3});if(L>=20){a.dmg+=30;a.air+=130}
    if(L>=3)AB(s,'comet','혜성',42,{k:'nuke',target:'all',dmg:L*36});if(L>=10)AB(s,'gravity','중력장',60,{k:'multi',list:[{k:'back',p:.3},{k:'webAll',t:8,vul:6}]});if(L>=16)AB(s,'nova','초신성',95,{k:'nuke',target:'all',dmg:L*330})},
  steps:{3:'기술 「혜성」: 화면 전체에 피해',6:'별 3개',8:'위성이 사거리 안의 풍선을 찾아 돈다',10:'기술 「중력장」: 끌어당기고 크게 약화',12:'별 4개',14:'위성 4개',16:'기술 「초신성」: 화면 전체에 막대한 피해',20:'별 7개, 피해 +30, 비행선 피해 +130'}},
dangun:{ n:'단군왕검', role:'온 세상의 으뜸', cost:750, range:240, gem:6000, c:'#d8a62a', cat:'영웅',
  d:'널리 세상을 이롭게 한다. 서로 다른 세계의 타워가 모일수록 온 전장이 강해진다.',
  atks:[{k:'cast',cd:.95,dmg:4,pc:16,dt:'N',r0:46,fr:14,fd:4,bn:3,ip:10,fz:.7,ia:1,ld:2,jn:7,v:'orb',air:8}],
  lv:(s,a,L)=>{s.camo=true;s.allType=true;a.dmg+=L*1.2|0;a.air+=L*6;a.pc+=L*2;a.fd+=L;a.jn+=L>>1;a.bn+=L;a.cd*=Math.pow(.965,L-1);if(L>=8)s.tri=1;if(L>=13)s.regen=4;if(L>=20){a.dmg+=60;a.air+=280;a.fd+=60;a.iv=6}
    if(L>=3)AB(s,'three','천부인',45,{k:'multi',list:[{k:'push',d:150+L*8,dmg:0,air:1},{k:'nuke',target:'all',dmg:L*32}]});if(L>=10)AB(s,'open','개천',65,{k:'sky',t:12,mul:1.5});if(L>=16)AB(s,'hong','홍익인간',100,{k:'multi',list:[{k:'haste',scope:'all',mul:2.5,t:12},{k:'lives',n:30,haste:1,t:1}]})},
  steps:{3:'기술 「천부인」: 바람과 벼락이 온 맵을 친다',8:'바람·비·구름을 한꺼번에 부린다',10:'기술 「개천」: 12초간 모든 타워 사거리와 속도 상승',13:'라운드마다 목숨 +4',16:'기술 「홍익인간」: 모든 타워 2.5배 속도, 목숨 +30',20:'피해 +60, 비행선 피해 +280'}},
});
// 값을 올린 만큼 기존 영웅에게도 세 번째 기술을
{const more=(id,gem,L0,name,f,txt)=>{const d=HEROES[id],o=d.lv;d.gem=gem;d.lv=(s,a,L)=>{o(s,a,L);if(L>=L0)f(s,L)};d.steps={...d.steps,[L0]:(d.steps[L0]?d.steps[L0]+'. ':'')+`기술 「${name}」: ${txt}`}};
more('hong',0,16,'율도국',(s,L)=>AB(s,'yul','율도국',80,{k:'multi',list:[{k:'haste',scope:'all',mul:1.7,t:9},{k:'cash',n:250}]}),'모든 타워 1.7배 속도, 엽전 +250');
more('fairy',200,16,'하늘길',(s,L)=>AB(s,'sky','하늘길',85,{k:'multi',list:[{k:'back',p:.35},{k:'haste',scope:'all',mul:1.7,t:10}]}),'모두 되돌리고 모든 타워 1.7배 속도');
more('heungbu',300,16,'제비의 보은',(s,L)=>AB(s,'swallow','제비의 보은',95,{k:'multi',list:[{k:'cash',n:900+L*30},{k:'lives',n:20,haste:1.4,t:8}]}),'엽전이 쏟아지고 목숨 +20');
more('shim',400,16,'용궁의 문',(s,L)=>AB(s,'palace','용궁의 문',80,{k:'multi',list:[{k:'push',d:520,dmg:L*40,air:1},{k:'freeze',t:3,dmg:L*20}]}),'크게 밀어내고 얼린다');
more('ungnyeo',550,16,'환웅의 빛',(s,L)=>AB(s,'light','환웅의 빛',85,{k:'multi',list:[{k:'haste',scope:'all',mul:2,t:10},{k:'nuke',target:'all',dmg:L*90}]}),'모든 타워 2배 속도와 큰 피해');
more('reaper',750,16,'삼도천',(s,L)=>AB(s,'river','삼도천',85,{k:'exec',x:.4,dmg:L*90}),'체력 40% 이하 비행선을 모두 데려간다');}
for(const k in HEROES){HEROES[k].id=k;HEROES[k].hero=true}
HERO_IDS.length=0;HERO_IDS.push(...Object.keys(HEROES).sort((a,b)=>HEROES[a].gem-HEROES[b].gem));

// ── 고유 능력: 판의 방식을 바꾸는 규칙. p 는 별 승급에 따른 세기 ──
const HPAS={
 hong:['의적','풍선 100개가 터질 때마다 엽전을 훔쳐 온다. 라운드마다 세 번까지, 라운드가 갈수록 많이'],
 fairy:['날개옷의 보살핌','사거리 안 타워는 기절과 냉기에 걸리지 않고, 기술이 20% 빨리 찬다'],
 heungbu:['제비 다리','라운드가 끝날 때 30% 확률로 수입이 두 배'],
 shim:['용왕의 부름','10초마다 가장 앞선 풍선을 파도로 끌어내린다'],
 ungnyeo:['백 일의 끈기','전투가 이어질수록 빨라진다. 최대 공격 속도 +50%'],
 reaper:['명부 기록','전장에서 비행선이 떨어질 때마다 피해 +1%, 최대 +100%'],
 admiral:['집중 포격','사거리 안에서 가장 센 적을 짚어, 모든 타워의 공격이 그 적에게 더 아프다'],
 wukong:['둔갑술','곁에서 가장 비싼 타워의 주공격을 훔쳐 함께 쓴다'],
 dragoon:['기룡 순찰','용이 맵 어디든 날아가 가장 앞선 풍선을 쫓는다'],
 eve:['자동 지휘','위험해지면 모든 타워의 기술을 알아서 쓴다. 기술이 25% 빨리 찬다'],
 chrono:['없던 일로','라운드마다 새어 나간 풍선 여러 마리를 입구로 되돌린다. 보스도 한 번 되돌린다'],
 yeomra:['혼백 군단','풍선 70개가 터질 때마다 혼백 병사가 길을 거슬러 싸운다'],
 stella:['별자리','타워 둘과 삼각형을 이룬다. 그 안의 풍선은 느려지고 더 아프다'],
 dangun:['홍익인간','서로 다른 갈래의 타워 하나마다 모든 타워 공격 속도 +3%. 다섯 갈래부터 피해 +1'],
};
const starPow=n=>[1,1,1.25,1.25,1.25,1.6][n]||1;
const STARTXT=['','시작 레벨 +1','고유 능력 +25%','기술 재사용 대기 -15%','시작 레벨 +2','각성: 고유 능력 +60%, 황금 고리'];
const starCost=(id,n)=>Math.round(Math.max(60,HEROES[id].gem*.16)*[1,1.5,2.2,3.2,5][n]/10)*10;
const HRUN={
 hong(t,s,dt,k,p){if(t.hr!==this.round){t.hr=this.round;t.hc=this.pops;t.hn=0}if(t.hn<3&&this.pops-t.hc>=100){t.hc+=100;t.hn++;const v=Math.round((8+this.round*.6)*p);this.cash+=v;this.earned+=v;t.made=(t.made||0)+v;this.emit('coin',t.x,t.y,{v})}},
 fairy(t,s,dt,k,p){for(const q of this.towers)if(q!==t&&(q.x-t.x)**2+(q.y-t.y)**2<=s.range*s.range){q.stun=0;q.chill=0;for(const a in q.abT)if(q.abT[a]>0)q.abT[a]-=dt*.2*p}},
 heungbu(t,s,dt,k,p){t.rr??=this.round;if(this.state==='idle'&&this.round>t.rr){t.rr=this.round;if(this.rng()<.3*p){const v=Math.round(s.inc);this.cash+=v;this.earned+=v;t.made=(t.made||0)+v;this.emit('coin',t.x,t.y-30,{v})}}},
 shim(t,s,dt,k,p){if(this.state!=='wave')return;t.hq=(t.hq??5)-dt;if(t.hq<=0){let b=null;for(const e of this.en)if(!e.dead&&!e.b.boss&&!e.b.tough&&(!b||e.d>b.d))b=e;t.hq=b?10/p:.5;if(b)for(const e of this.query(b.x,b.y,46,[]))if(!e.b.boss&&!e.b.tough)e.kb+=(e.air?70:150)*p,b===e&&this.emit('pulse',e.x,e.y,{r:60,v:'ice'})}},
 ungnyeo(t,s,dt,k,p){if(this.state==='wave')t.pat=Math.min(1,(t.pat||0)+dt/150);return 1+.5*p*(t.pat||0)},
 reaper(t,s,dt,k,p){s.dmgMul=(t.baseMul||1)*(1+Math.min(1,this.airPops*.01)*p)},
 admiral(t,s,dt,k,p){t.hq=(t.hq||0)-dt;if(t.hq>0)return;t.hq=.25;const L=this.query(t.x,t.y,s.range,[]).filter(e=>this.sees(s,e)).sort((a,b)=>RANKS[b.k]-RANKS[a.k]||b.d-a.d).slice(0,t.lv>=10?3:1);const v=Math.round((2+t.lv/3)*p);for(const e of L){if(v>=e.vul){e.vul=v;e.vT=Math.max(e.vT,.4)}e.aimT=this.time+.35}},
 wukong(t,s,dt,k,p){t.hq=(t.hq||0)-dt;if(t.hq<=0){t.hq=.5;let b=null;for(const q of this.towers)if(!q.hero&&q.s&&q.s.atks[0]&&COPYABLE.has(q.s.atks[0].k)&&(q.x-t.x)**2+(q.y-t.y)**2<190*190&&(!b||q.spent>b.spent))b=q;t.cpq=b;if(!b)t.cpa=null;else if(t.cps!==b.s){t.cps=b.s;const a=cloneAtk(b.s.atks[0]);t.cpa=a;t.cpS={...s,range:Math.min(600,Math.max(s.range,b.s.range)),camo:true,allType:true,los:false}}}
  if(!t.cpa||!this.en.length)return;t.cpc=Math.min(.3,(t.cpc||0))-k*(.55+(t.lv>=13?.25:0)+t.lv*.01)*p;let g=0;while(t.cpc<=0&&g++<4){if(this.fire(t,t.cpS,t.cpa,9))t.cpc+=t.cpa.cd;else{t.cpc=.05;break}}},
 dragoon(t,s,dt,k,p){t.dx??=t.x;t.dy??=t.y-20;let e=t.dT;t.hq=(t.hq||0)-dt;if(!e||e.dead||e.hid||t.hq<=0){t.hq=.6;let b=null,bv=-1e9;for(const q of this.en){if(q.dead||q.hid||!this.sees(s,q))continue;const v=q.d-this.geo.paths[q.p].len+(q.air?120:0);if(v>bv){bv=v;b=q}}e=t.dT=b}
  const g=this.time*1.3,tx=e?e.x+Math.cos(g)*26:t.x+Math.cos(g)*60,ty=e?e.y+Math.sin(g)*26:t.y+Math.sin(g)*36,X=tx-t.dx,Y=ty-t.dy,D=Math.hypot(X,Y)||1,m=Math.min(D,s.fly*p*dt*(t.hT>0?1.4:1));t.dx=clamp(t.dx+X/D*m,85,930);t.dy=clamp(t.dy+Y/D*m,75,590);if(Math.abs(X)>4)t.df=X>0?1:-1;t.dv=m/(dt||1)},
 eve(t,s,dt,k,p){for(const q of this.towers)for(const a in q.abT)if(q.abT[a]>0)q.abT[a]-=dt*.25*p;t.hq=(t.hq??2)-dt;if(t.hq>0||this.state!=='wave')return;t.hq=.4;const P=this.geo.paths;let far=0,air=0,n=0;for(const e of this.en)if(!e.dead){n++;if(e.d>P[e.p].len*.55)far++;if(e.air)air++}if(!(far>6||air||n>90))return;const A=this.abilities().filter(a=>a.ready);if(!A.length)return;const a=A.sort((x,y)=>x.a.cd-y.a.cd)[0];if(this.useAbility(a.t,a.a)){t.hq=1.6;this.emit('hack',a.t.x,a.t.y)}},
 yeomra(t,s,dt,k,p){t.hc??=this.pops;if(this.state!=='wave'){t.hc=Math.max(t.hc,this.pops-70);return}const n=70/p;if(this.pops-t.hc>=n&&this.walk.length<26){t.hc+=n;const pi=this.nid++%this.geo.paths.length;this.addWalker(t,{hp:20+t.lv*t.lv*5,dmg:3+t.lv*1.4,v:'soldier',sp:90},pi,this.geo.paths[pi].len-10)}},
 stella(t,s,dt,k,p){t.hq=(t.hq||0)-dt;if(t.hq<=0){t.hq=.7;const L=this.towers.filter(q=>q!==t&&(q.x-t.x)**2+(q.y-t.y)**2<(s.range*1.35)**2);let bs=500,b=null;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const S=Math.abs((L[i].x-t.x)*(L[j].y-t.y)-(L[j].x-t.x)*(L[i].y-t.y));if(S>bs){bs=S;b=[L[i],L[j]]}}t.star3=b}
  const b=t.star3;if(!b)return;const[A,B]=b,sg=(x,y,a,b)=>(x-b.x)*(a.y-b.y)-(a.x-b.x)*(y-b.y);const v=Math.round((2+t.lv*.3)*p),sl=Math.max(.5,1-.25*p);for(const e of this.en){if(e.dead)continue;const x=sg(e.x,e.y,t,A),y=sg(e.x,e.y,A,B),z=sg(e.x,e.y,B,t);if((x<0||y<0||z<0)&&(x>0||y>0||z>0))continue;if(v>=e.vul){e.vul=v;e.vT=Math.max(e.vT,.2)}e.sm=Math.min(e.sm,e.b.boss?.9:e.b.tough?.85:sl)}},
 dangun(t,s){if(this.skyT&&this.time>this.skyT){this.skyT=0;this.dirty=true}},
};
for(const id in HRUN)RUN2[id]=function(t,s,dt,k){return HRUN[id].call(this,t,s,dt,k,starPow(this.star))||1};
FIRE2.fly=function(t,s,a){const x=t.dx??t.x,y=t.dy??t.y,L=this.query(x,y,a.r+20,[]).filter(e=>this.sees(s,e)).sort((p,q)=>q.d-p.d);if(!L.length)return false;t.ang=Math.atan2(L[0].y-y,L[0].x-x);t.shot=.14;let n=a.pc;this.HS={x,y};for(const e of L){if(n--<=0)break;this.hit(e,a.dmg,a.dt,t,a)}this.HS=null;this.emit('cone',x,y,{g:t.ang,r:a.r+24,w:.5,v:'fire'});return true};
// 새 기술 종류
const HAB={
 multi(t,a){for(const q of a.list)this.cast(t,q)},
 ram(t,a){this.geo.paths.forEach((P,i)=>this.addWalker(t,{hp:a.hp,dmg:a.dmg,v:a.v,sp:130,fx:{knock:30}},i,P.len-10))},
 exec(t,a,E){for(const e of E())this.hit(e,e.air&&!e.b.boss&&e.hp<e.mhp*a.x?e.hp+1:a.dmg,'N',t,null)},
 back(t,a,E){for(const e of E()){const x=e.x,y=e.y;e.d*=1-a.p*(e.b.boss?.25:e.b.tough?.5:1);this.place(e);if(this.rng()<.3)this.emit('rewind',x,y)}},
 reset(t,a,E,haste){for(const q of this.towers){for(const k in q.abT)if(!(q===t&&k==='reboot'))q.abT[k]=0;haste(q,a.mul,a.t)}},
 sky(t,a,E,haste){this.skyT=this.time+a.t;this.dirty=true;for(const q of this.towers)haste(q,a.mul,a.t)},
};
// 시간술사: 새는 풍선을 되돌린다
{const L0=Game.prototype.leak;Game.prototype.leak=function(e){const t=this.hx;if(t&&t.type==='chrono'&&this.towers.includes(t)){if(t.lr!==this.round){t.lr=this.round;t.ln=Math.round((4+t.lv*.6)*starPow(this.star));t.lb=1}
  if(e.b.boss?t.lb>0:t.ln>0){if(e.b.boss)t.lb--;else t.ln-=e.air?3:1;const x=e.x,y=e.y;e.d=e.b.boss?this.geo.paths[e.p].len*.35:0;this.place(e);this.emit('rewind',x,y);this.emit('rewind',e.x,e.y);return}}return L0.call(this,e)}}

// ───────── 유물: 판마다 몇 개만 골라 들고 가는 별난 규칙 ─────────
const RELICS=[
 ['bell','쌍둥이 방울','영웅이 경험치를 50% 더 얻는다',150,'#e8b23a'],
 ['pig','금 간 돼지','라운드가 끝날 때 가진 엽전의 4%를 이자로 받는다 (최대 160)',220,'#f08a9a'],
 ['map','낡은 지도','명당 효과가 절반 더 세진다',220,'#b98a4e'],
 ['glass','돋보기','모든 타워 사거리 +5%',300,'#6fc3e8'],
 ['doll','수호 인형','시작 목숨 +10, 처음 새는 풍선 15마리를 막아 준다',300,'#d9534a'],
 ['sand','모래시계','모든 풍선이 4% 느려진다',400,'#d9b36a'],
 ['mortar','황금 절구','모든 강화 비용 -5%',500,'#ffce3a'],
 ['keg','화약통','8초마다 가장 앞선 풍선이 저절로 터진다. 라운드가 갈수록 세진다',500,'#7a4a35'],
 ['fan','번개 부채','기술을 쓰면 모든 타워가 4초간 1.3배로 빨라진다',650,'#7aa8ff'],
 ['mirror','깨진 거울','비행선이 체력 10%가 깎인 채 나타난다',800,'#b9c8d6'],
 ['star','별똥별 주머니','라운드가 시작될 때 타워 하나가 12초간 2배로 빨라진다',800,'#a78bff'],
 ['scale','용의 비늘','비행선 피해 +2, 보스에게 주는 피해 +20%',1000,'#3fb58a'],
].map(([id,n,d,cost,c])=>({id,n,d,cost,c})),RL=Object.fromEntries(RELICS.map(r=>[r.id,r]));
const SLOT_COST=[0,300,900];
// ───────── 깨달음: 끝없이 쌓아 올리는 작은 힘 ─────────
const ENL=[['atk','공격','모든 타워 공격 속도',n=>`+${n}%`,'#c9402f'],['eco','살림','시작 엽전',n=>`+${n*25}`,'#b07a12'],['def','수호','시작 목숨',n=>`+${n*2}`,'#2f7f56'],['spi','신비','기술 충전 속도',n=>`+${n*2}%`,'#5a3f9a']].map(([id,n,d,f,c])=>({id,n,d,f,c}));
const ENL_MAX=10,enlCost=n=>100+n*60;
// ───────── 출전 준비물: 한 판에만 쓰는 보급품 ─────────
const SUPPLY=[['purse','두둑한 주머니','시작 엽전 +400',15],['ward','보호 결계','시작 목숨 +40 (지옥 제외)',15],['tutor','영웅의 스승','영웅이 5레벨 높게 시작',20],['ticket','강화 할인권','처음 강화 6번이 반값',20]].map(([id,n,d,cost])=>({id,n,d,cost}));
const againCost=t=>30+t*15;
// 맵·테마·난이도로 받을 구슬
const gemFor=(S,id,th,df)=>{const first=!S.clears[id+'|'+th+'|'+df],base=DIFFS[df].gem*(1+MAPS[id].tier*.5)*(th==='base'?1:.7)*(S.know.b7?1.2:1);return{first,n:Math.round(first?base:base*.2),perfect:Math.max(1,Math.round((first?base:base*.2)*.3)),full:Math.round(base)}};

Object.assign(Game.prototype,{
 // 판을 시작할 때 한 번
 outfit(o){this.star=o.star||0;this.rel=o.rel||[];this.enl=o.enl||{};this.trial=o.trial||0;const b=this.sup=o.sup||[];const hell=this.diff==='hell';
  this.cash+=(this.enl.eco||0)*25;if(!hell)this.lives+=(this.enl.def||0)*2;if(this.R('doll')){if(!hell)this.lives+=10;this.shield+=15}if(b.includes('purse'))this.cash+=400;if(b.includes('ward')&&!hell)this.lives+=40;this.half=b.includes('ticket')?6:0;if(this.trial)this.cash+=6000;this.maxLives=this.lives},
 R(id){return this.rel.includes(id)},
 heroLv(){return this.trial||1+(this.has('hero')?2:0)+(this.star>=1)+(this.star>=4)*2+(this.sup.includes('tutor')?5:0)},
 relStep(dt){if(this.state!=='wave')return;if(this.R('keg')){this.kegT=(this.kegT??5)-dt;if(this.kegT<=0){let b=null;for(const e of this.en)if(!e.dead&&!e.hid&&(!b||e.d>b.d))b=e;this.kegT=b?8:.4;if(b)this.splash(b.x,b.y,{r:60,dmg:4+this.round*.8,air:this.round*4,dt:'N',pc:30},{s:{camo:true},x:b.x,y:b.y,dmg:0,pops:0,type:'keg'},b)}}},
 relRound(){if(this.R('star')){const L=this.towers.filter(t=>!t.hero);if(L.length){const t=L[(this.rng()*L.length)|0];t.hm=t.hT>0?Math.max(t.hm,2):2;t.hT=Math.max(t.hT,12);this.emit('grow',t.x,t.y,{v:2})}}},
});
