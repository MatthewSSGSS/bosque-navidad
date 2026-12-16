// Juegos de reflejos: Atrapa regalos, Carrera de trineo y Duendes traviesos.
(() => {
  'use strict';
  const azar=a=>a[Math.floor(Math.random()*a.length)], lim=(x,a,b)=>Math.max(a,Math.min(b,x));
  const notas=r=>r>=.65?3:r>=.35?2:1;
  function cosa(c,n,t){const e=document.createElement('div');e.className='cosa-j';e.style.width=e.style.height=t+'px';e.innerHTML=ARTE.svg(n);e.style.transform='translate(-999px,0)';c.area.appendChild(e);return e;}
  const poner=(e,x,y,t,g=0,k=1)=>e.style.transform=`translate(${x-t/2}px,${y-t/2}px) rotate(${g}deg) scale(${k})`;
  const uno=(n,s)=>`${n} ${s}${n===1?'':'s'}`;

  APP.registrar({id:'regalos',nombre:'Atrapa regalos',icono:'regalo',
    ayuda:['Mueve el saco con tu dedo y atrapa los regalos.','Mueve el saco con tu dedo. Atrapa los regalos y esquiva el carbón.','Mueve el saco y atrapa los regalos. Cuidado: el carbón te quita puntos y todo cae cada vez más rápido.'],
    iniciar(c){
      const T=[130,108,94][c.nivel],t=[74,64,58][c.nivel],vel=[170,245,320][c.nivel],cada=[.95,.7,.52][c.nivel],dur=30;
      let x=c.W/2,meta=x,cae=[],falta=.3,pts=0,buenos=0,atr=0,rel=0,golpe=0;const saco=cosa(c,'saco',T);saco.style.zIndex=3;
      c.mover(a=>meta=a);c.texto('0');c.tiempo(dur,()=>c.fin(notas(atr/Math.max(1,buenos)),`Atrapaste ${uno(atr,'regalo')}.`));
      c.cuadro(d=>{
        const W=c.W,H=c.H,sy=H-T*.55;rel+=d;falta-=d;golpe=Math.max(0,golpe-d*4);x+=(lim(meta,T*.4,W-T*.4)-x)*Math.min(1,d*18);poner(saco,x,sy,T,(meta-x)*.06,1+golpe*.12);
        if(falta<=0&&rel<dur-1.6){falta=cada*(.8+Math.random()*.4);const malo=c.nivel>0&&Math.random()<.16+.06*c.nivel,oro=!malo&&Math.random()<.12;
          const n=malo?'carbon':oro?'estrella':azar(['regalo','regaloVerde','regaloAzul','regaloDorado']);cae.push({e:cosa(c,n,t),x:t*.6+Math.random()*(W-t*1.2),y:-t,v:vel*(.85+Math.random()*.3)*(1+rel/dur*.4),g:Math.random()*40-20,malo,oro});}
        cae=cae.filter(o=>{o.y+=o.v*d;poner(o.e,o.x,o.y,t,o.g+Math.sin(rel*3+o.x)*9);
          if(Math.abs(o.x-x)<T*.47+t*.12&&o.y>sy-T*.5&&o.y<sy+T*.1){golpe=1;if(o.malo){pts=Math.max(0,pts-2);SON.mal();c.mas(x-16,sy-T*.9,'-2','#FFB3A8');}else{const k=o.oro?3:1;pts+=k;atr++;buenos++;o.oro?SON.oro():SON.bien();c.mas(x-16,sy-T*.9,'+'+k);}c.texto(pts);o.e.remove();return false;}
          if(o.y>H+t){if(!o.malo)buenos++;o.e.remove();return false;}return true;});
      });
    }});

  APP.registrar({id:'trineo',nombre:'Carrera de trineo',icono:'trineo',
    ayuda:['Lleva el trineo con tu dedo. Recoge los regalos y no choques con los árboles.','Lleva el trineo con tu dedo. Recoge regalos y esquiva árboles y muñecos de nieve.','Cambia de carril con tu dedo. Recoge regalos y esquiva todo: el trineo acelera.'],
    iniciar(c){
      const pista=document.createElement('div');pista.className='pista';c.area.appendChild(pista);
      const dur=30,v0=[210,310,400][c.nivel],cada=[1.35,.95,.74][c.nivel];let car=1,x=c.W/2,cosas=[],lados=[],falta=.4,rel=0,lento=0,estela=0,pts=0,tot=0;
      const T=Math.min(110,c.W*.27),t=Math.min(82,c.W*.2),carX=i=>c.W*(.5+(i-1)*.27),tr=cosa(c,'trineoAtras',T);tr.style.zIndex=4;
      for(let i=0;i<8;i++)lados.push({e:cosa(c,'pino',70),x:i%2,y:i/8*(c.H+120)-60});
      c.mover(a=>car=lim(Math.floor((a/c.W-.1)/.8*3),0,2));c.texto('0');c.tiempo(dur,()=>c.fin(notas(pts/Math.max(1,tot)),`Recogiste ${uno(pts,'regalo')}.`));
      c.cuadro(d=>{
        const W=c.W,H=c.H,y=H-T*.75;rel+=d;falta-=d;lento=Math.max(0,lento-d);const v=v0*(1+rel/dur*.55)*(lento>0?.45:1),antes=x;x+=(carX(car)-x)*Math.min(1,d*13);
        poner(tr,x,y+Math.sin(rel*22)*2,T,lim((x-antes)*2.2,-18,18)+(lento>0?Math.sin(rel*45)*12:0));
        estela-=d;if(estela<=0){estela=.07;const e=document.createElement('i'),m=8+Math.random()*9;e.style.cssText=`position:absolute;left:${x+(Math.random()-.5)*T*.7}px;top:${y+T*.42}px;width:${m}px;height:${m}px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #C4DCF1`;c.area.appendChild(e);e.animate([{opacity:1},{transform:`translateY(${50+v*.12}px) scale(.2)`,opacity:0}],420).onfinish=()=>e.remove();}
        lados.forEach(o=>{o.y+=v*d;if(o.y>H+50)o.y-=H+120;poner(o.e,o.x?W-4:4,o.y,70);});
        if(falta<=0&&rel<dur-2){falta=cada*(.85+Math.random()*.3)*(v0/v);const ca=APP.barajar([0,1,2]),n=c.nivel===2&&Math.random()<.4?2:1;
          ca.slice(0,n).forEach(k=>cosas.push({e:cosa(c,azar(c.nivel?['pino','muneco']:['pino']),t),k,y:-t,malo:true}));cosas.push({e:cosa(c,azar(['regalo','regaloVerde','regaloAzul','regaloDorado']),t*.86),k:ca[2],y:-t*(1+Math.random()*.6)});}
        cosas=cosas.filter(o=>{o.y+=v*d;const q=o.malo?t:t*.86;poner(o.e,carX(o.k),o.y,q);
          if(!o.ya&&Math.abs(carX(o.k)-x)<T*.5&&Math.abs(o.y-y)<T*.48){o.ya=true;if(o.malo){if(lento<=0){lento=.9;SON.mal();c.mas(x-20,y-T,'¡Uy!','#FFB3A8');}}else{pts++;tot++;SON.bien();c.texto(pts);c.mas(x-16,y-T,'+1');o.e.remove();return false;}}
          if(o.y>H+t){if(!o.malo)tot++;o.e.remove();return false;}return true;});
      });
    }});

  APP.registrar({id:'duendes',nombre:'Duendes traviesos',icono:'duende',
    ayuda:['Toca los duendes cuando salgan de las cajas.','Toca los duendes cuando salgan de las cajas. Si sale Papá Noel, no lo toques.','Toca los duendes rápido. No toques a Papá Noel: te quita 2 puntos.'],
    iniciar(c){
      const dur=30,dura=[1.9,1.2,.85][c.nivel],cada=[1.05,.72,.5][c.nivel];let falta=.4,rel=0,pts=0,sal=0,ult=-1;
      const a=Math.min(c.W/3,c.H/3/1.25),x0=(c.W-a*3)/2,y0=(c.H-a*3.75)/2,h=[];
      for(let i=0;i<9;i++){const x=x0+(i%3)*a,y=y0+Math.floor(i/3)*a*1.25,w=a*.92;
        const v=document.createElement('button');v.className='hueco-d';v.setAttribute('aria-label','Caja');v.style.cssText=`left:${x+a*.04}px;top:${y}px;width:${w}px;height:${a*.8}px`;v.innerHTML='<div class="bicho"></div>';
        const k=document.createElement('div');k.className='caja-d';k.style.cssText=`left:${x+a*.04}px;top:${y+a*.76}px;width:${w}px;height:${a*.42}px`;
        const col=[['#DA291C','#A81B14'],['#2E8B57','#1D6140'],['#3E74C4','#28518F']][(i+Math.floor(i/3))%3];
        k.innerHTML=`<svg viewBox="0 0 100 46" width="100%" height="100%"><rect x="6" y="10" width="88" height="36" rx="5" fill="${col[0]}"/><path d="M68 10h26v31q0 5-5 5H68z" fill="${col[1]}"/><rect width="100" height="14" rx="5" fill="${col[0]}"/><rect x="70" width="30" height="14" rx="5" fill="${col[1]}"/><rect x="43" width="14" height="46" fill="#F5B23A"/></svg>`;
        c.area.append(v,k);const o={v,b:v.firstChild,q:0,malo:false};h.push(o);
        v.addEventListener('pointerdown',()=>{if(o.q<=0)return;o.q=0;v.classList.remove('sale');const px=x+a*.3,py=y+a*.2;if(o.malo){pts=Math.max(0,pts-2);SON.mal();c.mas(px,py,'-2','#FFB3A8');}else{pts++;SON.pop();c.mas(px,py,'+1');}c.texto(pts);});}
      c.texto('0');c.tiempo(dur,()=>c.fin(notas(pts/Math.max(1,sal)),`Encontraste ${uno(pts,'duende')}.`));
      c.cuadro(d=>{rel+=d;falta-=d;h.forEach(o=>{if(o.q>0){o.q-=d;if(o.q<=0)o.v.classList.remove('sale');}});
        if(falta<=0&&rel<dur-1){falta=cada*(.8+Math.random()*.4)*(1-rel/dur*.25);const l=h.filter((o,i)=>o.q<=0&&i!==ult);if(!l.length)return;const o=azar(l);ult=h.indexOf(o);o.malo=c.nivel>0&&Math.random()<.2;if(!o.malo)sal++;o.b.innerHTML=ARTE.svg(o.malo?'santa':'duende');o.q=dura;o.v.classList.add('sale');}});
    }});
})();
