// ───────── 변신: 강화 길 108개의 고유기와 형태 ─────────
// 한 줄 = 속성 / 등 뒤 형태 / 고유기 종류 / 고유기 이름 / 1~5단계 상징물
const MORPH_SRC=`
squirrel|wood/spikes/roll/데굴데굴 도토리/acorn rock log mountain acorn|wind/tails/echo/다람쥐 분신/paw acorn star drum crown|leaf/vines/beam/솔방울 저격/leaf eye lens flower feather
rabbit|moon/rays/nova/달무리/moon moon star orb moon|star/rays/rain/떡비/mallet star hammer moon mallet|shadow/orbit/rift/달 끌어당기기/moon eye rock wave planet
mole|fire/flame/rain/불꽃비/bomb flame star rock meteor|metal/guns/mark/작살 표식/rocket harpoon harpoon fang rocket|fire/orbit/nova/폭죽 고리/flame spike bomb star rainbow
hedgehog|fire/flame/nova/불가시 고리/spike spike flame sun flame|wind/blades/wave/가시 돌풍/spike knife saw wave saw|leaf/spikes/rain/밤송이 소나기/leaf spike acorn spike mountain
penguin|ice/crystal/zone/얼음판/snow icicle crystal icicle mountain|ice/feather/wave/남극 돌풍/feather wave snow cloud snow|ice/guns/rain/고드름 낙하/snow shield cannon icicle mountain
spider|poison/tent/zone/독 웅덩이/drop web skull drop skull|web/web/arc/거미줄 도약/thread wheel web web wheel|web/tent/rift/실 당기기/thread web lock web crown
owl|metal/feather/mark/천벌 낙인/shell gem skull bolt eye|gold/feather/coin/보급 투하/lantern shell crate crate feather|metal/guns/beam/연발 사격/feather shell gun gun moon
turtle|water/guns/rain/함포 사격/boat cannon cannon shield plane|fire/flags/arc/불화살 연쇄/flame shell flag harpoon skull|gold/flags/coin/교역선 입항/eye lantern boat silk anchor
magpie|wind/feather/echo/그림자 편대/feather feather plane sword crown|fire/feather/rain/콩 폭격/bean eye bomb meteor mountain|star/rays/totem/오작교/feather heart star bridge heart
elephant|fire/cloud/zone/끓는 웅덩이/hose drop flame wave mountain|water/guns/wave/파도 밀치기/bubble drop cannon shield wave|water/orbit/beam/무지개 물살/hose wheel hose rainbow bridge
tiger|metal/blades/mark/무쇠 할퀴기/claw claw rock fang mountain|wind/feather/echo/바람 잔상/paw claw feather cloud feather|blood/spikes/arc/피 냄새 사냥/eye claw eye fang skull
fox|rune/tails/arc/구슬 넋/orb orb flame book crown|fire/feather/zone/여우불 바다/flame flame orb feather sun|shadow/tails/march/혼백 행렬/eye mask ghost ghost boat
imugi|bolt/horns/rain/벼락 심판/bolt orb cloud bolt orb|wind/cloud/rift/회오리 되감기/wave wave cloud wheel cloud|bolt/feather/rage/역린/spike heart bell cloud horn
goblin|gold/rays/coin/금 나와라 뚝딱/flame coin sun sun crown|metal/horns/wave/홍두깨 땅치기/club club club mask horn|shadow/bat/echo/어둠 분신/moon ghost mask cloud eye
raccoon|gold/orbit/totem/향기로운 탕약/bottle bottle fang drum bottle|poison/tent/mark/변신 저주/drop web bottle skull skull|poison/hoard/zone/물약 웅덩이/bottle bottle coin box atom
bear|gold/hoard/coin/꿀 한 단지/honey honey hive wheel hive|gold/hoard/coin/이자 엽전/box book house scale house|gold/flags/totem/장날 흥정/heart coin flag tent crown
jangseung|wood/flags/totem/풍물 한마당/drum drum talis bell mask|rune/talis/nova/벽사 눈빛/eye eye talis drum shield|wood/vines/life/마을 정자/leaf log house tower house
beaver|wood/spikes/zone/불붙은 덫/spike flame bomb log bolt|wood/guns/roll/통나무 굴림/fang fang saw saw dam|leaf/vines/rift/덩굴 덫/paw gem log web log
wizard|fire/flame/rain/메테오/wand flame orb meteor sun|ice/crystal/nova/얼음꽃/wand snow icicle clock snow|bolt/orbit/arc/연쇄 영창/book bolt eye wand book
drake|fire/flame/zone/용암 바닥/flame flame mountain crown meteor|ice/crystal/wave/서리 숨결/snow heart icicle crown mountain|gold/horns/rage/고룡의 포효/bone eye gem claw crown
vampire|blood/bat/mark/피의 낙인/fang fang cup heart crown|shadow/bat/arc/박쥐 도약/bat wave bat sword moon|blood/rays/life/붉은 만찬/cup fang cup talis mask
tesla|bolt/guns/zone/감전 바닥/thread chip bolt shield tower|bolt/orbit/arc/무선 송전/thread chip wheel radio tower|bolt/rays/nova/전자기 펄스/bolt star lock atom bolt
golem|metal/guns/wave/피스톤 충격/nail hammer hammer hammer mountain|fire/chimney/rage/적열 폭주/rock gear flame wheel atom|cloud/chimney/nova/증기 폭발/gear cloud bomb heart cloud
clock|gold/gear/arc/톱니 연쇄/gear wheel gear clock planet|star/gear/rift/되감는 시침/clock clock wheel lock book|gold/orbit/totem/빨리 감기/gear lantern clock drop clock
core|code/panel/mark/약점 학습/code shield atom book eye|code/orbit/echo/병렬 복제/chip chip server server atom|star/rays/beam/예측 사격/code eye lens radio planet
drone|metal/orbit/echo/군집 급습/drone gear hive house crown|fire/guns/beam/심판의 침/laser nail bomb eye laser|gold/feather/coin/꽃가루 배달/lens flower honey coin crown
glitch|code/panel/rift/되돌리기 명령/code chip mask plane crown|poison/tent/arc/전염 코드/virus virus lock bomb skull|code/blades/mark/권한 탈취/lock shield saw server lock
tank|metal/guns/beam/레일 관통/shell cannon shell harpoon laser|fire/chimney/rain/포격 지원/bomb gear shell cannon meteor|metal/spikes/nova/탄막/gun lens gun flag wheel
missile|fire/guns/rain/강철 비/missile star missile hive missile|metal/guns/mark/벙커 파쇄/rocket nail bomb rocket sword|poison/panel/zone/오염 지대/radio flame missile atom skull
radio|metal/panel/mark/표적 지정/lens bomb eye plane sword|fire/feather/rain/융단 폭격/plane clock plane bomb plane|fire/flame/zone/불바다/book flame flame mountain skull
mudang|rune/flags/totem/굿거리장단/drum bell knife flag crown|gold/fan/wave/방울 진동/bell fan bell knife flower|rune/talis/life/액막이/eye talis fan ghost sun
seal|bolt/talis/rain/천뢰부/drop talis bolt cloud talis|rune/talis/arc/부적 번짐/talis talis orb wheel orb|shadow/spikes/march/강시 돌격/eye talis ghost box crown
doll|blood/thread/arc/붉은 인연/thread thread heart thread wheel|metal/spikes/mark/축시의 못/nail nail skull candle nail|shadow/tent/zone/액운 웅덩이/eye cloud ghost mask skull
ufo|leaf/rays/rift/견인 광선/laser lens box saucer saucer|bolt/blades/beam/분해 광선/lens knife laser atom planet|gold/hoard/coin/은하 경매/box coin hammer flag planet
hole|shadow/orbit/rift/중력 끌림/rock orb wave star planet|shadow/tent/zone/작은 특이점/claw thread atom planet eye|fire/rays/nova/초신성/lens star atom sun sun
sat|gold/panel/beam/태양 광선/lens sun laser sun sun|code/orbit/echo/위성 편대/dish wheel dish star planet|star/panel/mark/궤도 표적/lens eye radio meteor eye
`;
const MOTIFS={fire:{n:'불',c:'#ff7a2e',c2:'#ffd24a'},ice:{n:'얼음',c:'#8fd8ff',c2:'#ffffff'},bolt:{n:'번개',c:'#ffe25a',c2:'#ffffff'},poison:{n:'독',c:'#8ed05a',c2:'#d8ff9a'},web:{n:'실',c:'#e8dcf4',c2:'#b89ad0'},wind:{n:'바람',c:'#bfeee0',c2:'#ffffff'},metal:{n:'강철',c:'#aab4c2',c2:'#ffffff'},star:{n:'별',c:'#ffe89a',c2:'#ffb0e0'},water:{n:'물',c:'#5cc0f2',c2:'#ffffff'},leaf:{n:'숲',c:'#6cc05a',c2:'#e0ff9a'},gold:{n:'황금',c:'#ffd24a',c2:'#fff3b0'},shadow:{n:'그림자',c:'#8a6ad8',c2:'#d0b0ff'},rune:{n:'주술',c:'#ff8a5a',c2:'#ffe06a'},blood:{n:'피',c:'#e0304a',c2:'#ff9aa8'},code:{n:'전자',c:'#4ae8c0',c2:'#c0fff0'},moon:{n:'달',c:'#a8c0ff',c2:'#ffffff'},wood:{n:'나무',c:'#c98a4a',c2:'#f0d090'},cloud:{n:'증기',c:'#f0f2f8',c2:'#c8d0e0'}};
// 속성별 추가 효과(고유기에 맞은 풍선)
const MFX={fire:T=>({burn:[1,1,2,5,14][T],t:3}),ice:T=>({freeze:.3+T*.15,slow:.7,st:2}),bolt:T=>({stun:.15+T*.12}),poison:T=>({burn:[1,1,2,5,14][T],t:4,soak:1}),web:T=>({slow:.72-T*.07,st:3}),wind:T=>({knock:12+T*8}),metal:()=>null,star:T=>T>1?{vul:T>3?2:1,vt:3}:null,water:T=>({slow:.8,st:2,knock:8+T*4}),leaf:T=>({slow:.8-T*.05,st:2}),gold:()=>null,shadow:T=>({slow:.75-T*.05,st:2}),rune:T=>T>1?{vul:T>3?2:1,vt:3}:{slow:.8,st:2},blood:T=>({burn:[1,2,3,7,18][T],t:3}),code:T=>({stun:.12+T*.1}),moon:T=>({slow:.75-T*.05,st:2}),wood:T=>({knock:8+T*5}),cloud:T=>({slow:.75-T*.05,st:2})};
const MFXT={fire:'불태운다',ice:'얼린다',bolt:'감전시킨다',poison:'중독시킨다',web:'휘감는다',wind:'밀어낸다',metal:'비행선에 3배 아프다',star:'약점을 드러낸다',water:'적시고 밀어낸다',leaf:'발을 묶는다',gold:'청자에 2배 아프다',shadow:'느리게 한다',rune:'약점을 드러낸다',blood:'피 흘리게 한다',code:'마비시킨다',moon:'느리게 한다',wood:'튕겨 낸다',cloud:'느리게 한다'};
const SD=[1,2,5,16,60], SPC=[4,6,10,18,40], SCD=[7,6.2,5.4,4.6,3.8], ROMAN=['I','II','III','IV','V'];
const pickT=(T,...v)=>v[T];
// 고유기 종류: d 설명(T 0~4), f 발동
const SIG={
 // 던진 물건: 타워에서 곧게 굴러 나가고, 무게만큼 천천히 느려진다. 풍선이 가장 많이 늘어선 쪽을 고른다
 roll:{d:(T,m,id)=>`${pickT(T,'작은','단단한','커다란','거대한','산만 한')} ${id==='beaver'?'통나무':'도토리'}${pickT(T,id==='beaver'?'을':'를',id==='beaver'?'을':'를',' 둘을',' 둘을',' 셋을')} 곧게 굴려 줄줄이 들이받는다`,f(g,t,s,T,o){const e=g.pick(t,s,s.range+20);if(!e)return 0;const r=14+T*4,len=Math.min(620,s.range*1.5+90),L=g.sigSee(t,s,len),C=[e,...g.sigSee(t,s,s.range+20).filter((_,i,A)=>i%Math.ceil(A.length/12)===0)];let ba=0,bn=-1;
  for(const q of C){const D=Math.hypot(q.x-t.x,q.y-t.y),[x,y]=g.predict(q,D/330),a=Math.atan2(y-t.y,x-t.x),c=Math.cos(a),n=Math.sin(a);let k=q===e?1.5:0;for(const z of L){const dx=z.x-t.x,dy=z.y-t.y;if(dx*c+dy*n>0&&Math.abs(dx*n-dy*c)<r+z.r)k++}if(k>bn){bn=k;ba=a}}
  t.ang=ba;t.shot=.16;const N=pickT(T,1,1,2,2,3),dm=Math.round(SD[T]*2*(t.evo?2.5:1));for(let i=0;i<N;i++){const a=ba+(i-(N-1)/2)*.2,c=Math.cos(a),n=Math.sin(a);g.pushProj({x:t.x+c*12,y:t.y+n*12,vx:c*400,vy:n*400,l:len/300,pc:pickT(T,9,14,22,32,60),a:{fx:o.fx,air:0,cer:0,pc:1},t,dmg:dm,dt:'N',v:'acorn',r,roll:t.type==='beaver'?'log':'acorn',c:o.c})}return 1}},
 // 걷는 무리: 혼백과 강시는 제 발로 길을 거슬러 간다
 march:{d:(T,m,id)=>`${id==='seal'?'강시':'혼백'} ${pickT(T,1,1,2,2,3)}기가 길을 거슬러 행진한다`,f(g,t,s,T,o){const e=g.pick(t,s,s.range+60);if(!e)return 0;for(let i=0;i<pickT(T,1,1,2,2,3);i++){const n=g.walk.length;g.addWalker(t,{hp:[6,14,50,190,950][T],dmg:SD[T],v:t.type==='seal'?'jiang':'soul',sp:95,fx:o.fx},e.p,Math.min(g.geo.paths[e.p].len-5,e.d+70+i*44));const w=g.walk[n];if(w)w.r=14+T*4}return 1}},
 rain:{d:T=>`하늘에서 ${pickT(T,2,3,4,6,10)}발이 떨어진다`,f(g,t,s,T,o){const L=g.sigSee(t,s,s.range+40);if(!L.length)return 0;for(let i=0;i<pickT(T,2,3,4,6,10);i++){const e=L[(g.rng()*L.length)|0],x=e.x+(g.rng()-.5)*20,y=e.y+(g.rng()-.5)*20;g.later(.4+i*.07,()=>g.area(t,s,x,y,34+T*7,T,o,.6));g.emit('sig',x,y,{p:'rain',o,T,dl:i*.07})}return 1}},
 nova:{d:T=>`주위로 ${pickT(T,'작은 고리','고리','두 겹 고리','거대한 고리','세 겹 고리')}가 터져 나간다`,f(g,t,s,T,o){const R=s.range<5000?s.range:260;if(!g.sigSee(t,s,R).length)return 0;for(let i=0;i<pickT(T,1,1,2,2,3);i++)g.later(i*.22,()=>{g.area(t,s,t.x,t.y,R,T,o,.7,1.6);g.emit('sig',t.x,t.y,{p:'nova',o,T,r:R})});return 1}},
 zone:{d:T=>`길에 ${pickT(T,2.5,3,3.5,4.5,6)}초 동안 남는 자리를 깐다`,f(g,t,s,T,o){const e=g.pick(t,s,s.range+20);if(!e)return 0;(g.zones??=[]).push({x:e.x,y:e.y,r:30+T*9,t:pickT(T,2.5,3,3.5,4.5,6),tk:0,T,o,s:t});if(g.zones.length>30)g.zones.shift();return 1}},
 arc:{d:T=>`풍선 ${pickT(T,3,4,6,9,14)}개로 옮겨 다닌다`,f(g,t,s,T,o){let e=g.pick(t,s,s.range+20);if(!e)return 0;const h=new Set(),P=[];for(let i=0;i<pickT(T,3,4,6,9,14)&&e;i++){h.add(e);P.push(e.x,e.y);const x=e.x,y=e.y;g.sigHit(t,s,e,T,o,1.3);let b=130*130,n=null;for(const q of g.query(x,y,130,[]))if(!h.has(q)&&!q.dead&&g.sees(s,q)){const d=(q.x-x)**2+(q.y-y)**2;if(d<b){b=d;n=q}}e=n}g.emit('sig',t.x,t.y,{p:'arc',o,T,P});return 1}},
 echo:{d:T=>`잔상 ${pickT(T,1,1,2,3,5)}이 가장 센 적에게 달려든다`,f(g,t,s,T,o){const L=g.sigSee(t,s,s.range+70).sort((a,b)=>rankOf(b)-rankOf(a));if(!L.length)return 0;for(let i=0;i<pickT(T,1,1,2,3,5);i++){const e=L[i%L.length];g.later(.16+i*.12,()=>{if(!e.dead)g.sigHit(t,s,e,T,o,4)});g.emit('sig',t.x,t.y,{p:'echo',o,T,x2:e.x,y2:e.y,ty:t.type,up:[...t.up],dl:i*.12})}return 1}},
 mark:{d:T=>`풍선 ${pickT(T,1,2,3,4,6)}개에 낙인을 찍고 터뜨린다`,f(g,t,s,T,o){const L=g.sigSee(t,s,s.range+20).sort((a,b)=>rankOf(b)-rankOf(a)).slice(0,pickT(T,1,2,3,4,6));if(!L.length)return 0;for(const e of L){e.mkT=g.time+.8;e.mk=o;g.later(.8,()=>{const x=e.x,y=e.y;if(!e.dead)g.sigHit(t,s,e,T,o,3);g.area(t,s,x,y,30+T*6,T,o,.6);g.emit('sig',x,y,{p:'burst',o,T,r:30+T*6})})}return 1}},
 wave:{d:T=>`${pickT(T,'잔물결로','물결로','큰 물결로','해일처럼','땅을 뒤집어')} 풍선을 뒤로 민다`,f(g,t,s,T,o){const L=g.sigSee(t,s,s.range);if(!L.length)return 0;let n=SPC[T]*2;for(const e of L){if(n--<=0)break;if(!e.air&&e.kb<30)e.kb+=(22+T*13)*(e.k==='ceramic'?.45:1);g.sigHit(t,s,e,T,o,.8)}g.emit('sig',t.x,t.y,{p:'wave',o,T,r:s.range});return 1}},
 coin:{cd:1.7,d:(T,m,id)=>`전투 중 엽전 ${COINV(id)[T]}냥을 떨어뜨린다`,f(g,t,s,T,o){const v=COINV(t.type)[T];g.cash+=v;g.earned+=v;t.made=(t.made||0)+v;g.emit('coin',t.x,t.y,{v});return 1}},
 rage:{cd:1.5,d:T=>`4초 동안 폭주해 공격 속도 +${pickT(T,15,20,28,38,55)}%`,f(g,t,s,T,o){if(!g.sigSee(t,s,s.range).length)return 0;t.rgT=4;t.rgK=1+pickT(T,.15,.2,.28,.38,.55);g.emit('sig',t.x,t.y,{p:'rage',o,T});return 1}},
 totem:{cd:1.6,d:T=>`이웃 타워를 3초 동안 북돋운다 (속도 +${pickT(T,10,14,18,25,35)}%)`,f(g,t,s,T,o){const R=Math.min(260,Math.max(s.range,110)),k=1+pickT(T,.1,.14,.18,.25,.35);let n=0;for(const q of g.towers)if(q!==t&&Math.hypot(q.x-t.x,q.y-t.y)<=R){n++;if(q.hT>0)q.hm=Math.max(q.hm,k);else{q.hm=k;q.hT=0}q.hT=Math.max(q.hT,3)}if(!n)return 0;g.emit('sig',t.x,t.y,{p:'totem',o,T,r:R});return 1}},
 rift:{d:T=>`앞선 풍선 ${pickT(T,1,2,3,5,9)}개를 뒤로 끌어낸다`,f(g,t,s,T,o){const P=g.geo.paths,L=g.sigSee(t,s,s.range).filter(e=>!e.b.boss&&!e.b.tough&&(e.rfN||0)<3).sort((a,b)=>(b.d-P[b.p].len)-(a.d-P[a.p].len)).slice(0,pickT(T,1,2,3,5,9));if(!L.length)return 0;for(const e of L){const x=e.x,y=e.y;e.rfN=(e.rfN||0)+1;e.d=Math.max(0,e.d-(e.air?.4:1)*(55+T*22));g.place(e);g.emit('sig',x,y,{p:'rift',o,T,x2:e.x,y2:e.y});g.sigHit(t,s,e,T,o,.8)}return 1}},
 beam:{d:T=>`한 줄을 꿰뚫는 ${pickT(T,'가는','곧은','굵은','눈부신','하늘을 가르는')} 일격`,f(g,t,s,T,o){const e=g.pick(t,s,s.range+20);if(!e)return 0;const a=Math.atan2(e.y-t.y,e.x-t.x),L=Math.min(620,s.range*1.7+60),c=Math.cos(a),n=Math.sin(a),W=9+T*4;let pc=SPC[T]*2;for(const q of [...g.en]){if(pc<=0)break;if(q.dead||q.hid||!g.sees(s,q))continue;const dx=q.x-t.x,dy=q.y-t.y,u=dx*c+dy*n;if(u<0||u>L||Math.abs(dx*n-dy*c)>W+q.r*.8)continue;pc--;g.sigHit(t,s,q,T,o,1.6)}g.emit('sig',t.x,t.y,{p:'beam',o,T,x2:t.x+c*L,y2:t.y+n*L,w:W});return 1}},
 life:{cd:3.2,d:T=>`잃은 목숨을 ${pickT(T,1,1,2,3,6)}씩 되찾는다`,f(g,t,s,T,o){if(g.lives>=g.maxLives)return 0;const v=Math.min(pickT(T,1,1,2,3,6),g.maxLives-g.lives);g.lives+=v;g.emit('heal',t.x,t.y,{v});g.emit('sig',t.x,t.y,{p:'totem',o,T,r:70});return 1}},
};
const COINV=id=>id==='bear'?[4,8,20,60,200]:[3,5,11,30,90];
const MORPH={};
for(const line of MORPH_SRC.trim().split('\n')){const[id,...P]=line.split('|');const d=TW[id];MORPH[id]=P.map((q,p)=>{const[m,back,k,n,ps]=q.split('/');const M=MOTIFS[m];return{id,i:p,m,back,k,n,p:ps.split(' '),c:M.c,c2:M.c2}})}
const FORMS=['싹틈','변이','변신','각성','극의'];
const sigText=(id,p,T)=>{const M=MORPH[id][p];const h=SIG[M.k];const fx=!['coin','rage','totem','life'].includes(M.k)?' · '+MFXT[M.m]:'';return h.d(T,M.m,id)+fx};
Object.assign(Game.prototype,{
 later(dt,f){(this.sq??=[]).push({t:this.time+dt,f})},
 sigSee(t,s,R){return this.query(t.x,t.y,R,[]).filter(e=>!e.dead&&!e.hid&&this.sees(s,e))},
 sigHit(t,s,e,T,o,mul){let d=SD[T]*mul;if(o.m==='metal'&&e.air)d*=3;if(o.m==='gold'&&e.k==='ceramic')d*=2;if(t.evo)d*=2.5;const fx=o.fxs[T];if(fx)this.applyFx(e,fx,t);if(!e.dead)this.hit(e,Math.max(1,Math.round(d)),'N',t,null)},
 area(t,s,x,y,r,T,o,mul,pk=1){let n=Math.round(SPC[T]*pk);for(const e of this.sigSee({x,y},s,r)){if(n--<=0)break;this.sigHit(t,s,e,T,o,mul)}},
 runSig(t,s,dt){if(t.hero||this.state!=='wave')return 1;const cd=t.sg??=[2,2.6,3.2];
  for(let p=0;p<3;p++){const T=t.up[p]-1;if(T<0)continue;const o=MORPH[t.type][p];o.fxs??=[0,1,2,3,4].map(MFX[o.m]);const h=SIG[o.k];cd[p]-=dt;if(cd[p]<=0){const u=T,X=t.x,Y=t.y,far=t.aim&&o.k!=='totem'&&(t.type==='radio'||t.type==='magpie');let S=s;if(far){t.x=t.aim.x;t.y=t.aim.y;if(s.atks[0]&&s.atks[0].sr>s.range)S={...s,range:s.atks[0].sr}}const ok=h.f(this,t,S,u,{...o,fx:o.fxs[u]});t.x=X;t.y=Y;cd[p]=ok?SCD[u]*(h.cd||1):.35}}
  if(t.rgT>0){t.rgT-=dt;return t.rgK}return 1},
 runZones(dt){if(this.sq&&this.sq.length){const Q=this.sq;this.sq=[];for(const q of Q)if(q.t<=this.time)q.f();else this.sq.push(q)}
  const Z=this.zones;if(!Z||!Z.length)return;if(this.state!=='wave'){this.zones=[];return}for(const z of Z){z.t-=dt;z.tk-=dt;if(z.tk<=0){z.tk=.6;if(z.s.s)this.area(z.s,z.s.s,z.x,z.y,z.r,z.T,z.o,.45)}}this.zones=Z.filter(z=>z.t>0&&this.towers.includes(z.s))},
});
