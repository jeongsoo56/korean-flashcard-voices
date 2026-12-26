// ───────── 캐릭터 · 풍선 그림 (모두 코드로 그림) ─────────
const INK='#2b2230';
const shade=(c,k)=>{const n=parseInt(c.slice(1).length===3?[...c.slice(1)].map(x=>x+x).join(''):c.slice(1),16);const f=v=>clamp(Math.round(k>0?v+(255-v)*k:v*(1+k)),0,255);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
function P(c){ // 그리기 도우미
  return{
    e(x,y,rx,ry,f,r=0,st=1){c.beginPath();c.ellipse(x,y,rx,ry,r,0,T2);if(f){c.fillStyle=f;c.fill()}if(st){c.lineWidth=2.4;c.strokeStyle=INK;c.stroke()}},
    p(d,f,st=1,w=2.4,sc=INK){const q=new Path2D(d);if(f){c.fillStyle=f;c.fill(q)}if(st){c.lineWidth=w;c.strokeStyle=sc;c.lineJoin=c.lineCap='round';c.stroke(q)}},
    l(d,s,w){const q=new Path2D(d);c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(q)},
    eyes(y,gap,r=4.2,col=INK,mood=0){for(const s of[-1,1]){c.beginPath();c.ellipse(s*gap,y,r*.86,r,0,0,T2);c.fillStyle=col;c.fill();c.beginPath();c.arc(s*gap+1.2,y-1.6,r*.36,0,T2);c.fillStyle='#fff';c.fill();
      if(mood){c.beginPath();c.moveTo(s*(gap+5),y-r-4);c.lineTo(s*(gap-4),y-r-1);c.strokeStyle=INK;c.lineWidth=2.4;c.lineCap='round';c.stroke()}}},
    blush(y,gap){for(const s of[-1,1]){c.beginPath();c.ellipse(s*gap,y,4.4,2.6,0,0,T2);c.fillStyle='rgba(235,90,90,.38)';c.fill()}},
    nose(y,w=3,col=INK){c.beginPath();c.ellipse(0,y,w,w*.7,0,0,T2);c.fillStyle=col;c.fill();c.beginPath();c.moveTo(-4,y+4);c.quadraticCurveTo(-2,y+7,0,y+3.5);c.quadraticCurveTo(2,y+7,4,y+4);c.strokeStyle=INK;c.lineWidth=1.8;c.stroke()},
  }}
// 길별 차림새: [모자, 옷 색, 무기]
const LOOK={
 squirrel:[['helmet','#8a5a2b','rock'],['band','#e2483d','acorns'],['leaf','#3f8a4a','sling']],
 rabbit:[['moon','#6a7fd0','moon'],['band','#e2483d','mallet'],['hood','#3b3f66','mill']],
 mole:[['helmet','#d08a2a','bombbig'],['goggles','#4a5d6e','harpoon'],['flame','#c4392c','firework']],
 hedgehog:[['flame','#d9482b','fire'],['band','#3c78b5','blade'],['leaf','#6b8f3a','burr']],
 penguin:[['crown2','#8fd4ee','ice'],['hood','#e8eef4','snow'],['helmet','#5b7fae','cannon']],
 spider:[['flask','#6fae3a','poison'],['veil','#d0a0d8','web'],['crown2','#8a5aa8','web']],
 owl:[['goggles','#8a3b2c','gun'],['gat','#d7a63a','gun'],['helmet','#50555f','gun']],
 turtle:[['dragon','#3d7f56','cannon'],['pirate','#7a2f2f','cannon'],['gat','#3a6fa5','flag']],
 magpie:[['goggles','#3a6fa5','feather'],['helmet','#8a3b2c','bomb'],['flower','#e58fb0','feather']],
 elephant:[['flame','#d9482b','water'],['helmet','#d9482b','water'],['flower','#58a8d8','water']],
 tiger:[['helmet','#5c5f69','claw'],['band','#e8e8e8','claw'],['hood','#403048','claw']],
 fox:[['gat','#6a4aa8','orb'],['flame','#3f8fe0','orb'],['hood','#2f4a4a','orb']],
 imugi:[['horns','#f0c040','orb2'],['cloud','#9fc4d8','orb2'],['horns','#e2483d','orb2']],
 goblin:[['sun','#f2a51f','club'],['horns','#4a5d8e','club'],['hood','#2d2440','club']],
 raccoon:[['straw','#c9512f','potion'],['goggles','#6fae3a','potion'],['gat','#d7a63a','potion']],
 bear:[['straw','#e0b040','honey'],['gat','#3f6f5a','coin'],['band','#c9512f','honey']],
 jangseung:[['drum','#c4392c','x'],['eye','#3c78b5','x'],['roof','#3f6f5a','x']],
 beaver:[['helmet','#d08a2a','log'],['band','#3c78b5','log'],['leaf','#4a7a3a','log']],
};
let hat=function(q,c,kind,col,y,w){ // y: 머리 꼭대기, w: 머리 반폭
  switch(kind){
    case'band':q.p(`M${-w},${y+13} Q0,${y+5} ${w},${y+13} L${w},${y+18} Q0,${y+10} ${-w},${y+18}Z`,col);q.p(`M${w-2},${y+14} l10,-5 l-2,8 l5,3 l-12,-1Z`,col);break;
    case'helmet':q.p(`M${-w-1},${y+14} Q${-w},${y-9} 0,${y-10} Q${w},${y-9} ${w+1},${y+14} Q0,${y+5} ${-w-1},${y+14}Z`,col);q.p(`M-3,${y-9} L0,${y-19} L3,${y-9}Z`,'#f2c84b');q.l(`M${-w+6},${y+4} Q${-w+8},${y-4} -6,${y-6}`,'rgba(255,255,255,.55)',2.5);break;
    case'leaf':q.p(`M0,${y+3} Q-16,${y-4} -17,${y-17} Q-2,${y-16} 0,${y+3}Z`,col);q.p(`M0,${y+3} Q14,${y-6} 13,${y-19} Q-1,${y-14} 0,${y+3}Z`,shade(col,.25));break;
    case'moon':q.p(`M-13,${y-18} A13,13 0 1 0 13,${y-18} A16,16 0 0 1 -13,${y-18}Z`,'#ffe89a');break;
    case'hood':q.p(`M${-w-4},${y+22} Q${-w-6},${y-7} 0,${y-13} Q${w+6},${y-7} ${w+4},${y+22} Q${w-3},${y+5} 0,${y+4} Q${-w+3},${y+5} ${-w-4},${y+22}Z`,col);break;
    case'goggles':q.p(`M${-w},${y+8} Q0,${y} ${w},${y+8}`,null,1,4,col);for(const s of[-1,1])q.e(s*8,y+4,7,6.4,'#bfe6f2');q.l(`M-11,${y+2} l4,-2 M5,${y+2} l4,-2`,'#fff',2);break;
    case'flame':q.p(`M-13,${y+6} Q-18,${y-8} -8,${y-15} Q-8,${y-7} -3,${y-8} Q-4,${y-20} 6,${y-25} Q4,${y-14} 11,${y-12} Q17,${y-3} 12,${y+6} Q0,${y+1} -13,${y+6}Z`,col);q.p(`M-6,${y+3} Q-8,${y-6} 1,${y-13} Q2,${y-6} 6,${y-4} Q8,${y+1} 5,${y+3}Z`,'#ffd65a',0);break;
    case'crown2':case'crown':q.p(`M-14,${y+6} L-17,${y-11} L-7,${y-3} L0,${y-16} L7,${y-3} L17,${y-11} L14,${y+6} Q0,${y+1} -14,${y+6}Z`,kind==='crown'?'#f6c83c':col);q.e(0,y-1,3,3,'#e2483d');break;
    case'flask':q.p(`M-5,${y+4} V${y-6} H5 V${y+4}Z`,'#dff3e4');q.e(0,y-1,3.4,3.4,col,0,0);break;
    case'veil':q.p(`M${-w-3},${y+20} Q${-w-3},${y-6} 0,${y-9} Q${w+3},${y-6} ${w+3},${y+20} Q${w-4},${y+4} 0,${y+4} Q${-w+4},${y+4} ${-w-3},${y+20}Z`,'rgba(240,225,248,.75)');q.e(0,y-6,4,4,col);break;
    case'gat':q.e(0,y+5,w+13,6,'#23202a');q.p(`M-11,${y+4} L-9,${y-15} Q0,${y-18} 9,${y-15} L11,${y+4} Q0,${y+8} -11,${y+4}Z`,'#2f2b38');q.l(`M-10,${y+1} Q0,${y+5} 10,${y+1}`,col,3.5);break;
    case'dragon':q.p(`M-12,${y+4} l-7,-16 l9,6 l2,-10 l6,8 l6,-10 l3,11 l10,-6 l-6,17Z`,col);break;
    case'pirate':q.p(`M${-w-6},${y+8} Q${-w},${y-14} 0,${y-9} Q${w},${y-14} ${w+6},${y+8} Q0,${y-1} ${-w-6},${y+8}Z`,'#2f2b38');q.e(0,y-2,4,4,'#fff',0,0);break;
    case'flower':q.p('M0,0',null,0);for(let i=0;i<5;i++){const a=i/5*T2-1.57;q.e(9+Math.cos(a)*6,y+1+Math.sin(a)*6,4.6,4.6,col)}q.e(9,y+1,3.6,3.6,'#ffd65a');break;
    case'horns':for(const s of[-1,1])q.p(`M${s*6},${y+4} Q${s*9},${y-9} ${s*17},${y-15} Q${s*17},${y-3} ${s*14},${y+6}Z`,col);break;
    case'cloud':for(const[a,b,r]of[[-10,2,7],[0,-4,9],[10,1,7]])q.e(a,y+b,r,r*.8,'#eef6fb');break;
    case'sun':for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI;q.p(`M${Math.cos(a-.12)*15},${y+6+Math.sin(a-.12)*13} L${Math.cos(a)*27},${y+6+Math.sin(a)*24} L${Math.cos(a+.12)*15},${y+6+Math.sin(a+.12)*13}Z`,'#ffd04a')}break;
    case'straw':q.e(0,y+6,w+10,6,'#e3c178');q.p(`M-14,${y+5} Q0,${y-19} 14,${y+5}Z`,'#edd08c');q.l(`M-12,${y+3} Q0,${y+7} 12,${y+3}`,col,3);break;
  }}
