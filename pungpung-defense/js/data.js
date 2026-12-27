// ───────── 풍선 · 라운드 · 난이도 · 테마 ─────────
// 피해 속성: S 날카로움, B 폭발, C 냉기, M 마법, F 화염, L 번개, N 순수(모두 통함)
const DT_NAME = {S:'날카로움',B:'폭발',C:'냉기',M:'마법',F:'화염',L:'번개',N:'순수'};

// sp: 빨강 대비 속도, ch: 터지면 나오는 것, im: 면역 속성, r: 반지름
const BL = {
  red:   {n:'빨강 풍선', hp:1, sp:1,   ch:[], im:'', r:13, c:'#e8413c', d:'가장 약한 풍선. 하지만 떼로 몰려오면 무섭다.'},
  blue:  {n:'파랑 풍선', hp:1, sp:1.35,ch:['red'], im:'', r:14, c:'#2f86dc', d:'터지면 빨강이 나온다.'},
  green: {n:'초록 풍선', hp:1, sp:1.7, ch:['blue'], im:'', r:15, c:'#45ab3c', d:'터지면 파랑이 나온다.'},
  yellow:{n:'노랑 풍선', hp:1, sp:2.8, ch:['green'], im:'', r:16, c:'#f7c62f', d:'갑자기 빨라진다. 초반의 첫 고비.'},
  pink:  {n:'분홍 풍선', hp:1, sp:3.1, ch:['yellow'], im:'', r:16, c:'#f27aa8', d:'일반 풍선 중 가장 빠르다.'},
  black: {n:'먹풍선',   hp:1, sp:1.7, ch:['pink','pink'], im:'B', r:12, c:'#33313a', d:'폭발 면역. 두더지만 믿으면 뚫린다.'},
  white: {n:'눈풍선',   hp:1, sp:1.9, ch:['pink','pink'], im:'C', r:12, c:'#f4f6f7', d:'냉기 면역. 얼지 않는다.'},
  purple:{n:'보라 풍선', hp:1, sp:2.6, ch:['pink','pink'], im:'MFL', r:14, c:'#8c4bc4', d:'마법·화염·번개 면역.'},
  lead:  {n:'무쇠 풍선', hp:1, sp:1,   ch:['black','black'], im:'S', r:15, c:'#7b848c', d:'날카로운 공격이 튕겨 나간다. 폭발이나 마법이 필요하다.'},
  zebra: {n:'줄무늬 풍선',hp:1,sp:1.8, ch:['black','white'], im:'BC', r:16, c:'#ddd', d:'폭발과 냉기 모두 면역.'},
  rainbow:{n:'색동 풍선',hp:1, sp:2.1, ch:['zebra','zebra'], im:'', r:17, c:'#fa5', d:'색동저고리를 입은 풍선. 속에 줄무늬 둘을 품었다.'},
  ceramic:{n:'청자 풍선',hp:10,sp:2.3, ch:['rainbow','rainbow'], im:'', r:18, c:'#7fb8a4', d:'고려청자처럼 단단한 껍질. 금이 가기 시작하면 곧 깨진다.'},
  whale: {n:'풍선고래', hp:200, sp:1,  ch:['ceramic','ceramic','ceramic','ceramic'], im:'', r:38, air:1, c:'#3f8fd0', d:'첫 비행선. 청자 풍선 넷을 싣고 있다.'},
  shark: {n:'풍선상어', hp:700, sp:.42,ch:['whale','whale','whale','whale'], im:'', r:48, air:1, c:'#c9443a', d:'고래 넷을 삼킨 채 느릿느릿 다가온다.'},
  ghost: {n:'유령해파리',hp:350,sp:2.5,ch:['ceramic','ceramic','ceramic','ceramic'], im:'SB', r:32, air:1, camo:1, c:'#5a4b86', d:'은신, 초고속, 날카로움·폭발 면역. 모두가 두려워하는 비행선.'},
  fort:  {n:'거북요새', hp:3500, sp:.26,ch:['shark','shark','shark','shark'], im:'', r:58, air:1, c:'#4f7d3d', d:'움직이는 성채. 상어 넷이 숨어 있다.'},
  dragon:{n:'천공룡',   hp:16000,sp:.24,ch:['fort','fort','ghost','ghost','ghost'], im:'', r:66, air:1, c:'#7a2f63', d:'하늘을 가리는 최종 비행선. 감속과 기절이 통하지 않는다.', tough:1},
  // 보스
  king:  {n:'풍선대왕', hp:1, sp:.24, ch:[], im:'', r:64, air:1, boss:1, tough:1, c:'#d2402f', d:'체력이 줄 때마다 부하 풍선을 토해 낸다.'},
  storm: {n:'먹구름 용왕', hp:1, sp:.24, ch:[], im:'L', r:64, air:1, boss:1, tough:1, c:'#48597a', d:'번개를 떨어뜨려 가장 비싼 타워들을 기절시킨다.'},
  witch: {n:'서리 마녀', hp:1, sp:.24, ch:[], im:'C', r:62, air:1, boss:1, tough:1, c:'#7cc4dd', d:'주변 타워를 얼려 공격을 늦춘다.'},
  thief: {n:'까마귀 도둑왕', hp:1, sp:.27, ch:[], im:'', r:60, air:1, boss:1, tough:1, c:'#2e2b3d', d:'엽전을 훔치고 순간적으로 달아난다.'},
  shade: {n:'그림자 임금', hp:1, sp:.25, ch:[], im:'M', r:64, air:1, boss:1, tough:1, c:'#3d2458', d:'은신과 실체화를 반복한다. 탐지 타워가 꼭 필요하다.'},
};
for (const k in BL) { BL[k].id = k; }
// 각 풍선 속에 든 층수(터뜨릴 때 받는 엽전 계산용)와 총체력
const layerMemo = {};
function layers(k){ return layerMemo[k] ??= 1 + BL[k].ch.reduce((a,c)=>a+layers(c),0); }
const rbeMemo = {};
function rbe(k){ return rbeMemo[k] ??= BL[k].hp + BL[k].ch.reduce((a,c)=>a+rbe(c),0); }

