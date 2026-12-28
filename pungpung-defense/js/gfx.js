// ───────── 입체 조명 굽기 + GPU 입자 ─────────
// 먹선으로 둘러싸인 면마다 부풀린 듯한 높이를 만들고 왼쪽 위에서 빛을 비춘다. 한 번만 계산해 그림에 굽는다
function litCanvas(src,o={}){
  const w=src.width,h=src.height,N=w*h;if(!N)return src;let im;try{im=src.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h)}catch(e){return src}
  const D=im.data,A=new Float32Array(N),B=new Float32Array(N),T=new Float32Array(N);
  for(let i=0,j=0;i<N;i++,j+=4){const a=D[j+3]/255;A[i]=a*(.2+.8*(D[j]*.3+D[j+1]*.55+D[j+2]*.15)/255);B[i]=a}
  const blur=(S,r)=>{r=Math.max(1,Math.round(r));const q=1/(2*r+1);for(let p=0;p<2;p++){
    for(let y=0;y<h;y++){let s=0,b=y*w;for(let x=-r;x<=r;x++)s+=S[b+(x<0?0:x>=w?w-1:x)];for(let x=0;x<w;x++){T[b+x]=s*q;const a=x+r+1,z=x-r;s+=S[b+(a>=w?w-1:a)]-S[b+(z<0?0:z)]}}
    for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=T[(y<0?0:y>=h?h-1:y)*w+x];for(let y=0;y<h;y++){S[y*w+x]=s*q;const a=y+r+1,z=y-r;s+=T[(a>=h?h-1:a)*w+x]-T[(z<0?0:z)*w+x]}}}};
  const r1=w*(o.r1||.016),r2=w*(o.r2||.06);blur(A,r1);blur(B,r2);const g1=(o.g||1)*r1*1.5,g2=(o.g||1)*r2*1.15;
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,j=i*4;if(!D[j+3])continue;
    const gx=(A[i+1]-A[i-1])*g1+(B[i+1]-B[i-1])*g2,gy=(A[i+w]-A[i-w])*g1+(B[i+w]-B[i-w])*g2;let l=gx*.55+gy*.84;l=l>1?1:l<-1?-1:l;
    const R=D[j],G=D[j+1],U=D[j+2],lum=(R*.3+G*.55+U*.15)/255;
    if(l>0){const m=1+l*.34,s=l*l*l*150*lum;D[j]=Math.min(255,R*m+s+l*14*lum);D[j+1]=Math.min(255,G*m+s*.96+l*8*lum);D[j+2]=Math.min(255,U*m+s*.82)}
    else{const m=1+l*.62;D[j]=R*m-l*16*lum;D[j+1]=G*m-l*4*lum;D[j+2]=U*m-l*42*lum}}
  let c;const O=typeof OffscreenCanvas!=='undefined'&&OffscreenCanvas.prototype.transferToImageBitmap;if(O){const o=new OffscreenCanvas(w,h);o.getContext('2d').putImageData(im,0,0);c=o.transferToImageBitmap()}else{c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').putImageData(im,0,0)}if(src.half)c.half=src.half;return trimBox(c,D)}
// 투명한 여백은 빼고 그린다
function trimBox(s,D){const w=s.width,h=s.height;let a=w,b=h,q=0,z=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(D[(y*w+x)*4+3]>3){if(x<a)a=x;if(x>q)q=x;if(y<b)b=y;if(y>z)z=y}if(q<a){a=b=0;q=z=1}a=Math.max(0,a-1);b=Math.max(0,b-1);s.tb=[a,b,Math.min(w,q+2)-a,Math.min(h,z+2)-b];return s}
function blit(c,s,x,y,w,h=w){const t=s.tb;if(!t)return c.drawImage(s,x,y,w,h);const u=w/s.width,v=h/s.height;c.drawImage(s,t[0],t[1],t[2],t[3],x+t[0]*u,y+t[1]*v,t[2]*u,t[3]*v)}
const SHD=(()=>{let s;return()=>{if(s)return s;s=document.createElement('canvas');s.width=64;s.height=32;const c=s.getContext('2d');c.scale(1,.5);const g=c.createRadialGradient(32,32,6,32,32,32);g.addColorStop(0,'rgba(22,8,40,.52)');g.addColorStop(.6,'rgba(22,8,40,.34)');g.addColorStop(1,'rgba(22,8,40,0)');c.fillStyle=g;c.fillRect(0,0,64,64);return s}})();

const hexc=(()=>{const m=new Map();return c=>{let v=m.get(c);if(v)return v;let r=1,g=1,b=1;if(c[0]==='#'){const h=c.length===4?[...c.slice(1)].map(x=>x+x).join(''):c.slice(1,7);const n=parseInt(h,16);r=(n>>16)/255;g=(n>>8&255)/255;b=(n&255)/255}else{const q=c.match(/[\d.]+/g);if(q){r=q[0]/255;g=q[1]/255;b=q[2]/255}}v=[r,g,b];m.set(c,v);return v}})();
const G_={glow:0,streak:1,smoke:2,ring:3,star:4,shard:5,disc:6,flame:7,conf:8,petal:9,flake:10,heart:11,drop:12,wave:13,shardb:14,dust:15};
const FXN=2400,FXS=18;
const FX={ld:1,P:new Float32Array(FXN*FXS),n:0,q:1,V:new Float32Array((FXN+700)*9),I:new Float32Array(700*9),m:0,
  // 이번 장면에만 찍는 빛(꼬리, 눈, 꽃잎)
  now(x,y,s,a,f,c,al=1,add=1){if(this.m>=700)return;const v=this.m++*9,I=this.I,k=hexc(c);I[v]=x;I[v+1]=y;I[v+2]=this.ok?s*(this.k||1)*(this.gz||1):s;I[v+3]=a;I[v+4]=k[0];I[v+5]=k[1];I[v+6]=k[2];I[v+7]=al;I[v+8]=G_[f]+(add?16:0)},
  init(cv){this.cv=cv;const gl=this.gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,failIfMajorPerformanceCaveat:!window.FORCEGL,stencil:false,powerPreference:'high-performance'});
    if(!cv._b){cv._b=1;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.ok=false});cv.addEventListener('webglcontextrestored',()=>{this.init(cv);this.view()})}
    this.ok=false;if(!gl)return;if(!window.FORCEGL){const e=gl.getExtension('WEBGL_debug_renderer_info');if(e&&/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(e.UNMASKED_RENDERER_WEBGL)))return}const sh=(t,s)=>{const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);return q};const p=gl.createProgram();
    gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec4 a;attribute vec4 c;attribute float f;uniform vec4 u;varying vec4 v;varying vec4 w;void main(){gl_Position=vec4((a.x*u.x+u.z)*2.-1.,1.-(a.y*u.y+u.w)*2.,0,1);gl_PointSize=a.z;v=c;float k=mod(f,16.);w=vec4(cos(a.w),sin(a.w),mod(k,4.),floor(k/4.)+step(15.5,f)*8.);}'));
    gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec4 v;varying vec4 w;uniform sampler2D t;void main(){vec2 p=gl_PointCoord-.5;p=vec2(p.x*w.x+p.y*w.y,p.y*w.x-p.x*w.y)+.5;if(p.x<0.||p.y<0.||p.x>1.||p.y>1.)discard;float s=step(7.5,w.w);vec4 q=texture2D(t,(vec2(w.z,w.w-s*8.)+p*.97+.015)*.25);float al=q.a*v.a;gl_FragColor=vec4(q.rgb/max(q.a,.004)*v.rgb*al,al*(1.-s));}'));
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return;gl.useProgram(p);this.U=gl.getUniformLocation(p,'u');gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,this.V.byteLength,gl.DYNAMIC_DRAW);
    for(const[n,k,o]of[['a',4,0],['c',4,16],['f',1,32]]){const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,36,o)}
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,this.atlas());gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);this.max=gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1];this.ok=true},
  atlas(){if(this.at)return this.at;const s=this.at=document.createElement('canvas');s.width=s.height=512;const c=s.getContext('2d');const cell=(i,f)=>{c.save();c.beginPath();c.rect((i%4)*128,(i>>2)*128,128,128);c.clip();c.translate((i%4)*128+64,(i>>2)*128+64);c.fillStyle=c.strokeStyle='#fff';f();c.restore()};
    const rad=(r,st)=>{const g=c.createRadialGradient(0,0,0,0,0,r);for(const[o,a,l=255]of st)g.addColorStop(o,`rgba(${l},${l},${l},${a})`);c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,T2);c.fill()};
    cell(0,()=>rad(62,[[0,1],[.18,.75],[.45,.24],[1,0]]));
    cell(1,()=>{c.scale(1,.13);rad(62,[[0,1],[.4,.9],[1,0]])});
    cell(2,()=>{for(const[x,y,r]of[[-16,6,34],[18,8,32],[0,-16,34],[-4,18,30],[14,-10,26]]){c.save();c.translate(x,y);rad(r,[[0,.85],[.6,.6,225],[1,0,190]]);c.restore()}});
    cell(3,()=>{c.lineWidth=9;c.beginPath();c.arc(0,0,54,0,T2);c.stroke()});
    cell(4,()=>{rad(26,[[0,1],[.4,.5],[1,0]]);for(const a of[0,Math.PI/2]){c.save();c.rotate(a);c.scale(1,.09);rad(62,[[0,1],[1,0]]);c.restore()}});
    const shard=(d)=>{c.fill(new Path2D(d));c.globalAlpha=.5;c.fillStyle='#fff'};
    cell(5,()=>{const g=c.createLinearGradient(-30,-40,30,40);g.addColorStop(0,'#fff');g.addColorStop(.5,'#ddd');g.addColorStop(1,'#888');c.fillStyle=g;c.fill(new Path2D('M-34,-22 Q0,-48 36,-18 Q18,-6 24,22 Q4,10 -10,36 Q-14,6 -34,-22Z'))});
    cell(14,()=>{const g=c.createLinearGradient(-30,-20,30,30);g.addColorStop(0,'#fff');g.addColorStop(.6,'#ccc');g.addColorStop(1,'#777');c.fillStyle=g;c.fill(new Path2D('M-46,-6 Q-10,-30 46,-14 Q14,0 30,20 Q-8,8 -46,-6Z'))});
    cell(6,()=>rad(56,[[0,1],[.7,.95,240],[.94,.9,215],[1,0,200]]));
    cell(7,()=>{for(const[x,y,r]of[[0,16,40],[-10,-6,30],[8,-16,24]]){c.save();c.translate(x,y);rad(r,[[0,1],[.5,.7],[1,0]]);c.restore()}});
    cell(8,()=>{const g=c.createLinearGradient(0,-30,0,30);g.addColorStop(0,'#fff');g.addColorStop(1,'#aaa');c.fillStyle=g;c.fillRect(-28,-18,56,36)});
    cell(9,()=>{const g=c.createLinearGradient(-40,0,40,0);g.addColorStop(0,'#bbb');g.addColorStop(1,'#fff');c.fillStyle=g;c.fill(new Path2D('M-46,0 Q-6,-34 46,-4 Q36,2 46,8 Q0,34 -46,0Z'))});
    cell(10,()=>{c.lineWidth=8;c.lineCap='round';for(let i=0;i<6;i++){c.rotate(T2/6);c.beginPath();c.moveTo(0,0);c.lineTo(0,-50);c.moveTo(-13,-44);c.lineTo(0,-30);c.lineTo(13,-44);c.stroke()}});
    cell(11,()=>{c.scale(4,4);c.fill(new Path2D('M0,11 Q-16,-1 -9,-9 Q-3,-13 0,-5 Q3,-13 9,-9 Q16,-1 0,11Z'))});
    cell(12,()=>{c.scale(4,4);c.fill(new Path2D('M0,-13 Q9,1 6,7 Q0,14 -6,7 Q-9,1 0,-13Z'))});
    cell(13,()=>{const g=c.createRadialGradient(0,0,30,0,0,62);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(255,255,255,.5)');g.addColorStop(.9,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,62,0,T2);c.fill()});
    cell(15,()=>rad(60,[[0,.6],[.5,.35,235],[1,0,220]]));return s},
  view(w=this.w,h=this.h,k=this.k,ox=this.ox,oy=this.oy){if(w!==this.w||h!==this.h||k!==this.k||!this.gz){const z=this.gz=Math.min(1,Math.max(.5,1.15*this.cssw/w||.6));this.w=w;this.h=h;this.k=k;this.ox=ox;this.oy=oy;this.W2=Math.round(w*z);this.H2=Math.round(h*z)}else{this.ox=ox;this.oy=oy}if(!this.cv)return;if(this.cv.width!==this.W2)this.cv.width=this.W2;if(this.cv.height!==this.H2)this.cv.height=this.H2;if(this.ok){this.gl.viewport(0,0,this.W2,this.H2);this.gl.uniform4f(this.U,k/w,k/h,ox/w,oy/h)}},
  // 입자 하나. add=1 이면 빛처럼 더해진다
  p(x,y,vx,vy,l,s0,s1,f,c,add=0,o){let i=this.n;if(i>=FXN)i=(Math.random()*FXN)|0;else this.n++;const P=this.P,b=i*FXS,k=hexc(c);P[b]=x;P[b+1]=y;P[b+2]=vx;P[b+3]=vy;P[b+4]=l;P[b+5]=l;P[b+6]=s0;P[b+7]=s1;P[b+8]=G_[f]+(add?16:0);P[b+9]=k[0];P[b+10]=k[1];P[b+11]=k[2];P[b+12]=o&&o.a||1;P[b+13]=o&&o.r!==undefined?o.r:Math.random()*6.28;P[b+14]=o&&o.vr||0;P[b+15]=o&&o.dr||0;P[b+16]=o&&o.g||0;P[b+17]=o&&o.at||0},
  frame(dt,c2){const P=this.P,V=this.V,k=this.ok?(this.k||1)*(this.gz||1):1;let n=this.n,j=0;
    for(let i=0;i<n;i++){const b=i*FXS;if(P[b+17]>0)P[b+17]-=dt;else P[b+4]-=dt;if(P[b+4]<=0){n--;if(i<n){const e=n*FXS;for(let q=0;q<FXS;q++)P[b+q]=P[e+q]}i--;continue}
      if(P[b+17]>0)continue;const d=P[b+15];if(d){const m=1-Math.min(.9,d*dt);P[b+2]*=m;P[b+3]*=m}P[b+3]+=P[b+16]*dt;P[b]+=P[b+2]*dt;P[b+1]+=P[b+3]*dt;P[b+13]+=P[b+14]*dt;
      const u=1-P[b+4]/P[b+5],z=1-(1-u)*(1-u),s=(P[b+6]+(P[b+7]-P[b+6])*z)*k,a=P[b+12]*Math.min(1,(1-u)*1.9),v=j*9;j++;V[v]=P[b];V[v+1]=P[b+1];V[v+2]=s;V[v+3]=P[b+13];V[v+4]=P[b+9];V[v+5]=P[b+10];V[v+6]=P[b+11];V[v+7]=a;V[v+8]=P[b+8]}
    this.n=n;this.ld=clamp(1.35-n/620,.3,1);this.pf=0;if(this.m){V.set(this.I.subarray(0,this.m*9),j*9);j+=this.m;this.m=0}const gl=this.gl;if(this.ok!==this.ov){this.ov=this.ok;if(!this.ok)this.cv.style.visibility='hidden'}if(this.ok){const vis=j>0;if(vis!==this.vis){this.vis=vis;this.cv.style.visibility=vis?'visible':'hidden'}if(j||this.had){gl.clear(gl.COLOR_BUFFER_BIT);if(j){gl.bufferSubData(gl.ARRAY_BUFFER,0,V.subarray(0,j*9));gl.drawArrays(gl.POINTS,0,j)}}this.had=j}
    // GPU가 없는 기기: 같은 입자를 물들인 작은 그림으로 찍는다
    else if(c2&&j){const st=Math.max(1,j/[150,110,75,50][PERF.lv]);let md=-1;for(let q=0;q<j;q+=st){const v=(q|0)*9,f=V[v+8],ad=f>=16?1:0,z=V[v+2]/k;if(V[v+7]<.04)continue;if(ad!==md){md=ad;c2.globalCompositeOperation=ad?'lighter':'source-over'}c2.globalAlpha=Math.min(1,V[v+7]);const s=this.tint(f%16,V[v+4],V[v+5],V[v+6]);if(f%16===0||f%16===3||f%16===6||f%16===13||f%16===15)c2.drawImage(s,V[v]-z/2,V[v+1]-z/2,z,z);else{c2.save();c2.translate(V[v],V[v+1]);c2.rotate(V[v+3]);c2.drawImage(s,-z/2,-z/2,z,z);c2.restore()}}c2.globalCompositeOperation='source-over';c2.globalAlpha=1}},
  tint(f,r,g,b){const m=this.tc||(this.tc=new Map()),k=f+16*((r*15|0)*256+(g*15|0)*16+(b*15|0));let s=m.get(k);if(s)return s;s=document.createElement('canvas');s.width=s.height=48;const c=s.getContext('2d'),A=this.atlas();c.drawImage(A,(f%4)*128,(f>>2)*128,128,128,0,0,48,48);c.globalCompositeOperation='multiply';c.fillStyle=`rgb(${r*255|0},${g*255|0},${b*255|0})`;c.fillRect(0,0,48,48);c.globalCompositeOperation='destination-in';c.drawImage(A,(f%4)*128,(f>>2)*128,128,128,0,0,48,48);if(m.size>300)m.clear();m.set(k,s);return s},
  // ── 묶음 효과 ──
  c(n){const v=n*this.q*this.ld;return (v|0)+(Math.random()<v%1?1:0)},
  pop(x,y,c,r=1){const L=this.lite(.3);if(++this.pf>5)return this.p(x,y,0,0,.2,14*r,56*r,'wave',c,0,{a:.6});this.p(x,y,0,0,.13,26*r,48*r,'glow','#fff',1,{a:.6*L});this.p(x,y,0,0,.24,14*r,64*r,'wave',c,L>.4?1:0,{a:.8*Math.sqrt(L)});for(let i=this.c(3+4*L);i--;){const a=Math.random()*T2,v=(110+Math.random()*190)*r;this.p(x,y,Math.cos(a)*v,Math.sin(a)*v-50,.36+Math.random()*.28,15*r,7*r,Math.random()<.5?'shard':'shardb',c,0,{vr:(Math.random()-.5)*26,dr:2.2,g:420})}if(Math.random()<.35*this.q)this.p(x,y,0,0,.2,14,46*r,'star','#fff',1,{r:.3})},
  lite(v){const T=performance.now();this.en=(this.en||0)*Math.exp(-(T-(this.eT||T))/260);this.eT=T;const L=1/(1+this.en*.9);this.en+=v;return L},
  boom(x,y,r,hot='#ff8a2e',core='#fff1c0',smoke='#5a4a58'){
    // 폭발이 겹치면 빛을 나눠 화면이 하얗게 타지 않게 한다
    const L=this.lite(r/50);
    this.p(x,y,0,0,.16,r*1.5,r*2,'glow',core,1,{a:.8*L});this.p(x,y,0,0,.42,r*.6,r*2.3,'wave',hot,1,{a:.75*L});
    for(let i=this.c(6);i--;){const a=Math.random()*T2,v=r*(.6+Math.random()*1.6);this.p(x+Math.cos(a)*r*.2,y+Math.sin(a)*r*.2,Math.cos(a)*v,Math.sin(a)*v,.55+Math.random()*.4,r*.45,r*1.15,'smoke',smoke,0,{a:.5,vr:(Math.random()-.5)*2,dr:3.4,g:-60})}
    for(let i=this.c(7);i--;){const a=Math.random()*T2,v=r*(1+Math.random()*3);this.p(x,y,Math.cos(a)*v,Math.sin(a)*v,.3+Math.random()*.2,r*.62,r*.18,'flame',i%3?hot:core,1,{a:.75*L,vr:4,dr:4})}this.sparks(x,y,8,r*7,core)},
  sparks(x,y,n,v,c,a0,w=6.28){for(let i=this.c(n);i--;){const a=a0===undefined?Math.random()*T2:a0+(Math.random()-.5)*w,q=v*(.4+Math.random()*.8);this.p(x,y,Math.cos(a)*q,Math.sin(a)*q,.2+Math.random()*.26,20+Math.random()*14,5,'streak',c,1,{r:a,dr:2.6})}},
  ring(x,y,r,c,l=.45,at=0){const L=1/(1+(this.en||0)*.5);this.p(x,y,0,0,l,r*.5,r*2.25,'wave',c,1,{a:(r>90?.34:.7)*L,at});},
  confetti(x,y,n,v){const C=['#ff5a5a','#ffd24a','#5cc0f2','#7fe06a','#ff9fd0','#fff'];for(let i=this.c(n);i--;){const a=-Math.PI/2+(Math.random()-.5)*2.4,q=v*(.4+Math.random());this.p(x,y,Math.cos(a)*q,Math.sin(a)*q,1.3+Math.random()*.9,15,11,'conf',C[i%6],0,{vr:(Math.random()-.5)*16,dr:1.5,g:330})}},
  dust(x,y,n,r=1,c='#efe2c4'){for(let i=this.c(n);i--;){const a=Math.random()*T2,q=60+Math.random()*70;this.p(x+Math.cos(a)*12*r,y+Math.sin(a)*5*r,Math.cos(a)*q*r,Math.sin(a)*q*.4*r-14,.5+Math.random()*.3,18*r,46*r,'smoke',c,0,{a:.55,dr:3.4,vr:1})}},
};
// 폰이 버거워하면 해상도와 입자를 스스로 낮춘다
const PERF={lv:0,ema:16,bad:0,DPR:[2.25,1.8,1.45,1.2],Q:[1,.7,.45,.28],reset(){this.bad=0;this.ema=16;this.skip=40},
  tick(ms){if(document.hidden||ms>250)return;if(this.skip>0){this.skip--;return}this.ema+=(ms-this.ema)*.06;if(this.ema>(this.lv<2?20:24))this.bad+=ms;else this.bad=Math.max(0,this.bad-ms*1.5);if(this.bad>1600&&this.lv<3){this.lv++;this.reset();FX.q=this.Q[this.lv]*(UI.low?.4:1);if(UI.view)UI.view.resize()}}};
