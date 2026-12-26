// ───────── 맵 풍경 ─────────
// g: 땅 두 색, p: 길 [바탕, 테두리, 무늬], w: 물, deco: 장식, air: 떠다니는 것, rock: 바위 색
const BIOME={
 meadow:{g:['#a8d06a','#8fc058'],p:['#e3c48c','#a9804a','#cfa968'],w:'#58b7dd',deco:['tree','bush','flower','flower','grass','grass','hanok'],air:'petal',rock:'#9a9a92'},
 forest:{g:['#6fae5c','#5a9a4e'],p:['#c9a878','#7c5a38','#b08f5f'],w:'#4aa3b5',deco:['pine','tree','pine','mush','bamboo','grass','bush'],air:'leaf',rock:'#7f8a78'},
 blossom:{g:['#b9d98a','#a4cc78'],p:['#ead3b0','#b48a68','#d9b98f'],w:'#74c4e0',deco:['sakura','sakura','flower','grass','lantern','bush'],air:'petal',rock:'#a59a9c'},
 autumn:{g:['#d6b45c','#c69d48'],p:['#e8cc9c','#94643a','#cfa86c'],w:'#5aa6c4',deco:['maple','maple','ginkgo','bush2','grass','jar'],air:'maple',rock:'#94887a'},
 snow:{g:['#e8f1f6','#d2e3ec'],p:['#b9cbd8','#7f9aac','#a3b9c8'],w:'#7cc6e4',deco:['spine','spine','snowman','ice','spine'],air:'snow',rock:'#a8b6c0'},
 desert:{g:['#edd08a','#e2be70'],p:['#f7e6b8','#b98a4a','#e6cd92'],w:'#4bb9c4',deco:['cactus','cactus','bone','grass2','jar'],air:'sand',rock:'#c49260'},
 beach:{g:['#f2dfa8','#ead08e'],p:['#d9b27c','#94683e','#c49a62'],w:'#45b4d6',deco:['palm','palm','shell','umbrella','grass2'],air:'bird',rock:'#a3a49c'},
 volcano:{g:['#74504a','#4d3040'],p:['#b08a72','#33231f','#8d6a58'],w:'#f0692a',deco:['dead','ember','dead','spike','ember'],air:'ember',rock:'#3f3233',lava:1},
 moon:{g:['#4c4f86','#3e4175'],p:['#a7a3cf','#2b2b56','#8d89b8'],w:'#5f8fe0',deco:['crystal','moontree','crater','lantern','moontree'],air:'fire',rock:'#6d6c9c',dark:1},
 palace:{g:['#b8c88c','#a6ba7a'],p:['#cfc9bc','#75706a','#b4aea2'],w:'#4fa6bd',deco:['hanok','lantern','jar','pine','pagoda','bush'],air:'petal',rock:'#8d8a86'},
 candy:{g:['#fbd3e0','#f6bfd2'],p:['#fff3dc','#d9718f','#f8dcae'],w:'#8a5638',deco:['lolli','cane','cupcake','lolli','gum'],air:'confetti',rock:'#c98f6a'},
 neon:{g:['#2b2650','#231f44'],p:['#3a3566','#ff5cc0','#4b4582'],w:'#2ec4d9',deco:['tower','tower','sign','tower','lamp'],air:'fire',rock:'#453d78',dark:1},
 sky:{g:['#a9dcf2','#8fcdea'],p:['#fbfdff','#86a9d0','#dcebf6'],w:'#4f9fdc',deco:['cloud','cloud','floatisle','cloud','star'],air:'bird',rock:'#c7d6e6'},
};
const THEME_BIOME={winter:'snow',volcano:'volcano',neon:'neon',candy:'candy'};
const biomeOf=(m,theme)=>THEME_BIOME[theme]||m.biome;
const SPOTC={rate:'#4aa3ff',range:'#6bd08a',dmg:'#ff6a5a',gold:'#ffc93a'};