// 라운드 표기: 종류 + 속성(' 은신, + 재생, * 강화) + 수/걸리는초>시작초
const CODE = {r:'red',b:'blue',g:'green',y:'yellow',p:'pink',k:'black',w:'white',v:'purple',l:'lead',z:'zebra',n:'rainbow',c:'ceramic',W:'whale',S:'shark',G:'ghost',F:'fort',D:'dragon'};
const ROUND_SRC = `r18/16
r28/17
r14/9 b7/8>7
r20/10 b14/12>4
b24/14 r8/4>10
g8/8 b14/10>5
g18/14 r20/10>3
b20/8 g16/12>6
y6/6 g16/10>4
y14/10 b30/10>2
g'8/6 y14/10>5
y22/12 k3/4>8
p10/8 g30/12>3
k8/8 w6/6>6 y12/6>2
p18/9 y+12/8>5
b80/12 p10/6>8
l4/6 p18/10>3
k12/8 w12/8>4 g'14/6
v8/8 p26/10>4
y60/12 l6/6>6
z8/8 p+16/8>3
g90/11 k14/8>4
l'4/4 z10/8>3 w14/8
p60/11 v10/6>5
n8/8 z8/6>4
l14/8 y'30/8 p40/9>4
n14/10 k30/10>2
z30/12 v20/8>5
n'8/6 l*10/6>3 p60/10>4
W1/1 n12/8>2
n24/11 z20/8>5
c6/8 p80/10>3
v40/10 n+14/7>4
l'20/8 z36/10>4 c4/3>9
W2/6 n20/9>2
c14/10 k60/8>3
n40/9 v30/7>6
W3/9 c8/6>4
z'40/9 l*24/7>4 n+24/8>6
W5/12 c10/6>8
c26/11 v50/7>4
n90/13 l+30/8
W6/9 c'10/5>5
y+160/9 c24/8>5
S1/1 W4/8>3
c40/10 W4/6>6
G1/1 n60/8>2
W10/12 v70/10
S2/8 c*16/7>5
W*5/8 S1/1>8 l*40/8
G3/8 c30/8>4
S4/14 n+60/10
c*36/9 W8/8>6
W*12/12 z90/8
S5/12 G2/4>8
c'60/10 W14/12>4
S*4/10 W10/8>5
G7/10 c+50/9
S8/14 W*10/9>5
F1/1 S3/9>5
W30/12 v100/8
G10/10 S5/10>4
c*90/12 S6/12>4
F2/8 G4/5>6
S14/15 W20/10
W*36/12 c'60/8
F2/6 S*8/12>4
G16/11 c*60/10
F4/14 W*20/10
S*18/14 G8/7>6
F*3/9 S14/12>4
G*14/10 W*40/12
F5/14 S*12/12
c*160/12 F4/10>4
F*5/12 G14/8>5
S*34/14 W*30/10
F9/14 G*12/8>6
G*30/12 F4/9
F*9/13 S*24/12
D1/1 F3/9>6`;
function parseRound(line){
  return line.trim().split(' ').map(tok=>{
    const m = tok.match(/^([a-zA-Z])(['+*]*)(\d+)(?:\/([\d.]+))?(?:>([\d.]+))?$/);
    if(!m) throw Error('round? '+tok);
    return {k:CODE[m[1]], camo:m[2].includes("'"), re:m[2].includes('+'), fo:m[2].includes('*'), n:+m[3], dur:+(m[4]||1), at:+(m[5]||0)};
  });
}
const ROUNDS = ROUND_SRC.split('\n').map(parseRound);
// 80라운드 이후(무한 모드)는 예산으로 자동 생성
function getRound(r, rng){
  if(r<=ROUNDS.length) return ROUNDS[r-1].map(g=>({...g}));
  const over=r-80, out=[]; let budget=26000*Math.pow(1.09,over);
  const pool=['ghost','fort','shark','dragon'];
  for(let i=0;i<4&&budget>800;i++){
    const k=i===0&&r%5===0?'dragon':pool[(rng()*pool.length)|0];
    const n=Math.max(1,Math.min(45,Math.floor(budget*.5/rbe(k))));
    out.push({k,camo:false,re:false,fo:rng()<.35+over*.02,n,dur:Math.min(14,2+n*.7),at:i*3});
    budget-=n*rbe(k);
  }
  return out;
}
// 라운드별로 풀리는 엽전 총량
const roundCash = r => Math.round(r<=80 ? 125+15*r+.26*r*r : (125+1200+1664)*Math.pow(.97,r-80));

const DIFFS = {
  easy:  {n:'쉬움',   rounds:30, lives:100, cost:.95,cash:650, hp:2.4, cnt:3.3, sp:1.2, inc:0.62, gap:4,  xp:1,   gem:10, c:'#3f9d5a'},
  normal:{n:'보통',   rounds:45, lives:80,  cost:1.03,cash:650,hp:2.7, cnt:3.2, sp:1.2, inc:0.66, gap:4.5,  xp:1.5, gem:20, c:'#2f7fc0'},
  hard:  {n:'어려움', rounds:60, lives:50,  cost:1.1, cash:650,hp:2.7, cnt:3, sp:1.2, inc:0.7, gap:4,  xp:2.2, gem:35, c:'#c9702a'},
  hell:  {n:'지옥',   rounds:80, lives:1,   cost:1.15,cash:650,hp:2.5, cnt:2.6, sp:1.12, inc:0.72, gap:4,  xp:3.5, gem:70, c:'#b32a35'},
};
const DIFF_IDS = Object.keys(DIFFS);

// 테마: 겉모습과 규칙이 함께 바뀐다
const THEMES = {
  base:  {n:'본래 모습', c:'#4c9a4a', rule:'맵 고유의 풍경. 특별한 규칙이 없습니다.', good:'첫 도전에 추천'},
  night: {n:'달밤',     c:'#3a4a8c', rule:'8라운드부터 풍선 넷 중 하나가 은신합니다. 올빼미·구미호·달토끼 공격 속도 +20%.', good:'은신 탐지 필수'},
  winter:{n:'눈보라',   c:'#7fb9d6', rule:'풍선이 10% 느려지지만 모든 타워의 사거리가 8% 줄어듭니다. 펭귄의 빙결 시간 +50%.', good:'펭귄, 촘촘한 배치'},
  rain:  {n:'장마',     c:'#4b7f8f', rule:'재생 풍선이 쏟아집니다. 이무기 피해 +1, 코끼리 피해 +1, 폭발 범위 -15%.', good:'한 번에 깊게 터뜨리기'},
  volcano:{n:'화산',    c:'#c0452b', rule:'풍선 속도 +12%, 청자와 비행선이 자주 강화됩니다. 폭발·화염 피해 +1.', good:'두더지, 화염 조합'},
  fest:  {n:'풍등 축제', c:'#e0892f', rule:'풍선 수 +50%, 라운드 보상 엽전 +60%. 정신없이 터집니다.', good:'관통력과 광역'},
  neon:  {n:'네온 도시', c:'#c03a9d', rule:'비행선 체력 +35%, 일반 풍선 수 -20%. 비행선이 두 라운드 일찍 옵니다.', good:'단일 화력, 호랑이'},
  candy: {n:'거꾸로 과자나라', c:'#ee7fa6', rule:'풍선이 출구에서 입구로 거꾸로 옵니다. 되팔기 100% 환급.', good:'익숙한 맵의 반전'},
};
const THEME_IDS = Object.keys(THEMES);

// 맵 등급이 높을수록 풍선이 많고 빠르고 비행선이 단단하다 (수입은 같다)
const TIER_MOD=[{cnt:1.2,sp:1.02,hp:1.1},{cnt:1.05,sp:1,hp:1.05},{cnt:.8,sp:.97,hp:.92},{cnt:.75,sp:.97,hp:.9},{cnt:.8,sp:.96,hp:.9}];
function applyTheme(groups, r, theme, rng){
  const out=[];
  for(const g of groups){
    const simple=!BL[g.k].air;
    if(theme==='fest'&&simple) g.n=Math.ceil(g.n*1.5);
    if(theme==='neon'&&simple) g.n=Math.max(1,Math.round(g.n*.8));
    if(theme==='night'&&r>=8&&simple&&!g.camo&&g.n>3){ const q=Math.round(g.n*.25); g.n-=q; out.push({...g,n:q,camo:true}); }
    if(theme==='rain'&&r>=6&&simple&&g.k!=='red') g.re=g.re||rng()<.55;
    if(theme==='volcano'&&r>=28&&(g.k==='ceramic'||g.k==='lead'||!simple)) g.fo=g.fo||rng()<.45;
    out.push(g);
  }
  if(theme==='neon'&&(r===28||r===33)) out.push({k:'whale',camo:false,re:false,fo:false,n:1,dur:1,at:6});
  return out;
}
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
