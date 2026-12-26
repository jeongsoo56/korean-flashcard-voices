// ───────── 변신 그림: 상징물 · 등 뒤 형태 · 발밑 지형 · 각성 몸 ─────────
const STAR='M0,-12 L3.500,-4 L12,-3.500 L5.500,2 L7.500,11 L0,6 L-7.500,11 L-5.500,2 L-12,-3.500 L-3.500,-4Z';
const cir=(q,x,y,r,f,st=1)=>q.e(x,y,r,r,f,0,st);
// 약 24×24 칸에 그리는 작은 상징물. k=길 색
const PROP={
 acorn(q){q.p('M-8,-2 Q-7,10 0,12 Q7,10 8,-2Z','#c98a4a');q.p('M-10,-1 Q-10,-9 0,-9 Q10,-9 10,-1Z','#8a5a2b');q.l('M0,-9 V-13',INK,3)},
 rock(q){q.p('M-11,8 L-9,-4 L-2,-10 L7,-7 L11,3 L8,9Z','#a4a0a8');q.l('M-4,-3 L1,1 L-1,5',INK,1.5)},
 log(q){q.p('M-12,-5 H7 V7 H-12Z','#a06a3a');q.e(8,1,4,6,'#e8c08a');q.e(8,1,1.6,2.6,null)},
 mountain(q,c,k){q.p('M-14,11 L-4,-12 L2,-3 L6,-8 L14,11Z',shade(k,.1));q.p('M-7,-5 L-4,-12 L0,-6 L-3,-3Z','#fff',1,1.4)},
 paw(q,c,k){q.e(0,4,7,6,k);for(const[x,y]of[[-8,-3],[-3,-8],[3,-8],[8,-3]])cir(q,x,y,3,k)},
 star(q){q.p(STAR,'#ffe06a')},
 drum(q,c,k){q.p('M-10,-6 H10 L8,9 H-8Z',k);q.e(0,-6,10,4,'#f8eed8');q.l('M-9,-3 L-4,8 L0,-2 L4,8 L9,-3','#ffe06a',1.6)},
 crown(q){q.p('M-11,8 L-12,-6 L-5,0 L0,-10 L5,0 L12,-6 L11,8Z','#ffd24a');cir(q,0,4,2.4,'#e2483d')},
 leaf(q,c,k){q.p('M-9,10 Q-14,-8 11,-11 Q12,10 -9,10Z','#5aa84a');q.l('M-9,10 L6,-6',INK,1.6)},
 eye(q,c,k){q.p('M-13,0 Q0,-13 13,0 Q0,13 -13,0Z','#fff');cir(q,0,0,5.5,k);cir(q,0,0,2.4,INK,0)},
 lens(q,c,k){q.l('M5,5 L12,12',INK,6);cir(q,-2,-2,9,k);cir(q,-2,-2,6,'#d8f2ff');q.l('M-6,-3 L-2,-7','#fff',2)},
 flower(q,c,k){for(let i=0;i<5;i++)cir(q,Math.cos(i*1.257-1.57)*7,Math.sin(i*1.257-1.57)*7,4.6,shade(k,.4));cir(q,0,0,4,'#ffe06a')},
 feather(q,c,k){q.p('M-9,11 Q-8,-8 10,-12 Q12,4 -5,8Z',shade(k,.35));q.l('M-11,13 L7,-8',INK,1.8)},
 moon(q){q.p('M4,-12 A12,12 0 1 0 10,8 A10,10 0 0 1 4,-12Z','#ffe89a')},
 orb(q,c,k){cir(q,0,0,10,k);q.e(-3,-4,3.4,2.4,'#fff',-.5,0)},
 mallet(q){q.l('M0,-2 V13',INK,6);q.l('M0,-2 V13','#c98a4a',3);q.p('M-11,-10 H11 V0 H-11Z','#e8c08a')},
 hammer(q){q.l('M0,0 V13',INK,6);q.l('M0,0 V13','#8a5a34',3);q.p('M-12,-11 H8 L12,-6 L8,0 H-12Z','#aab4c2')},
 wave(q){q.p('M-13,10 Q-12,-10 3,-11 Q12,-9 10,-2 Q6,-6 2,-2 Q0,6 13,10Z','#5cc0f2');q.l('M-6,7 Q-6,-4 2,-7','#fff',2)},
 planet(q,c,k){cir(q,0,0,8,k);q.l('M-13,4 Q0,9 13,-5',INK,5);q.l('M-13,4 Q0,9 13,-5','#ffe89a',2.4)},
 bomb(q){cir(q,-1,3,9,'#3a3844');q.l('M4,-5 Q7,-12 12,-9',INK,2.4);q.p('M12,-14 l1.5,3 l3,1 l-3,2 l-1,3 l-2,-3 l-3,-1 l3,-2Z','#ffb52e',0);cir(q,-4,0,2,'#fff',0)},
 flame(q,c,k){q.p('M0,12 Q-11,10 -9,-1 Q-7,3 -5,2 Q-6,-8 2,-13 Q1,-6 6,-3 Q8,-5 8,-7 Q13,8 0,12Z','#ff7a2e');q.p('M0,10 Q-5,8 -3,2 Q0,4 1,-2 Q6,5 0,10Z','#ffe06a',0)},
 meteor(q){q.p('M-2,2 L12,-13 L9,3 Q6,12 -3,11Z','#ffb52e',0);cir(q,-3,4,8,'#8a5a4a');cir(q,-5,2,2,'#5a3a34',0);cir(q,0,7,1.6,'#5a3a34',0)},
 rocket(q,c,k){q.p('M0,-13 Q8,-6 6,6 H-6 Q-8,-6 0,-13Z','#f4f2ee');q.p('M-6,1 L-11,9 L-5,7Z M6,1 L11,9 L5,7Z',k);cir(q,0,-3,2.6,'#8fd8ff');q.p('M-3,7 L0,14 L3,7Z','#ff9a3a',0)},
 harpoon(q){q.l('M-10,12 L6,-5',INK,5);q.l('M-10,12 L6,-5','#c98a4a',2.6);q.p('M12,-12 L8,2 L4,-3 L-2,-7Z','#cfd6de')},
 fang(q){q.p('M-9,-9 Q0,-13 9,-9 Q7,6 0,13 Q-7,6 -9,-9Z','#fff')},
 spike(q,c,k){q.p('M-11,10 L-8,-4 L-4,7 L0,-13 L4,7 L8,-4 L11,10Z',k)},
 rainbow(q){[['#e2483d',12],['#ffd24a',9],['#5aa84a',6],['#5cc0f2',3]].forEach(([c,r],i)=>q.p(`M${-r},8 A${r},${r} 0 0 1 ${r},8Z`,c,i?0:1))},
 sun(q){for(let i=0;i<8;i++){const a=i*.785;q.l(`M${Math.cos(a)*8},${Math.sin(a)*8} L${Math.cos(a)*13},${Math.sin(a)*13}`,'#ff9a2e',3.4)}cir(q,0,0,8,'#ffd24a')},
 knife(q){q.p('M-2,4 L10,-13 L12,-6 L3,8Z','#e4eaf0');q.l('M0,6 L-8,13',INK,6);q.l('M0,6 L-8,13','#c2402f',3)},
 saw(q,c,k){let d='';for(let i=0;i<20;i++){const a=i*.314,r=i%2?12:8.5;d+=(i?'L':'M')+(Math.cos(a)*r).toFixed(1)+','+(Math.sin(a)*r).toFixed(1)}q.p(d+'Z','#cfd6de',1,1.8);cir(q,0,0,3,k)},
 snow(q){for(let i=0;i<3;i++){const a=i*1.047,x=Math.cos(a)*12,y=Math.sin(a)*12;q.l(`M${-x},${-y} L${x},${y}`,INK,6)}for(let i=0;i<3;i++){const a=i*1.047,x=Math.cos(a)*12,y=Math.sin(a)*12;q.l(`M${-x},${-y} L${x},${y}`,'#dff6ff',3)}},
 icicle(q){q.p('M-11,-10 H11 L7,4 L4,-3 L0,13 L-4,-2 L-7,6Z','#bfeaff');q.l('M-2,-6 V3','#fff',2)},
 crystal(q,c,k){q.p('M0,-13 L7,-4 L4,12 H-4 L-7,-4Z',shade(k,.35));q.l('M0,-13 V12 M-7,-4 H7',INK,1.2)},
 cloud(q){q.p('M-11,7 Q-15,-2 -7,-3 Q-5,-11 2,-8 Q9,-10 9,-2 Q15,0 11,7Z','#f2f4fa')},
 shield(q,c,k){q.p('M-10,-9 Q0,-7 0,-12 Q0,-7 10,-9 Q11,6 0,13 Q-11,6 -10,-9Z',k);q.l('M0,-7 V9 M-6,-1 H6','#fff',2.4)},
 cannon(q){q.p('M-12,2 L8,-10 L12,-3 L-6,10Z','#4a4854');cir(q,-4,7,5.5,'#a06a3a');cir(q,-4,7,1.6,INK,0)},
 drop(q,c,k){q.p('M0,-13 Q10,1 7,7 Q0,15 -7,7 Q-10,1 0,-13Z',k);q.e(-3,5,1.8,3,'#fff',.3,0)},
 web(q){for(let i=0;i<4;i++){const a=i*.785;q.l(`M${-Math.cos(a)*13},${-Math.sin(a)*13} L${Math.cos(a)*13},${Math.sin(a)*13}`,'#fff',1.6)}for(const r of[5,10]){let d='';for(let i=0;i<8;i++)d+=(i?'L':'M')+Math.cos(i*.785)*r+','+Math.sin(i*.785)*r;q.p(d+'Z',null,1,1.8,'#fff')}},
 skull(q){q.p('M-10,2 Q-12,-12 0,-12 Q12,-12 10,2 L5,5 V11 H-5 V5Z','#f6f0e2');q.e(-4,-2,3,3.4,INK,0,0);q.e(4,-2,3,3.4,INK,0,0);q.l('M-1.500,7 V11 M1.500,7 V11',INK,1.4)},
 thread(q,c,k){q.p('M-9,-11 H9 V-7 H-9Z M-9,7 H9 V11 H-9Z','#c98a4a');q.p('M-7,-7 H7 V7 H-7Z',k);q.l('M-7,-3 H7 M-7,1 H7 M-7,5 H7','rgba(255,255,255,.6)',1.2);q.l('M7,5 Q14,7 11,13',k,2)},
 wheel(q,c,k){gearShape(q,c,0,0,9,k)},gear(q,c,k){gearShape(q,c,0,0,9,'#e0b040')},
 lock(q,c,k){q.l('M-5,-2 V-6 Q0,-15 5,-6 V-2',INK,5);q.l('M-5,-2 V-6 Q0,-15 5,-6 V-2','#cfd6de',2.4);q.p('M-9,-2 H9 V11 H-9Z',k);cir(q,0,3,2,INK,0)},
 shell(q){q.p('M-5,12 V-3 Q0,-14 5,-3 V12Z','#e0b050');q.l('M-5,6 H5',INK,1.8)},
 gem(q,c,k){q.p('M-11,-4 L-5,-10 H5 L11,-4 L0,12Z',shade(k,.15));q.l('M-11,-4 H11 M-5,-4 L0,12 L5,-4',INK,1.2)},
 bolt(q){q.p('M3,-13 L-8,2 H-1 L-4,13 L9,-3 H2Z','#ffe25a')},
 lantern(q){q.l('M0,-13 V-8',INK,2);q.p('M-7,-8 H7 L9,8 H-9Z','#ffb52e');q.p('M-8,-9 H8 V-6 H-8Z M-9,8 H9 V11 H-9Z','#8a3b2c');q.e(0,1,3,4,'#fff3b0',0,0)},
 crate(q){q.p('M-11,-9 H11 V10 H-11Z','#c98a4a');q.l('M-11,-4 H11 M-11,5 H11 M-10,-8 L10,9',INK,1.8)},
 gun(q){q.p('M-12,-6 H12 V0 H1 L-2,3 H-6 L-8,11 H-12Z','#5a5f6e');q.l('M2,-9 H9',INK,2.6)},
 boat(q,c,k){q.p('M-13,3 H13 Q9,12 0,12 Q-9,12 -13,3Z','#a06a3a');q.l('M0,3 V-13',INK,2.2);q.p('M1,-12 Q12,-7 9,1 H1Z',shade(k,.4))},
 plane(q,c,k){q.p('M13,0 Q8,-3 3,-3 L-4,-12 H-8 L-4,-3 L-9,-3 L-12,-7 V7 L-9,3 L-4,3 L-8,12 H-4 L3,3 Q8,3 13,0Z',shade(k,.25))},
 flag(q,c,k){q.l('M-8,13 V-13',INK,3);q.p('M-7,-12 Q2,-15 12,-9 V1 Q2,-4 -7,-1Z',k)},
 silk(q,c,k){q.p('M-11,-6 H8 V8 H-11Z','#e58fb0');q.e(8,1,3.4,7,'#ffd0e0');q.l('M-11,-1 H6','#fff',1.6)},
 anchor(q){q.l('M0,-7 V11 M-6,-3 H6 M-10,4 Q-8,12 0,12 Q8,12 10,4',INK,5.4);q.l('M0,-7 V11 M-6,-3 H6 M-10,4 Q-8,12 0,12 Q8,12 10,4','#aab4c2',2.6);cir(q,0,-10,2.8,'#aab4c2')},
 sword(q){q.p('M-2,5 L-2,-10 L0,-14 L2,-10 L2,5Z','#eef3f8');q.l('M-7,5 H7',INK,4);q.l('M0,6 V13',INK,4.4)},
 bean(q){cir(q,-5,3,5,'#d9b060');cir(q,5,5,5,'#c99a4a');cir(q,1,-5,5,'#e8c478')},
 heart(q){q.p('M0,11 Q-16,-1 -9,-9 Q-3,-13 0,-5 Q3,-13 9,-9 Q16,-1 0,11Z','#ff5a7a');q.e(-5,-5,2,2,'#fff',0,0)},
 bridge(q,c,k){q.p('M-14,8 Q0,-14 14,8 H9 Q0,-4 -9,8Z',shade(k,.3));q.l('M-8,0 V-7 M0,-4 V-11 M8,0 V-7',INK,2)},
 hose(q){q.l('M-11,10 Q-14,-6 -2,-4 Q7,-3 5,-11',INK,7);q.l('M-11,10 Q-14,-6 -2,-4 Q7,-3 5,-11','#e2483d',4);q.p('M1,-12 h8 l2,-3 h-12Z','#e0b040')},
 bubble(q){cir(q,-3,2,8,'#bfeaff');cir(q,8,-6,4,'#dff6ff');q.e(-6,-1,2,2,'#fff',0,0)},
 claw(q,c,k){for(const x of[-7,0,7])q.p(`M${x+4},-12 Q${x-5},0 ${x-3},12 Q${x+4},4 ${x+4},-12Z`,'#fff',1,1.8)},
 book(q,c,k){q.p('M-12,-8 Q-5,-12 0,-7 Q5,-12 12,-8 V8 Q5,5 0,10 Q-5,5 -12,8Z',k);q.p('M-10,-7 Q-5,-9 0,-5 Q5,-9 10,-7 V5 Q5,3 0,7 Q-5,3 -10,5Z','#fff8e6',1,1.4);q.l('M0,-5 V7',INK,1.4)},
 mask(q,c,k){q.p('M-10,-10 Q0,-14 10,-10 Q11,6 0,13 Q-11,6 -10,-10Z',k);q.p('M-7,-3 Q-4,-7 -1,-3Z M1,-3 Q4,-7 7,-3Z',INK,0);q.l('M-5,5 Q0,9 5,5',INK,2)},
 ghost(q){q.p('M-9,11 Q-11,-12 0,-12 Q11,-12 9,11 L5,7 L2,11 L-2,7 L-5,11Z','#e6fbff');q.e(-3,-3,1.8,2.6,INK,0,0);q.e(3,-3,1.8,2.6,INK,0,0)},
 bell(q){q.p('M-11,7 Q-7,4 -7,-3 Q-7,-11 0,-11 Q7,-11 7,-3 Q7,4 11,7Z','#ffd24a');cir(q,0,9,2.8,'#e2483d')},
 horn(q){q.p('M-10,10 Q-12,-4 9,-13 Q5,4 -3,12Z','#f4ead2');q.l('M-9,3 L0,8 M-6,-3 L3,3',INK,1.4)},
 coin(q){cir(q,0,0,10.5,'#ffd24a');q.p('M-3.500,-3.500 h7 v7 h-7Z','#8a5a2b',1,1.6)},
 club(q,c,k){q.p('M-6,12 L-9,-6 Q0,-17 9,-6 L6,12 Q0,15 -6,12Z',shade(k,-.1));for(const[x,y]of[[-3,-6],[4,-3],[-2,3]])cir(q,x,y,1.8,'#ffe06a')},
 bottle(q,c,k){q.p('M-3,-12 H3 V-5 Q10,0 8,9 Q0,14 -8,9 Q-10,0 -3,-5Z',k);q.p('M-4,-14 H4 V-10 H-4Z','#c98a4a',1,1.4);cir(q,-2,4,1.8,'#fff',0);cir(q,3,7,1.2,'#fff',0)},
 box(q){q.p('M-12,-3 Q-12,-11 0,-11 Q12,-11 12,-3Z','#d9843a');q.p('M-12,-3 H12 V10 H-12Z','#a85a2a');q.p('M-3,-5 H3 V2 H-3Z','#ffd24a',1,1.6)},
 atom(q,c,k){for(const r of[0,1.05,2.1])q.e(0,0,12.5,4.6,null,r);cir(q,0,0,3.6,k)},
 honey(q){q.p('M-9,-5 H9 Q12,6 7,12 H-7 Q-12,6 -9,-5Z','#c98a4a');q.p('M-10,-9 H10 V-3 Q7,3 5,-3 Q2,5 -1,-3 H-10Z','#ffc53a')},
 hive(q){q.p('M-6,-11 H6 Q12,0 9,10 H-9 Q-12,0 -6,-11Z','#ffc53a');q.l('M-9,-4 H9 M-10,3 H10',INK,2);q.e(0,7,2.8,3.4,INK,0,0)},
 house(q,c,k){q.p('M-9,-1 H9 V11 H-9Z','#fff2da');q.p('M-14,0 Q-8,-4 -7,-9 H7 Q8,-4 14,0Z',k);q.p('M-3,3 H3 V11 H-3Z','#8a5a34',1,1.4)},
 scale(q){q.l('M0,-10 V11 M-7,11 H7 M-11,-7 H11',INK,2.8);q.p('M-15,-1 H-6 Q-8,5 -10.500,5 Q-13,5 -15,-1Z M6,-1 H15 Q13,5 10.500,5 Q8,5 6,-1Z','#ffd24a')},
 tent(q,c,k){q.p('M0,-12 L14,2 H-14Z',k);q.p('M-4,-8 L0,-12 L4,-8 L5,2 H-5Z','#fff',1,1.4);q.p('M-11,2 H11 V11 H-11Z','#fff2da')},
 talis(q){q.p('M-6,-13 H6 V13 H-6Z','#ffe06a');q.l('M0,-10 V9 M-4,-6 H4 M-4,0 L4,4 M4,0 L-4,4','#c2202a',1.9)},
 tower(q,c,k){q.p('M-10,12 V-6 H-12 V-12 H-7 V-9 H-3 V-12 H3 V-9 H7 V-12 H12 V-6 H10 V12Z','#c8c0c8');q.p('M-3,12 V4 Q0,0 3,4 V12Z',INK,0);q.l('M-10,-3 H10',k,2.6)},
 dam(q){for(let i=0;i<3;i++){q.p(`M-13,${-9+i*7} H13 V${-3+i*7} H-13Z`,'#a06a3a',1,1.8);cir(q,13,-6+i*7,2.4,'#e8c08a')}q.l('M-7,-11 V13 M5,-11 V13',INK,3)},
 wand(q,c,k){q.l('M-10,12 L4,-4',INK,5);q.l('M-10,12 L4,-4','#8a5a34',2.6);q.p('M7,-14 l2,5 l5,1 l-4,3 l1,5 l-4,-3 l-5,2 l2,-5 l-3,-4 l5,0Z',shade(k,.3),1,1.6)},
 clock(q){cir(q,0,0,11,'#e0b040');cir(q,0,0,8,'#fffbe8');q.l('M0,0 V-6 M0,0 L4,2',INK,2.2)},
 bone(q){q.l('M-6,6 L6,-6',INK,8);for(const[x,y]of[[-9,5],[-5,9],[9,-5],[5,-9]])cir(q,x,y,3.4,'#fff');q.l('M-6,6 L6,-6','#fff',4.4)},
 cup(q){q.p('M-8,-11 H8 Q8,2 0,3 Q-8,2 -8,-11Z','#e8c25a');q.e(0,-10,7,2.4,'#a8142e');q.l('M0,3 V11 M-6,12 H6',INK,3.4)},
 bat(q){q.p('M0,2 Q-5,-9 -14,-7 Q-11,-2 -12,4 Q-7,1 -4,7 L0,4 L4,7 Q7,1 12,4 Q11,-2 14,-7 Q5,-9 0,2Z','#4a2f5a');cir(q,-2,2,1,'#ff5a5a',0);cir(q,2,2,1,'#ff5a5a',0)},
 chip(q,c,k){q.l('M-5,-12 V12 M0,-12 V12 M5,-12 V12 M-12,-5 H12 M-12,0 H12 M-12,5 H12',INK,2);q.p('M-8,-8 H8 V8 H-8Z','#2f3a4a');q.p('M-4,-4 H4 V4 H-4Z',k,1,1.4)},
 radio(q,c,k){q.l('M0,-6 V12 M-7,12 H7',INK,3.4);cir(q,0,-6,3.4,k);q.l('M-6,-12 Q-10,-6 -6,0 M6,-12 Q10,-6 6,0',INK,2.2)},
 nail(q){q.p('M-2,-8 H2 L1.200,9 L0,13 L-1.200,9Z','#aab4c2',1,1.6);q.e(0,-10,7,3,'#cfd6de')},
 code(q,c,k){q.p('M-12,-9 H12 V9 H-12Z','#1c2836');q.l('M-6,-4 L-9,0 L-6,4 M6,-4 L9,0 L6,4 M2,-5 L-2,5',k,2)},
 server(q,c,k){for(let i=0;i<3;i++){q.p(`M-10,${-12+i*8} H10 V${-5+i*8} H-10Z`,'#4a5668',1,1.8);cir(q,6,-8.5+i*8,1.6,k,0)}},
 drone(q){q.e(-8,-6,6,2,'#dff6ff');q.e(8,-6,6,2,'#dff6ff');q.e(0,2,8,6,'#ffd23a');q.l('M-2,-3 V7 M2,-3 V7',INK,2.2)},
 laser(q,c,k){q.l('M-12,10 L12,-11',shade(k,.1),9);q.l('M-12,10 L12,-11','#fff',4);cir(q,-9,8,4,'#4a5668')},
 virus(q,c,k){for(let i=0;i<8;i++){const a=i*.785;q.l(`M0,0 L${Math.cos(a)*12},${Math.sin(a)*12}`,INK,2.6);cir(q,Math.cos(a)*12,Math.sin(a)*12,2,k)}cir(q,0,0,7.5,'#7fd05a');cir(q,-2,-1,1.4,INK,0);cir(q,3,1,1.4,INK,0)},
 missile(q){q.p('M0,-14 Q5,-9 5,-3 V8 H-5 V-3 Q-5,-9 0,-14Z','#eef0f2');q.p('M0,-14 Q5,-9 5,-5 H-5 Q-5,-9 0,-14Z','#d2402f',1,1.4);q.p('M-5,4 L-10,11 H10 L5,4Z','#5f7040')},
 fan(q,c,k){q.p('M0,12 L-14,-4 Q0,-18 14,-4Z',shade(k,.35));q.l('M0,12 L-7,-9 M0,12 V-11 M0,12 L7,-9',INK,1.5)},
 candle(q){q.p('M-5,-2 H5 V12 H-5Z','#f8eed8');q.p('M0,-14 Q5,-6 0,-3 Q-5,-6 0,-14Z','#ffb52e',1,1.4)},
 saucer(q,c,k){q.e(0,-3,6,6,'#cdefff');q.e(0,2,13,4.6,shade(k,.2));for(const x of[-7,0,7])cir(q,x,3,1.4,'#ffe25a',0)},
 dish(q,c,k){q.p('M-12,-8 Q-6,12 12,4Z','#e4eaf0');q.l('M0,0 L7,-10',INK,2.4);cir(q,8,-11,2.6,k);q.l('M-2,5 V12 M-7,12 H4',INK,3)},
};
// 등 뒤 형태. n=크기 단계 1~3, k=길 색, a=속성색
const BACK={
 feather(q,c,n,k,a){for(const s of[-1,1])for(let i=0;i<2+n;i++){c.save();c.scale(s,1);c.translate(12,2);c.rotate(-1.05+i*.38);q.p(`M0,0 Q${16+n*4},-9 ${28+n*5},0 Q${16+n*4},9 0,5Z`,i%2?a:'#fff',1,2);c.restore()}},
 bat(q,c,n,k){const z=.85+n*.2;for(const s of[-1,1]){c.save();c.scale(s*z,z);q.p('M8,8 Q18,-26 40,-30 Q36,-18 46,-8 Q36,-6 38,8 Q28,4 24,18 Q18,10 8,16Z',shade(k,-.4));q.l('M9,8 Q24,-12 40,-28 M10,10 Q26,-2 44,-8',shade(k,.2),1.8);c.restore()}},
 flame(q,c,n,k,a){const m=3+n*2;for(let i=0;i<m;i++){const g=(i/(m-1)-.5)*2.7,h=34+n*7-Math.abs(g)*5+(i%2?6:0);c.save();c.translate(0,8);c.rotate(g);q.p(`M-10,0 Q-13,${-h*.5} 0,${-h-8} Q-1,${-h*.6} 7,${-h*.55} Q13,${-h*.2} 9,0Z`,a);q.p(`M-5,0 Q-6,${-h*.4} 0,${-h*.65} Q6,${-h*.3} 5,0Z`,'#ffe89a',0);c.restore()}},
 crystal(q,c,n,k,a){const m=3+n*2;for(let i=0;i<m;i++){const g=(i/(m-1)-.5)*2.6,h=30+n*7+(i%2?0:10);c.save();c.translate(0,12);c.rotate(g);q.p(`M-6,0 L-8,${-h*.7} L0,${-h-8} L8,${-h*.7} L6,0Z`,i%2?'#e8f9ff':a);q.l(`M0,0 V${-h-6}`,'#fff',1.6);c.restore()}},
 gear(q,c,n,k){c.save();c.translate(0,-6);gearShape(q,c,0,0,28+n*4,'#e0b040',12);q.e(0,0,20+n*3,20+n*3,shade(k,.2));c.restore();if(n>1)for(const s of[-1,1])gearShape(q,c,s*(34+n*3),18,9,'#c98a3a')},
 tails(q,c,n,k,a){const m=n===3?9:n===2?5:3;for(let i=0;i<m;i++){const g=(m===1?0:i/(m-1)-.5)*3;c.save();c.translate(0,20);c.rotate(g);q.p(`M-3,0 Q-15,-24 -4,${-42-n*4} Q8,-34 5,0Z`,shade(k,.15));q.p(`M-8,-32 Q-9,-38 -4,${-42-n*4} Q3,-38 3,-28Z`,'#fff',1,1.6);c.restore()}},
 flags(q,c,n,k,a){const m=1+n;for(const s of[-1,1])for(let i=0;i<m;i++){c.save();c.scale(s,1);c.translate(14,20);c.rotate(.2+i*.34);q.l(`M0,0 V${-50-n*3}`,INK,4);q.l(`M0,0 V${-50-n*3}`,'#c98a4a',1.8);q.p(`M1,${-50-n*3} L20,${-44-n*3} L1,${-32-n*2}Z`,[k,'#ffe06a','#4a90d8','#fff'][i],1,2);c.restore()}},
 guns(q,c,n,k){for(const s of[-1,1])for(let i=0;i<n;i++){c.save();c.scale(s,1);c.translate(20+i*3,2-i*13);c.rotate(-.62-i*.12);q.p(`M0,-6 H${22+n*3} V6 H0Z`,i%2?shade(k,-.1):'#5a6070');q.p(`M${20+n*3},-8 h7 v16 h-7Z`,'#3a3f4c');q.e(0,0,8,8,shade(k,.1));c.restore()}},
 blades(q,c,n,k){const m=6+n*2;c.save();c.translate(0,-2);for(let i=0;i<m;i++){c.save();c.rotate(i/m*T2);q.p(`M-6,-24 L0,${-46-n*5} L6,-24Z`,i%2?'#e8eef4':'#aab4c2');c.restore()}q.e(0,0,30,30,shade(k,-.15));c.restore()},
 vines(q,c,n,k,a){for(const s of[-1,1])for(let i=0;i<n+1;i++){const x=s*(20+i*9),y=-24+i*13;q.l(`M${s*8},30 Q${s*(34+i*6)},${24-i*4} ${x},${y}`,INK,6.5);q.l(`M${s*8},30 Q${s*(34+i*6)},${24-i*4} ${x},${y}`,'#4a8a3a',3.6);c.save();c.translate(x,y);c.scale(.75,.75);(i%2?PROP.flower:PROP.leaf)(q,c,k);c.restore()}},
 orbit(q,c,n,k,a){for(let i=0;i<n;i++){c.save();c.rotate(-.4+i*.85);for(const[w,f]of[[6,INK],[3,i%2?'#fff':a]]){c.beginPath();c.ellipse(0,0,46+i*3,17,0,0,T2);c.lineWidth=w;c.strokeStyle=f;c.stroke()}cir(q,46+i*3,0,5,k);c.restore()}},
 panel(q,c,n,k,a){for(const s of[-1,1])for(let i=0;i<n;i++){c.save();c.scale(s,1);c.translate(18+i*5,14-i*19);c.rotate(-.25-i*.16);q.p('M0,-8 H34 V8 H0Z','#223048');q.l('M4,-3 H22 M4,2 H28 M4,-3 V2',a,1.8);cir(q,29,-3,2,a,0);c.restore()}},
 cloud(q,c,n,k,a){for(const[x,y,r]of[[-30,16,14],[30,16,14],[-34,-4,12],[34,-4,12],[-22,-22,13],[22,-22,13],[0,-34,16],[-42,14,10],[42,14,10]].slice(0,3+n*2))q.e(x,y,r+n*1.5,r*.8+n,shade(a[0]==='#'?a:'#ffffff',.45),0,1);for(const[x,y,r]of[[-28,10,10],[28,10,10]])cir(q,x,y,r,'#fff',0)},
 talis(q,c,n,k){const m=3+n*2;for(let i=0;i<m;i++){const g=(i/(m-1)-.5)*2.9;c.save();c.translate(0,2);c.rotate(g);c.translate(0,-42-n*2);c.scale(.95,.95);PROP.talis(q,c,k);c.restore()}q.e(0,2,31+n*3,31+n*3,null)},
 spikes(q,c,n,k,a){const m=5+n*2;for(let i=0;i<m;i++){const g=(i/(m-1)-.5)*3.4,h=42+n*6-(i%2?9:0);c.save();c.translate(0,6);c.rotate(g);q.p(`M-7,0 L0,${-h} L7,0Z`,i%2?shade(k,.25):shade(k,-.15));c.restore()}},
 horns(q,c,n,k){const z=.8+n*.17;for(const s of[-1,1]){c.save();c.scale(s*z,z);q.p('M10,-14 Q36,-16 38,-50 Q22,-38 8,-30Z','#f4ead2');q.l('M20,-22 L25,-30 M28,-28 L32,-36',INK,1.8);q.p('M16,20 Q42,12 48,-14 Q32,-2 14,2Z',shade(k,.1));c.restore()}},
 tent(q,c,n,k,a){for(const s of[-1,1])for(let i=0;i<n+1;i++){const y=26-i*17,x=36+(i%2)*6;const d=`M${s*8},${y+4} Q${s*x},${y+14} ${s*x},${y-6} Q${s*x},${y-18} ${s*(x-10)},${y-14}`;q.l(d,INK,10);q.l(d,shade(k,i%2?.2:-.1),6);cir(q,s*(x-1),y+1,1.8,'#fff',0)}},
 web(q,c,n,k){c.save();c.translate(0,-4);const R=38+n*6;for(let i=0;i<6;i++){const g=i*.524;q.l(`M${-Math.cos(g)*R},${-Math.sin(g)*R} L${Math.cos(g)*R},${Math.sin(g)*R}`,'#fff',2)}for(let r=R*.45;r<=R;r+=R*.27){let d='';for(let i=0;i<12;i++)d+=(i?'L':'M')+(Math.cos(i*.524)*r).toFixed(1)+','+(Math.sin(i*.524)*r).toFixed(1);q.p(d+'Z',null,1,2,'#fff')}c.restore()},
 rays(q,c,n,k,a){const m=10+n*2;c.save();c.translate(0,-4);for(let i=0;i<m;i++){c.save();c.rotate(i/m*T2);q.p(`M-4,-26 L0,${-(i%2?40:48)-n*4} L4,-26Z`,i%2?a:shade(k,.3),1,1.8);c.restore()}cir(q,0,0,31,a);cir(q,0,0,25,shade(k,.4),0);c.restore()},
 hoard(q,c,n,k){for(const[x,y]of[[-34,30],[34,30],[-24,24],[24,24],[-40,20],[40,20],[-31,13],[31,13],[-38,5],[38,5],[-28,1],[28,1]].slice(0,2+n*3+1)){q.e(x,y,10,6,'#ffd24a');q.e(x,y,5,2.6,'#e0a030',0,0)}for(const s of[-1,1])if(n>1){c.save();c.translate(s*33,-14);PROP.gem(q,c,k);c.restore()}},
 chimney(q,c,n,k){for(const s of[-1,1])for(let i=0;i<n;i++){const x=s*(20+i*9),y=-26+i*12;q.p(`M${x-6},20 V${y} H${x+6} V20Z`,i%2?shade(k,.1):'#6a6f7c');q.e(x,y,8,3,'#3a3743');q.e(x+s*2,y-10,7,5,'rgba(245,245,250,.9)',0,0);q.e(x+s*5,y-17,5,4,'rgba(245,245,250,.6)',0,0)}},
 fan(q,c,n,k,a){const m=5+n*2;for(let i=0;i<m;i++){c.save();c.translate(0,16);c.rotate((i/(m-1)-.5)*2.6);q.p(`M-8,0 L-10,${-52-n*3} Q0,${-60-n*3} 10,${-52-n*3} L8,0Z`,['#e2483d','#ffd24a','#4a90d8','#fff','#3f9d5a'][i%5],1,2);c.restore()}},
 thread(q,c,n,k){for(let i=0;i<n+1;i++){const d=`M${-46-i*3},${26-i*18} Q-20,${-20-i*14} 0,${2-i*10} Q22,${22-i*14} ${46+i*3},${-14-i*10}`;q.l(d,INK,5);q.l(d,'#e2202e',2.8)}},
};
// 발밑 지형
function drawGround(q,c,o,T,w=1){const R=(28+T*3.6)*w,k=o.c,y=41;const G=(f,s=1)=>q.e(0,y,R*s,R*.3*s,f);
 switch(o.m){
  case'fire':G('#5a2f2a');q.l(`M${-R*.7},${y} L${-R*.3},${y+3} L0,${y-2} L${R*.4},${y+4} L${R*.75},${y}`,'#ff9a2e',3);for(const s of[-1,1]){c.save();c.translate(s*R*.86,y-6);c.scale(.6,.6);PROP.flame(q,c,k);c.restore()}break;
  case'ice':G('#dff6ff');for(const s of[-1,1]){c.save();c.translate(s*R*.85,y-6);c.scale(.6,.62);PROP.crystal(q,c,k);c.restore()}q.l(`M${-R*.5},${y+2} H${R*.2}`,'#fff',2.4);break;
  case'water':G('#5cc0f2');q.e(0,y,R*.66,R*.18,null,0,0);q.l(`M${-R*.6},${y+2} q6,-5 12,0 t12,0 M${R*.1},${y+4} q6,-5 12,0`,'#fff',2);break;
  case'leaf':case'wood':G('#6cb04e');for(const x of[-.85,-.55,.6,.9])q.p(`M${R*x-4},${y+3} L${R*x-2},${y-8} L${R*x},${y} L${R*x+3},${y-9} L${R*x+5},${y+3}Z`,'#4a8f3a',1,1.6);if(o.m==='leaf')for(const x of[-.7,.75])cir(q,R*x,y+3,3,'#ffd0e0');break;
  case'gold':G('#e0a030');for(const x of[-.85,-.6,.62,.88,-.35,.38])q.e(R*x,y+(Math.abs(x)<.5?6:0),6,3.6,'#ffd24a',0,1);break;
  case'metal':q.p(`M${-R},${y} L${-R*.7},${y-9} H${R*.7} L${R},${y} L${R*.7},${y+9} H${-R*.7}Z`,'#8a94a4');for(const x of[-.75,-.3,.3,.75])cir(q,R*x,y+3,1.8,'#e8eef4',0);break;
  case'bolt':G('#4a4a7a');q.l(`M${-R*.9},${y} l8,-4 l4,6 l9,-5 M${R*.9},${y} l-8,-4 l-4,6 l-9,-5`,'#ffe25a',2.4);break;
  case'code':G('#1c3040');q.l(`M${-R*.8},${y} H${R*.8} M${-R*.5},${y-6} L${-R*.6},${y+6} M0,${y-8} V${y+8} M${R*.5},${y-6} L${R*.6},${y+6}`,'#4ae8c0',1.8);break;
  case'web':G('rgba(255,255,255,.35)');q.l(`M${-R},${y} H${R} M${-R*.7},${y-7} L${R*.7},${y+7} M${R*.7},${y-7} L${-R*.7},${y+7}`,'#fff',1.8);break;
  case'poison':G('#6fae3a');cir(q,-R*.6,y-1,4,'#b8ec7a');cir(q,R*.65,y+2,5,'#b8ec7a');cir(q,R*.35,y+5,2.6,'#d8ff9a');break;
  case'cloud':case'wind':for(const x of[-.8,.8,-.4,.4,0])q.e(R*x,y+(x?0:3),R*.36,R*.2,'#f6f8fd',0,1);break;
  case'shadow':G('#33264a');for(const x of[-.8,.8])q.p(`M${R*x-6},${y+2} Q${R*x-8},${y-14} ${R*x+2},${y-17} Q${R*x-2},${y-8} ${R*x+7},${y+2}Z`,'#5a4488',1,1.8);break;
  case'blood':G('#a8142e');q.l(`M${-R*.6},${y+1} H${-R*.2}`,'#ff8a9a',2.4);for(const x of[-.9,.9]){c.save();c.translate(R*x,y-6);c.scale(.45,.45);PROP.drop(q,c,'#e0304a');c.restore()}break;
  default:G(null,1);c.save();c.globalAlpha*=.8;G(o.c);c.restore();q.e(0,y,R*.72,R*.21,null);for(const x of[-.86,.86,0])q.p(`M${R*x},${y+(x?-4:3)} l3,4 l-3,4 l-3,-4Z`,'#fff',1,1.2)}}
