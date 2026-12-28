// ───────── 소리: 전부 즉석 합성 ─────────
const SND={ctx:null,on:true,music:true,last:{},
  init(){if(this.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C();this.out=this.ctx.createDynamicsCompressor();this.out.connect(this.ctx.destination);this.sfx=this.ctx.createGain();this.sfx.gain.value=.5;this.sfx.connect(this.out);this.mus=this.ctx.createGain();this.mus.gain.value=.17;this.mus.connect(this.out);const rl=this.ctx.sampleRate*1.3|0,ir=this.ctx.createBuffer(2,rl,this.ctx.sampleRate);for(let q=0;q<2;q++){const z=ir.getChannelData(q);for(let i=0;i<rl;i++)z[i]=(Math.random()*2-1)*Math.pow(1-i/rl,3.2)}this.rev=this.ctx.createConvolver();this.rev.buffer=ir;const rg=this.ctx.createGain();rg.gain.value=.5;this.rev.connect(rg);rg.connect(this.out);const ms=this.ctx.createGain();ms.gain.value=.42;this.mus.connect(ms);ms.connect(this.rev);this.wet=this.ctx.createGain();this.wet.gain.value=.3;this.wet.connect(this.rev);
    const n=this.ctx.sampleRate*.4;this.nb=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const d=this.nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;this.bake()}catch(e){this.ctx=null}},
  // 효과음은 시작할 때 한 번씩 녹음해 두고 그대로 튼다(매번 합성하지 않아 가볍다)
  LEN:{pop:.22,crack:.3,clang:.5,airpop:.9,boom:.6,shoot:.1,tracer:.16,claw:.16,bolt:.24,ice:.32,tink:.12,coin:.4,place:.4,upgrade:.7,big:1.4,sell:.3,click:.09,no:.18,leak:.45,start:.9,end:.5,ability:.9,boss:1.8,win:1.8,lose:1.6,combo:.6,},
  WET:{airpop:1,boom:1,big:1,boss:1,win:1,lose:1,upgrade:1,start:1,combo:1,ability:1,end:1},
  async bake(){this.buf={};const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!O)return;for(const k in this.LEN){try{const r=this.ctx.sampleRate,o=new O(1,Math.ceil(r*this.LEN[k]),r),q=Object.create(this);q.ctx=o;q.sfx=o.destination;q.syn(k);this.buf[k]=await o.startRendering()}catch(e){return}}},
  resume(){this.init();if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume().catch(()=>{})},
  tone(f,t,o={}){const c=this.ctx,T=c.currentTime+(o.at||0),g=c.createGain(),s=c.createOscillator();s.type=o.type||'sine';s.frequency.setValueAtTime(f,T);if(o.to)s.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),T+t);g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(o.v||.3,T+.006);g.gain.exponentialRampToValueAtTime(.0008,T+t);s.connect(g);g.connect(o.bus||this.sfx);s.start(T);s.stop(T+t+.03)},
  noise(t,f,v,o={}){const c=this.ctx,T=c.currentTime+(o.at||0),s=c.createBufferSource();s.buffer=this.nb;const q=c.createBiquadFilter();q.type=o.type||'lowpass';q.frequency.setValueAtTime(f,T);if(o.to)q.frequency.exponentialRampToValueAtTime(o.to,T+t);const g=c.createGain();g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0008,T+t);s.connect(q);q.connect(g);g.connect(o.bus||this.sfx);s.start(T);s.stop(T+t)},
  play(k,p=0){if(!this.on||!this.ctx||this.ctx.state!=='running')return;const now=this.ctx.currentTime;const gap={pop:.035,boom:.07,shoot:.08,ice:.12,bolt:.09,tink:.12,coin:.06,tracer:.06,claw:.08}[k]||.02;if(now-(this.last[k]||-1)<gap)return;if(this.nv>(PERF.lv>1?9:16)&&!this.WET[k])return;this.last[k]=now;const b=this.buf&&this.buf[k];if(!b)return this.syn(k);
    // 소리의 높낮이는 크기와 무게를 따른다
    const s=this.ctx.createBufferSource(),g=this.ctx.createGain();s.buffer=b;let rt=1;if(k==='pop')rt=Math.pow(2,p*1.6/12)*(.97+Math.random()*.06);else if(k==='shoot')rt=(p?.62-p*.1:1)*(.94+Math.random()*.12);else if(k==='airpop')rt=clamp(1.35-p/90,.7,1.15);else if(!this.WET[k]||k==='boom'||k==='airpop')rt=.9+Math.random()*.2;s.playbackRate.value=rt;g.gain.value=k==='pop'?.8+Math.random()*.3:1;s.connect(g);g.connect(this.sfx);if(this.WET[k])g.connect(this.wet);this.nv=(this.nv||0)+1;s.onended=()=>{this.nv--};s.start()},
  syn(k){const R=.5;
    switch(k){
      case'crack':this.noise(.03,5200,.5,{type:'highpass'});this.noise(.12,2300,.4,{type:'bandpass',to:900});[1900,2600,1500].forEach((f,i)=>this.tone(f,.05,{at:.02+i*.035,to:f*.7,v:.1}));break;
      case'clang':this.tone(310,.45,{v:.26,type:'triangle'});this.tone(823,.35,{v:.13});this.tone(1287,.2,{v:.08});this.noise(.03,3500,.4,{type:'highpass'});break;
case'pop':this.tone(880,.1,{to:210,v:.3,type:'triangle'});this.noise(.018,5200,.34,{type:'highpass'});this.noise(.07,1500,.2,{to:300});this.tone(180,.08,{to:70,v:.22});break;
      case'airpop':this.noise(.03,6000,.5,{type:'highpass'});this.noise(.39,1700,.7,{to:70});this.tone(150,.6,{to:32,v:.75});this.tone(420,.12,{to:90,v:.3,type:'square'});[1200,1700,900].forEach((f,i)=>this.tone(f,.08,{at:.12+i*.07,to:f*.6,v:.06}));break;
      case'boom':this.noise(.02,4000,.3,{type:'highpass'});this.noise(.34,1300,.42,{to:90});this.tone(140,.42,{to:34,v:.5});break;
      case'shoot':this.tone(340+R*80,.05,{to:200,v:.05,type:'square'});break;
      case'tracer':this.noise(.08,2600,.14,{to:500});break;
      case'claw':this.noise(.1,3000,.18,{type:'bandpass',to:900});break;
      case'bolt':this.noise(.12,5000,.16,{type:'highpass'});this.tone(900,.1,{to:120,v:.07,type:'sawtooth'});break;
      case'ice':this.tone(1500,.16,{to:2300,v:.07});this.tone(2100,.2,{to:1500,v:.05});break;
      case'tink':this.tone(2300,.06,{v:.06,type:'square'});break;
      case'coin':this.tone(988,.08,{v:.12,type:'square'});this.tone(1319,.16,{v:.12,type:'square',at:.07});break;
      case'place':this.tone(130,.2,{to:52,v:.7});this.noise(.09,800,.5,{to:200});this.tone(392,.12,{at:.07,v:.16,type:'triangle'});this.tone(587,.16,{at:.13,v:.16,type:'triangle'});break;
      case'upgrade':[523,659,784,1047].forEach((f,i)=>this.tone(f,.16,{at:i*.055,v:.17,type:'triangle'}));break;
      case'big':[392,523,659,784,1047,1319].forEach((f,i)=>this.tone(f,.42,{at:i*.07,v:.2,type:'triangle'}));this.noise(.5,6000,.1,{type:'highpass',at:.3});break;
      case'sell':this.tone(660,.09,{to:440,v:.18,type:'triangle'});this.tone(1319,.14,{v:.12,type:'square',at:.08});break;
      case'click':this.tone(640,.045,{v:.13,type:'triangle'});break;
      case'no':this.tone(180,.12,{v:.18,type:'square',to:140});break;
      case'leak':this.tone(300,.25,{to:90,v:.26,type:'sawtooth'});break;
      case'start':this.tone(392,.12,{v:.2,type:'triangle'});this.tone(587,.18,{v:.2,type:'triangle',at:.1});[0,.13,.2].forEach((a,i)=>{this.tone(125,.3,{at:a,to:48,v:.6});this.noise(.08,500,.35,{at:a})});break;
      case'end':this.tone(784,.12,{v:.13,type:'triangle'});this.tone(1047,.2,{v:.13,type:'triangle',at:.09});break;
      case'ability':this.tone(220,.5,{to:880,v:.2,type:'sawtooth'});this.noise(.45,400,.22,{to:5000});break;
      case'boss':[110,104,98].forEach((f,i)=>{this.tone(f,.7,{at:i*.3,v:.3,type:'sawtooth'});this.tone(f/2,.7,{at:i*.3,v:.5});this.noise(.2,400,.5,{at:i*.3})});break;
      case'win':[523,659,784,1047,784,1047,1319].forEach((f,i)=>this.tone(f,.35,{at:i*.12,v:.22,type:'triangle'}));break;
      case'lose':[392,349,311,233].forEach((f,i)=>this.tone(f,.5,{at:i*.22,v:.22,type:'triangle'}));break;
      case'combo':[784,988,1175,1568].forEach((f,i)=>this.tone(f,.2,{at:i*.06,v:.14}));break;
    }},
  // 오음계 배경음악: 분위기에 따라 빠르기와 조가 바뀐다
  MOOD:{menu:[84,57],meadow:[96,57],forest:[88,55],blossom:[92,60],autumn:[86,52],snow:[76,62],desert:[98,50],beach:[104,60],volcano:[112,45],moon:[72,57],palace:[82,55],candy:[116,64],neon:[118,48],sky:[80,62],boss:[126,43]},
  setMood(m){if(this.mood===m)return;this.mood=m;this.step=0;this.phr=null},
  tick(){if(!this.ctx||!this.music||this.ctx.state!=='running'||document.hidden)return;const[b,root]=this.MOOD[this.mood||'menu'];const sp=60/b/2;if(!this.nt||this.nt<this.ctx.currentTime)this.nt=this.ctx.currentTime+.05;
    while(this.nt<this.ctx.currentTime+.35){const S=[0,2,4,7,9],s=this.step%32,hz=n=>440*Math.pow(2,(n-69)/12);const deg=d=>root+12+S[((d%5)+5)%5]+12*Math.floor(d/5);const at=this.nt-this.ctx.currentTime;
      if(!this.phr||s===0){const o=[];let d=2+(Math.random()*4|0);for(let i=0;i<16;i++){d=clamp(d+((Math.random()*5|0)-2),0,9);o.push(Math.random()<.62?d:null)}this.phr=this.phr&&this.step%64?this.phr:o}
      const g=typeof UI!=='undefined'&&UI.g,hot=this.mood==='boss'?2:g&&g.state==='wave'?1:0,bar=(this.step>>4)%4,R=root+[0,5,7,0][bar],N={bus:this.mus,at};
      const m=this.phr[s%16];if(m!==null&&m!==undefined){const f=hz(deg(m));this.tone(f*1.015,.62,{...N,to:f,v:.32,type:'triangle'});this.tone(f*2,.22,{...N,v:.07})}
      if(s%16===0)for(const q of[0,7,12])this.tone(hz(R+q),sp*15,{...N,v:.085,type:'triangle'});
      if(hot?[0,3,6,8,11,14].includes(s%16):s%8===0)this.tone(hz(R-12+(s%16>10?7:0)),hot?.34:1,{...N,v:.5,type:hot===2?'sawtooth':'sine'});
      const kick=hot?[0,6,8,14].includes(s%16):s%8===0;if(kick){this.tone(120,.2,{...N,to:42,v:hot?.95:.5});}
      if(hot&&s%8===4)this.noise(.14,1900,.5,{...N,type:'bandpass'});if(s%2===(hot?0:2)||hot===2)this.noise(.03,7000,hot?.16:.1,{...N,type:'highpass'});
      this.nt+=sp;this.step++}},
};
setInterval(()=>SND.tick(),120);