function deco(c,k,s,rng){const q=P(c);c.save();c.scale(s,s);
  const sh=(w)=>{if(DECO_NOSH)return;c.beginPath();c.ellipse(3,1,w,w*.34,0,0,T2);c.fillStyle='rgba(30,25,45,.2)';c.fill()};
  const round=(a,b,tr='#8a5f3a')=>{sh(20);q.p('M-4,0 L-3,-18 H3 L4,0Z',tr,1,2);q.e(0,-32,19,18,a,0,1);q.e(-5,-37,10,8,b,-.4,0);q.e(7,-27,5,3,b,0,0)};
  switch(k){
    case'tree':round('#4f9a4a','#74b95e');break;case'sakura':round('#f49fc0','#ffd0df','#7a5148');break;case'maple':round('#d9532e','#f08a45','#6a4530');break;case'ginkgo':round('#edb52f','#ffdb6a','#6a4530');break;case'moontree':round('#7f7fd6','#b2b4f4','#3a3560');break;
    case'bush':sh(15);q.e(-7,-6,10,8,'#5da552');q.e(7,-6,10,8,'#5da552');q.e(0,-11,11,10,'#70b860');break;
    case'bush2':sh(15);q.e(-7,-6,10,8,'#c9772f');q.e(7,-6,10,8,'#c9772f');q.e(0,-11,11,10,'#e09540');break;
    case'pine':case'spine':sh(16);q.p('M-3,0 V-10 H3 V0Z','#7a5236',1,2);for(let i=0;i<3;i++)q.p(`M${-17+i*4},${-8-i*12} L0,${-30-i*12} L${17-i*4},${-8-i*12}Z`,k==='pine'?'#3f7f52':'#5a8f86',1,2);if(k==='spine')for(let i=0;i<3;i++)q.p(`M${-8+i*2},${-20-i*12} L0,${-30-i*12} L${8-i*2},${-20-i*12} Q0,${-16-i*12} ${-8+i*2},${-20-i*12}Z`,'#fff',0);break;
    case'bamboo':sh(11);for(const x of[-7,0,8]){q.l(`M${x},0 V${-42-x}`,'#3f7a3f',5);q.l(`M${x},0 V${-42-x}`,'#79b85a',3);q.l(`M${x-2},-14 h4 M${x-2},-28 h4`,'#3f7a3f',1.6);q.p(`M${x},${-38-x} q10,-4 14,3 q-8,2 -14,-3Z`,'#79b85a',0)}break;
    case'flower':for(const[x,y,a]of[[-8,-2,'#ff7f9e'],[4,-6,'#fff'],[9,1,'#ffd24a']]){q.l(`M${x},${y+4} v4`,'#4f8a3a',1.6);for(let i=0;i<5;i++)q.e(x+Math.cos(i*1.257)*3,y+Math.sin(i*1.257)*3,2.1,2.1,a,0,0);q.e(x,y,1.7,1.7,'#f2a51f',0,0)}break;
    case'grass':case'grass2':q.l('M-6,0 q-1,-6 -4,-9 M0,0 V-11 M6,0 q1,-6 4,-9',k==='grass'?'#4f8f3f':'#b7964a',2.2);break;
    case'mush':sh(9);q.p('M-4,0 V-9 H4 V0Z','#f4e8d2',1,2);q.p('M-13,-8 Q0,-28 13,-8Z','#d9453a',1,2);q.e(-4,-14,2.2,2,'#fff',0,0);q.e(5,-13,2,1.8,'#fff',0,0);break;
    case'hanok':sh(28);q.p('M-20,0 V-17 H20 V0Z','#f1e4c8',1,2);q.p('M-6,0 v-12 h12 v12Z','#8a5a34',1,1.6);q.l('M-14,-13 v8 M14,-13 v8','#a33d2c',2.4);q.p('M-32,-15 Q-22,-20 -18,-32 Q0,-36 18,-32 Q22,-20 32,-15 Q0,-23 -32,-15Z','#4b5563',1,2);q.l('M-14,-31 l-4,10 M-5,-33 l-1,10 M5,-33 l1,10 M14,-31 l4,10','#7b8696',1.6);break;
    case'pagoda':sh(17);for(let i=0;i<3;i++){q.p(`M${-10+i*2},${-i*15} v-9 h${20-i*4} v9Z`,'#cfc6b4',1,1.8);q.p(`M${-19+i*3},${-8-i*15} Q0,${-15-i*15} ${19-i*3},${-8-i*15} L${11-i*2},${-15-i*15} H${-11+i*2}Z`,'#a49a88',1,1.8)}q.l('M0,-45 v-9',INK,2.6);break;
    case'lantern':q.l('M0,0 V-30 h9',INK,3);c.fillStyle='rgba(255,210,110,.3)';c.beginPath();c.arc(9,-20,17,0,T2);c.fill();q.p('M4,-27 h10 q5,7 0,14 h-10 q-5,-7 0,-14Z','#f0563f',1,1.8);q.l('M9,-27 v14','#ffd98a',1.6);break;
    case'jar':sh(12);q.p('M-10,-2 Q-14,-18 -6,-21 H6 Q14,-18 10,-2 Q0,2 -10,-2Z','#6b4636',1,2);q.p('M-9,-21 Q0,-28 9,-21Z','#825844',1,1.8);q.l('M-6,-15 q-2,5 0,9','rgba(255,255,255,.4)',2);break;
    case'snowman':sh(12);q.e(0,-8,11,10,'#fff',0,1);q.e(0,-24,8,8,'#fff',0,1);q.eyes(-25,3,1.5);q.p('M0,-23 l9,2 l-9,1Z','#f29a2e',1,1);q.l('M-7,-17 q7,4 14,0','#d2402f',3.2);break;
    case'ice':sh(10);q.p('M-9,0 L-5,-19 L1,-6 L6,-26 L11,0Z','#bfe9fa',1,1.8);q.l('M5,-20 l2,14','#fff',1.8);break;
    case'cactus':sh(10);q.p('M-5,0 V-30 q5,-7 10,0 V0Z M-5,-12 h-7 v-9 q-3,-4 -5,0 v14 h12Z M5,-8 h8 v-9 q3,-4 5,0 v14 h-13Z','#4f9a5a',1,2);q.e(0,-34,3.4,2.6,'#ff7f9e',0,0);break;
    case'bone':q.l('M-9,-3 L9,-7',INK,6);q.l('M-9,-3 L9,-7','#f4ecd8',3.6);for(const[x,y]of[[-10,-5],[-9,-1],[9,-9],[10,-5]])q.e(x,y,2.6,2.6,'#f4ecd8',0,0);break;
    case'palm':sh(15);q.p('M-4,0 Q2,-18 -2,-36 h5 Q9,-18 4,0Z','#a87a48',1,2);for(const a of[-2.7,-2,-1.2,-.4,.3])q.p(`M0,-36 Q${Math.cos(a)*16},${-41+Math.sin(a)*14} ${Math.cos(a)*27},${-34+Math.sin(a)*14} Q${Math.cos(a)*14},${-34+Math.sin(a)*8} 0,-36Z`,'#4fa35a',1,1.6);break;
    case'shell':q.p('M-8,0 Q-10,-12 0,-13 Q10,-12 8,0Z','#ffb8a4',1,1.8);q.l('M0,-12 V0 M-5,-10 L-3,0 M5,-10 L3,0','#d9806a',1.4);break;
    case'umbrella':sh(17);q.l('M0,0 V-26',INK,3);q.p('M-21,-20 Q0,-46 21,-20 Q14,-24 7,-20 Q0,-25 -7,-20 Q-14,-24 -21,-20Z','#e8584a',1,2);q.p('M-7,-20 Q-6,-33 0,-34 Q6,-33 7,-20 Q0,-25 -7,-20Z','#fff',0);break;
    case'dead':sh(11);q.l('M0,0 L-1,-20 L-10,-31 M-1,-18 L9,-29 M4,-24 L4,-33','#1f1517',5.5);q.l('M0,0 L-1,-20 L-10,-31 M-1,-18 L9,-29 M4,-24 L4,-33','#6b4b41',2.6);break;
    case'ember':c.fillStyle='rgba(255,130,40,.25)';c.beginPath();c.ellipse(0,0,17,9,0,0,T2);c.fill();q.l('M-10,1 L-3,-2 L2,3 L10,-1','#ff9a3a',3);break;
    case'spike':sh(12);q.p('M-12,0 L-6,-22 L0,-6 L5,-31 L12,0Z','#2f2426',1,2);q.l('M4,-24 l3,16','#7a5f58',1.8);break;
    case'crystal':sh(11);c.fillStyle='rgba(150,220,255,.22)';c.beginPath();c.arc(0,-13,20,0,T2);c.fill();q.p('M-9,0 L-12,-14 L-6,-22 L-1,-12 V0Z','#8fe0ff',1,1.8);q.p('M-2,0 V-20 L4,-32 L10,-20 L8,0Z','#b8a4ff',1,1.8);q.l('M4,-27 V-5','#fff',1.4);break;
    case'crater':c.fillStyle='rgba(20,20,60,.3)';c.beginPath();c.ellipse(0,0,20,9,0,0,T2);c.fill();c.strokeStyle='rgba(200,200,255,.35)';c.lineWidth=2;c.beginPath();c.ellipse(0,1,20,9,0,.2,2.9);c.stroke();break;
    case'lolli':sh(11);q.l('M0,0 V-24',INK,5);q.l('M0,0 V-24','#fff',2.8);q.e(0,-32,14,14,'#ff7fa8');q.l('M0,-32 q5,-4 5,1 q0,7 -7,6 q-7,-2 -5,-9 q4,-8 12,-4','#fff',2.8);break;
    case'cane':sh(8);q.l('M0,0 V-28 q0,-10 9,-10 q8,0 8,8',INK,8);q.l('M0,0 V-28 q0,-10 9,-10 q8,0 8,8','#fff',5);c.setLineDash([5,6]);q.l('M0,0 V-28 q0,-10 9,-10 q8,0 8,8','#e8415a',5);c.setLineDash([]);break;
    case'cupcake':sh(13);q.p('M-11,-12 L-8,0 H8 L11,-12Z','#c98a5a',1,2);q.p('M-14,-11 Q-14,-20 -6,-20 Q-4,-29 2,-28 Q8,-27 7,-20 Q15,-20 14,-11Z','#fff6ec',1,2);q.e(1,-30,3.4,3.4,'#e8415a');break;
    case'gum':for(const[x,y,a]of[[-8,-4,'#7fd0e6'],[3,-6,'#ffd24a'],[9,-3,'#9adf8a']])q.e(x,y,6,6,a);break;
    case'tower':{sh(17);const h=34+((s*1000|0)%5)*6;q.p(`M-13,0 V${-h} H13 V0Z`,'#4a4290',1,2);for(let y=-h+6;y<-5;y+=8)for(const x of[-8,-1,6]){c.fillStyle=((x*7+y*3)|0)%4?'#ffd86a':'#ff6ac8';c.fillRect(x,y,4,4)}q.l(`M-13,${-h} H13`,'#5cf0ff',2.4);break}
    case'sign':sh(9);q.l('M0,0 V-18',INK,4);q.p('M-15,-34 h30 v16 h-30Z','#1c1838',1,2);q.l('M-10,-26 h8 M2,-29 v7 M7,-29 v7','#ff6ac8',2.4);break;
    case'lamp':q.l('M0,0 V-30',INK,3.4);c.fillStyle='rgba(92,240,255,.25)';c.beginPath();c.arc(0,-32,15,0,T2);c.fill();q.e(0,-32,4.6,4.6,'#5cf0ff');break;
    case'cloud':c.globalAlpha=.9;for(const[x,y,r]of[[-15,0,11],[0,-6,15],[15,0,12],[2,3,14]])q.e(x,y,r,r*.72,'#fff',0,0);c.globalAlpha=1;break;
    case'floatisle':q.p('M-20,-8 Q0,-16 20,-8 Q14,8 3,16 Q-12,8 -20,-8Z','#b98a5a',1,2);q.p('M-21,-9 Q0,-18 21,-9 Q12,-1 0,-2 Q-12,-1 -21,-9Z','#8fcf6a',1,2);c.translate(0,-9);c.scale(.6,.6);round('#4f9a4a','#74b95e');break;
    case'star':{let d='';for(let i=0;i<10;i++){const a=i/10*T2-1.57,r=i%2?4:9.5;d+=(i?'L':'M')+Math.cos(a)*r+','+(Math.sin(a)*r-6)}q.p(d+'Z','#ffe58a',1,1.6);break}
  }c.restore()}