const putProp=(q,c,n,k,x,y,s,r=0)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);PROP[n](q,c,k);c.restore()};
// 완성된 모습: 뒤 → 물든 몸 → 앞
function drawForm(c,type,up,evo,lv,sc){
 const M=MORPH[type];const T=M?Math.max(...up):0;if(!T)return drawTower(c,type,up,evo,lv);
 const pi=up.indexOf(T),o=M[pi],k=LOOK[type][pi][1],q=P(c),n=T-2;const si=up.findIndex((v,i)=>i!==pi&&v>0),so=si>=0?M[si]:null,sk=si>=0?LOOK[type][si][1]:'';
 c.lineJoin=c.lineCap='round';
 if(T>=2)drawGround(q,c,o,T);
 if(T>=5){const g=c.createRadialGradient(0,-4,14,0,-4,66);g.addColorStop(0,o.c2);g.addColorStop(.45,o.c);g.addColorStop(1,'rgba(255,255,255,0)');c.globalAlpha=.85;c.fillStyle=g;c.fillRect(-69,-69,138,138);c.globalAlpha=1;if(evo){c.save();for(let i=0;i<16;i++){c.rotate(T2/16);q.p('M-5,-30 L0,-66 L5,-30Z',i%2?'#ffd24a':'#fff3b0',0)}c.restore()}}
 if(T>=3){c.save();BACK[o.back](q,c,n,k,o.c);c.restore()}
 if(T>=5)putProp(q,c,evo?'crown':o.p[4],k,0,-41,evo?2.2:2.05);
 if(T>=3&&T<5)putProp(q,c,o.p[2],k,-27,-31,T===3?1:1.1,-.25);
 // 몸: 길 색으로 물든다
 const px=c.canvas.width,b=document.createElement('canvas');b.width=b.height=px;const x=b.getContext('2d');x.setTransform(c.getTransform());FORMING=true;drawTower(x,type,up,evo,lv);FORMING=false;
 if(T>=3){const d=document.createElement('canvas');d.width=d.height=px;const y=d.getContext('2d');y.drawImage(b,0,0);y.globalCompositeOperation='color';y.globalAlpha=[0,0,0,.34,.52,.66][T];y.fillStyle=k;y.fillRect(0,0,px,px);y.globalCompositeOperation='soft-light';y.globalAlpha=T>=4?.5:.25;y.fillStyle=o.c;y.fillRect(0,0,px,px);y.globalCompositeOperation='destination-in';y.globalAlpha=1;y.drawImage(b,0,0);
  if(T>=4){c.save();c.setTransform(1,0,0,1,0,0);c.shadowColor=o.c;c.shadowBlur=px*.045*(T-3);c.drawImage(d,0,0);c.restore()}else{c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(d,0,0);c.restore()}}
 else{c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(b,0,0);c.restore()}
 if(T<=3)putProp(q,c,o.p[0],k,-31,30,T===1?.8:.72);
 if(T>=2&&T<=4)putProp(q,c,o.p[1],k,33,33,T===2?.85:.75);
 if(T>=4){putProp(q,c,o.p[3],k,-47,2,.85,-.2);putProp(q,c,o.p[3],k,47,2,.85,.2)}
 if(so)putProp(q,c,so.p[up[si]-1],sk,T>=4?-34:0,T>=4?36:46,.62);
}
{const cache=new Map();towerSprite=function(type,up,evo,lv,px){up=up||[0,0,0];const key=type+(HEROES[type]?'':up.join(''))+(evo?'E':'')+(lv>=20?'M':'')+px;let s=cache.get(key);if(s)return s;s=document.createElement('canvas');s.width=s.height=px;const c=s.getContext('2d');c.translate(px/2,px/2+px*.05);c.scale(px/138,px/138);HEROES[type]?drawTower(c,type,up,evo,lv):drawForm(c,type,up,evo,lv);if(cache.size>460)cache.delete(cache.keys().next().value);cache.set(key,s);return s};
 const w=new Map();window.whiteSprite=(s,col='#fff')=>{let m=w.get(s);if(m)return m;m=document.createElement('canvas');m.width=m.height=s.width;const c=m.getContext('2d');c.drawImage(s,0,0);c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,s.width,s.width);if(w.size>160)w.clear();w.set(s,m);return m};
 const pc=new Map();window.propSprite=(n,k)=>{const y=n+k;let s=pc.get(y);if(s)return s;s=document.createElement('canvas');s.width=s.height=96;const c=s.getContext('2d');c.translate(48,48);c.scale(2.9,2.9);c.lineJoin='round';PROP[n](P(c),c,k);pc.set(y,s);return s}}
