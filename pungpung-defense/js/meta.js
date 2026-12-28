// ───────── 영웅 · 조합 · 지식 · 업적 ─────────
const HEROES = {
hong:{ n:'홍길동', role:'분신술 돌격대장', cost:540, range:150, gem:0, c:'#2f6fb0', cat:'영웅',
  d:'동에 번쩍 서에 번쩍. 분신과 함께 부채바람을 날린다.',
  atks:[{k:'proj',cd:.9,dmg:1,pc:4,dt:'S',sp:640,r:11,v:'fan'}],
  lv:(s,a,L)=>{a.dmg+=Math.floor(L/4);a.pc+=Math.floor(L/2);a.cd*=Math.pow(.955,L-1);if(L>=5)s.camo=true;if(L>=7)a.n=2;if(L>=9)a.dt='N';if(L>=13)a.n=3;if(L>=16){a.dmg+=8;a.air+=12}if(L>=20){a.n=5;a.dmg+=16;a.air+=30}a.spr=.35;
    if(L>=3)AB(s,'clone','분신술',42,{k:'summon',n:4+(L>>1),hp:12*L,dmg:2+L,v:'clone'}); if(L>=10)AB(s,'chuk','축지법',60,{k:'nuke',target:'all',dmg:L>=20?6000:L*55})},
  steps:{3:'기술 「분신술」: 분신들이 길을 거슬러 달린다',5:'은신 탐지',7:'부채 2개',9:'모든 풍선 관통',10:'기술 「축지법」: 화면 전체를 벤다',13:'부채 3개',16:'피해 +8, 비행선 피해 +12',20:'부채 5개, 축지법 피해 6,000'}},
fairy:{ n:'선녀', role:'강화와 치유', cost:600, range:165, gem:60, c:'#e58fb0', cat:'영웅',
  d:'날개옷 자락으로 풍선을 늦추고 이웃 타워의 기운을 북돋운다.',
  atks:[{k:'proj',cd:1.1,dmg:1,pc:3,dt:'M',sp:460,r:12,v:'petal',home:1,fx:{slow:.7,st:2}}],
  lv:(s,a,L)=>{a.dmg+=Math.floor(L/4);a.pc+=Math.floor(L/2);a.cd*=Math.pow(.96,L-1);s.aura={rate:.05+Math.floor(L/4)*.03,rng:L>=6?.08:0};if(L>=5)s.aura.pc=1;if(L>=8)s.regen=2;if(L>=12)s.aura.dmg=1;if(L>=15)a.n=3;a.spr=.6;if(L>=20){s.aura.dmg=3;s.aura.air=6;a.dmg+=14;a.dt='N'}
    if(L>=3)AB(s,'veil','날개옷',45,{k:'freeze',t:2+L*.1,dmg:L}); if(L>=10)AB(s,'heal','천상의 복숭아',70,{k:'lives',n:15+L,haste:1.5,t:10})},
  steps:{3:'기술 「날개옷」: 화면의 풍선을 재운다',5:'주변 관통 +1',6:'주변 사거리 +8%',8:'라운드마다 목숨 +2',10:'기술 「천상의 복숭아」: 목숨 회복, 모든 타워 1.5배 속도',12:'주변 피해 +1',15:'꽃잎 3장',20:'주변 피해 +3, 비행선 피해 +6'}},
heungbu:{ n:'흥부', role:'박 타는 부자', cost:640, range:140, gem:90, c:'#d9a441', cat:'영웅',
  d:'착한 마음은 돈이 된다. 라운드마다 제비가 박씨를 물어다 준다.',
  atks:[{k:'lob',cd:1.5,dmg:0,dt:'N',sp:430,v:'gourd',spl:{r:40,dmg:1,dt:'N',pc:12}}],
  lv:(s,a,L)=>{s.inc=40+L*L*1.6|0;a.spl.dmg+=Math.floor(L/3);a.spl.pc+=L;a.cd*=Math.pow(.965,L-1);if(L>=7)s.camo=true;if(L>=15)a.spl.air=30;if(L>=20){a.spl.dmg+=20;a.spl.air=90}
    if(L>=3)AB(s,'gourd','박 타기',60,{k:'cash',n:120+L*L*3}); if(L>=10)AB(s,'gold','금은보화',75,{k:'nuke',target:'all',dmg:L*45})},
  steps:{3:'기술 「박 타기」: 엽전이 쏟아진다',7:'은신 탐지',10:'기술 「금은보화」: 금괴가 화면을 덮친다',15:'비행선 피해 +30',20:'라운드 수입 680, 피해 +20'}},
shim:{ n:'심청', role:'물의 화신', cost:520, range:155, gem:90, c:'#5fb7c9', cat:'영웅', water:true, both:true,
  d:'연꽃을 타고 물 위에도 뜬다. 물결로 풍선을 되돌려 보낸다.',
  atks:[{k:'proj',cd:1.3,dmg:1,pc:12,dt:'N',sp:300,r:20,v:'wave',life:.9,fx:{knock:26}}],
  lv:(s,a,L)=>{a.dmg+=Math.floor(L/4);a.pc+=L*2;a.r+=L*.5;a.fx={knock:26+L*2,knockAir:L>=16?12:0};a.cd*=Math.pow(.965,L-1);if(L>=6)s.camo=true;s.aura={cat:'바다',rate:.08+L*.01,dmg:L>=12?1:0};if(L>=20){a.dmg+=18;a.air+=26;s.aura.dmg=3}
    if(L>=3)AB(s,'tide','인당수',48,{k:'push',d:120+L*9,dmg:L*2,air:L>=15}); if(L>=10)AB(s,'lotus','연꽃 비',65,{k:'rain',dps:L*14,t:10})},
  steps:{3:'기술 「인당수」: 모두를 뒤로 밀어낸다',6:'은신 탐지',10:'기술 「연꽃 비」: 10초간 전장에 피해',12:'주변 바다 타워 피해 +1',15:'인당수가 비행선도 민다',16:'물결이 비행선을 민다',20:'피해 +18, 비행선 피해 +26'}},
reaper:{ n:'저승사자', role:'비행선 처형', cost:680, range:160, gem:140, c:'#3a3546', cat:'영웅',
  d:'검은 갓을 쓴 채 명부를 넘긴다. 큰 놈부터 데려간다.',
  atks:[{k:'hit',cd:.72,dmg:4,pc:1,dt:'N',v:'dark',air:5}],
  lv:(s,a,L)=>{s.camo=true;s.mode0='strong';a.dmg+=L*1.3|0;a.air+=L*4;a.cd*=Math.pow(.955,L-1);a.bounce=4+(L>=4)*2+(L>=7)*3;if(L>=13)a.exec=.06;if(L>=16)a.fx={vul:3,vt:4,air:1};if(L>=20){a.dmg+=60;a.air+=200;a.bounce=14;a.exec=.1}
    if(L>=3)AB(s,'list','명부',40,{k:'nuke',target:'strong',dmg:90*L+L*L*12}); if(L>=10)AB(s,'gate','저승문',70,{k:'nuke',target:'air',dmg:L*L*7})},
  steps:{3:'기술 「명부」: 가장 강한 풍선에 큰 피해',4:'영혼이 6번 튄다',7:'영혼이 9번 튄다',10:'기술 「저승문」: 모든 비행선에 피해',13:'체력 6% 이하 비행선 처형',16:'맞은 비행선 취약 +3',20:'피해 +60, 비행선 피해 +200'}},
ungnyeo:{ n:'웅녀', role:'땅울림 수호', cost:680, range:100, gem:140, c:'#7a4a35', cat:'영웅',
  d:'쑥과 마늘로 백 일을 버틴 끈기. 땅을 내리쳐 주변을 통째로 흔든다.',
  atks:[{k:'pulse',cd:1.7,dmg:2,pc:25,dt:'N',v:'quake',fx:{stun:.25}}],
  lv:(s,a,L)=>{a.dmg+=Math.floor(L/2);a.pc+=L*3;s.range*=1+L*.018;a.cd*=Math.pow(.97,L-1);if(L>=5)s.camo=true;if(L>=8)a.cer+=6;if(L>=14)a.air+=30;s.aura={cat:'산',dmg:L>=6?1:0,rate:.06+L*.008};if(L>=20){a.dmg+=30;a.air+=120;a.fx={stun:.4,air:1}}
    if(L>=3)AB(s,'garlic','쑥과 마늘',45,{k:'haste',scope:'near',mul:1.6+L*.03,t:9}); if(L>=10)AB(s,'slam','백일의 기도',65,{k:'freeze',t:3.5,dmg:L*30})},
  steps:{3:'기술 「쑥과 마늘」: 주변 타워 속도 상승',5:'은신 탐지',6:'주변 산 타워 피해 +1',8:'청자 피해 +6',10:'기술 「백일의 기도」: 전체 기절과 피해',14:'비행선 피해 +30',20:'비행선까지 기절, 피해 +30'}},
};
const HERO_IDS=Object.keys(HEROES); for(const k of HERO_IDS){HEROES[k].id=k;HEROES[k].hero=true;}
// 기본 사거리 안에서 쓰는 배수 도우미
const rt=(x)=>(s,a)=>{for(const k of s.atks)k.cd/=1+x};
const dm=(x)=>(s,a)=>{for(const k of s.atks){if(k.dmg)k.dmg+=x;if(k.spl)k.spl.dmg+=x}};
const pr=(x)=>(s,a)=>{for(const k of s.atks){k.pc+=x;if(k.spl)k.spl.pc+=x}};
const inc=(x)=>s=>{s.incMul=(s.incMul||1)*(1+x)};
const two=(...f)=>(s,a)=>f.forEach(g=>g(s,a));

