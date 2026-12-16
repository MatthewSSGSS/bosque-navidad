// Chispas al tocar, fuegos artificiales y nieve.
(() => {
  'use strict';
  const COL=['#FFD35A','#FF6A55','#7CC8FF','#8CE6A0','#E3A6FF','#FFFFFF'],azar=(a,b)=>a+Math.random()*(b-a);
  const EST='polygon(50% 0,61% 38%,100% 50%,61% 62%,50% 100%,39% 62%,0 50%,39% 38%)';
  function chispas(x,y,n=9,fuerza=70,donde=document.body){
    for(let i=0;i<n;i++){const e=document.createElement('i'),t=azar(9,20),a=Math.PI*2*i/n+azar(-.3,.3),d=fuerza*azar(.6,1.2);
      e.style.cssText=`position:fixed;z-index:20;left:${x-t/2}px;top:${y-t/2}px;width:${t}px;height:${t}px;background:${COL[i%6]};clip-path:${EST};pointer-events:none`;donde.appendChild(e);
      e.animate([{transform:'scale(.3)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(120deg) scale(1.1)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.15}px,${Math.sin(a)*d*1.15+26}px) rotate(200deg) scale(0)`,opacity:0}],{duration:azar(450,750),easing:'cubic-bezier(.1,.7,.4,1)'}).onfinish=()=>e.remove();}
  }
  function fuegos(caja,seg=5,ritmo=1){
    const k=document.createElement('canvas'),c=k.getContext('2d'),W=k.width=caja.clientWidth||innerWidth,H=k.height=caja.clientHeight||innerHeight;
    k.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';caja.prepend(k);
    const esc=Math.min(1.3,Math.max(.6,H/800));let co=[],pa=[],ini=0,ult=0,sale=0;
    function estalla(x,y){const col=COL[Math.floor(Math.random()*6)],col2=COL[Math.floor(Math.random()*6)],n=W<600?38:64,forma=Math.random();
      for(let i=0;i<n;i++){const a=Math.PI*2*i/n,v=(forma<.3?(i%5<3?230:130):azar(90,270))*esc;pa.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,q:1,d:azar(.55,.9),c:i%3?col:col2});}if(window.SON)SON.truena();}
    function cuadro(t){
      if(!k.isConnected)return;if(!ini)ini=ult=t;const d=Math.min(.04,(t-ult)/1000),T=(t-ini)/1000;ult=t;
      c.globalCompositeOperation='destination-out';c.fillStyle='rgba(0,0,0,.2)';c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';
      if(T>sale&&T<seg){sale=T+azar(.25,.7)/ritmo;co.push({x:W*azar(.12,.88),y:H,v:H*azar(.75,1),m:H*azar(.12,.48)});}
      co=co.filter(o=>{o.y-=o.v*d;c.fillStyle='#FFE9A8';c.fillRect(o.x-1.5,o.y,3,12);if(o.y<=o.m){estalla(o.x,o.y);return false;}return true;});
      pa=pa.filter(p=>{p.vx*=1-1.5*d;p.vy=p.vy*(1-1.5*d)+110*esc*d;p.x+=p.vx*d;p.y+=p.vy*d;p.q-=d*p.d;if(p.q<=0)return false;c.globalAlpha=p.q*(p.q<.4&&Math.random()<.4?.3:1);c.fillStyle=p.c;const r=(1.4+p.q*2.2)*esc;c.beginPath();c.arc(p.x,p.y,r,0,7);c.fill();return true;});c.globalAlpha=1;
      if(T<seg||co.length||pa.length)requestAnimationFrame(cuadro);else k.remove();
    }
    requestAnimationFrame(cuadro);
  }
  function nieve(caja,n){
    const cr='<svg viewBox="-12 -12 24 24" width="100%" height="100%"><path d="M0-10V10M-8.7-5L8.7 5M-8.7 5L8.7-5M0-10l-3 3M0-10l3 3M0 10l-3-3M0 10l3-3" stroke="#fff" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>';
    for(let i=0;i<n;i++){const e=document.createElement('i'),grande=i%5===0,t=grande?azar(14,24):azar(3,9);e.className='copo'+(grande?' cristal':'');if(grande)e.innerHTML=cr;e.style.cssText=`left:${azar(-5,100)}%;width:${t}px;height:${t}px;--v:${azar(-30,90)}px;animation-duration:${azar(7,17)}s;animation-delay:${-azar(0,17)}s`;caja.appendChild(e);}
  }
  // Si el equipo va lento, apaga las animaciones de fondo para que los juegos sigan fluidos.
  function vigilar(){let n=0,t0=0,malas=0;const g=t=>{if(document.hidden){t0=0;n=0;}else{if(!t0)t0=t;n++;if(t-t0>1500){malas=n/((t-t0)/1000)<32?malas+1:0;t0=0;n=0;if(malas>=2){document.documentElement.classList.add('ligero');return;}}}requestAnimationFrame(g);};setTimeout(()=>requestAnimationFrame(g),1500);}
  window.EFE={chispas,fuegos,nieve,vigilar};
})();