const _sr=new Map();function starRing(col,T,R){const y=col+T;let s=_sr.get(y);if(s)return s;s=document.createElement('canvas');s.width=s.height=128;const c=s.getContext('2d'),z=128/(R*2+12);c.translate(64,64);c.scale(z,z);for(const[k,w,a]of[[col,6,.35],[col,3,.95],['#fff',1,.8]]){c.strokeStyle=k;c.lineWidth=w;c.globalAlpha=a;c.beginPath();c.arc(0,0,R,0,T2);c.stroke();c.beginPath();for(let i=0;i<(T>4?8:5)+1;i++){const a=i*T2*(T>4?3/8:2/5);c.lineTo(Math.cos(a)*R,Math.sin(a)*R)}c.stroke()}_sr.set(y,s);return s}
const FORMSIZE=[1,1.03,1.09,1.2,1.32,1.46];

// ── 변신 연출과 고유기 효과 ──
View.prototype.sprAt=function(n,k,x,y,w,a=0){const c=this.c;c.save();c.translate(x,y);if(a)c.rotate(a);c.drawImage(propSprite(n,k),-w/2,-w/2,w,w);c.restore()};
View.prototype.morphFx=function(e,x,y){const o=MORPH[e.t.type][e.p],k=LOOK[e.t.type][e.p][1],T=e.tier,nm=TW[e.t.type].paths[e.p][1][T-1][0];e.t.mo={at:this.t,from:e.from,o,T};
 this.add({k:'pillar',x,y,l:.5+T*.14,m:.5+T*.14,c:o.c,w:16+T*8});this.add({k:'ring',x,y,l:.6,m:.6,r:46+T*22,c:o.c});if(T>=4)this.add({k:'ring',x,y,l:.9,m:.9,r:90+T*30,c:o.c2});
 const n=4+T*3;for(let i=0;i<n;i++){const a=i/n*T2;this.add({k:'pp',n:o.p[T-1],c:k,x,y,vx:Math.cos(a)*(90+T*26),vy:Math.sin(a)*(90+T*26)-60,l:.8+T*.1,m:.8+T*.1,w:13+T*2.5})}
 if(T<5)this.text(clamp(x,90,this.W-90),clamp(y-56-T*5,50,this.H),nm+'!',17+T*2,o.c2,1.5+T*.15);if(T>=4)this.shake=Math.max(this.shake,T*2);if(T===5)UI.toast(nm,TW[e.t.type].n+' 극의 변신!','c');SND.play(T>=4?'big':'upgrade')};
