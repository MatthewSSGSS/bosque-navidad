// Juegos propios de cada edad. Cada uno ocupa el lugar de una bola del árbol.
(() => {
  'use strict';
  const azar=a=>a[Math.floor(Math.random()*a.length)], barajar=APP.barajar;
  const el=(c,t,cls,css='')=>{const e=document.createElement(t);e.className=cls;e.style.cssText=css;c.area.appendChild(e);return e;};
  const centro=e=>{const z=e.getBoundingClientRect();return[z.left+z.width/2,z.top+z.height/2];};

  // ---------- 4 a 6 años ----------
  APP.variante('regalos',0,{nombre:'Revienta las bolas',icono:'esfera',ayuda:'Toca las bolas de Navidad para reventarlas.',
    iniciar(c){let falta=.2,pts=0,sal=0,rel=0,l=[];const t=Math.min(112,c.W*.29),col=['bR','bA','bO','bM'];c.texto('0');c.tiempo(30,()=>c.fin(pts>=sal*.5?3:pts>=sal*.25?2:1,`Reventaste ${pts} bolas.`));
      c.cuadro(d=>{rel+=d;falta-=d;if(falta<=0&&rel<28){falta=.75;sal++;const e=el(c,'button','flota',`width:${t}px;height:${t}px`),o={e,x:Math.random()*(c.W-t),y:c.H,f:Math.random()*6};e.setAttribute('aria-label','Bola');
          e.innerHTML=`<svg viewBox="0 0 100 100"><rect x="42" y="2" width="16" height="14" rx="3" fill="url(#gOro)"/><circle cx="50" cy="56" r="42" fill="url(#${azar(col)})"/><path d="M12 50L27 62L42 50L57 62L72 50L88 60" fill="none" stroke="#FFE9A8" stroke-width="5"/><ellipse cx="34" cy="36" rx="10" ry="6" fill="#fff" opacity=".7" transform="rotate(-35 34 36)"/></svg>`;
          e.addEventListener('pointerdown',()=>{if(o.no)return;o.no=true;pts++;c.texto(pts);SON.pop();EFE.chispas(...centro(e),13,95);e.remove();});l.push(o);}
        l=l.filter(o=>{if(o.no)return false;o.y-=(105+rel*1.6)*d;o.e.style.transform=`translate(${o.x+Math.sin(rel*2+o.f)*14}px,${o.y}px)`;if(o.y<-t){o.e.remove();return false;}return true;});});}});

  APP.variante('trineo',0,{nombre:'Arma tu muñeco',icono:'muneco',ayuda:'Toca los botones y arma tu muñeco de nieve.',
    iniciar(c){
      const T='#2B1712',B='#FFF6EA',R='#DA291C',O='#F5B23A',op={
        g:['<rect x="74" y="6" width="52" height="38" rx="5" fill="#43323A"/><rect x="74" y="30" width="52" height="10" fill="#DA291C"/><rect x="60" y="40" width="80" height="9" rx="4" fill="#43323A"/>','<path d="M66 48Q68 8 108 6Q140 10 152 34Q136 32 134 48Z" fill="#DA291C"/><rect x="60" y="42" width="80" height="13" rx="6" fill="#FFF6EA"/><circle cx="153" cy="36" r="10" fill="#FFF6EA"/>','<path d="M68 46L62 12L84 28L100 6L116 28L138 12L132 46Z" fill="#F5B23A"/><circle cx="100" cy="36" r="5" fill="#DA291C"/>','<ellipse cx="100" cy="44" rx="62" ry="10" fill="#E8D3A2"/><path d="M44 45Q100 58 156 45" stroke="#34262B" stroke-width="4" fill="none"/><path d="M68 42Q70 8 100 14Q130 8 132 42Q100 51 68 42Z" fill="#E8D3A2"/><path d="M69 34Q100 43 131 34M71 24Q100 32 129 24" stroke="#34262B" stroke-width="4" fill="none"/>'],
        n:['<path d="M98 73L136 83L98 86Q92 80 98 73Z" fill="#F0862A"/>','<circle cx="100" cy="80" r="10" fill="#DA291C"/>','<circle cx="100" cy="80" r="8" fill="#F5B23A"/>'],
        b:[R,'#2E8B57','#3E74C4','#A45BE0',O],
        c:[`<ellipse cx="86" cy="67" rx="6" ry="7" fill="${T}"/><ellipse cx="114" cy="67" rx="6" ry="7" fill="${T}"/><path d="M84 90Q100 104 116 90" stroke="${T}" stroke-width="4" fill="none" stroke-linecap="round"/>`,`<rect x="70" y="60" width="27" height="17" rx="8" fill="${T}"/><rect x="103" y="60" width="27" height="17" rx="8" fill="${T}"/><path d="M95 65H105M86 92Q100 102 114 92" stroke="${T}" stroke-width="4" fill="none" stroke-linecap="round"/>`,`<ellipse cx="86" cy="67" rx="6" ry="7" fill="${T}"/><path d="M107 68Q114 61 121 68M86 91Q102 104 114 89" stroke="${T}" stroke-width="4" fill="none" stroke-linecap="round"/>`]};
      const v={g:0,n:0,b:0,c:0},m=el(c,'div','arma'),bt=el(c,'div','arma-b');let to=0;
      const pinta=()=>{const bu=op.b[v.b];m.innerHTML=`<svg viewBox="0 0 200 204"><ellipse cx="100" cy="196" rx="66" ry="7" fill="#8DB4DC" opacity=".6"/><path d="M52 122L18 92M30 103L26 84M30 103L14 106M148 122L182 92M170 103L174 84M170 103L186 106" stroke="#8A4F30" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="100" cy="144" r="50" fill="#F6FBFF"/><path d="M118 98A50 50 0 0 1 100 194Q142 166 118 98Z" fill="#C9DDEC"/><circle cx="100" cy="75" r="36" fill="#F6FBFF"/><path d="M112 41A36 36 0 0 1 100 111Q130 88 112 41Z" fill="#C9DDEC"/><g fill="${T}"><circle cx="100" cy="142" r="5"/><circle cx="100" cy="160" r="5"/><circle cx="100" cy="178" r="5"/></g>${op.c[v.c]}${op.n[v.n]}<path d="M66 100Q100 122 134 100L138 115Q100 136 62 115Z" fill="${bu}"/><path d="M116 116L134 110L142 152L122 154Z" fill="${bu}"/>${op.g[v.g]}</svg>`;};
      c.texto('Mi muñeco');pinta();[['g','Gorro'],['c','Carita'],['n','Nariz'],['b','Bufanda']].forEach(([k,t])=>{const b=document.createElement('button');b.className='boton claro';b.textContent=t;b.onclick=()=>{v[k]=(v[k]+1)%op[k].length;to++;listo.disabled=to<3;pinta();SON.pop();EFE.chispas(...centro(m),10,120);};bt.appendChild(b);});
      const listo=document.createElement('button');listo.className='boton listo-b';listo.textContent='¡Listo!';listo.disabled=true;listo.onclick=()=>c.fin(3,'¡Qué lindo te quedó tu muñeco!');bt.appendChild(listo);}});

  APP.variante('duendes',0,{nombre:'Abre los regalos',icono:'regaloDorado',ayuda:'Toca cada regalo varias veces para descubrir quién está adentro.',
    iniciar(c){const q=barajar(['santa','reno','duende','pinguino','muneco','jengibre','bunuelo','estrella','campana']).slice(0,6),g=barajar(['regalo','regaloVerde','regaloAzul','regaloDorado','regalo','regaloAzul']);let ab=0;c.texto('0 de 6');
      const t=Math.floor(Math.min((c.W-44)/2,(c.H-44)/3)),m=el(c,'div','memo',`grid-template-columns:repeat(2,${t}px);grid-auto-rows:${t}px`);
      q.forEach((n,i)=>{const b=document.createElement('button');b.className='sorpresa';b.setAttribute('aria-label','Regalo');b.innerHTML=ARTE.svg(g[i]);let k=0;m.appendChild(b);
        b.onclick=()=>{if(k>=3)return;k++;if(k<3){SON.clic();b.animate([{transform:'rotate(0)'},{transform:'rotate(-9deg) scale(1.08)'},{transform:'rotate(9deg) scale(1.12)'},{transform:'rotate(0)'}],260);return;}
          ab++;c.texto(`${ab} de 6`);b.innerHTML=ARTE.svg(n);b.animate([{transform:'scale(.2)'},{transform:'scale(1.2)'},{transform:'scale(1)'}],450);SON.oro();EFE.chispas(...centro(b),16,110);SON.decir(`¡${ARTE.nombres[n]}!`);if(ab===6)c.despues(1900,()=>c.fin(3,'¡Encontraste a todos!'));};});}});

  // ---------- 10 a 13 años ----------
  const RENO='<svg viewBox="-34 -56 96 88"><g stroke="#5E3220" stroke-width="6" stroke-linecap="round" fill="none"><path class="pata" d="M-14 8L-24 26M12 8L22 26"/><path class="pata dos" d="M-9 9L-4 27M8 9L2 27"/></g><ellipse rx="24" ry="13" fill="#A05F3A"/><path d="M10 -4L24 -27L36 -22L20 5Z" fill="#A05F3A"/><ellipse cx="36" cy="-26" rx="13" ry="8" fill="#A05F3A"/><path d="M30 -32L25 -48M27 -40L18 -44M34 -32L38 -47M36 -40L45 -44" stroke="#D59A5C" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="49" cy="-25" r="5" fill="#DA291C"/><circle cx="37" cy="-28" r="2" fill="#2B1712"/><path d="M8 -11L14 -13L23 4L18 7Z" fill="#DA291C"/></svg>';
  APP.variante('regalos',2,{nombre:'Reno saltarín',icono:'reno',ayuda:'Toca la pantalla para saltar los obstáculos. Toca dos veces para un doble salto. ¡Cada vez va más rápido!',
    iniciar(c){const su=()=>c.H*.76,T=92,x=c.W*.24;el(c,'div','suelo',`top:${su()}px`);const r=el(c,'div','cosa-j',`width:${T}px;height:${T}px;z-index:3`);r.innerHTML=RENO;let y=0,v=0,sal=0,l=[],falta=1,rel=0,gol=0,pts=0,quema=0;
      c.area.addEventListener('pointerdown',()=>{if(sal<2){sal++;v=-760;SON.pop();}});c.texto('0');c.tiempo(35,()=>c.fin(gol<=1?3:gol<=4?2:1,`Ganaste ${pts} puntos y chocaste ${gol} ${gol===1?'vez':'veces'}.`));
      c.cuadro(d=>{rel+=d;falta-=d;quema=Math.max(0,quema-d);v+=2150*d;y=Math.min(0,y+v*d);if(y===0){v=0;sal=0;}r.style.transform=`translate(${x-T/2}px,${su()-T+8+y}px) rotate(${y<0?Math.max(-16,Math.min(14,v*.022)):0}deg)`;r.style.opacity=quema>0&&Math.floor(quema*12)%2?.4:1;
        const vel=250+rel*6.5;if(falta<=0&&rel<33){falta=Math.max(.95,1.55-rel*.016)+Math.random()*.45;const malo=Math.random()<.74,t=malo?54:50,e=el(c,'div','cosa-j',`width:${t}px;height:${t}px`);e.innerHTML=ARTE.svg(malo?azar(['carbon','muneco','regalo']):'estrella');l.push({e,x:c.W+40,t,malo,y:malo?0:-95-Math.random()*55});}
        l=l.filter(o=>{o.x-=vel*d;const oy=su()-o.t+4+o.y;o.e.style.transform=`translate(${o.x-o.t/2}px,${oy}px)`;const dx=Math.abs(o.x-x),dy=Math.abs(oy+o.t/2-(su()-T/2+y));
          if(!o.ya&&dx<(o.malo?36:50)&&dy<(o.malo?50:62)){o.ya=true;if(o.malo){if(quema<=0){gol++;quema=1;SON.mal();c.mas(x-20,su()-T-40+y,'¡Uy!','#FFB3A8');}}else{pts+=5;SON.oro();c.texto(pts);c.mas(x,su()-T-40+y,'+5');o.e.remove();return false;}}
          if(!o.ya&&o.malo&&o.x<x-50){o.ya=true;pts++;c.texto(pts);}if(o.x<-50){o.e.remove();return false;}return true;});});}});

  APP.variante('memoria',2,{nombre:'Sigue las campanas',icono:'pandereta',ayuda:'Mira en qué orden suenan las campanas y repítelo. Cada ronda suma una más.',
    iniciar(c){const m=el(c,'div','simon'),sec=[];let i=0,fallas=0,quieto=true;const b=['#C8281C','#2560AE','#B87A0C','#1F7345'].map((k,n)=>{const e=document.createElement('button');e.style.background=k;e.setAttribute('aria-label','Campana '+(n+1));e.innerHTML=ARTE.svg('campana');m.appendChild(e);e.onclick=()=>toca(n);return e;});
      const suena=n=>{SON.luz([0,2,4,5][n]);b[n].classList.add('suena');c.despues(300,()=>b[n].classList.remove('suena'));};
      const muestra=()=>{quieto=true;i=0;c.area.meta=null;c.texto('Mira…');sec.forEach((n,k)=>c.despues(650+k*520,()=>suena(n)));c.despues(650+sec.length*520,()=>{quieto=false;c.area.meta=sec[0];c.texto('¡Repite!');});};
      const otra=()=>{sec.push(Math.floor(Math.random()*4));muestra();};
      const fin=()=>{const n=sec.length-1;c.fin(n>=7?3:n>=4?2:1,`Repetiste una melodía de ${n} campanas.`);};
      function toca(n){if(quieto)return;suena(n);if(n!==sec[i]){fallas++;quieto=true;SON.mal();c.texto('¡Casi!');return c.despues(800,fallas>=2?fin:muestra);}i++;c.area.meta=sec[i];if(i===sec.length){quieto=true;c.area.meta=null;EFE.chispas(...centro(m),14,150);if(sec.length>=7){sec.push(0);return c.despues(700,fin);}c.despues(700,otra);}}
      sec.push(Math.floor(Math.random()*4));otra();}});

  APP.variante('duendes',2,{nombre:'Rompecabezas',icono:'pino',ayuda:'Toca dos piezas para cambiarlas de lugar y arma la imagen antes de que se acabe el tiempo.',
    iniciar(c){const L=Math.floor(Math.min(c.W-28,c.H-24,440)/3)*3,q=L/3,E=ARTE.en,esc=azar([['santa','reno','trineo'],['muneco','pinguino','regalo'],['duende','santa','saco']]);
      const img=`<svg viewBox="0 0 300 300" width="${L}" height="${L}"><rect width="300" height="300" fill="url(#gCielo)"/><circle cx="236" cy="56" r="60" fill="url(#gHalo)"/><circle cx="236" cy="56" r="27" fill="url(#gLuna)"/><path d="M0 190L60 110L120 180L190 100L300 200V300H0Z" fill="url(#gMont)"/><path d="M0 214Q150 170 300 216V300H0Z" fill="url(#gNieve2)"/>${E('pino',-14,64,180)+E(esc[0],128,96,120)+E(esc[1],196,168,108)+E(esc[2],96,196,96)+E('estrella',120,14,44)+E('regaloDorado',8,226,64)}</svg>`;
      const m=el(c,'div','memo',`grid-template-columns:repeat(3,${q-4}px);grid-auto-rows:${q-4}px;gap:4px`);let o;do o=barajar([0,1,2,3,4,5,6,7,8]);while(o.filter((v,i)=>v===i).length>1);let sel=-1,mov=0,ya=false;
      const b=o.map((_,i)=>{const e=document.createElement('button');e.className='pieza';e.setAttribute('aria-label','Pieza');e.innerHTML=`<div>${img}</div>`;m.appendChild(e);e.onclick=()=>toca(i);return e;});
      const pinta=()=>{b.forEach((e,i)=>{e.n=o[i];e.firstChild.style.transform=`translate(${-(o[i]%3)*q}px,${-Math.floor(o[i]/3)*q}px)`;e.classList.toggle('sel',i===sel);e.classList.toggle('bien',o[i]===i);});c.texto(`${o.filter((v,i)=>v===i).length} de 9`);};
      const bajar=c.tiempo(90,()=>{ya=true;c.fin(1,`Ubicaste ${o.filter((v,i)=>v===i).length} de 9 piezas.`);});
      function toca(i){if(ya)return;if(sel<0){sel=i;SON.clic();}else if(sel===i)sel=-1;else{[o[i],o[sel]]=[o[sel],o[i]];mov++;const bien=o[i]===i||o[sel]===sel;sel=-1;bien?SON.bien():SON.clic();if(o.every((v,k)=>v===k)){ya=true;bajar();EFE.chispas(...centro(m),26,190);c.despues(1300,()=>c.fin(mov<=9?3:mov<=15?2:1,`Lo armaste en ${mov} movimientos.`));}}pinta();}
      pinta();}});

  const PAL=[['NATILLA','Se come junto al buñuelo'],['PESEBRE','Ahí se representa el nacimiento de Jesús'],['VILLANCICO','Canción de Navidad'],['ESTRELLA','Guio a los Reyes Magos'],['TRINEO','Lo jalan los renos'],['AGUINALDO','Regalo que se da en Navidad'],['BUÑUELO','Redondo, frito y con queso'],['CAMPANA','Hace tilín, tilín'],['FAROLES','Alumbran el Día de las Velitas'],['PANDERETA','Instrumento que suena en la novena'],['DICIEMBRE','El último mes del año'],['GUIRNALDA','Adorno de ramas y luces']];
  APP.variante('sombras',2,{nombre:'Palabra secreta',icono:'estrella',ayuda:'Las letras están revueltas. Lee la pista y tócalas en orden para formar 4 palabras.',
    iniciar(c){const l=barajar(PAL).slice(0,4);let k=0;c.tiempo(80,()=>c.fin(k>=2?2:1,`Formaste ${k} de 4 palabras.`));
      (function sig(){if(k>=4)return c.fin(3,'¡Formaste las 4 palabras!');const [p,pista]=l[k];let i=0,r;do r=barajar([...p]);while(r.join('')===p);c.texto(`${k+1} de 4`);
        c.area.innerHTML=`<div class="pal"><div class="q">${pista}</div><div class="huecos">${[...p].map(()=>'<b></b>').join('')}</div><div class="letras">${r.map(x=>`<button>${x}</button>`).join('')}</div></div>`;c.area.meta=p[0];
        c.area.querySelectorAll('.letras button').forEach(b=>b.onclick=()=>{if(b.disabled||i>=p.length)return;if(b.textContent!==p[i]){SON.mal();b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return;}b.disabled=true;c.area.querySelectorAll('.huecos b')[i].textContent=p[i];i++;c.area.meta=p[i];SON.luz(i%6);if(i===p.length){k++;SON.bien();EFE.chispas(...centro(c.area.querySelector('.huecos')),18,150);c.despues(850,sig);}});})();}});
})();