function rockShape(c,r,B,biome){const q=P(c);c.save();c.scale(r/40,r/40);
  c.beginPath();c.ellipse(5,14,44,28,0,0,T2);c.fillStyle='rgba(25,20,40,.28)';c.fill();
  if(biome==='neon'){q.p('M-34,26 V-34 H-6 V26Z M-4,26 V-50 H30 V26Z','#3b3470',1,3);for(let y=-28;y<20;y+=11)for(const x of[-28,-18,4,14,22]){c.fillStyle=(x+y)%3?'#ffd86a':'#5cf0ff';if(y>-26||x>0)c.fillRect(x,y,5,5)}c.restore();return}
  q.p('M-38,16 Q-44,-10 -24,-28 Q-8,-42 12,-36 Q34,-30 40,-6 Q44,16 28,26 Q0,34 -26,28 Q-36,24 -38,16Z',B.rock,1,3);
  q.p('M-24,-26 Q-8,-41 12,-35 Q24,-32 32,-20 Q12,-22 4,-10 Q-12,-6 -20,-12 Q-28,-16 -24,-26Z',biome==='snow'?'#ffffff':shade(B.rock,.28),0);
  q.l('M-10,-6 L-16,8 L-8,20 M14,-8 L20,6',shade(B.rock,-.35),2.4);
  if(biome==='volcano')q.l('M-22,10 L-10,4 L-2,14 L12,8','#ff8a3a',2.6);
  if(biome==='forest'||biome==='meadow')q.p('M-30,20 q6,-10 14,-4 q4,8 -4,10Z','#6fae5c',0);
  c.restore()}