let weapon=function(q,c,kind,T,col){const k=T>=3?1.25:1;c.save();c.translate(27,10);c.scale(k,k);
  switch(kind){
    case'rock':q.e(0,0,9,9,'#a87038');q.p('M-9,-3 Q0,-13 9,-3 Q0,1 -9,-3Z','#6d4a26');break;
    case'acorns':q.e(-3,3,6,7,'#c98a45');q.p('M-9,1 Q-3,-8 3,1Z','#6d4a26');q.e(6,-4,5,6,'#c98a45');q.p('M1,-6 Q6,-13 11,-6Z','#6d4a26');break;
    case'sling':q.l('M0,14 V0 M0,0 L-6,-10 M0,0 L6,-10',INK,6);q.l('M0,14 V0 M0,0 L-6,-10 M0,0 L6,-10','#a06a35',3.4);q.l('M-6,-10 Q0,-4 6,-10','#e2483d',2);break;
    case'moon':q.p('M-6,-13 A14,14 0 1 1 -6,13 A17,17 0 0 0 -6,-13Z',T>=3?'#a9c4ff':'#ffe89a');break;
    case'mallet':q.l('M0,16 V-8',INK,6);q.l('M0,16 V-8','#b0793f',3.4);q.p('M-10,-15 h20 v11 h-20Z','#d9a86a');break;
    case'mill':q.e(0,0,12,12,'#a9adb5');q.e(0,0,4,4,'#6c7078');q.l('M-8,0 h3 M5,0 h3 M0,-8 v3 M0,5 v3','#6c7078',2);break;
    case'bombbig':case'bomb':q.e(0,2,9,9,'#3a3743');q.l('M4,-6 q3,-6 8,-5','#c9a15a',2.6);q.e(13,-11,2.6,2.6,'#ffb52e',0,0);q.l('M-5,-1 q1,-4 4,-4','#fff',2);break;
    case'harpoon':q.p('M-8,-4 h16 v9 h-16Z','#5f6b78');q.p('M8,-3 h8 l-3,-4 l10,5 l-10,5 l3,-3 h-8Z','#cfd6dc');break;
    case'firework':q.p('M-5,12 V-7 L0,-16 L5,-7 V12Z','#e2483d');q.l('M-5,0 h10 M-5,5 h10','#ffd65a',2.4);break;
    case'gun':q.p('M-22,2 L18,-5 L18,-1 L-6,6 L-10,14 L-17,13 L-14,6Z','#7a4a26');q.l('M-8,0 L24,-6',INK,5);q.l('M-8,0 L24,-6','#9aa2ad',2.6);if(T>=3)q.e(-2,-6,4,3,'#bfe6f2');break;
    case'claw':for(const i of[-6,0,6])q.p(`M${i-2},-2 Q${i+6},-12 ${i+9},-15 Q${i+7},-4 ${i+3},2Z`,T>=3?'#dfe7ef':'#fff');break;
    case'orb':q.e(0,0,8.5,8.5,T>=3?'#c79bff':'#8fe0ff');q.e(-2.5,-3,2.6,2,'#fff',0,0);break;
    case'orb2':q.e(0,-2,8,8,'#ffd65a');q.e(-2,-5,2.6,2,'#fff',0,0);break;
    case'club':q.p('M-4,16 L-7,-10 Q0,-20 7,-10 L4,16Z',T>=3?'#f2b21f':'#a9743a');for(const[a,b]of[[-3,-9],[3,-6],[-2,-1]])q.e(a,b,1.8,1.8,'#5a3a1c',0,0);break;
    case'potion':q.p('M-3,-12 h6 v6 l6,9 q2,8 -9,8 q-11,0 -9,-8 l6,-9Z','#e8f4ee');q.p('M-7,3 h14 q3,7 -7,7 q-10,0 -7,-7Z',T>=3?'#e2483d':'#7cc34a',0);break;
    case'honey':q.p('M-9,-4 h18 q4,16 -9,16 q-13,0 -9,-16Z','#d99a3a');q.p('M-10,-7 h20 v5 h-20Z','#f6e0a4');break;
    case'coin':q.e(0,0,9,9,'#f2c33c');q.p('M-3,-3 h6 v6 h-6Z','#8a6418');break;
    case'log':q.p('M-10,-4 h18 v9 h-18Z','#9a6636');q.e(8,.5,3,4.6,'#e3bd86');for(const i of[-6,0])q.p(`M${i-2},-4 l2,-7 l2,7Z`,'#cfd6dc');break;
    case'ice':case'snow':q.l('M0,-10 V10 M-9,-5 L9,5 M-9,5 L9,-5',INK,5);q.l('M0,-10 V10 M-9,-5 L9,5 M-9,5 L9,-5','#c9f0ff',2.8);break;
    case'cannon':q.p('M-10,-6 L14,-9 V9 L-10,6Z','#5b6b80');q.e(14,0,3.5,9,'#2c333f');break;
    case'web':case'poison':q.e(0,0,8,8,kind==='poison'?'#a7dc6a':'#f5f1fa');q.l('M-7,0 H7 M0,-7 V7 M-5,-5 L5,5 M-5,5 L5,-5','rgba(90,60,110,.55)',1.4);break;
    case'feather':q.p('M-8,9 Q-6,-10 9,-13 Q8,3 -8,9Z','#e8f0f6');q.l('M-8,10 L5,-8',INK,1.6);break;
    case'burr':q.e(0,0,7,7,'#7c5a30');for(let i=0;i<8;i++){const a=i/8*T2;q.l(`M${Math.cos(a)*7},${Math.sin(a)*7} L${Math.cos(a)*12},${Math.sin(a)*12}`,INK,2)}break;
    case'fire':q.p('M-7,8 Q-12,-4 0,-15 Q0,-6 6,-6 Q11,3 5,9Z','#f28a2e');q.p('M-3,8 Q-5,0 1,-5 Q5,3 2,8Z','#ffe07a',0);break;
    case'blade':q.p('M-6,8 L-4,-14 L3,-16 L4,8Z','#dfe7ef');q.l('M-9,9 h16',INK,4);break;
    case'fan':q.p('M0,12 L-14,-6 Q0,-19 14,-6Z','#f4efe0');q.l('M0,12 L-7,-11 M0,12 V-13 M0,12 L7,-11',INK,1.6);q.e(0,-5,4,4,'#d2402f',0,0);break;
    case'book':q.p('M-9,-8 h18 v18 h-18Z','#5a2430');q.l('M-5,-3 h10 M-5,1 h10','#e9dcc0',2);break;
    case'lotus':for(const a of[-.9,-.45,0,.45,.9]){c.save();c.rotate(a);q.p('M0,9 Q-9,-4 0,-15 Q9,-4 0,9Z','#f7a8c4',1,1.6);c.restore()}break;
    case'gourd':q.e(0,5,9,8,'#e6c06a');q.e(0,-6,5.5,5.5,'#e6c06a');break;
    case'garlic':q.p('M0,-12 Q-12,0 -8,8 Q0,13 8,8 Q12,0 0,-12Z','#fbf6ea');q.l('M0,-10 V9 M-3,-6 Q-6,2 -4,9 M3,-6 Q6,2 4,9','#c9bfa8',1.4);break;
    case'peach':q.e(0,0,9,9,'#f9b48f');q.l('M0,-9 Q3,0 0,8','#e07a5a',1.6);q.p('M0,-9 q6,-8 11,-4 q-4,6 -11,4Z','#69a84a');break;
  }c.restore()}