const COMBO_R=135;
const COMBOS=[
 ['icebreak','얼음 깨기',{mole:two(dm(1),(s,a)=>{a.spl.cer=(a.spl.cer||0)+3}),penguin:s=>{s.range*=1.1}},'두더지 폭발 피해 +1, 청자 피해 +3 · 펭귄 사거리 +10%'],
 ['forest','도토리와 밤송이',{squirrel:pr(2),hedgehog:pr(1)},'다람이 관통 +2 · 고슴도치 관통 +1'],
 ['moondance','달밤의 춤',{rabbit:rt(.14),fox:rt(.14)},'달토끼·구미호 공격 속도 +14%'],
 ['snare','사냥꾼의 덫',{tiger:dm(3),spider:pr(1)},'산군 피해 +3 · 거미 관통 +1'],
 ['palace','용궁의 부름',{imugi:pr(4),turtle:rt(.15)},'이무기 연쇄 +4 · 거북선 공격 속도 +15%'],
 ['wet','젖으면 찌릿',{imugi:dm(1),elephant:pr(5)},'이무기 피해 +1 · 코끼리 관통 +5'],
 ['skywatch','하늘 정찰대',{magpie:s=>{s.camo=true},owl:two(rt(.15),s=>{s.camo=true})},'까치·올빼미 은신 탐지 · 올빼미 공격 속도 +15%'],
 ['minhwa','까치와 호랑이',{tiger:two(rt(.2),s=>{s.range*=1.15}),magpie:dm(1)},'산군 공격 속도 +20%, 사거리 +15% · 까치 피해 +1'],
 ['feast','마을 잔치',{goblin:pr(1),jangseung:s=>{s.range*=1.12}},'도깨비 관통 +1 · 장승 범위 +12%'],
 ['honeytea','꿀물 장사',{bear:inc(.1),raccoon:rt(.2)},'곰 수입 +10% · 너구리 공격 속도 +20%'],
 ['market','마을 장터',{bear:inc(.08),jangseung:s=>{s.inc+=60}},'곰 수입 +8% · 장승 라운드 수입 +60'],
 ['sticky','끈적한 덫',{beaver:pr(5),spider:rt(.15)},'비버 관통 +5 · 거미 공격 속도 +15%'],
 ['dam','댐과 물줄기',{elephant:(s,a)=>{a.w+=5},beaver:rt(.15)},'코끼리 물줄기 굵기 증가 · 비버 제작 속도 +15%'],
 ['tunnel','땅굴 공사',{mole:rt(.15),beaver:s=>{s.range*=1.15}},'두더지 공격 속도 +15% · 비버 사거리 +15%'],
 ['duel','도술 대결',{fox:two(dm(1),rt(.08)),goblin:rt(.08)},'구미호 피해 +1 · 둘 다 공격 속도 +8%'],
 ['pharmacy','숲속 약국',{raccoon:pr(6),squirrel:dm(1)},'너구리 관통 +6 · 다람이 피해 +1'],
 ['chestnut','밤송이 폭탄',{hedgehog:(s,a)=>{a.n+=2},mole:pr(8)},'고슴도치 가시 +2 · 두더지 관통 +8'],
 ['icewater','얼음물 세례',{elephant:(s,a)=>{a.fx={...(a.fx||{}),slow:Math.min(.8,a.fx?.slow||1),st:2}},penguin:pr(20)},'코끼리 물줄기에 20% 감속 · 펭귄 관통 +20'],
 ['race','토끼와 거북이',{turtle:rt(.22),rabbit:pr(3)},'거북선 공격 속도 +22% · 달토끼 관통 +3'],
 ['nerves','천적의 긴장',{squirrel:rt(.25),owl:dm(1)},'다람이 공격 속도 +25% · 올빼미 피해 +1'],
 ['borrow','호가호위',{fox:(s,a)=>{a.dmg+=2;a.air+=3},tiger:pr(2)},'구미호 피해 +2, 비행선 피해 +3 · 산군 관통 +2'],
 ['dangun','단군 신화',{bear:inc(.12),tiger:two(dm(4))},'곰 수입 +12% · 산군 피해 +4'],
 ['icicle','고드름 가시',{hedgehog:(s,a)=>{a.fx={...(a.fx||{}),slow:.7,st:2}},penguin:rt(.15)},'고슴도치 가시에 30% 감속 · 펭귄 속도 +15%'],
 ['ojak','오작교의 비',{magpie:(s,a)=>{a.shots+=4},imugi:rt(.12)},'까치 깃털 +4 · 이무기 속도 +12%'],
 ['treasure','금은보화',{goblin:rt(.1),bear:inc(.1)},'도깨비 속도 +10% · 곰 수입 +10%'],
 ['rabbittrick','호랑이와 토끼',{rabbit:rt(.2),tiger:s=>{s.range*=1.12}},'달토끼 공격 속도 +20% · 산군 사거리 +12%'],
 ['poison','독 연구소',{spider:(s,a)=>{a.fx.burn=(a.fx.burn||0)+2;a.fx.t=a.fx.t||5},raccoon:dm(1)},'거미줄에 초당 피해 +2 · 너구리 피해 +1'],
 ['mooneye','보름달 저격',{owl:rt(.18),rabbit:s=>{s.range*=1.12}},'올빼미 속도 +18% · 달토끼 사거리 +12%'],
 ['trio','숲의 삼총사',{squirrel:two(dm(1),rt(.2)),mole:two(dm(1),rt(.2)),hedgehog:two(dm(1),rt(.2))},'셋 모두 피해 +1, 공격 속도 +20%',1],
 ['council','용궁 어전회의',{turtle:two(dm(2),rt(.25)),imugi:two(dm(2),rt(.25)),penguin:rt(.35)},'거북선·이무기 피해 +2, 셋 모두 공격 속도 상승',1],
 ['heroes','산중호걸',{tiger:two(dm(8),rt(.15)),fox:two(dm(3),rt(.15)),goblin:two(dm(1),rt(.15))},'산군 피해 +8, 구미호 +3, 도깨비 +1, 셋 모두 공격 속도 +15%',1],
 ['fortune','길상 민화',{magpie:two(dm(3),rt(.25)),tiger:two(dm(6),rt(.25)),jangseung:s=>{s.range*=1.2;s.inc+=150}},'까치·산군 강화, 장승 범위 +20%와 수입 +150',1],
].map(([id,n,mod,d,tri])=>({id,n,mod,d,tri:!!tri,set:Object.keys(mod)}));

