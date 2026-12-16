// Valen y Nico, los personajes de La Novena, con movimiento propio.
(() => {
  'use strict';
  const cajas={valen:'-185 -530 370 540',nico:'-250 -800 520 810'};
  window.poneMuneco=function(caja,id,fiesta=false){
    caja.innerHTML=`<svg style="overflow:visible" viewBox="${cajas[id]}" aria-hidden="true"></svg>`;
    const p=NOVENA.crearPersonaje(id,caja.firstChild),o=p.pose,b={ix:o.manoIx,iy:o.manoIy,dx:o.manoDx,dy:o.manoDy};
    // Gorro navideño, pegado a la cabeza para que se mueva con ella.
    const cab=caja.querySelector('[data-p="cabeza"]'),g=document.createElementNS('http://www.w3.org/2000/svg','g');
    g.setAttribute('transform',id==='valen'?'translate(4 -62) scale(1.16)':'translate(4 -78) scale(1.16)');
    g.innerHTML='<path fill="#DA291C" d="M-62 0Q-52 -78 4 -84Q58 -82 84 -28Q62 -36 58 0Z"/><path fill="#A81B14" d="M16 -83Q62 -78 84 -28Q62 -36 58 0H36Q48 -44 16 -83Z"/><rect fill="#FFF6EA" x="-72" y="-12" width="142" height="26" rx="13"/><rect fill="#E6D3BF" x="20" y="-12" width="50" height="26" rx="13"/><circle fill="#FFF6EA" cx="85" cy="-24" r="17"/>';
    cab.appendChild(g);
    let ult=0;
    function cuadro(ms){
      if(!caja.isConnected||!caja.firstChild)return; requestAnimationFrame(cuadro);
      if(ms-ult<32)return; ult=ms; const t=ms/1000,h=fiesta?1:Math.max(0,Math.min(1,Math.sin(t*.9)*3));
      o.sonrisa=fiesta?.9:.6; o.mejillas=.4; o.cabRot=Math.sin(t*(fiesta?5:1.3))*(fiesta?4:2.2); o.agacha=fiesta?.25+.25*Math.sin(t*10):0;
      const ola=Math.sin(t*9)*14*h;
      if(id==='valen'){o.gestoI=h>.2?'abierta':'puno';o.manoIx=b.ix-58*h+ola*.8;o.manoIy=b.iy-185*h;o.manoIrot=180*h+ola;o.manoDy=b.dy+Math.sin(t*(fiesta?14:4))*(fiesta?10:3);o.manoDrot=Math.sin(t*(fiesta?14:4))*(fiesta?14:4);}
      else{o.gestoD=h>.2?'abierta':'puno';o.codoD=h>.2?1:-1;o.manoDx=b.dx+85*h+ola;o.manoDy=b.dy-420*h;o.manoDrot=180*h+ola;if(fiesta){o.gestoI='abierta';o.codoI=-1;o.manoIx=b.ix-95-ola;o.manoIy=b.iy-420;o.manoIrot=180-ola;}}
      p.aplicar(t,NOVENA.vida(id,t));
    }
    requestAnimationFrame(cuadro);
  };
})();