const feet=(q,col)=>{q.e(-10,37,8,5,col);q.e(10,37,8,5,col)};
const robe=(q,col,y=8)=>{q.p(`M-15,${y} Q-22,26 -18,37 Q0,42 18,37 Q22,26 15,${y} Q0,${y+5} -15,${y}Z`,col);q.l(`M-6,${y+3} L3,20 L3,37`,'rgba(255,255,255,.75)',2.6)};
const BODY={
 squirrel(q,c,l){q.p('M12,34 Q44,34 40,2 Q38,-22 20,-20 Q30,-8 22,6 Q16,18 12,34Z','#d98a45');q.l('M20,28 Q34,20 31,0','#f1b878',5);feet(q,'#8f4c1e');q.e(0,20,17,18,'#b9682d');q.e(0,24,10,12,'#f3d9b4',0,0);for(const s of[-1,1])q.p(`M${s*8},-24 Q${s*14},-44 ${s*20},-36 Q${s*22},-26 ${s*18},-18Z`,'#b9682d');q.e(0,-10,22,19,'#c4733a');q.e(0,-3,13,10,'#f3d9b4',0,0);q.eyes(-10,9.5,4.6);q.nose(-3);q.blush(-2,16);q.e(-18,16,6,7,'#b9682d')},
 rabbit(q,c,l){feet(q,'#e0d6ea');for(const s of[-1,1]){q.p(`M${s*5},-24 Q${s*4},-54 ${s*13},-56 Q${s*21},-52 ${s*16},-22Z`,'#f5f0fa');q.p(`M${s*9},-28 Q${s*8},-46 ${s*13},-48 Q${s*16},-44 ${s*13},-26Z`,'#f6b8c8',0)}q.e(0,20,16,18,'#f5f0fa');robe(q,'#7f8fd8',12);q.e(0,-10,21,18,'#fbf8ff');q.eyes(-10,9,4.6,'#a8304a');q.nose(-3,2.6,'#e77a93');q.blush(-3,15);q.e(-18,17,6,6,'#fbf8ff')},
 mole(q,c,l){q.e(0,36,28,8,'#7a5838');feet(q,'#e9a2a2');q.e(0,18,20,20,'#6d5344');q.e(0,22,12,13,'#a58a74',0,0);q.e(0,-9,21,18,'#7a5f4e');q.eyes(-13,8,3.2);q.e(0,-3,11,8,'#f0b6ac');q.e(0,-6,4.6,3.4,'#c25a62');for(const s of[-1,1]){q.e(s*20,16,8,7,'#f0b6ac');q.l(`M${s*12},-2 l${s*9},-2 M${s*12},1 l${s*9},2`,INK,1.4)}},
 hedgehog(q,c,l){let d='';for(let i=0;i<=15;i++){const a=Math.PI*.86+i/15*Math.PI*1.28;const r=i%2?28:41;d+=(i?'L':'M')+(Math.cos(a)*r).toFixed(1)+','+(4+Math.sin(a)*r).toFixed(1)}q.p(d+'Z',l&&l[0]==='flame'?'#a33a24':'#5f4b3c');feet(q,'#c99a78');q.e(0,16,20,19,'#e8c9a4');q.e(0,-2,17,15,'#f3dcbc');q.eyes(-4,8,4.4);q.nose(4,3.4);q.blush(4,13)},
 penguin(q,c,l){feet(q,'#f29a2e');q.e(0,10,22,28,'#33475e');q.e(0,16,15,20,'#f6fafc',0,0);q.e(0,-10,19,17,'#33475e');q.p('M-13,-8 Q-9,-19 0,-12 Q9,-19 13,-8 Q10,4 0,3 Q-10,4 -13,-8Z','#f6fafc',0);q.eyes(-9,7,4);q.p('M-5,-5 h10 L0,2Z','#f29a2e');q.blush(-2,11);q.p('M-21,4 Q-34,14 -28,26 Q-20,22 -19,14Z','#33475e');q.p('M-14,4 Q0,11 14,4 L14,9 Q0,16 -14,9Z','#d2402f')},
 spider(q,c,l){for(const s of[-1,1])for(let i=0;i<4;i++)q.l(`M${s*14},${12+i*5} Q${s*(32+i*2)},${-6+i*11} ${s*(36-i*2)},${20+i*7}`,INK,3.4);q.e(0,20,19,17,'#5a3a5e');q.p('M-6,14 L0,24 L6,14 L0,8Z','#e0567a',0);q.e(0,-6,20,17,'#6b476f');q.p('M-20,-8 Q-16,-27 0,-25 Q16,-27 20,-8 Q8,-15 0,-14 Q-8,-15 -20,-8Z','#2b2230');q.e(-15,-21,6,6,'#2b2230');q.e(15,-21,6,6,'#2b2230');q.eyes(-5,8,4.6);q.e(-3,-11,1.6,1.6,INK,0,0);q.e(3,-11,1.6,1.6,INK,0,0);q.l('M-3,3 Q0,6 3,3',INK,2);q.blush(1,14)},
 owl(q,c,l){feet(q,'#e0a030');q.e(0,12,22,26,'#7c5b3c');q.e(0,18,14,17,'#e6cda4',0,0);q.l('M-8,12 q3,4 6,0 M2,12 q3,4 6,0 M-4,20 q3,4 6,0','#a5814f',2);for(const s of[-1,1])q.p(`M${s*10},-24 L${s*22},-37 L${s*21},-14Z`,'#6a4b2f');q.e(0,-12,22,17,'#8f6b46');for(const s of[-1,1]){q.e(s*9,-12,9.4,9.4,'#fdf3d8');q.e(s*9,-12,4.8,4.8,INK,0,0);q.e(s*9+1.6,-14,1.8,1.8,'#fff',0,0)}q.p('M-3.5,-7 h7 L0,1Z','#e0a030');q.p('M-22,4 Q-32,18 -22,32 Q-14,20 -17,6Z','#6a4b2f')},
 turtle(q,c,l){q.p('M-42,14 Q-36,38 0,38 Q36,38 42,14Z','#8a5a34');q.l('M-38,21 H38 M-32,29 H32','#6a4224',2);q.p('M-34,14 Q-32,-20 0,-22 Q32,-20 34,14Z','#4b6a4c');for(const[a,b]of[[-18,-4],[0,-10],[18,-4],[-9,6],[9,6]])q.p(`M${a-7},${b+3} L${a},${b-7} L${a+7},${b+3} L${a},${b+8}Z`,'#6b8c66',1,1.4);q.p('M30,12 Q32,-10 44,-16 Q54,-14 52,-2 Q50,6 40,16Z','#5f8a5c');q.e(45,-8,2.6,3,INK,0,0);q.p('M50,-6 l8,2 l-7,4Z','#e2483d');for(const x of[-22,-6,10])q.e(x,20,4,4,'#2c2a33')},
 magpie(q,c,l){q.e(0,32,26,10,'#8f6a3c');q.l('M-24,30 L20,38 M-18,38 L24,29 M-8,28 L8,40','#6a4a26',2.4);q.p('M-10,22 Q-38,22 -42,8 Q-24,8 -12,10Z','#1d3a5c');q.e(0,14,18,17,'#22303f');q.e(0,19,12,11,'#f7fafc',0,0);q.e(0,-9,18,16,'#22303f');for(const s of[-1,1])q.e(s*7.5,-10,6,6.4,'#fff',0,0);q.eyes(-10,7.5,4,'#0c0f14');q.p('M-4,-5 L12,0 L-4,3Z','#3b3b44');q.p('M12,6 Q28,8 26,24 Q16,22 10,16Z','#2f5f9a')},
 elephant(q,c,l){feet(q,'#7489a0');q.e(0,18,23,20,'#8fa3b5');q.e(0,24,13,12,'#b9c8d6',0,0);for(const s of[-1,1]){q.e(s*25,-10,14,17,'#8fa3b5');q.e(s*25,-9,8,11,'#e7b9c0',0,0)}q.e(0,-10,20,18,'#9db0c1');q.eyes(-13,9,3.8);q.p('M-6,-5 Q-7,12 8,14 Q22,15 24,4 L31,7 Q28,24 8,23 Q-14,20 6,-4','#9db0c1');q.blush(-5,14);q.l('M0,4 q3,1 6,0 M2,10 q3,-1 5,-3','#7489a0',1.6)},
 tiger(q,c,l){q.p('M14,30 Q38,32 34,8 Q32,2 28,6 Q31,24 12,24Z','#e08a2e');feet(q,'#c8741f');q.e(0,20,20,19,'#e08a2e');q.e(0,25,11,12,'#fff3df',0,0);q.l('M-19,16 l7,2 M-18,24 l6,1 M19,16 l-7,2 M18,24 l-6,1',INK,3);for(const s of[-1,1]){q.e(s*17,-25,7,7,'#e08a2e');q.e(s*17,-25,3.4,3.4,'#fff3df',0,0)}q.e(0,-9,24,20,'#ee9a3a');q.e(0,-1,14,9,'#fff3df',0,0);q.l('M0,-28 V-19 M-6,-27 l2,7 M6,-27 l-2,7 M-24,-10 l8,1 M-23,-3 l7,0 M24,-10 l-8,1 M23,-3 l-7,0',INK,3);q.eyes(-10,10,4.8,INK,1);q.nose(-3,3.8,'#d2574a');q.e(-20,18,8,7,'#ee9a3a')},
 fox(q,c,l,T){const n=T>=5?9:T>=3?5:3;for(let i=0;i<n;i++){const a=-1.57+(i-(n-1)/2)*(n>5?.32:n>3?.42:.62);c.save();c.translate(0,20);c.rotate(a+1.57);q.p('M-5,0 Q-13,-26 0,-48 Q13,-26 5,0Z','#f0cf94');q.p('M-6,-34 Q-3,-44 0,-48 Q3,-44 6,-34 Q0,-29 -6,-34Z','#fff',0);c.restore()}feet(q,'#c98f4a');q.e(0,20,15,18,'#e9b872');robe(q,'#c94a5a',12);for(const s of[-1,1]){q.p(`M${s*6},-24 L${s*20},-42 L${s*21},-14Z`,'#e9b872');q.p(`M${s*11},-24 L${s*18},-34 L${s*18},-17Z`,'#7a3f35',0)}q.p('M-22,-12 Q-20,-28 0,-28 Q20,-28 22,-12 Q16,4 0,8 Q-16,4 -22,-12Z','#efc384');q.p('M-17,-5 Q-8,-8 0,2 Q8,-8 17,-5 Q10,6 0,8 Q-10,6 -17,-5Z','#fff',0);q.l('M-13,-11 q4,-4 8,0 M5,-11 q4,-4 8,0',INK,2.8);q.e(0,3,2.6,2,INK,0,0);q.e(0,-20,2.4,3.4,'#d2402f',0,0)},
 imugi(q,c,l,T){const m=T>=5?'#3fb58a':'#3c8f8a';q.l('M-26,34 Q-40,16 -14,16 Q26,16 24,32 Q22,42 0,38 Q-20,34 -8,24',INK,19);q.l('M-26,34 Q-40,16 -14,16 Q26,16 24,32 Q22,42 0,38 Q-20,34 -8,24',m,14.5);q.l('M-14,16 Q26,16 24,32 Q22,42 0,38','rgba(255,255,255,.28)',4);q.l('M-6,22 Q-12,4 0,-4',INK,21);q.l('M-6,22 Q-12,4 0,-4',m,16.5);q.e(0,-12,22,17,m);q.e(0,-4,15,8,'#cfeee0',0,0);q.eyes(-14,10,4.8,'#7a1f2a',1);q.e(-4,-6,1.3,1.3,INK,0,0);q.e(4,-6,1.3,1.3,INK,0,0);q.l('M-8,0 Q0,5 8,0',INK,2);q.l('M-16,-4 Q-32,-2 -34,8 M16,-4 Q32,-2 34,8','#e0b040',2.4);for(const s of[-1,1])q.p(`M${s*8},-26 q${s*2},-10 ${s*8},-12 q${s*1},7 ${s*-1},14Z`,'#e8dcb8')},
 goblin(q,c,l){feet(q,'#8a2f26');q.e(0,19,20,19,'#c14a3c');q.p('M-20,18 Q0,28 20,18 L22,34 Q0,42 -22,34Z','#e0a83a');q.l('M-14,24 l4,8 M-2,27 l3,8 M10,25 l3,7',INK,3);q.e(0,-10,23,20,'#cf5a4a');q.p('M-23,-14 Q-24,-34 0,-33 Q24,-34 23,-14 Q14,-22 8,-18 Q0,-25 -8,-18 Q-15,-22 -23,-14Z','#2b2230');q.p('M-5,-30 Q0,-50 5,-30Z','#f3e2b0');q.eyes(-9,9.5,5,INK,1);q.e(0,-3,4.6,3.6,'#b03c30');q.p('M-10,3 Q0,10 10,3 Q0,5 -10,3Z','#fff');q.p('M-8,4 l2,-5 l2,5Z M8,4 l-2,-5 l-2,5Z','#fff',1,1.4);q.e(-20,14,7,7,'#cf5a4a')},
 raccoon(q,c,l){q.p('M12,32 Q40,34 40,12 Q36,2 28,8 Q30,22 12,24Z','#6f6a63');q.l('M26,28 l4,-8 M36,22 l-6,-5','#3a3733',4);feet(q,'#3a3733');q.e(0,19,19,19,'#7d776f');q.p('M-13,12 h26 l2,24 q-15,5 -30,0Z','#f0e6d0');for(const s of[-1,1])q.e(s*15,-25,7,7,'#5a554f');q.e(0,-10,23,18,'#8d877e');q.p('M-22,-12 Q-12,-20 -3,-10 Q-6,-1 -16,-2Z M22,-12 Q12,-20 3,-10 Q6,-1 16,-2Z','#3a3733',0);q.e(0,-2,8,6.5,'#f3ede2',0,0);q.eyes(-9.5,10,4,'#111');for(const s of[-1,1])q.e(s*10+1,-11,1.7,1.7,'#fff',0,0);q.nose(-5,3.2);q.e(-19,16,6,6,'#5a554f')},
 bear(q,c,l){feet(q,'#6f4526');for(const s of[-1,1]){q.e(s*17,-26,8,8,'#8c5a33');q.e(s*17,-26,4,4,'#d9a877',0,0)}q.e(0,18,24,22,'#8c5a33');q.e(0,23,14,14,'#d9a877',0,0);q.e(0,-9,24,20,'#9a6539');q.e(0,-2,11,8.5,'#e6bd8d',0,0);q.eyes(-12,10,4);q.nose(-5,4);q.blush(-3,17);q.e(-22,15,8,8,'#9a6539')},
 jangseung(q,c,l){q.p('M-15,42 L-18,-36 Q0,-46 18,-36 L15,42Z','#a4703e');q.l('M-12,38 L-14,-30 M12,38 L13,-30','#865728',2);q.p('M-20,-32 Q0,-48 20,-32 L22,-24 Q0,-34 -22,-24Z','#5c3a1e');for(const s of[-1,1]){q.e(s*8,-15,7.5,7.5,'#fff');q.e(s*8,-15,3,3,INK,0,0);q.p(`M${s*2},-24 L${s*17},-29 L${s*17},-24Z`,INK,0)}q.p('M-4,-13 L-6,0 Q0,5 6,0 L4,-13Z','#c58a50');q.p('M-12,6 Q0,2 12,6 Q13,17 0,17 Q-13,17 -12,6Z','#d2402f');q.p('M-11,7 h22 l-2,5 h-18Z','#fff');q.l('M-6,7 v5 M0,7 v5 M6,7 v5',INK,1.4);q.p('M-7,21 h14 v17 h-14Z','#e8d3a8',1,1.6);q.l('M-3,25 h6 M0,25 v9 M-3,30 h6',INK,1.8)},
 beaver(q,c,l){q.p('M10,34 Q44,42 44,22 Q36,12 12,24Z','#5a3a22');q.l('M22,30 l12,-9 M28,35 l11,-9','#7d5638',2);feet(q,'#5a3a22');q.e(0,19,20,19,'#80502f');q.e(0,24,12,12,'#c99a6a',0,0);for(const s of[-1,1])q.e(s*16,-24,6,6,'#80502f');q.e(0,-9,22,18,'#935f39');q.eyes(-13,9,4);q.e(0,-3,12,8,'#d3a878',0,0);q.nose(-7,4);q.p('M-5,1 h10 v9 h-10Z','#fff');q.l('M0,1 v9',INK,1.6);q.e(-20,16,7,7,'#935f39')},
 // 영웅
 hong(q,c){feet(q,'#2b2230');robe(q,'#2f6fb0',8);q.l('M-17,22 Q0,27 17,22','#d2402f',4);q.e(0,-12,19,18,'#f7d9ba');q.p('M-19,-10 Q-22,-30 0,-30 Q22,-30 19,-10 Q12,-20 0,-19 Q-12,-20 -19,-10Z','#2b2230');q.p('M-19,-19 Q0,-26 19,-19 L19,-14 Q0,-21 -19,-14Z','#d2402f');q.p('M17,-18 l16,-7 l-3,8 l7,4 l-18,1Z','#d2402f');q.e(0,-35,5,6,'#2b2230');q.eyes(-9,7.5,4.2,INK,1);q.l('M-4,0 Q1,3 5,-1',INK,2);q.blush(-2,13);weapon(q,c,'fan',1)},
 fairy(q,c){q.p('M-14,6 Q-46,-20 -34,-34 Q-24,-20 -10,-2Z M14,6 Q46,-20 34,-34 Q24,-20 10,-2Z','rgba(255,214,232,.85)');q.p('M-13,8 Q-26,30 -20,40 Q0,45 20,40 Q26,30 13,8Z','#f4a6c4');q.p('M-13,8 Q0,16 13,8 L11,19 Q0,24 -11,19Z','#fff4d6');q.e(0,-11,18,17,'#fbe0c8');q.p('M-18,-9 Q-21,-30 0,-29 Q21,-30 18,-9 Q10,-21 0,-18 Q-10,-21 -18,-9Z','#2b2230');q.e(-10,-31,7,7,'#2b2230');q.e(10,-31,7,7,'#2b2230');q.p('M-4,-30 L0,-39 L4,-30Z','#f6c83c');q.eyes(-9,7,4.2);q.l('M-3,-1 Q0,2 3,-1','#c4392c',2);q.blush(-3,12);weapon(q,c,'peach',1)},
 heungbu(q,c){feet(q,'#8a6a3a');robe(q,'#efe6cf',8);q.p('M-14,24 l8,-1 l1,8 l-8,1Z','#c9a15a',1,1.4);q.e(0,-11,20,18,'#f3cfa6');q.p('M-20,-12 Q-20,-29 0,-29 Q20,-29 20,-12 Q0,-22 -20,-12Z','#2b2230');q.p('M-20,-18 Q0,-26 20,-18 L20,-13 Q0,-21 -20,-13Z','#fbf6ea');q.e(0,-33,5,6,'#2b2230');q.l('M-11,-8 q4,-5 8,0 M3,-8 q4,-5 8,0',INK,2.8);q.p('M-6,-1 Q0,7 6,-1Z','#a83a35');q.blush(-2,14);weapon(q,c,'gourd',1)},
 shim(q,c){for(const a of[-1.1,-.55,0,.55,1.1]){c.save();c.translate(0,40);c.rotate(a);q.p('M0,4 Q-15,-14 0,-34 Q15,-14 0,4Z','#f7b3cb');c.restore()}q.p('M-12,8 Q-24,28 -17,36 Q0,40 17,36 Q24,28 12,8Z','#5fb7c9');q.p('M-12,8 Q0,15 12,8 L10,18 Q0,22 -10,18Z','#fdf6e4');q.e(0,-11,18,17,'#fbe0c8');q.p('M-18,-8 Q-22,-30 0,-29 Q22,-30 18,-8 Q8,-21 0,-20 Q-8,-21 -18,-8Z','#2b2230');q.p('M15,-10 Q26,6 19,20 Q14,8 13,-4Z','#2b2230');q.p('M18,16 l6,6 l-8,1Z','#d2402f');q.eyes(-9,7,4.2);q.l('M-3,-1 Q0,2 3,-1','#c4392c',2);q.blush(-3,12);weapon(q,c,'lotus',1)},
 reaper(q,c){robe(q,'#25222e',6);q.p('M-15,8 Q-24,28 -20,40 Q0,45 20,40 Q24,28 15,8Z','#25222e');q.l('M-5,10 L2,22 V40','#b9b4c6',2.4);q.e(0,-9,18,17,'#e6e2ea');q.e(0,-20,34,7.5,'#17151d');q.p('M-12,-21 L-10,-43 Q0,-46 10,-43 L12,-21 Q0,-16 -12,-21Z','#201d28');q.l('M-15,-15 Q-18,4 -12,14 M15,-15 Q18,4 12,14','#17151d',1.8);q.e(-7,-8,4.4,5,'#17151d',0,0);q.e(7,-8,4.4,5,'#17151d',0,0);q.e(-7,-8,1.9,1.9,'#8fe0ff',0,0);q.e(7,-8,1.9,1.9,'#8fe0ff',0,0);q.l('M-4,1 H4',INK,2);weapon(q,c,'book',1)},
 ungnyeo(q,c){for(const s of[-1,1]){q.e(s*17,-27,8,8,'#7a4a35');q.e(s*17,-27,4,4,'#d9a877',0,0)}feet(q,'#5a3425');robe(q,'#a83a35',8);q.p('M-20,6 Q0,18 20,6 L23,18 Q0,28 -23,18Z','#7a4a35');q.e(0,-10,20,18,'#f0c9a4');q.p('M-20,-8 Q-24,-31 0,-31 Q24,-31 20,-8 Q12,-22 0,-20 Q-12,-22 -20,-8Z','#7a4a35');q.eyes(-9,8,4.2,INK,1);q.l('M-4,0 Q0,3 4,0',INK,2);q.blush(-2,14);weapon(q,c,'garlic',1)},
};
const HEADY={squirrel:-28,rabbit:-27,mole:-26,hedgehog:-17,penguin:-26,spider:-24,owl:-28,turtle:-20,magpie:-25,elephant:-28,tiger:-28,fox:-27,imugi:-28,goblin:-30,raccoon:-27,bear:-28,jangseung:-40,beaver:-26};
const HEADW={squirrel:19,rabbit:18,mole:18,hedgehog:15,penguin:17,spider:18,owl:19,turtle:18,magpie:16,elephant:18,tiger:20,fox:18,imugi:18,goblin:20,raccoon:20,bear:20,jangseung:19,beaver:19};
// 자기 몸에 단계 표현이 들어 있는 타워
const RIG=new Set(['wizard','vampire','tesla','golem','clock','core','drone','glitch','tank','missile','radio','mudang','seal','doll','ufo','hole','sat','drake']);
// 타워 한 기를 (0,0) 중심, 대략 100×100 크기로 그린다
let FORMING=false;
function drawTower(c,type,up=[0,0,0],evo=false,lv=1){
  const q=P(c);const hero=!!HEROES[type];const T=hero?0:Math.max(...up);const pi=hero?0:up.indexOf(T);const L=hero?null:LOOK[type][pi];
  c.save();c.lineJoin='round';
  if(FORMING){}else if(evo){const g=c.createRadialGradient(0,0,10,0,0,62);g.addColorStop(0,'rgba(255,232,140,.95)');g.addColorStop(.6,'rgba(255,196,60,.45)');g.addColorStop(1,'rgba(255,180,40,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,62,0,T2);c.fill();for(let i=0;i<12;i++){c.save();c.rotate(i/12*T2);q.p('M-4,-46 L0,-62 L4,-46Z','#ffd65a',0);c.restore()}for(const s of[-1,1])q.p(`M${s*10},4 Q${s*44},-34 ${s*58},-14 Q${s*52},-6 ${s*54},4 Q${s*44},6 ${s*42},16 Q${s*28},14 ${s*12},20Z`,'#fff3c4')}
  else if(T>=5||(hero&&lv>=20)){const g=c.createRadialGradient(0,2,8,0,2,56);const k=hero?HEROES[type].c:L[1];g.addColorStop(0,shade(k,.55));g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,2,56,0,T2);c.fill()}
  if(T>=4&&!RIG.has(type)&&type!=='turtle'&&type!=='jangseung')q.p('M-15,2 Q-36,22 -30,42 Q0,34 30,42 Q36,22 15,2Z',shade(L[1],-.12));
  if(T>=2&&type==='jangseung')q.p('M-24,40 Q0,30 24,40 Q26,46 0,47 Q-26,46 -24,40Z',L[1]);
  BODY[type](q,c,L,evo?5:T);
  if(!hero){
    if(T>=1&&!['turtle','jangseung','imugi','hedgehog','spider','mole'].includes(type)&&!RIG.has(type)){q.p('M-15,6 Q0,14 15,6 L14,12 Q0,20 -14,12Z',L[1])}
    if(T>=1&&type==='mole')q.p('M-17,4 Q0,12 17,4 L16,10 Q0,18 -16,10Z',L[1]);
    if(type==='turtle'){if(T>=1){q.l('M0,-20 V-46',INK,5);q.l('M0,-20 V-46','#8a5a34',2.6);q.p(`M1,-46 Q16,-50 28,-42 L28,-28 Q14,-34 1,-28Z`,L[1])}if(T>=3){for(const x of[-22,-6,10])q.e(x,20,6,6,'#2c2a33');q.p('M-40,12 l-12,-12 l4,18Z',L[1])}if(T>=4)q.p('M-28,-6 l4,-14 l5,11 l5,-15 l5,13 M12,-10 l6,-13 l4,12 l7,-9 l0,14','#d9dfe6')}
    else if(type==='jangseung'){if(L[0]==='drum'&&T>=2){for(const s of[-1,1]){q.e(s*26,18,9,12,L[1]);q.e(s*26,18,5,8,'#f4ead2')}}if(L[0]==='eye'&&T>=2){q.e(0,-32,8,6,'#fff');q.e(0,-32,3.4,3.4,L[1],0,0)}if(L[0]==='roof'&&T>=2)q.p('M-34,-28 Q0,-44 34,-28 L27,-39 Q0,-54 -27,-39Z',L[1]);if(T>=4)q.p('M-30,-30 Q0,-48 30,-30 L24,-42 Q0,-58 -24,-42Z',shade(L[1],-.2))}
    else{
      if(T>=2||L[2]!=='claw')weapon(q,c,L[2],T,L[1]);
      if(L[0]!=='x'&&L[0]!=='coil'&&L[0]!=='dish'&&L[0]!=='cap'&&!(type==='missile')&&(T>=3||T>=2&&RIG.has(type)&&!['headset','tao'].includes(L[0])||(T>=2&&['gat','band','goggles','straw','leaf'].includes(L[0]))))hat(q,c,L[0],L[1],HEADY[type],HEADW[type]);
    }
    if(T>=5&&!evo&&type!=='jangseung'){c.save();c.translate(0,HEADY[type]-17-(L[0]==='sun'?4:0));c.scale(.62,.62);hat(q,c,'crown',0,0,12);c.restore()}
    if(evo){c.save();c.translate(0,HEADY[type]-16);hat(q,c,'crown',0,0,12);c.restore()}
  }
  c.restore();
}
const sprCache=new Map();
let towerSprite=function(type,up,evo,lv,px){ // 정사각형 캔버스로 캐시
  const T=up?up.join(''):'';const key=type+T+(evo?'E':'')+(lv>=20?'M':'')+px;let s=sprCache.get(key);if(s)return s;
  s=document.createElement('canvas');s.width=s.height=px;const c=s.getContext('2d');c.translate(px/2,px/2+px*.04);c.scale(px/132,px/132);drawTower(c,type,up,evo,lv);
  if(sprCache.size>420)sprCache.clear();sprCache.set(key,s);return s;
}

// ── 풍선 ──
function balloonPath(c,r,heart){c.beginPath();if(heart){c.moveTo(0,r*1.05);c.bezierCurveTo(-r*1.5,r*.15,-r*1.15,-r*1.25,0,-r*.55);c.bezierCurveTo(r*1.15,-r*1.25,r*1.5,r*.15,0,r*1.05)}else{c.moveTo(0,r*1.08);c.bezierCurveTo(-r*.7,r*.85,-r*1.02,r*.25,-r*.98,-r*.2);c.bezierCurveTo(-r*.92,-r*1.25,r*.92,-r*1.25,r*.98,-r*.2);c.bezierCurveTo(r*1.02,r*.25,r*.7,r*.85,0,r*1.08)}c.closePath()}
function drawBalloon(c,k,o={}){
  const b=BL[k],r=b.r;
  if(b.air)return drawAir(c,k,o);
  c.save();c.lineJoin='round';
  c.beginPath();c.moveTo(0,r*1.1);c.quadraticCurveTo(-4,r*1.5,1,r*1.85);c.strokeStyle='rgba(40,30,45,.55)';c.lineWidth=1.3;c.stroke();
  balloonPath(c,r,o.re);const g=c.createRadialGradient(-r*.35,-r*.5,r*.1,0,0,r*1.3);g.addColorStop(0,shade(b.c,.45));g.addColorStop(.45,b.c);g.addColorStop(1,shade(b.c,-.32));c.fillStyle=g;c.fill();
  c.save();c.clip();
  if(k==='zebra'){c.strokeStyle='#26232c';c.lineWidth=r*.3;for(let i=-3;i<4;i++){c.beginPath();c.moveTo(-r*1.3,i*r*.62+r*.3);c.quadraticCurveTo(0,i*r*.62-r*.3,r*1.3,i*r*.62+r*.3);c.stroke()}}
  if(k==='rainbow'){['#e8413c','#f7a12f','#f7dc3f','#45ab3c','#2f86dc','#8c4bc4'].forEach((q,i)=>{c.fillStyle=q;c.fillRect(-r*1.2,-r*1.15+i*r*.39,r*2.4,r*.4)})}
  if(k==='ceramic'){c.strokeStyle='#dff0e6';c.lineWidth=1.5;for(const y of[-.55,.45]){c.beginPath();for(let x=-1.1;x<=1.1;x+=.2)c.lineTo(x*r,(y+Math.sin(x*9)*.07)*r);c.stroke()}c.beginPath();c.arc(0,-r*.05,r*.3,0,T2);c.stroke();if(o.dmg){c.strokeStyle='#2f4a40';c.lineWidth=1.6;c.beginPath();c.moveTo(-r*.5,-r*.9);c.lineTo(-r*.15,-r*.3);c.lineTo(-r*.45,r*.1);if(o.dmg>1){c.lineTo(r*.1,r*.5);c.moveTo(-r*.15,-r*.3);c.lineTo(r*.6,-r*.45);c.lineTo(r*.3,r*.2)}c.stroke()}}
  if(k==='lead'){c.fillStyle='rgba(30,36,42,.35)';for(const[x,y]of[[-.5,-.4],[.5,-.4],[-.5,.35],[.5,.35]]){c.beginPath();c.arc(x*r,y*r,r*.13,0,T2);c.fill()}c.strokeStyle='rgba(30,36,42,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(-r,0);c.lineTo(r,0);c.stroke()}
  if(o.camo){c.fillStyle='rgba(38,58,40,.62)';for(const[x,y,q]of[[-.5,-.5,.42],[.45,-.1,.36],[-.25,.35,.34],[.35,.65,.3],[.2,-.75,.24]]){c.beginPath();c.ellipse(x*r,y*r,q*r,q*r*.62,x,0,T2);c.fill()}}
  c.restore();
  if(k==='rainbow'||k==='zebra'){balloonPath(c,r,o.re);const h=c.createRadialGradient(-r*.35,-r*.5,r*.1,0,0,r*1.25);h.addColorStop(0,'rgba(255,255,255,.45)');h.addColorStop(.5,'rgba(255,255,255,0)');h.addColorStop(1,'rgba(0,0,0,.28)');c.fillStyle=h;c.fill()}
  balloonPath(c,r,o.re);c.strokeStyle=shade(b.c==='#f4f6f7'||k==='zebra'?'#777777':b.c.length===4?'#b05520':b.c,-.55);c.lineWidth=1.8;c.stroke();
  if(o.fo){c.strokeStyle='#4a3b2c';c.lineWidth=r*.3;c.beginPath();c.moveTo(-r*.95,-r*.1);c.quadraticCurveTo(0,r*.18,r*.95,-r*.1);c.stroke();c.strokeStyle='#d8a84a';c.lineWidth=r*.17;c.stroke()}
  c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.ellipse(-r*.42,-r*.52,r*.2,r*.12,-.7,0,T2);c.fill();
  c.fillStyle=shade(b.c.length===4?'#ee8833':b.c,-.3);c.beginPath();c.moveTo(-r*.2,r*1.24);c.lineTo(r*.2,r*1.24);c.lineTo(0,r*.98);c.fill();
  c.restore();
}
function drawAir(c,k,o){ // 비행선과 보스. 오른쪽을 바라보도록 그린다
  const b=BL[k],r=b.r,q=P(c);const col=o.camo&&k==='shade'?'#8a7aa8':b.c;c.save();c.scale(r/40,r/40);
  const grad=(a,b2,y0=-34,y1=34)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b2);return g};
  const G=grad(shade(col,.35),shade(col,-.3));
  if(k==='whale'){q.p('M-38,-4 Q-56,-24 -60,-12 Q-54,-6 -56,8 Q-46,10 -36,6Z',shade(col,-.15));q.p('M44,2 Q42,-26 4,-27 Q-30,-26 -42,0 Q-28,27 6,27 Q40,26 44,2Z',G);q.p('M43,8 Q34,27 6,27 Q-18,26 -32,14 Q4,18 43,8Z','#e9f2f7');q.l('M8,20 q0,4 -2,6 M18,19 q0,4 -1,6 M28,16 q0,4 0,6','#9db4c4',1.8);q.p('M2,8 Q-4,28 -16,30 Q-14,14 -8,6Z',shade(col,-.2));q.e(28,-3,4,4.6,INK,0,0);q.e(29.4,-4.6,1.5,1.5,'#fff',0,0);q.l('M6,-28 Q4,-38 -4,-38 M6,-28 Q8,-39 16,-37','#d9f1ff',3)}
  else if(k==='shark'){q.p('M-36,0 L-58,-26 Q-52,-4 -56,20Z',shade(col,-.2));q.p('M-8,-22 L4,-46 Q14,-36 16,-20Z',shade(col,-.15));q.p('M48,-2 Q30,-27 0,-25 Q-30,-22 -42,2 Q-26,24 4,25 Q34,24 48,-2Z',G);q.p('M46,2 Q28,25 4,25 Q-16,24 -30,14 Q14,16 46,2Z','#f4ebe4');q.p('M20,12 L42,5 L36,11 L32,9 L28,14 L24,11Z','#fff',1,1.6);q.l('M0,-8 q-4,7 0,14 M-7,-7 q-4,7 0,13','rgba(40,20,20,.5)',2);q.e(26,-7,4,4.4,INK,0,0);q.l('M20,-15 L32,-10',INK,3);q.p('M0,14 L-12,34 L14,18Z',shade(col,-.25))}
  else if(k==='ghost'){for(const x of[-22,-11,0,11,22])q.l(`M${x},8 Q${x-7},24 ${x+2},32 Q${x+6},40 ${x-2},48`,'#8d7bc4',4);q.p('M-34,10 Q-38,-34 0,-36 Q38,-34 34,10 Q24,18 17,9 Q8,20 0,10 Q-8,20 -17,9 Q-24,18 -34,10Z',G);c.globalAlpha=.5;for(const[x,y,z]of[[-16,-16,7],[10,-24,6],[20,-4,5]])q.e(x,y,z,z*.6,'#b8a8ea',0,0);c.globalAlpha=1;q.e(-2,-6,4.6,6,'#e9fbff',0,0);q.e(16,-6,4.6,6,'#e9fbff',0,0);q.e(-1,-5,2,3,'#2a1f4a',0,0);q.e(17,-5,2,3,'#2a1f4a',0,0)}
  else if(k==='fort'){q.e(40,10,12,10,'#8fb06a');q.e(45,7,2.4,3,INK,0,0);for(const x of[-26,16])q.p(`M${x-8},16 h16 l3,17 h-22Z`,'#8fb06a');q.p('M-40,16 Q-40,-28 0,-30 Q40,-28 40,16 Q0,28 -40,16Z',G);for(const[x,y]of[[-20,-4],[0,-14],[20,-4],[-9,8],[10,8]])q.p(`M${x-8},${y} l5,-7 h7 l5,7 l-5,7 h-7Z`,shade(col,.2),1,1.6);q.p('M-20,-27 v-14 h7 v5 h6 v-5 h7 v5 h6 v-5 h7 v14Z','#a9a294');q.p('M-10,-28 v-7 h7 v7Z','#3a3743',0);q.l('M-1,-41 V-54',INK,3);q.p('M0,-54 l15,5 l-15,5Z','#e2483d')}
  else if(k==='dragon'){q.p('M-6,-14 Q-24,-54 -50,-46 Q-38,-38 -44,-28 Q-32,-26 -32,-14Z',shade(col,-.2));q.p('M-34,6 Q-60,10 -62,-8 Q-50,-2 -36,-8Z',shade(col,-.25));q.p('M34,-6 Q28,-28 -2,-26 Q-34,-24 -40,2 Q-30,26 2,26 Q30,24 36,6Z',G);q.p('M34,10 Q24,26 2,26 Q-20,25 -32,13 Q6,18 34,10Z','#f0d49a');q.p('M24,-20 Q28,-36 44,-34 Q62,-28 60,-12 Q56,-2 40,2 Q26,0 24,-20Z',shade(col,.12));q.p('M34,-32 L26,-50 L42,-36Z M44,-34 L42,-52 L52,-32Z','#f3e2b0');q.e(46,-20,3.8,4.2,'#ffe07a');q.e(47,-20,1.6,3,INK,0,0);q.l('M40,-6 L58,-10',INK,2);q.l('M54,-14 Q66,-10 68,-2 M52,-12 Q60,-2 58,6','#f0c040',2.4);q.p('M-4,-14 Q-6,-52 -30,-56 Q-20,-44 -26,-34 Q-14,-32 -18,-14Z',shade(col,.1));for(const x of[-22,-6,10])q.p(`M${x},-25 l5,-9 l5,9Z`,'#f0c040')}
  else if(k==='king'){q.p('M-34,4 Q-40,44 -20,40 Q0,34 20,40 Q40,44 34,4Z','#7a1f2a');q.e(0,-2,36,35,G);q.e(-14,-22,8,4,'rgba(255,255,255,.6)',-.6,0);q.eyes(-4,13,6,INK,1);q.p('M-16,10 Q0,24 16,10 Q0,14 -16,10Z','#5a1218');q.p('M-10,12 l3,6 l3,-5 M4,13 l3,5 l3,-6','#fff',1,1.4);q.p('M-24,-26 L-30,-52 L-13,-39 L0,-58 L13,-39 L30,-52 L24,-26 Q0,-36 -24,-26Z','#f6c83c');q.e(0,-39,5,5,'#3f8fd0')}
  else if(k==='storm'){for(const[x,y,z]of[[-26,2,17],[24,4,18],[-10,-14,20],[12,-16,18],[0,8,24]])q.e(x,y,z,z*.86,G);for(const[x,y,z]of[[-26,2,14],[24,4,15],[-10,-14,17],[12,-16,15],[0,8,21]])q.e(x,y,z,z*.86,shade(col,.12),0,0);q.p('M-8,-28 L-16,-50 L-4,-36 M10,-28 L18,-50 L22,-36','#f0d070');q.e(-10,-3,5,5.6,'#ffe25a');q.e(12,-3,5,5.6,'#ffe25a');q.l('M-18,-13 L-5,-8 M20,-13 L7,-8',INK,3.4);q.l('M-10,13 Q1,5 12,13',INK,3);q.p('M-12,26 L-20,40 L-13,39 L-18,52 L-4,35 L-11,36 L-5,26Z M14,26 L8,38 L14,38 L10,50 L23,33 L16,34 L21,26Z','#ffe25a',1,1.6)}
  else if(k==='witch'){q.p('M-20,0 Q-40,40 -30,46 L-18,38 L-8,48 L2,38 L12,48 L20,38 L32,46 Q40,40 20,0Z',G);q.e(0,-10,20,19,'#e9f6fb');q.p('M-22,-6 Q-26,-32 0,-32 Q26,-32 22,-6 L27,18 Q16,8 15,-10 Q6,-22 -6,-18 Q-14,-14 -15,-6 Q-16,10 -27,18Z','#f4fbff');q.p('M-17,-28 L-24,-52 L-8,-40 L0,-60 L8,-40 L24,-52 L17,-28 Q0,-36 -17,-28Z','#a8e4f7');q.eyes(-8,8,4.6,'#1f4a6a',1);q.l('M-4,2 H5','#4a7a9a',2);q.l('M34,40 V-22',INK,4.4);q.l('M34,40 V-22','#7a9ab0',2.2);q.l('M34,-36 V-14 M24,-31 L44,-19 M24,-19 L44,-31','#bdeeff',3.4)}
  else if(k==='thief'){q.p('M-14,-4 Q-56,-36 -60,-6 Q-50,-6 -52,8 Q-42,6 -40,18 Q-26,14 -14,20Z',shade(col,-.2));q.p('M14,-4 Q50,-36 56,-10 Q48,-8 48,6 Q38,6 34,18 Q24,12 14,20Z',shade(col,-.1));q.e(0,8,24,27,G);q.e(0,-14,21,18,shade(col,.12));q.p('M-22,-16 Q0,-26 22,-16 L22,-6 Q0,-14 -22,-6Z','#c4392c');q.e(-8,-13,4.4,4.4,'#ffe25a',0,0);q.e(9,-13,4.4,4.4,'#ffe25a',0,0);q.e(-7,-13,1.8,3,INK,0,0);q.e(10,-13,1.8,3,INK,0,0);q.p('M-5,-5 L20,2 L-5,7Z','#e0a030');q.p('M-24,14 q-16,4 -14,20 q14,8 24,-4 q0,-12 -10,-16Z','#d9b46a');q.e(-27,28,5,5,'#f2c33c')}
  else if(k==='shade'){c.globalAlpha=o.camo?.5:1;q.p('M-30,44 Q-40,-36 0,-40 Q40,-36 30,44 L20,34 L10,46 L0,34 L-10,46 L-20,34Z',G);q.e(0,-12,19,18,'#120b1e');q.e(-7,-13,4.4,5.4,'#e25aff',0,0);q.e(8,-13,4.4,5.4,'#e25aff',0,0);q.p('M-22,-34 h44 v-6 h-10 v-12 h-24 v12 h-10Z','#1a1226');for(const x of[-18,-9,0,9,18])q.l(`M${x},-34 v9`,'#e25aff',1.8);c.globalAlpha=1}
  if(o.dmg){c.strokeStyle='rgba(30,15,20,.8)';c.lineWidth=2.2;c.beginPath();c.moveTo(-18,-20);c.lineTo(-10,-8);c.lineTo(-20,2);if(o.dmg>1){c.moveTo(8,-22);c.lineTo(2,-8);c.lineTo(14,0);c.lineTo(6,14)}if(o.dmg>2){c.moveTo(-10,-8);c.lineTo(2,4);c.lineTo(-6,18);c.moveTo(20,-12);c.lineTo(26,2)}c.stroke();if(o.dmg>1){c.fillStyle='#f4e3c0';c.save();c.translate(-14,10);c.rotate(.5);c.fillRect(-7,-3,14,6);c.restore()}}
  if(o.fo){c.strokeStyle='#4a3b2c';c.lineWidth=7;for(const x of[-18,16]){c.beginPath();c.moveTo(x,-26);c.quadraticCurveTo(x+6,0,x,26);c.stroke()}c.strokeStyle='#d8a84a';c.lineWidth=4;for(const x of[-18,16]){c.beginPath();c.moveTo(x,-26);c.quadraticCurveTo(x+6,0,x,26);c.stroke()}}
  c.restore();
}
const balCache=new Map();
function balloonSprite(k,o,sc){const key=k+(o.camo?'c':'')+(o.re?'r':'')+(o.fo?'f':'')+(o.dmg||0)+sc.toFixed(2);let s=balCache.get(key);if(s)return s;const r=BL[k].r,H=BL[k].air?r*1.75:r*2.1,px=Math.ceil(H*2*sc);s=document.createElement('canvas');s.width=s.height=px;s.half=H;const c=s.getContext('2d');c.translate(px/2,px/2);c.scale(sc,sc);drawBalloon(c,k,o);if(balCache.size>300)balCache.clear();balCache.set(key,s);return s}