// 지식: 구슬로 배우는 영구 강화. stat = 타워 계산에, start = 판 시작에 적용
const KNOW=[
 ['a1','공격','뾰족한 마음','모든 투사체 관통 +1',40,null,{stat:(t,s)=>{for(const a of s.atks)if(a.k==='proj'||a.k==='radial'||a.k==='boom')a.pc+=1}}],
 ['a2','공격','손목 단련','모든 타워 공격 속도 +4%',60,'a1',{stat:(t,s)=>rt(.04)(s)}],
 ['a3','공격','화약고','폭발 관통 +25%, 범위 +6%',80,'a1',{stat:(t,s)=>{for(const a of s.atks)if(a.spl){a.spl.pc=Math.ceil(a.spl.pc*1.25);a.spl.r*=1.06}}}],
 ['a4','공격','불씨 지키기','화상·독 피해 +30%',80,'a2',{stat:(t,s)=>{s.dotMul=1.3}}],
 ['a5','공격','고래잡이','비행선 피해 +1',120,'a2',{stat:(t,s)=>{for(const a of s.atks){a.air+=1;if(a.spl)a.spl.air=(a.spl.air||0)+1}}}],
 ['a6','공격','청자 깨기','청자 풍선 피해 +2',120,'a3',{stat:(t,s)=>{for(const a of s.atks){a.cer+=2;if(a.spl)a.spl.cer=(a.spl.cer||0)+2}}}],
 ['a7','공격','영역의 왕','근접·주위 공격 사거리 +8%',150,'a4',{stat:(t,s)=>{if(['tiger','hedgehog','penguin'].includes(t.type))s.range*=1.08}}],
 ['a8','공격','일격필살','치명타: 모든 타격의 4%가 3배 피해',240,'a5',{flag:'crit'}],
 ['b1','살림','비상금','시작 엽전 +100',40,null,{start:g=>{g.cash+=100}}],
 ['b2','살림','덤 주세요','라운드 보상 엽전 +6%',60,'b1',{flag:'cash'}],
 ['b3','살림','알뜰 매매','되팔기 환급 80% (기본 70%)',60,'b1',{flag:'sell'}],
 ['b4','살림','첫 타워 할인','첫 타워 30% 할인',70,'b2',{flag:'first'}],
 ['b5','살림','꿀 흐르는 땅','꿀농장 수입 +8%',110,'b2',{stat:(t,s)=>{if(t.type==='bear')inc(.08)(s)}}],
 ['b6','살림','단골 우대','강화 비용 4% 할인',150,'b3',{flag:'disc'}],
 ['b7','살림','구슬 줍기','판이 끝날 때 구슬 +20%',150,'b5',{flag:'gem'}],
 ['b8','살림','천하장터','시작 엽전 +250',240,'b6',{start:g=>{g.cash+=250}}],
 ['c1','수호','두꺼운 문','시작 목숨 +15',40,null,{start:g=>{g.lives+=g.diff==='hell'?1:15}}],
 ['c2','수호','굳은 땅','풍선 속도 -2%',60,'c1',{flag:'slow'}],
 ['c3','수호','보호 부적','처음 새는 풍선 20마리까지 목숨 피해 없음',90,'c1',{start:g=>{g.shield=20}}],
 ['c4','수호','빠른 준비','기술 재사용 대기 -10%',80,'c2',{flag:'cd'}],
 ['c5','수호','영웅의 기백','영웅이 레벨 2 더 높게 시작',120,'c2',{flag:'hero'}],
 ['c6','수호','재생 저지','재생 풍선의 회복이 40% 느려진다',90,'c3',{flag:'regrow'}],
 ['c7','수호','튼튼한 장승','장승 효과 범위 +10%',120,'c4',{stat:(t,s)=>{if(t.type==='jangseung')s.range*=1.1}}],
 ['c8','수호','기사회생','패배 순간 한 번, 목숨 25로 부활 (지옥 제외)',240,'c5',{start:g=>{if(g.diff!=='hell')g.revive=1}}],
 ['d1','신비','넓은 시야','모든 타워 사거리 +4%',50,null,{stat:(t,s)=>{if(s.range<5000)s.range*=1.04}}],
 ['d2','신비','명당 풍수','명당 효과 1.5배',80,'d1',{flag:'spot'}],
 ['d3','신비','좋은 이웃','조합 발동 거리 +20%',80,'d1',{flag:'combo'}],
 ['d4','신비','냉정과 끈기','빙결·감속 지속 +20%',100,'d2',{flag:'cc'}],
 ['d5','신비','조상의 가르침','숙련도 경험치 +25%',100,'d3',{flag:'mxp'}],
 ['d6','신비','신수의 피','전설 진화 비용 -20%',150,'d5',{flag:'evo'}],
 ['d7','신비','천문 관측','은신 풍선이 1초마다 0.25초씩 드러난다',180,'d4',{flag:'peek'}],
 ['d8','신비','전설의 시대','전설 진화체 피해 +25%',260,'d6',{stat:(t,s)=>{if(t.evo)for(const a of s.atks){a.dmg=Math.round(a.dmg*1.25);a.air=Math.round(a.air*1.25)}}}],
].map(([id,br,n,d,cost,req,fx])=>({id,br,n,d,cost,req,...fx}));
const KN=Object.fromEntries(KNOW.map(k=>[k.id,k]));

