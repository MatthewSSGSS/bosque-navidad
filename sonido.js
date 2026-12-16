// Música y sonidos hechos en el navegador, más la voz que lee en español.
(() => {
  'use strict';
  let ac=null,bus=null,eco=null,ruido=null,activo=true,reloj=0,musicaOn=false;
  function ctx(){
    if(!ac){const K=window.AudioContext||window.webkitAudioContext;if(!K)return null;ac=new K();
      const comp=ac.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=5;comp.connect(ac.destination);bus=ac.createGain();bus.connect(comp);
      // Eco suave, como de salón.
      const n=Math.floor(ac.sampleRate*1.7),im=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=im.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.2;}
      const cv=ac.createConvolver();cv.buffer=im;const g=ac.createGain();g.gain.value=.5;eco=ac.createGain();eco.connect(cv).connect(g).connect(comp);
      ruido=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const r=ruido.getChannelData(0);for(let i=0;i<r.length;i++)r[i]=Math.random()*2-1;}
    if(ac.state==='suspended')ac.resume();return ac;
  }
  function voz(f,t,dur,vol,tipo='triangle',ataque=.008,ec=.25){
    const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+ataque);g.gain.exponentialRampToValueAtTime(.0006,t+Math.max(dur,ataque+.05));
    o.connect(g);g.connect(bus);if(ec){const e=ac.createGain();e.gain.value=ec;g.connect(e).connect(eco);}o.start(t);o.stop(t+Math.max(dur,ataque+.05)+.05);
  }
  function soplo(t,dur,vol,tipo,fr,q=1){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ruido;s.loop=true;f.type=tipo;f.frequency.value=fr;f.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0005,t+dur);s.connect(f).connect(g).connect(bus);s.start(t,Math.random()*.8);s.stop(t+dur+.02);}
  const caja=(f,t,v,d=1)=>{voz(f,t,d,v);voz(f*2,t,d*.6,v*.35,'sine');voz(f*4.02,t,d*.25,v*.16,'sine');};
  const cascabel=(t,v)=>{soplo(t,.09,v,'bandpass',7800,2.5);soplo(t+.02,.06,v*.6,'bandpass',10500,3);};
  const si=f=>{if(activo&&ctx())f(ac.currentTime+.01);};
  const lista=(a,s,v)=>si(t=>a.forEach((f,i)=>caja(f,t+i*s,v)));

  // Villancicos tradicionales: [pulsos por compás, tempo, compás de entrada, melodía, acordes].
  const JB='E5 1 E5 1 E5 2 E5 1 E5 1 E5 2 E5 1 G5 1 C5 1.5 D5 .5 E5 4 F5 1 F5 1 F5 1.5 F5 .5 F5 1 E5 1 E5 1 E5 .5 E5 .5 ';
  const CANTOS=[
    [4,196,0,'G4 1 E5 1 D5 1 C5 1 G4 3 G4 .5 G4 .5 G4 1 E5 1 D5 1 C5 1 A4 4 A4 1 F5 1 E5 1 D5 1 B4 4 G5 1 G5 1 F5 1 D5 1 E5 4 G4 1 E5 1 D5 1 C5 1 G4 4 G4 1 E5 1 D5 1 C5 1 A4 3 A4 1 A4 1 F5 1 E5 1 D5 1 G5 1 G5 1 G5 1 G5 1 A5 1 G5 1 F5 1 D5 1 C5 2 G5 2 '+JB+'E5 1 D5 1 D5 1 E5 1 D5 2 G5 2 '+JB+'G5 1 G5 1 F5 1 D5 1 C5 4','C C C F F G G C C C C F F G G C C C C C F C D G C C C C F C G C'],
    [3,168,1,'G4 1 C5 1 C5 .5 D5 .5 C5 .5 B4 .5 A4 1 A4 1 A4 1 D5 1 D5 .5 E5 .5 D5 .5 C5 .5 B4 1 G4 1 G4 1 E5 1 E5 .5 F5 .5 E5 .5 D5 .5 C5 1 A4 1 G4 .5 G4 .5 A4 1 D5 1 B4 1 C5 2 '.repeat(2),'C F D G E a G C C F D G E a G C'],
    [4,184,0,'G5 1.5 F5 .5 E5 1 D5 1 C5 1 D5 1 E5 1 C5 1 D5 .5 E5 .5 F5 .5 D5 .5 E5 1.5 D5 .5 C5 1 B4 1 C5 2 '.repeat(2)+'D5 1.5 E5 .5 F5 1 D5 1 E5 1.5 F5 .5 G5 1 D5 1 E5 .5 Fs5 .5 G5 1 A5 .5 B5 .5 C6 1 B5 1 A5 1 G5 2 G5 1.5 F5 .5 E5 1 D5 1 C5 1 D5 1 E5 1 C5 1 A5 .5 A5 .5 A5 .5 A5 .5 G5 1.5 F5 .5 E5 1 D5 1 C5 2','C C G C C C G C G C C G C C F C'],
    [2,104,0,'C6 1 B5 .75 A5 .25 G5 1.5 F5 .5 E5 1 D5 1 C5 1.5 G5 .5 A5 1.5 A5 .5 B5 1.5 B5 .5 C6 1.5 C6 .5 C6 .5 B5 .5 A5 .5 G5 .5 G5 .75 F5 .25 E5 .5 C6 .5 C6 .5 B5 .5 A5 .5 G5 .5 G5 .75 F5 .25 E5 .5 E5 .5 E5 .5 E5 .5 E5 .5 E5 .25 F5 .25 G5 1.5 F5 .25 E5 .25 D5 .5 D5 .5 D5 .5 D5 .25 E5 .25 F5 1.5 E5 .25 D5 .25 C5 .5 C6 1 A5 .5 G5 .75 F5 .25 E5 .5 F5 .5 E5 1 D5 1 C5 2','C C G C F G C C C C C C C G G C C G C']];
  const ST={C:0,D:2,E:4,F:5,Fs:6,G:7,A:9,B:11},hz=m=>440*2**((m-69)/12),midi=n=>{const [,l,o]=n.match(/([A-Z]s?)(\d)/);return 12*(+o+1)+ST[l];};
  const AC={C:[48,64,67,72],F:[41,65,69,72],G:[43,62,67,71],D:[50,66,69,72],E:[40,64,68,71],a:[45,64,69,72]};
  function armar([B,bpm,ent,mel,ac]){
    const p=60/bpm,ev=[],m=mel.trim().split(/\s+/);let b=0;
    for(let i=0;i<m.length;i+=2){const d=+m[i+1],n=midi(m[i]);ev.push([b*p,t=>{caja(hz(n),t,.13,Math.max(.5,d*p*1.5));caja(hz(n+12),t,.03,.5);}]);b+=d;}
    ac.split(' ').forEach((a,k)=>{const t0=(ent+k*B)*p,[bj,...n]=AC[a];
      ev.push([t0,t=>{voz(hz(bj),t,p*1.6,.2,'triangle',.01,.05);n.forEach(x=>voz(hz(x-12),t,p*B*1.05,.022,'sawtooth',.18,.5));}]);
      for(let q=1;q<B;q++){if(B===4&&q===2)ev.push([t0+q*p,t=>voz(hz(bj+(bj>45?-5:7)),t,p*1.4,.17,'triangle',.01,.05)]);else ev.push([t0+q*p,t=>n.forEach((x,i)=>voz(hz(x),t+i*.012,.28,.035,'triangle',.005,.3))]);}
      for(let q=0;q<B*(B===2?4:2);q++)ev.push([t0+q*p/(B===2?2:1)/ (B===2?1:2),t=>cascabel(t,q%2?.03:.07)]);});
    return{ev:ev.sort((x,y)=>x[0]-y[0]),dur:b*p+1.1};
  }
  let canto=null,num=0,inicio=0,pos=0;
  function tocar(){
    if(!musicaOn||!activo||!ac)return;const hasta=ac.currentTime+.9;
    for(;;){if(!canto){canto=armar(CANTOS[num++%CANTOS.length]);inicio=Math.max(inicio,ac.currentTime+.15);pos=0;}
      while(pos<canto.ev.length&&inicio+canto.ev[pos][0]<hasta){const [d,f]=canto.ev[pos++];if(inicio+d>ac.currentTime-.02)f(Math.max(ac.currentTime,inicio+d));}
      if(pos<canto.ev.length)return;inicio+=canto.dur;canto=null;if(inicio>hasta)return;}
  }
  const X={
    clic(){si(t=>{caja(1046,t,.08,.25);cascabel(t,.06);});}, pop(){si(t=>{voz(380,t,.08,.2,'sine');voz(760,t+.05,.12,.16,'sine');cascabel(t+.05,.08);});},
    bien(){lista([659,988],.08,.14);si(t=>cascabel(t,.1));}, oro(){lista([784,988,1318,1568],.06,.13);si(t=>{cascabel(t,.1);cascabel(t+.12,.1);});}, mal(){si(t=>{voz(220,t,.2,.2,'sine');voz(165,t+.13,.3,.2,'sine');});},
    luz(i=0){lista([[523,784],[587,880],[659,988],[784,1175],[880,1318],[1046,1568]][i%6],.05,.12);},
    gana(){si(t=>{[[523,659,784],[587,698,880],[659,784,1046],[784,1046,1318]].forEach((a,i)=>a.forEach(f=>caja(f,t+i*.15+(i===3?.06:0),.07,i===3?1.8:.5)));for(let i=0;i<9;i++)cascabel(t+i*.09,.09);[1568,2093,2637].forEach((f,i)=>caja(f,t+.6+i*.07,.05,1));});},
    truena(){si(t=>{soplo(t,.5,.09,'lowpass',420);soplo(t+.18,.5,.02,'highpass',5200);});},
    musica(on){musicaOn=on;clearInterval(reloj);canto=null;if(on&&ctx()){inicio=0;reloj=setInterval(tocar,250);tocar();}}, suena:()=>musicaOn,
    // Para probar la música sin parlantes.
    cantos:()=>CANTOS.map(c=>{const m=c[3].trim().split(/\s+/);let b=0;for(let i=1;i<m.length;i+=2)b+=+m[i];return[b,c[2]+c[4].split(' ').length*c[0]];}),
    activo:()=>activo, alternar(){activo=!activo;if(!activo)X.callar();return activo;},
    callar(){try{speechSynthesis.cancel();}catch(e){}},
    decir(texto){
      if(!activo||!('speechSynthesis' in window))return;
      try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(texto),v=speechSynthesis.getVoices().filter(x=>/^es/i.test(x.lang));
        const pts=x=>(/CO|MX|US|419/i.test(x.lang)?2:0)+(x.localService?1:0);v.sort((a,b)=>pts(b)-pts(a));
        if(v[0])u.voice=v[0];u.lang=v[0]?v[0].lang:'es-CO';u.rate=.98;u.pitch=1.1;speechSynthesis.speak(u);}catch(e){}
    }
  };
  window.SON=X;
})();