// ── 투사체 ──
let drawShot=function(c,v,a){ // 원점에서 오른쪽을 향해
  const q=P(c);c.lineJoin='round';
  switch(v){
    case'acorn':q.e(0,0,7,5.4,'#c98a45');q.p('M-1,-6 Q-10,-6 -9,0 Q-10,6 -1,6Z','#6d4a26',1,1.6);break;
    case'bigacorn':q.e(0,0,15,14,'#a86a34');q.p('M-2,-14 Q-18,-12 -16,0 Q-18,12 -2,14Z','#6d4a26');q.e(5,-5,4,2.6,'rgba(255,255,255,.5)',-.4,0);break;
    case'pellet':q.e(0,0,4.6,4.6,'#4a3b4f',0,0);break;
    case'moon':case'bluemoon':q.p('M-6,-12 A13,13 0 1 1 -6,12 A16,16 0 0 0 -6,-12Z',v==='moon'?'#ffe58a':'#a9c8ff',1,2);break;
    case'mill':q.e(0,0,14,14,'#a9adb5');q.e(0,0,5,5,'#6c7078');q.l('M-10,0 h4 M6,0 h4','#6c7078',2.4);break;
    case'bomb':q.e(0,0,7.4,7.4,'#3a3743');q.l('M-6,-3 l-5,-3','#ffb52e',3);break;
    case'minib':q.e(0,0,4.6,4.6,'#e2483d');break;
    case'rocket':q.p('M10,0 L2,-5 H-9 V5 H2Z','#e2483d',1,1.6);q.p('M-9,-4 L-20,0 L-9,4Z','#ffc53a',0);break;
    case'spine':q.p('M9,0 L-7,-2.6 L-7,2.6Z','#5f4b3c',1,1);break;
    case'firespine':q.p('M12,0 L-9,-4.5 L-5,0 L-9,4.5Z','#ff8a2e',1,1.2);break;
    case'iceball':q.e(0,0,8.5,8.5,'#bfeaff');q.l('M-5,0 H5 M-2.5,-4.4 L2.5,4.4 M-2.5,4.4 L2.5,-4.4','#fff',2);break;
    case'icebit':q.p('M7,0 L0,-3.4 L-6,0 L0,3.4Z','#c9f0ff',1,1);break;
    case'web':q.e(0,0,7.5,7.5,'#f7f3fb',0,1);q.l('M-6,0 H6 M0,-6 V6','#b9a4c8',1.3);break;
    case'net':q.e(0,0,13,13,'rgba(247,243,251,.75)');q.l('M-12,0 H12 M0,-12 V12 M-8,-8 L8,8 M-8,8 L8,-8','#b9a4c8',1.4);break;
    case'dart':q.p('M11,0 L3,-3.4 V-1.4 H-9 V1.4 H3 V3.4Z','#e9e2d0',1,1.3);break;
    case'feather':q.p('M10,0 Q0,-6 -10,-2 Q-6,0 -10,3 Q0,5 10,0Z','#2f4f78',1,1.2);break;
    case'orb':q.e(0,0,9,9,'#7fd6ff',0,0);q.e(0,0,5,5,'#fff',0,0);break;
    case'foxfire':q.p('M9,0 Q3,-8 -14,0 Q3,8 9,0Z','#ff8a2e',0);q.e(3,0,4,3.4,'#ffe28a',0,0);break;
    case'foxfire2':q.p('M10,0 Q2,-6 -10,0 Q2,6 10,0Z','#59b8ff',0);q.e(3,0,3.6,2.8,'#fff',0,0);break;
    case'blueflame':c.globalAlpha=.8;q.e(0,0,13,10,'#4aa4ff',0,0);q.e(2,0,7,5,'#d9f4ff',0,0);c.globalAlpha=1;break;
    case'firearrow':q.p('M13,0 L3,-4 V-1.6 H-12 V1.6 H3 V4Z','#ffdf8a',1,1.2);q.p('M-6,-5 Q-18,-3 -22,0 Q-18,3 -6,5Z','#ff7a2e',0);break;
    case'gold':q.p('M9,0 Q0,-4.5 -9,0 Q0,4.5 9,0Z','#ffce3a',1,1.2);break;
    case'sunbeam':q.p('M22,0 Q0,-8 -22,0 Q0,8 22,0Z','#ffb52e',0);q.p('M18,0 Q0,-4 -16,0 Q0,4 18,0Z','#fff7d0',0);break;
    case'gust':c.globalAlpha=.75;q.l('M-14,12 Q16,14 14,0 Q12,-14 -6,-10 Q-16,-4 -4,3 Q6,5 4,-3','#e6f5f5',6);q.l('M-14,12 Q16,14 14,0 Q12,-14 -6,-10 Q-16,-4 -4,3 Q6,5 4,-3','#7fc3c6',2.4);c.globalAlpha=1;break;
    case'potion':q.p('M-7,-4 h5 l4,-3 q7,0 7,7 q0,7 -7,7 l-4,-3 h-5Z','#8ed05a',1,1.6);break;
    case'fan':q.p('M10,0 Q0,-12 -8,-9 L-3,0 L-8,9 Q0,12 10,0Z','#f4efe0',1,1.5);q.e(0,0,3,3,'#d2402f',0,0);break;
    case'petal':q.p('M10,0 Q2,-9 -8,0 Q2,9 10,0Z','#ffb3cf',1,1.2);break;
    case'gourd':q.e(3,0,7.5,7,'#e6c06a');q.e(-6,0,5,5,'#e6c06a');break;
    case'wave':c.globalAlpha=.85;q.p('M10,-20 Q22,0 10,20 Q0,14 -8,18 Q4,0 -8,-18 Q0,-14 10,-20Z','#7fd0e6',1,1.6);q.l('M8,-13 Q15,0 8,13','#fff',2.6);c.globalAlpha=1;break;
    default:q.e(0,0,5,5,'#fff');
  }}
const shotCache=new Map();
function shotSprite(v,sc){const key=v+sc.toFixed(2);let s=shotCache.get(key);if(s)return s;const px=Math.ceil(52*sc);s=document.createElement('canvas');s.width=s.height=px;const c=s.getContext('2d');c.translate(px/2,px/2);c.scale(sc,sc);drawShot(c,v);shotCache.set(key,s);return s}