View.prototype.sigFx=function(e,x,y){const o=e.o,k=LOOK[o.id][o.i][1],T=e.T,pr=o.p[T];const xy=()=>this.pj(e.x2,e.y2);switch(e.p){
 case'rain':this.add({k:'fall',n:pr,c:k,x,y,l:.4+e.dl,m:.4,w:24+T*6});this.add({k:'ring',x,y,l:.7+e.dl,m:.3,r:34+T*7,c:o.c,late:1});break;
 case'nova':case'wave':case'totem':{this.add({k:'ring',x,y,l:.55,m:.55,r:e.r,c:o.c});const n=UI.low?4:6+T;for(let i=0;i<n;i++){const a=i/n*T2;this.add({k:'pp',n:pr,c:k,x,y,vx:Math.cos(a)*e.r*1.8,vy:Math.sin(a)*e.r*1.8,g:0,l:.5,m:.5,w:16+T*2})}break}
 case'burst':this.add({k:'ring',x,y,l:.35,m:.35,r:e.r*1.2,c:o.c});this.add({k:'pp',n:pr,c:k,x,y,vx:0,vy:-60,g:0,l:.4,m:.4,w:26+T*4});break;
 case'arc':{const Q=[[x,y-10]];for(let i=0;i<e.P.length;i+=2)Q.push(this.pj(e.P[i],e.P[i+1]));this.add({k:'link',Q,n:pr,pc:k,c:o.c,l:.45,m:.45,w:3+T});break}
 case'echo':{const[X,Y]=xy();this.add({k:'dash',s:towerSprite(e.ty,e.up,false,1,96),x,y,X,Y,c:o.c,l:.36+e.dl,m:.36});break}
 case'rage':for(let i=0;i<8;i++)this.add({k:'pp',n:pr,c:k,x:x+(Math.random()-.5)*40,y,vx:0,vy:-90-Math.random()*60,g:0,l:.7,m:.7,w:16});this.add({k:'ring',x,y,l:.4,m:.4,r:50,c:o.c});break;
 case'rift':{const[X,Y]=xy();this.add({k:'link',Q:[[x,y],[X,Y]],n:pr,pc:k,c:o.c,l:.35,m:.35,w:4});this.add({k:'spin',x:X,y:Y,l:.4,m:.4});break}
 case'beam':{const[X,Y]=xy();this.add({k:'ray',x,y:y-8,X,Y,c:o.c,w:e.w,l:.32,m:.32});break}}};
