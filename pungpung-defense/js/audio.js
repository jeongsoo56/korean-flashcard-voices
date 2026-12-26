// ───────── 소리: 전부 즉석 합성 ─────────
const SND={ctx:null,on:true,music:true,last:{},
  init(){if(this.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C();this.out=this.ctx.createDynamicsCompressor();this.out.connect(this.ctx.destination);this.sfx=this.ctx.createGain();this.sfx.gain.value=.5;this.sfx.connect(this.out);this.mus=this.ctx.createGain();this.mus.gain.value=.16;this.mus.connect(this.out);
    const n=this.ctx.sampleRate*.4;this.nb=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const d=this.nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}catch(e){this.ctx=null}},
  resume(){this.init();if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume().catch(()=>{})},
  tone(f,t,o={}){const c=this.ctx,T=c.currentTime+(o.at||0),g=c.createGain(),s=c.createOscillator();s.type=o.type||'sine';s.frequency.setValueAtTime(f,T);if(o.to)s.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),T+t);g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(o.v||.3,T+.006);g.gain.exponentialRampToValueAtTime(.0008,T+t);s.connect(g);g.connect(o.bus||this.sfx);s.start(T);s.stop(T+t+.03)},
  noise(t,f,v,o={}){const c=this.ctx,T=c.currentTime+(o.at||0),s=c.createBufferSource();s.buffer=this.nb;const q=c.createBiquadFilter();q.type=o.type||'lowpass';q.frequency.setValueAtTime(f,T);if(o.to)q.frequency.exponentialRampToValueAtTime(o.to,T+t);const g=c.createGain();g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0008,T+t);s.connect(q);q.connect(g);g.connect(o.bus||this.sfx);s.start(T);s.stop(T+t)},
  play(k,p=0){if(!this.on||!this.ctx||this.ctx.state!=='running')return;const now=this.ctx.currentTime;const gap={pop:.035,boom:.07,shoot:.08,ice:.12,bolt:.09,tink:.12,coin:.06,tracer:.06,claw:.08}[k]||.02;if(now-(this.last[k]||-1)<gap)return;this.last[k]=now;const R=Math.random();
    switch(k){
      case'pop':this.tone(520+R*380,.07,{to:180,v:.2,type:'triangle'});this.noise(.04,3800,.14,{type:'highpass'});break;
      case'airpop':this.noise(.4,1400,.5,{to:80});this.tone(170,.4,{to:40,v:.42});break;
      case'boom':this.noise(.22,900,.28,{to:120});this.tone(120,.18,{to:45,v:.2});break;
      case'shoot':this.tone(340+R*80,.05,{to:200,v:.05,type:'square'});break;
      case'tracer':this.noise(.08,2600,.14,{to:500});break;
      case'claw':this.noise(.1,3000,.18,{type:'bandpass',to:900});break;
      case'bolt':this.noise(.12,5000,.16,{type:'highpass'});this.tone(900,.1,{to:120,v:.07,type:'sawtooth'});break;
      case'ice':this.tone(1500,.16,{to:2300,v:.07});this.tone(2100,.2,{to:1500,v:.05});break;
      case'tink':this.tone(2300,.06,{v:.06,type:'square'});break;
      case'coin':this.tone(988,.08,{v:.12,type:'square'});this.tone(1319,.16,{v:.12,type:'square',at:.07});break;
      case'place':this.tone(220,.12,{to:330,v:.3,type:'triangle'});this.noise(.08,700,.25);break;
      case'upgrade':[523,659,784,1047].forEach((f,i)=>this.tone(f,.16,{at:i*.055,v:.17,type:'triangle'}));break;
      case'big':[392,523,659,784,1047,1319].forEach((f,i)=>this.tone(f,.42,{at:i*.07,v:.2,type:'triangle'}));this.noise(.5,6000,.1,{type:'highpass',at:.3});break;
      case'sell':this.tone(660,.09,{to:440,v:.18,type:'triangle'});this.play('coin');break;
      case'click':this.tone(640,.045,{v:.13,type:'triangle'});break;
      case'no':this.tone(180,.12,{v:.18,type:'square',to:140});break;
      case'leak':this.tone(300,.25,{to:90,v:.26,type:'sawtooth'});break;
      case'start':this.tone(392,.12,{v:.2,type:'triangle'});this.tone(587,.18,{v:.2,type:'triangle',at:.1});this.noise(.18,300,.4,{at:.0});break;
      case'end':this.tone(784,.12,{v:.13,type:'triangle'});this.tone(1047,.2,{v:.13,type:'triangle',at:.09});break;
      case'ability':this.tone(220,.5,{to:880,v:.2,type:'sawtooth'});this.noise(.45,400,.22,{to:5000});break;
      case'boss':[110,104,98].forEach((f,i)=>this.tone(f,.6,{at:i*.25,v:.36,type:'sawtooth'}));break;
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
      const m=this.phr[s%16];if(m!==null&&m!==undefined){this.tone(hz(deg(m)),.7,{at,v:.34,type:'triangle',bus:this.mus});if(s%8===0)this.tone(hz(deg(m)+12),.4,{at,v:.08,bus:this.mus})}
      if(s%8===0)this.tone(hz(root-12+(s%16?7:0)),1.1,{at,v:.5,type:'sine',bus:this.mus});
      if(s%8===0||s%8===5)this.noise(.09,240,.55,{at,bus:this.mus});if(s%4===2)this.noise(.03,5000,.13,{at,type:'highpass',bus:this.mus});
      this.nt+=sp;this.step++}},
};
setInterval(()=>SND.tick(),120);