// 플레이어 레벨 · 타워 숙련
const lvNeed=n=>150+90*n;               // n → n+1 에 필요한 경험치
const masteryNeed=k=>100*k*(k+1);       // 숙련 k 단계 누적치
const masteryOf=xp=>{let k=0;while(k<10&&xp>=masteryNeed(k+1))k++;return k};
const TIER_MASTERY=[0,0,0,1,3];         // 1~5단계 강화에 필요한 숙련
const EVO_MASTERY=5;
const roundXp=r=>6+r*.5;

const clears=(S,f=()=>1)=>Object.keys(S.clears).filter(k=>f(...k.split('|'))).length;
const ACH=[
 ['first','첫걸음','맵 하나를 클리어',10,S=>[clears(S),1]],
 ['m10','길잡이','서로 다른 맵 10곳 클리어',20,S=>[Object.keys(S.mapDone).length,10]],
 ['m30','방랑자','서로 다른 맵 30곳 클리어',50,S=>[Object.keys(S.mapDone).length,30]],
 ['m60','대동여지도','서로 다른 맵 60곳 클리어',100,S=>[Object.keys(S.mapDone).length,60]],
 ['m100','백 곳의 주인','맵 100곳 모두 클리어',500,S=>[Object.keys(S.mapDone).length,100]],
 ['hard5','굳센 마음','어려움 이상으로 5회 클리어',30,S=>[clears(S,(m,t,d)=>d==='hard'||d==='hell'),5]],
 ['hell1','지옥 구경','지옥 난이도 클리어',60,S=>[clears(S,(m,t,d)=>d==='hell'),1]],
 ['hell20','염라의 손님','지옥 난이도 20회 클리어',300,S=>[clears(S,(m,t,d)=>d==='hell'),20]],
 ['th8','팔도 유람','한 맵을 여덟 테마로 모두 클리어',60,S=>{const c={};for(const k in S.clears){const[m,t]=k.split('|');(c[m]??=new Set).add(t)}return[Math.max(0,...Object.values(c).map(x=>x.size)),8]}],
 ['th50','사계절 여행자','본래 모습이 아닌 테마로 50회 클리어',150,S=>[clears(S,(m,t)=>t!=='base'),50]],
 ['pop1k','팡!','풍선 1,000개 터뜨리기',10,S=>[S.st.pops,1e3]],
 ['pop100k','펑펑!','풍선 100,000개 터뜨리기',40,S=>[S.st.pops,1e5]],
 ['pop1m','펑펑펑펑!','풍선 1,000,000개 터뜨리기',150,S=>[S.st.pops,1e6]],
 ['whale','고래잡이','비행선 50대 격추',20,S=>[S.st.air,50]],
 ['whale1k','하늘의 지배자','비행선 2,000대 격추',120,S=>[S.st.air,2000]],
 ['dragon','용을 떨어뜨린 자','천공룡 격추',80,S=>[S.st.dragon||0,1]],
 ['boss1','보스 사냥꾼','보스 하나를 처치',40,S=>[S.st.boss||0,1]],
 ['boss10','왕을 사냥하는 자','보스 10회 처치',150,S=>[S.st.boss||0,10]],
 ['combo5','궁합 연구','조합 5개 발견',20,S=>[Object.keys(S.combos).length,5]],
 ['combo16','궁합 박사','조합 16개 발견',60,S=>[Object.keys(S.combos).length,16]],
 ['combo32','천생연분','조합 32개 발견',200,S=>[Object.keys(S.combos).length,32]],
 ['t5','끝을 본 자','5단계 강화 달성',30,S=>[S.st.t5||0,1]],
 ['t5a','장인','5단계 강화 50회',120,S=>[S.st.t5||0,50]],
 ['evo1','전설의 시작','전설 진화 성공',80,S=>[Object.keys(S.evos).length,1]],
 ['evo9','신수 수집가','전설 진화 9종',200,S=>[Object.keys(S.evos).length,9]],
 ['evo18','만신전','전설 진화 18종',600,S=>[Object.keys(S.evos).length,18]],
 ['deg80','극의','진화 등급 80 이상',150,S=>[S.st.deg||0,80]],
 ['mas5','수련생','타워 하나를 숙련 5단계로',30,S=>[Math.max(0,...Object.values(S.txp).map(masteryOf)),5]],
 ['mas10','달인','타워 하나를 숙련 10단계로',80,S=>[Math.max(0,...Object.values(S.txp).map(masteryOf)),10]],
 ['masall','팔방미인','타워 18종을 숙련 5단계로',300,S=>[Object.values(S.txp).filter(x=>masteryOf(x)>=5).length,18]],
 ['free100','끝없는 길','무한 모드 100라운드 도달',100,S=>[S.st.maxRound||0,100]],
 ['free130','영원','무한 모드 130라운드 도달',300,S=>[S.st.maxRound||0,130]],
 ['noleak','철벽','한 번도 새지 않고 보통 이상 클리어',40,S=>[S.st.perfect||0,1]],
 ['solo','외길 인생','한 종류의 타워만으로 클리어',60,S=>[S.st.solo||0,1]],
 ['daily7','개근상','오늘의 도전 7회 완료',80,S=>[Object.keys(S.daily||{}).length,7]],
 ['hidden','비경의 발견자','비경 맵 10곳 모두 클리어',400,S=>[Object.keys(S.mapDone).filter(i=>MAPS[i]?.tier===4).length,10]],
].map(([id,n,d,gem,f])=>({id,n,d,gem,f}));