// 이어 붙일 수 있는 잡음 무늬
let _nz;function noiseTile(){if(_nz)return _nz;const N=256,F=new Float32Array(N*N),r=mulberry(77);for(const[g,a]of[[4,.34],[9,.28],[24,.2],[64,.14],[128,.1]]){const V=Array.from({length:g*g},()=>r());for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*g,v=y/N*g,i=u|0,j=v|0,fx=u-i,fy=v-j,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),q=(a,b)=>V[(b%g)*g+a%g];F[y*N+x]+=a*((q(i,j)*(1-sx)+q(i+1,j)*sx)*(1-sy)+(q(i,j+1)*(1-sx)+q(i+1,j+1)*sx)*sy)}}
  _nz=document.createElement('canvas');_nz.width=_nz.height=N;const c=_nz.getContext('2d'),im=c.createImageData(N,N);for(let i=0;i<N*N;i++){const v=clamp(128+(F[i]/1.06-.5)*330,0,255);im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255}c.putImageData(im,0,0);return _nz}
const decoCache=new Map();
function decoSprite(k,v,sc){const key=k+v+sc.toFixed(2);let s=decoCache.get(key);if(s)return s;const px=Math.ceil(120*sc);s=document.createElement('canvas');s.width=s.height=px;const c=s.getContext('2d');c.translate(px/2,px*.8);c.scale(sc,sc);DECO_NOSH=true;deco(c,k,1+v*.004,mulberry(v+3));DECO_NOSH=false;s=px>24?litCanvas(s,{r1:.022,r2:.05,g:1.1}):s;if(decoCache.size>90)decoCache.clear();decoCache.set(key,s);return s}
let DECO_NOSH=false;
// 마을 문과 풍선이 나오는 문
function drawGate(c){const q=P(c);for(const s of[-1,1]){q.p(`M${s*21-5},16 V-24 h10 V16Z`,'#b8362c');q.p(`M${s*21-7},16 v-6 h14 v6Z`,'#cfc6b4',1,2)}q.p('M-28,-20 H28 V-28 H-28Z','#2f7f6a');for(let x=-24;x<=24;x+=8)q.e(x,-24,2,2,'#ffd24a',0,0);q.p('M-42,-26 Q-30,-32 -25,-46 Q0,-52 25,-46 Q30,-32 42,-26 Q0,-36 -42,-26Z','#465062');q.l('M-20,-46 l-6,14 M-10,-48 l-3,13 M0,-49 v13 M10,-48 l3,13 M20,-46 l6,14','#7b8696',2);q.p('M-11,-28 h22 v9 h-22Z','#2b2230',1,1.6);q.l('M-6,-24 h12','#ffd24a',2.4)}
function drawPortal(c){const g=c.createRadialGradient(0,0,4,0,0,40);g.addColorStop(0,'#150a26');g.addColorStop(.5,'rgba(80,40,150,.95)');g.addColorStop(.75,'rgba(190,120,255,.55)');g.addColorStop(1,'rgba(190,120,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,40,0,T2);c.fill();c.lineCap='round';for(let i=0;i<5;i++){c.strokeStyle=i%2?'#e0b8ff':'#8a5af0';c.lineWidth=3;c.beginPath();for(let k=0;k<16;k++){const a=i*1.257+k*.2,r=30-k*1.7;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.stroke()}}

// 배경 한 장을 그린다. swap=축 바꿈(세로 화면), opt.mx/my=맵 바깥 여백까지 이어 그리기
function renderMap(cv,geo,theme,sc,swap,opt={}){
  const m=geo.m,bn=biomeOf(m,theme),B=BIOME[bn],th=!!opt.thumb,mx=opt.mx||0,my=opt.my||0;const W=swap?WH:WW,H=swap?WW:WH,X0=-mx,Y0=-my,FW=W+mx*2,FH=H+my*2;cv.width=Math.round(FW*sc);cv.height=Math.round(FH*sc);const c=cv.getContext('2d');
  const rng=mulberry(hashStr(m.name));const base=()=>c.setTransform(sc,0,0,sc,mx*sc,my*sc),tr=()=>swap?c.setTransform(0,sc,sc,0,mx*sc,my*sc):base();const pj=(x,y)=>swap?[y,x]:[x,y];
  const area=FW*FH/640000,soft=(x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);const q=hexc(col).map(v=>v*255|0).join();g.addColorStop(0,`rgba(${q},${a})`);g.addColorStop(1,`rgba(${q},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};const hx=s=>{const q=s.match(/\d+/g);return'#'+q.slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join('')},sh=(a,b)=>hx(shade(a,b));
  const pat=c.createPattern(noiseTile(),'repeat');const texture=(scale,al,mode='overlay')=>{c.save();c.globalCompositeOperation=mode;c.globalAlpha=al;c.scale(scale,scale);c.fillStyle=pat;c.fillRect(X0/scale,Y0/scale,FW/scale,FH/scale);c.restore()};
  const natural=!['neon','palace','sky','candy'].includes(bn),grassy=['meadow','forest','blossom','autumn','palace'].includes(bn);
  // 땅: 빛 받는 쪽은 따뜻하게, 반대쪽은 차갑게
  base();const g=c.createLinearGradient(X0,Y0,X0+FW*.5,Y0+FH);g.addColorStop(0,shade(B.g[0],.1));g.addColorStop(.5,B.g[0]);g.addColorStop(1,shade(B.g[1],-.1));c.fillStyle=g;c.fillRect(X0,Y0,FW,FH);
  for(let i=0;i<(th?14:34)*area;i++)soft(X0+rng()*FW,Y0+rng()*FH,60+rng()*130,i%2?sh(B.g[0],.28):sh(B.g[1],-.3),.34);
  texture(2.6,B.dark?.5:.55);if(!th)texture(.62,.3);
  // 풀 포기와 잔돌
  if(!th){const TC=grassy?[sh(B.g[1],-.26),sh(B.g[0],.22),sh(B.g[1],-.12),sh(B.g[0],.36)]:[sh(B.g[1],-.16),sh(B.g[0],.3)];c.lineCap='round';
    for(let i=0;i<(grassy?1500:420)*area;i++){const x=X0+rng()*FW,y=Y0+rng()*FH,k=TC[(rng()*TC.length)|0],h=3+rng()*5;c.globalAlpha=.34+rng()*.4;if(grassy){c.strokeStyle=k;c.lineWidth=1.5;c.beginPath();c.moveTo(x-2.5,y);c.lineTo(x-4,y-h*.7);c.moveTo(x,y);c.lineTo(x+.5,y-h);c.moveTo(x+2.5,y);c.lineTo(x+5,y-h*.65);c.stroke()}else{c.fillStyle=k;c.beginPath();c.ellipse(x,y,2+rng()*7,1+rng()*1.8,0,0,T2);c.fill()}}
    if(grassy)for(let i=0;i<90*area;i++){const x=X0+rng()*FW,y=Y0+rng()*FH,k=['#fff','#ffe06a','#ffb0c8','#c8b0ff'][(rng()*4)|0];for(let q=0;q<3;q++){c.globalAlpha=.9;c.fillStyle=k;c.beginPath();c.arc(x+rng()*16-8,y+rng()*10-5,1.4+rng(),0,T2);c.fill()}}
    c.globalAlpha=1}
  if(B.lava){const L=[];for(let i=0;i<(th?9:22)*area;i++){let x=X0+rng()*FW,y=Y0+rng()*FH,a=rng()*T2;const q=[[x,y]];for(let k=0;k<4+rng()*6;k++){a+=(rng()-.5)*1.7;x+=Math.cos(a)*(10+rng()*18);y+=Math.sin(a)*(10+rng()*18);q.push([x,y])}L.push(q);soft(x,y,70,'#ff6a1e',.3)}c.lineCap=c.lineJoin='round';for(const[w,k,a]of[[13,'#ff4a10',.2],[7,'#2a1210',.75],[3.6,'#ff7a1e',1],[1.4,'#ffe27a',1]]){c.strokeStyle=k;c.globalAlpha=a;c.lineWidth=w;for(const q of L){c.beginPath();q.forEach(p=>c.lineTo(...p));c.stroke()}}c.globalAlpha=1}
  if(bn==='neon'){c.strokeStyle='rgba(120,110,255,.3)';c.lineWidth=1.2;for(let x=Math.floor(X0/40)*40;x<X0+FW;x+=40){c.beginPath();c.moveTo(x,Y0);c.lineTo(x,Y0+FH);c.stroke()}for(let y=Math.floor(Y0/40)*40;y<Y0+FH;y+=40){c.beginPath();c.moveTo(X0,y);c.lineTo(X0+FW,y);c.stroke()}}
  if(bn==='moon'||bn==='neon')for(let i=0;i<110;i++){c.fillStyle='rgba(255,255,240,'+(.15+rng()*.5)+')';c.beginPath();c.arc(X0+rng()*FW,Y0+rng()*FH,.8+rng()*1.6,0,T2);c.fill()}
  // 물: 기슭 → 젖은 모래 → 얕은 물 → 깊은 물
  tr();const ell=(x,y,rx,ry,k)=>{c.beginPath();const o=hashStr(x+','+y)%7;for(let i=0;i<=56;i++){const a=i/56*T2,q=1+Math.sin(a*3+o)*.035+Math.sin(a*5+o)*.022;const X=x+Math.cos(a)*(rx+k)*q,Y=y+Math.sin(a)*(ry+k)*q;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath()};
  const WC=B.w,WT=geo.water;const shore=B.lava?'#2c1a18':bn==='candy'?'#fff3dc':bn==='snow'?'#f4fbff':bn==='neon'?'#151030':'#d9c08a';
  for(const[k,f,a]of[[24,sh(B.g[1],-.45),.16],[19,sh(B.g[1],-.45),.22],[14,sh(shore,-.35),1],[11,shore,1],[4,sh(shore,-.22),1],[0,sh(WC,.38),1]])for(const[x,y,rx,ry]of WT){ell(x,y,rx,ry,k);c.globalAlpha=a;c.fillStyle=f;c.fill()}c.globalAlpha=1;
  for(const[x,y,rx,ry]of WT)for(let i=0;i<7;i++){const u=i/6;ell(x+u*4,y+u*5,rx*(.96-u*.5),ry*(.96-u*.5),0);c.globalAlpha=.3;c.fillStyle=sh(WC,.2-u*.62);c.fill()}c.globalAlpha=1;
  if(WT.length){c.save();c.beginPath();for(const[x,y,rx,ry]of WT){const o=hashStr(x+','+y)%7;for(let i=0;i<=56;i++){const a=i/56*T2,q=1+Math.sin(a*3+o)*.035+Math.sin(a*5+o)*.022;const X=x+Math.cos(a)*rx*q,Y=y+Math.sin(a)*ry*q;i?c.lineTo(X,Y):c.moveTo(X,Y)}}c.clip();base();
    c.strokeStyle='#fff';c.lineCap='round';for(const[x,y,rx,ry]of WT){const n=Math.round(rx*ry/(th?1200:330));for(let i=0;i<n;i++){const a=rng()*T2,k=Math.sqrt(rng())*.95;const[X,Y]=pj(x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k),L=6+rng()*14;c.globalAlpha=.14+rng()*.32;c.lineWidth=1.2+rng()*1.6;c.beginPath();c.moveTo(X-L,Y);c.quadraticCurveTo(X-L*.4,Y-4,X,Y);c.quadraticCurveTo(X+L*.4,Y+3,X+L,Y);c.stroke()}
      const[X,Y]=pj(x,y);c.globalAlpha=1;soft(X-(swap?ry:rx)*.35,Y-(swap?rx:ry)*.4,Math.max(rx,ry)*.75,'#ffffff',B.lava?.1:.3)}c.globalAlpha=1;c.restore();
    base();if(!B.lava&&natural&&bn!=='snow')for(const[x,y,rx,ry]of WT){for(let i=0;i<Math.round(rx*ry/2600)+1;i++){const a=rng()*T2,k=.45+rng()*.4;const[X,Y]=pj(x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k),r=7+rng()*5;c.fillStyle='rgba(10,40,60,.3)';c.beginPath();c.ellipse(X+2,Y+3,r,r*.62,0,0,T2);c.fill();c.fillStyle='#3f9a56';c.beginPath();c.ellipse(X,Y,r,r*.62,0,.35,T2-.1);c.lineTo(X,Y);c.fill();c.fillStyle='#74c86a';c.beginPath();c.ellipse(X-1,Y-1,r*.7,r*.4,0,.35,T2-.1);c.lineTo(X,Y);c.fill();if(rng()<.5){for(let q=0;q<5;q++){c.fillStyle=q%2?'#ffd0e2':'#ff9cc0';c.beginPath();c.ellipse(X+Math.cos(q*1.257)*3,Y-3+Math.sin(q*1.257)*2.4,3,2,q*1.257,0,T2);c.fill()}c.fillStyle='#ffe06a';c.beginPath();c.arc(X,Y-3,1.6,0,T2);c.fill()}}}}
  // 길: 땅에서 파인 느낌, 가장자리 돌
  tr();c.lineJoin=c.lineCap='round';const EX=[];for(const p of geo.paths){const e=(a,b)=>{const x=p.x[a],y=p.y[a];if(x>26&&y>26&&x<WW-26&&y<WH-26)return null;const dx=x-p.x[b],dy=y-p.y[b],L=Math.hypot(dx,dy)||1;return[x+dx/L*260,y+dy/L*260]};EX.push([e(0,Math.min(4,p.n-1)),e(p.n-1,Math.max(0,p.n-5))])}
  const line=(p,a=0,b=p.n,ext)=>{c.beginPath();let pen=false;const E=ext&&EX[geo.paths.indexOf(p)];if(E&&E[0]){c.moveTo(...E[0]);pen=true}for(let i=a;i<b;i+=2){if(p.jump.some(j=>j>i-2&&j<=i))pen=false;pen?c.lineTo(p.x[i],p.y[i]):c.moveTo(p.x[i],p.y[i]);pen=true}if(E&&E[1])c.lineTo(...E[1])};
  const layer=(col,wd,dy=0)=>{c.strokeStyle=col;c.lineWidth=wd;c.save();c.translate(swap?dy:0,swap?0:dy);for(const p of geo.paths){line(p,0,p.n,true);c.stroke()}c.restore()};
  for(const[w,a]of[[78,.05],[70,.07],[62,.1],[56,.14]])layer(`rgba(25,14,40,${a})`,w,5);
  if(bn==='neon'){c.shadowColor=B.p[1];c.shadowBlur=22*sc}layer(sh(B.p[1],bn==='neon'?0:-.18),52);c.shadowBlur=0;layer(bn==='neon'?'#fff':sh(B.p[1],.22),48.5,-1);layer(sh(B.p[1],-.3),45);layer(sh(B.p[0],-.16),43,1);layer(B.p[0],39,3.4);c.globalAlpha=.5;layer(sh(B.p[2],-.04),25,3);c.globalAlpha=.55;layer(sh(B.p[0],.2),13,2);c.globalAlpha=1;
  if(!th){c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.75;c.strokeStyle=pat;c.lineWidth=43;for(const p of geo.paths){line(p,0,p.n,true);c.stroke()}c.restore()}
  const each=(p,st,f)=>{for(let i=3;i<p.n-3;i+=st){const nx=p.y[i]-p.y[i+1],ny=p.x[i+1]-p.x[i],L=Math.hypot(nx,ny)||1;if(L>20)continue;f(p.x[i],p.y[i],nx/L,ny/L)}};base();
  const stone=(x,y,r,k)=>{c.fillStyle='rgba(20,12,32,.32)';c.beginPath();c.ellipse(x+1.4,y+2,r*1.08,r*.82,0,0,T2);c.fill();c.fillStyle=shade(k,-.28);c.beginPath();c.ellipse(x,y,r,r*.8,0,0,T2);c.fill();c.fillStyle=k;c.beginPath();c.ellipse(x-.4,y-r*.16,r*.86,r*.62,0,0,T2);c.fill();c.fillStyle=shade(k,.42);c.beginPath();c.ellipse(x-r*.3,y-r*.34,r*.36,r*.2,-.4,0,T2);c.fill()};
  for(const p of geo.paths){each(p,th?9:4,(x,y,nx,ny)=>{const o=(rng()-.5)*34;const[X,Y]=pj(x+nx*o,y+ny*o);c.globalAlpha=.55;c.fillStyle=rng()<.5?shade(B.p[2],-.2):shade(B.p[0],.3);
      if(bn==='palace'){c.beginPath();c.rect(X-6,Y-4,12,8);c.fill()}else if(bn==='candy'){c.fillStyle=['#ff8fb0','#8fdcf0','#ffd65a','#a6e08a'][(rng()*4)|0];c.globalAlpha=1;c.beginPath();c.arc(X,Y,2.4,0,T2);c.fill()}else if(bn!=='neon'){c.beginPath();c.ellipse(X,Y,1.4+rng()*3.4,1+rng()*2,0,0,T2);c.fill()}});c.globalAlpha=1;
    if(bn!=='neon'&&bn!=='sky'&&!th)each(p,3,(x,y,nx,ny)=>{for(const s of[-1,1]){if(rng()<.4)continue;const o=s*(23.5+rng()*3.4),wx=x+nx*o,wy=y+ny*o;if(geo.near(wx,wy)<20)continue;const[X,Y]=pj(wx,wy);if(grassy&&rng()<.42){c.strokeStyle=shade(B.g[1],-.2+rng()*.4);c.lineWidth=1.8;c.beginPath();for(const q of[-3,0,3]){c.moveTo(X+q,Y+3);c.lineTo(X+q*1.7,Y-4-rng()*5)}c.stroke()}else stone(X,Y,2.4+rng()*3.4,bn==='candy'?['#ff9fc0','#fff','#9fe0f0'][(rng()*3)|0]:sh(B.rock,-.05+rng()*.34))}})}
  tr();if(bn==='neon'){c.setLineDash([14,18]);layer('rgba(92,240,255,.8)',2.6);c.setLineDash([])}
  if(bn==='sky'&&!th){c.globalAlpha=.8;c.setLineDash([1,16]);layer('#fff',12,-22);layer('#fff',13,23);c.setLineDash([]);c.globalAlpha=1}
  // 특수 구간
  const zone=(z,col,wd,al)=>{const p=geo.paths[z[0]];line(p,(z[1]/STEP)|0,Math.min(p.n,(z[2]/STEP)|0));c.strokeStyle=col;c.lineWidth=wd;c.globalAlpha=al;c.lineCap='butt';c.stroke();c.lineCap='round';c.globalAlpha=1};
  for(const z of geo.mud){zone(z,'#4f2d18',42,.85);zone(z,'#7a4c26',32,.9);zone(z,'#a06c3a',12,.5)}
  const along=(z,gap,f)=>{const p=geo.paths[z[0]];for(let d=z[1]+gap/2;d<z[2];d+=gap){const i=clamp((d/STEP)|0,0,p.n-2);f(p.x[i],p.y[i],Math.atan2(p.y[i+1]-p.y[i],p.x[i+1]-p.x[i]))}};
  for(const z of geo.fast){zone(z,'#ff9a2e',42,.4);along(z,30,(x,y,a)=>{c.save();c.translate(x,y);c.rotate(a);for(const[w,k]of[[9,'rgba(90,30,0,.5)'],[5,'#fff3b0']]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(-6,-10);c.lineTo(5,0);c.lineTo(-6,10);c.stroke()}c.restore()})}
  for(const p of geo.paths)for(const j of p.jump)for(const i of[j-1,j]){c.save();c.translate(p.x[i],p.y[i]);c.scale(1.05,1.05);drawPortal(c);c.restore()}
  // 명당: 돌로 된 태극 제단
  base();if(!th)for(const s of geo.spots){const[x,y]=pj(s.x,s.y);c.save();c.translate(x,y);c.scale(1,.86);const k=SPOTC[s.k];soft(0,0,46,k,.6);c.fillStyle='rgba(20,12,32,.35)';c.beginPath();c.arc(1,5,26,0,T2);c.fill();const G=c.createLinearGradient(-20,-24,20,24);G.addColorStop(0,'#fbf6ea');G.addColorStop(1,'#a89c90');c.fillStyle=G;c.beginPath();c.arc(0,0,25,0,T2);c.fill();c.strokeStyle='#5a4e52';c.lineWidth=1.8;c.stroke();c.strokeStyle=k;c.lineWidth=3;c.setLineDash([8,5]);c.beginPath();c.arc(0,0,19.5,0,T2);c.stroke();c.setLineDash([]);
    c.beginPath();c.arc(0,0,13,0,T2);c.fillStyle='#fff';c.fill();c.fillStyle=k;c.beginPath();c.arc(0,0,13,0,Math.PI);c.arc(-6.5,0,6.5,Math.PI,T2);c.arc(6.5,0,6.5,Math.PI,0,true);c.fill();c.strokeStyle=sh(k,-.45);c.lineWidth=1.8;c.beginPath();c.arc(0,0,13,0,T2);c.stroke();c.restore()}
  // 장식: 가장자리는 빽빽하게, 안쪽은 드문드문
  const D=[],small=['flower','grass','grass2','ember','bone','shell','crater','gum','star'];const N=th?46:Math.round(150*Math.max(1,area));for(let i=0;i<N*7&&D.length<N;i++){const X=X0+rng()*FW,Y=Y0+rng()*FH,[x,y]=swap?[Y,X]:[X,Y];const k=B.deco[(rng()*B.deco.length)|0],big=!small.includes(k);const out=Math.min(x,y,WW-x,WH-y),edge=out<44;
    if(big&&!edge&&rng()<.86)continue;if(geo.near(x,y)<(big?54:34)||EX.some(E=>E.some((e,q)=>e&&out<20&&(()=>{const p=geo.paths[EX.indexOf(E)],a=q?p.n-1:0,dx=e[0]-p.x[a],dy=e[1]-p.y[a],u=clamp(((x-p.x[a])*dx+(y-p.y[a])*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(x-p.x[a]-dx*u,y-p.y[a]-dy*u)<50})()))||geo.inWater(x,y,big?26:12)||geo.rocks.some(r=>Math.hypot(r.x-x,r.y-y)<r.r+20)||geo.spots.some(s=>Math.hypot(s.x-x,s.y-y)<48)||D.some(d=>Math.hypot(d.x-x,d.y-y)<(big&&d.big?(edge?25:52):24)))continue;D.push({x,y,k,big,X,Y,v:(rng()*3)|0,s:(big?(edge?1:.8):.85)+rng()*.32,f:rng()<.5?-1:1})}
  const ds=Math.min(2,sc*1.15);D.sort((a,b)=>a.Y-b.Y);const flat=['flower','grass','grass2','ember','crater','bone','shell','star','cloud','gum'];
  if(!th)for(const d of D){if(flat.includes(d.k))continue;const s=whiteSprite(decoSprite(d.k,d.v,ds),'#1c1036'),w=120*d.s;c.save();c.translate(d.X,d.Y+(d.big?12:0));c.transform(1,0,-.75,.42,0,0);c.globalAlpha=.26;c.drawImage(s,-w/2,-w*.8,w,w);c.restore()}
  for(const d of D){const s=decoSprite(d.k,d.v,ds),w=120*d.s;c.save();c.translate(d.X,d.Y+(d.big?12:0));c.scale(d.k==='sign'||d.k==='hanok'?1:d.f,1);c.drawImage(s,-w/2,-w*.8,w,w);c.restore()}
  // 굴
  tr();for(const z of geo.tun){zone(z,'rgba(20,15,30,.35)',76,1);zone(z,sh(B.g[1],-.42),66,1);zone(z,sh(B.g[1],-.2),56,1);zone(z,sh(B.g[0],0),42,1);zone(z,sh(B.g[0],.24),20,.8);const p=geo.paths[z[0]];for(const d of[z[1],z[2]]){const i=clamp((d/STEP)|0,0,p.n-1);for(const[r,f]of[[28,'#5a4a44'],[25,'#8a7a70'],[19,'#120c1a']]){c.beginPath();c.arc(p.x[i],p.y[i],r,0,T2);c.fillStyle=f;c.fill()}}}
  // 출입구
  base();const seen=[];if(!th)for(const p of geo.paths)for(const[i,f]of[[0,drawPortal],[p.n-1,drawGate]]){const x=clamp(p.x[i],swap?8:4,WW-(swap?14:4)),y=clamp(p.y[i],10,WH-10);if(seen.some(q=>Math.hypot(q[0]-x,q[1]-y)<40))continue;seen.push([x,y]);const[X,Y]=pj(x,y),s=document.createElement('canvas');s.width=s.height=Math.ceil(120*ds);const q=s.getContext('2d');q.translate(s.width/2,s.width*.55);q.scale(ds,ds);f(q);const z=f===drawGate?litCanvas(s):s;if(f===drawGate)soft(X,Y+10,46,'#1c1036',.45);c.drawImage(z,X-62,Y-68,124,124)}
  for(const r of(opt.rockList||geo.rocks))if(th||opt.rocks){const[x,y]=pj(r.x,r.y);const s=document.createElement('canvas'),z=r.r*3.2,q0=Math.max(.3,Math.min(2,sc));s.width=s.height=Math.ceil(z*q0);const q=s.getContext('2d');q.scale(q0,q0);q.translate(z/2,z/2);rockShape(q,r.r,B,bn);c.drawImage(th?s:litCanvas(s,{r1:.02,r2:.07}),x-z/2,y-z/2,z,z)}
  // 빛과 색
  if(theme==='night'&&!B.dark){c.globalCompositeOperation='multiply';c.fillStyle='#7384d8';c.fillRect(X0,Y0,FW,FH);c.globalCompositeOperation='source-over';if(!th)for(const d of D)if(['lantern','hanok','lamp'].includes(d.k))soft(d.X,d.Y-14,56,'#ffc860',.55)}
  if(theme==='rain'){c.globalCompositeOperation='multiply';c.fillStyle='#94aec4';c.fillRect(X0,Y0,FW,FH);c.globalCompositeOperation='source-over';for(let i=0;i<18;i++){c.fillStyle='rgba(200,230,245,.3)';c.beginPath();c.ellipse(X0+rng()*FW,Y0+rng()*FH,14+rng()*22,5+rng()*6,0,0,T2);c.fill()}}
  if(theme==='fest'){c.globalCompositeOperation='multiply';c.fillStyle='#ffcf9a';c.fillRect(X0,Y0,FW,FH);c.globalCompositeOperation='source-over';for(let i=0;i<18;i++)soft(X0+rng()*FW,Y0+rng()*FH,64,'#ffd878',.4)}
  c.globalCompositeOperation='soft-light';soft(X0+FW*.12,Y0+FH*.06,Math.max(FW,FH)*.75,B.dark?'#a8b8ff':'#fff2c0',.75);c.globalCompositeOperation='source-over';
  const v=c.createRadialGradient(W/2,H*.46,Math.min(FW,FH)*.42,W/2,H/2,Math.hypot(FW,FH)*.56);v.addColorStop(0,'rgba(24,8,48,0)');v.addColorStop(1,'rgba(24,8,48,.5)');c.fillStyle=v;c.fillRect(X0,Y0,FW,FH);
}
