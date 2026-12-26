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
 volcano:{g:['#5b4540','#4b3734'],p:['#8d7468','#33231f','#756055'],w:'#f0692a',deco:['dead','ember','dead','spike','ember'],air:'ember',rock:'#3f3233',lava:1},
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
  const sh=(w)=>{c.beginPath();c.ellipse(3,1,w,w*.34,0,0,T2);c.fillStyle='rgba(30,25,45,.2)';c.fill()};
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

// 배경 한 장을 그린다. swap=true 면 축을 바꿔(세로 화면) 그린다
function renderMap(cv,geo,theme,sc,swap,opt={}){
  const m=geo.m,bn=biomeOf(m,theme),B=BIOME[bn];const w=Math.round((swap?WH:WW)*sc),h=Math.round((swap?WW:WH)*sc);cv.width=w;cv.height=h;const c=cv.getContext('2d');
  const rng=mulberry(hashStr(m.name));const base=()=>c.setTransform(sc,0,0,sc,0,0),tr=()=>swap?c.setTransform(0,sc,sc,0,0,0):base();const W=swap?WH:WW,H=swap?WW:WH;const pj=(x,y)=>swap?[y,x]:[x,y];
  base();const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,B.g[0]);g.addColorStop(1,B.g[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
  // 땅 무늬
  for(let i=0;i<46;i++){const x=rng()*W,y=rng()*H,r=24+rng()*64;c.beginPath();c.ellipse(x,y,r,r*.55,rng()*.6-.3,0,T2);c.fillStyle=i%2?shade(B.g[0],.12):shade(B.g[1],-.07);c.globalAlpha=.4;c.fill()}c.globalAlpha=1;
  if(bn==='neon'){c.strokeStyle='rgba(120,110,230,.25)';c.lineWidth=1.2;for(let x=0;x<W;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<H;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}}
  if(bn==='moon'||bn==='neon')for(let i=0;i<70;i++){c.fillStyle='rgba(255,255,240,'+(.15+rng()*.4)+')';c.beginPath();c.arc(rng()*W,rng()*H,.8+rng()*1.5,0,T2);c.fill()}
  // 물
  tr();const ell=(x,y,rx,ry,k)=>{c.beginPath();const o=hashStr(x+','+y)%7;for(let i=0;i<=40;i++){const a=i/40*T2,q=1+Math.sin(a*3+o)*.03+Math.sin(a*5+o)*.02;const X=x+Math.cos(a)*(rx+k)*q,Y=y+Math.sin(a)*(ry+k)*q;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath()};
  const WC=B.w;for(const[k,f]of[[13,shade(B.g[1],-.22)],[7,B.lava?'#2c1a18':bn==='candy'?'#fff3dc':shade(WC,.6)],[0,WC]])for(const[x,y,rx,ry]of geo.water){ell(x,y,rx,ry,k);c.fillStyle=f;c.fill()}
  for(const[x,y,rx,ry]of geo.water){ell(x+3,y+4,rx*.8,ry*.76,0);c.fillStyle=shade(WC,-.13);c.globalAlpha=.6;c.fill();c.globalAlpha=1}
  base();for(const[x,y,rx,ry]of geo.water){const n=Math.round(rx*ry/900);for(let i=0;i<n;i++){const a=rng()*T2,k=Math.sqrt(rng())*.8;const[X,Y]=pj(x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2;c.beginPath();c.moveTo(X-8,Y);c.quadraticCurveTo(X-3,Y-4,X,Y);c.quadraticCurveTo(X+4,Y+4,X+8,Y);c.stroke();
      if(i%3===0&&!B.lava&&bn!=='candy'&&bn!=='neon'){c.beginPath();c.ellipse(X+12,Y+9,8,5,0,.35,T2-.1);c.lineTo(X+12,Y+9);c.fillStyle='#5aa860';c.fill();if(i%2===0){c.beginPath();c.arc(X+12,Y+6,3.4,0,T2);c.fillStyle='#ffb3cf';c.fill()}}}}
  // 길
  tr();c.lineJoin=c.lineCap='round';const line=(p,a=0,b=p.n)=>{c.beginPath();let pen=false;for(let i=a;i<b;i+=2){if(p.jump.some(j=>j>i-2&&j<=i))pen=false;pen?c.lineTo(p.x[i],p.y[i]):c.moveTo(p.x[i],p.y[i]);pen=true}};
  const layer=(col,wd,dy=0)=>{c.strokeStyle=col;c.lineWidth=wd;for(const p of geo.paths){line(p);if(dy){c.save();c.translate(swap?dy:0,swap?0:dy);c.stroke();c.restore()}else c.stroke()}};
  layer('rgba(30,20,40,.22)',52,6);
  if(bn==='neon'){c.shadowColor=B.p[1];c.shadowBlur=14*sc}layer(B.p[1],49);c.shadowBlur=0;layer(B.p[0],42);c.globalAlpha=.55;layer(B.p[2],24);c.globalAlpha=1;layer(B.p[0],17);
  // 길 무늬
  for(const p of geo.paths)for(let i=4;i<p.n-4;i+=7){const nx=p.y[i]-p.y[Math.min(p.n-1,i+1)],ny=p.x[Math.min(p.n-1,i+1)]-p.x[i],L=Math.hypot(nx,ny)||1;if(L>20)continue;const o=(rng()-.5)*32,x=p.x[i]+nx/L*o,y=p.y[i]+ny/L*o;c.fillStyle=rng()<.5?shade(B.p[2],-.12):shade(B.p[0],.22);c.globalAlpha=.65;
    if(bn==='palace'){c.beginPath();c.rect(x-5,y-3.6,10,7);c.fill()}else if(bn==='candy'){c.fillStyle=['#ff8fb0','#8fdcf0','#ffd65a','#a6e08a'][(rng()*4)|0];c.globalAlpha=1;c.beginPath();c.arc(x,y,2.6,0,T2);c.fill()}else if(bn==='neon'){}else{c.beginPath();c.ellipse(x,y,1.6+rng()*3,1.2+rng()*2,rng()*3,0,T2);c.fill()}}c.globalAlpha=1;
  if(bn==='neon'){c.setLineDash([14,18]);layer('rgba(92,240,255,.65)',2.6);c.setLineDash([])}
  // 특수 구간
  const zone=(z,col,wd,al)=>{const p=geo.paths[z[0]];line(p,(z[1]/STEP)|0,Math.min(p.n,(z[2]/STEP)|0));c.strokeStyle=col;c.lineWidth=wd;c.globalAlpha=al;c.lineCap='butt';c.stroke();c.lineCap='round';c.globalAlpha=1};
  for(const z of geo.mud){zone(z,'#6a3f22',42,.8);zone(z,'#8a5a30',28,.8)}
  const along=(z,gap,f)=>{const p=geo.paths[z[0]];for(let d=z[1]+gap/2;d<z[2];d+=gap){const i=clamp((d/STEP)|0,0,p.n-2);f(p.x[i],p.y[i],Math.atan2(p.y[i+1]-p.y[i],p.x[i+1]-p.x[i]))}};
  for(const z of geo.fast){zone(z,'#ffb52e',42,.35);along(z,34,(x,y,a)=>{c.save();c.translate(x,y);c.rotate(a);c.strokeStyle='#fff';c.lineWidth=4.5;c.globalAlpha=.85;c.beginPath();c.moveTo(-6,-9);c.lineTo(4,0);c.lineTo(-6,9);c.stroke();c.restore()})}
  // 순간이동 문
  for(const p of geo.paths)for(const j of p.jump)for(const i of[j-1,j]){c.save();c.translate(p.x[i],p.y[i]);for(const[r,f]of[[33,'#3a2a6a'],[27,'#7a5ae0'],[18,'#b99cff'],[9,'#fff']]){c.beginPath();c.arc(0,0,r,0,T2);c.fillStyle=f;c.fill()}c.restore()}
  // 명당
  base();if(!opt.thumb)for(const s of geo.spots){const[x,y]=pj(s.x,s.y);c.save();c.translate(x,y);c.globalAlpha=.9;c.beginPath();c.arc(0,0,23,0,T2);c.fillStyle='rgba(255,255,255,.55)';c.fill();c.setLineDash([7,5]);c.strokeStyle=SPOTC[s.k];c.lineWidth=3.4;c.stroke();c.setLineDash([]);
    c.fillStyle=SPOTC[s.k];c.beginPath();c.arc(0,0,12,0,Math.PI);c.fill();c.beginPath();c.arc(-6,0,6,0,T2);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,0,12,Math.PI,T2);c.fill();c.beginPath();c.arc(6,0,6,0,T2);c.fill();c.fillStyle=SPOTC[s.k];c.beginPath();c.arc(-6,0,6,Math.PI,T2);c.fill();c.lineWidth=1.8;c.beginPath();c.arc(0,0,12,0,T2);c.stroke();c.restore()}
  // 장식: 길·물·명당을 피해서
  const D=[];const N=opt.thumb?40:74;for(let i=0;i<N*5&&D.length<N;i++){const x=rng()*WW,y=rng()*WH;const k=B.deco[(rng()*B.deco.length)|0];const big=!['flower','grass','grass2','ember','bone','shell','crater','gum','star'].includes(k);
    if(geo.near(x,y)<(big?56:36)||geo.inWater(x,y,big?22:10)||geo.rocks.some(r=>Math.hypot(r.x-x,r.y-y)<r.r+20)||geo.spots.some(s=>Math.hypot(s.x-x,s.y-y)<46)||D.some(d=>Math.hypot(d.x-x,d.y-y)<(big&&d.big?48:26)))continue;const edge=Math.min(x,y,WW-x,WH-y)<46;if(big&&!edge&&rng()<.62)continue;D.push({x,y,k,big,s:(big?.72:.8)+rng()*.3})}
  D.map(d=>{const[x,y]=pj(d.x,d.y);return{...d,X:x,Y:y}}).sort((a,b)=>a.Y-b.Y).forEach(d=>{c.save();c.translate(d.X,d.Y+(d.big?12:0));if(d.big)c.globalAlpha=.94;deco(c,d.k,d.s,rng);c.restore()});
  // 굴: 길을 덮는 언덕
  tr();for(const z of geo.tun){zone(z,'rgba(20,15,30,.35)',72,1);zone(z,shade(B.g[1],-.3),64,1);zone(z,shade(B.g[0],-.12),52,1);zone(z,shade(B.g[0],.1),24,.8);const p=geo.paths[z[0]];for(const d of[z[1],z[2]]){const i=clamp((d/STEP)|0,0,p.n-1);c.beginPath();c.arc(p.x[i],p.y[i],25,0,T2);c.fillStyle='#4a3b34';c.fill();c.beginPath();c.arc(p.x[i],p.y[i],18,0,T2);c.fillStyle='#17111c';c.fill()}}
  // 테마 색조
  base();if(theme==='night'&&!B.dark){c.globalCompositeOperation='multiply';c.fillStyle='#8592d6';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over'}
  if(theme==='rain'){c.globalCompositeOperation='multiply';c.fillStyle='#a3bccb';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';for(let i=0;i<16;i++){c.fillStyle='rgba(200,230,245,.32)';c.beginPath();c.ellipse(rng()*W,rng()*H,14+rng()*20,6+rng()*6,0,0,T2);c.fill()}}
  if(theme==='fest'){c.globalCompositeOperation='multiply';c.fillStyle='#ffd3a0';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';for(let i=0;i<14;i++){const x=rng()*W,y=rng()*H;const g=c.createRadialGradient(x,y,2,x,y,60);g.addColorStop(0,'rgba(255,220,120,.35)');g.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=g;c.fillRect(x-60,y-60,120,120)}}
  const v=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.72);v.addColorStop(0,'rgba(20,10,40,0)');v.addColorStop(1,'rgba(20,10,40,.22)');c.fillStyle=v;c.fillRect(0,0,W,H);
  if(opt.thumb||opt.rocks)for(const r of(opt.rockList||geo.rocks)){const[x,y]=pj(r.x,r.y);c.save();c.translate(x,y);rockShape(c,r.r,B,bn);c.restore()}
}