View.prototype.fx3=function(c,f,u,dt){switch(f.k){
 case'pillar':{const g=c.createLinearGradient(0,f.y-190,0,f.y+16);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,f.c);c.globalAlpha=(1-u)*.8;c.fillStyle=g;const w=f.w*(1.3-u);c.fillRect(f.x-w,f.y-190,w*2,206);c.fillStyle='#fff';c.fillRect(f.x-w*.35,f.y-190,w*.7,200);break}
 case'pp':f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=1-2.4*dt;if(f.g!==0)f.vy+=190*dt;c.globalAlpha=1-u*u;this.sprAt(f.n,f.c,f.x,f.y,f.w*1.5,f.g===0?0:u*5);break;
 case'fall':{if(f.l>f.m)break;const h=(1-u)*170;c.globalAlpha=.25;c.fillStyle='#14101e';c.beginPath();c.ellipse(f.x,f.y,f.w*.4*u+4,f.w*.16*u+2,0,0,T2);c.fill();c.globalAlpha=1;this.sprAt(f.n,f.c,f.x+h*.25,f.y-h,f.w*1.3,u*4);break}
 case'link':{c.globalAlpha=1-u;for(const[w,k]of[[f.w*2.4,f.c],[f.w*.8,'#fff']]){c.strokeStyle=k;c.lineWidth=w;c.lineJoin='round';c.beginPath();f.Q.forEach((p,i)=>i?c.quadraticCurveTo((p[0]+f.Q[i-1][0])/2+9,(p[1]+f.Q[i-1][1])/2-13,p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.globalAlpha*=1}const i=Math.min(f.Q.length-1,Math.floor(u*f.Q.length*1.4));this.sprAt(f.n,f.pc,f.Q[i][0],f.Q[i][1],26);break}
 case'dash':{if(f.l>f.m)break;const m=Math.sin(Math.min(1,u*1.15)*Math.PI*.5),X=f.x+(f.X-f.x)*m,Y=f.y+(f.Y-f.y)*m;for(let i=2;i>=0;i--){const b=m-i*.14;if(b<0)continue;c.globalAlpha=(1-u*.7)*[.85,.4,.2][i];c.drawImage(whiteSprite(f.s,f.c),f.x+(f.X-f.x)*b-30,f.y+(f.Y-f.y)*b-36,60,60)}c.globalAlpha=(1-u)*.8;c.drawImage(f.s,X-30,Y-36,60,60);break}
 case'ray':c.lineCap='round';for(const[w,k,a]of[[3,f.c,.35],[1.7,f.c,.9],[.7,'#fff',1]]){c.globalAlpha=(1-u)*a;c.strokeStyle=k;c.lineWidth=f.w*w*(1-u*.5);c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.X,f.Y);c.stroke()}break;
}c.globalAlpha=1};
// 바닥 자리, 낙인, 굴러가는 덩어리, 각성 기운
{const u0=View.prototype.under2,o0=View.prototype.over2,w0=View.prototype.walk2;
View.prototype.under2=function(c,g){u0.call(this,c,g);for(const z of g.zones||[]){const[x,y]=this.pj(z.x,z.y),a=Math.min(1,z.t*2);c.globalAlpha=a*.55;c.fillStyle=z.o.c;c.beginPath();c.arc(x,y,z.r,0,T2);c.fill();c.globalAlpha=a*.9;c.strokeStyle=z.o.c2;c.lineWidth=2.5;c.setLineDash([7,6]);c.lineDashOffset=-this.t*22;c.stroke();c.setLineDash([]);c.globalAlpha=a;const n=2+z.T;for(let i=0;i<n;i++){const q=this.t*.8+i/n*T2;this.sprAt(z.o.p[z.T],LOOK[z.o.id][z.o.i][1],x+Math.cos(q)*z.r*.55,y+Math.sin(q)*z.r*.5+Math.sin(this.t*5+i)*2,24)}c.globalAlpha=1}
 for(const t of g.towers){if(t.hero)continue;const T=Math.max(...t.up);if(T<4)continue;const o=MORPH[t.type][t.up.indexOf(T)],[x,y]=this.pj(t.x,t.y),R=T>4?40:32;c.save();c.translate(x,y+18);c.scale(1,.42);c.rotate(this.t*.7);c.drawImage(starRing(o.c,T,R),-R-6,-R-6,R*2+12,R*2+12);c.restore();
  if(!UI.low&&Math.random()<(T-3)*.05)this.add({k:'pp',n:o.p[T-1],c:LOOK[t.type][o.i][1],x:x+(Math.random()-.5)*54,y:y+12,vx:0,vy:-34-Math.random()*26,g:0,l:1.1,m:1.1,w:8+Math.random()*4})}};
View.prototype.over2=function(c,g){o0.call(this,c,g);for(const e of g.en)if(!e.dead&&e.mk&&e.mkT>g.time){const[x,y]=this.pj(e.x,e.y),u=(e.mkT-g.time)/.8,o=e.mk;c.strokeStyle=o.c;c.lineWidth=3;c.beginPath();c.arc(x,y-4,e.r*(.8+u*1.1),0,T2);c.stroke();this.sprAt(o.p[2],LOOK[o.id][o.i][1],x,y-e.r-9,22)}};
View.prototype.walk2=function(c,w,x,y){if(w.v!=='sig')return w0.call(this,c,w,x,y);c.fillStyle='rgba(20,15,35,.25)';c.beginPath();c.ellipse(x,y+w.r*.8,w.r*.9,w.r*.35,0,0,T2);c.fill();c.globalAlpha=1;this.sprAt(w.pr,w.c,x,y-Math.abs(Math.sin(this.t*8+w.d*.04))*6,w.r*2.9,-this.t*7);return true}}
