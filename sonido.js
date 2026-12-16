// Sonidos hechos en el navegador, más la voz que lee en español.
(() => {
  'use strict';
  let ac=null,activo=true,reloj=0,paso=0,sigue=0,musicaOn=false;
  function ctx(){ if(!ac){const K=window.AudioContext||window.webkitAudioContext;if(K)ac=new K();} if(ac&&ac.state==='suspended')ac.resume(); return ac; }
  function nota(f,cuando=0,dur=.3,tipo='triangle',vol=.16){
    if(!activo||!ctx())return;
    const t=ac.currentTime+cuando,o=ac.createOscillator(),g=ac.createGain();
    o.type=tipo;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
    o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur+.03);
  }
  const campana=(f,c=0,v=.15)=>{nota(f,c,.9,'triangle',v);nota(f*2.76,c,.35,'sine',v*.28);};
  const lista=(a,s,v)=>a.forEach((f,i)=>campana(f,i*s,v));
  // Jingle Bells y We Wish You a Merry Christmas, melodías tradicionales.
  const M={C:523.25,D:587.33,E:659.25,F:698.46,G:783.99,g:392,a:440,b:493.88};
  const melodia='E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4 _2 g1 C1 C.5 D.5 C.5 b.5 a1 a1 a1 D1 D.5 E.5 D.5 C.5 b1 g1 g1 E1 E.5 F.5 E.5 D.5 C1 a1 g.5 g.5 a1 D1 b1 C2 _4'.split(' ').map(x=>[x[0],+x.slice(1)]);
  function tocar(){
    if(!musicaOn||!activo||!ac)return;
    while(sigue<ac.currentTime+.6){const [n,d]=melodia[paso++%melodia.length];if(sigue<ac.currentTime)sigue=ac.currentTime+.05;if(n!=='_')campana(M[n],sigue-ac.currentTime,.06);sigue+=d*.3;}
  }
  const X={
    clic(){nota(520,0,.09,'sine',.12);}, pop(){nota(340,0,.07,'sine',.2);nota(680,.05,.1,'sine',.15);},
    bien(){lista([659,880],.09,.15);}, oro(){lista([784,988,1318],.07,.14);}, mal(){nota(210,0,.18,'sine',.2);nota(160,.13,.25,'sine',.2);},
    luz(i=0){campana([523,587,659,784,880,1046][i%6],0,.15);}, gana(){lista([523,659,784,1046,784,1046,1318],.12,.16);},
    musica(si){musicaOn=si;clearInterval(reloj);if(si&&ctx()){sigue=0;reloj=setInterval(tocar,200);tocar();}}, suena:()=>musicaOn,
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
