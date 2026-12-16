// Juegos de pensar: Memoria, Trivia y ¿Quién se escondió?
(() => {
  'use strict';
  const {barajar}=APP;
  const FIG=['<path d="M12 3l10 18H2z"/>','<path d="M12 1l11 11-11 11L1 12z"/>','<circle cx="12" cy="12" r="10"/>','<rect x="2" y="2" width="20" height="20"/>'];

  APP.registrar({id:'memoria',nombre:'Memoria',icono:'jengibre',
    ayuda:['Voltea dos cartas y busca las que son iguales.','Voltea dos cartas a la vez y encuentra todas las parejas.','Encuentra las 8 parejas con la menor cantidad de intentos.'],
    iniciar(c){
      const pares=[4,6,8][c.nivel],col=[2,3,4][c.nivel],fil=4,g=9,t=Math.floor(Math.min((c.W-24-g*(col-1))/col,(c.H-16-g*(fil-1))/fil,150));
      const l=barajar(barajar(['reno','pinguino','duende','muneco','campana','bunuelo','farol','baston','esfera','bota','pandereta','santa']).slice(0,pares).flatMap(x=>[x,x]));
      const m=document.createElement('div');m.className='memo';m.style.gridTemplateColumns=`repeat(${col},${t}px)`;m.style.gridAutoRows=t+'px';c.area.appendChild(m);
      let ab=[],hechos=0,int=0,quieto=false;c.texto(`0 de ${pares}`);
      l.forEach(n=>{const b=document.createElement('button');b.className='carta';b.setAttribute('aria-label','Carta');b.innerHTML=`<span><em class="tras">${ARTE.svg('estrella')}</em><em class="cara">${ARTE.svg(n)}</em></span>`;b.n=n;m.appendChild(b);
        b.onclick=()=>{if(quieto||b.classList.contains('ab'))return;b.classList.add('ab');SON.clic();ab.push(b);if(ab.length<2)return;int++;const[p,q]=ab;ab=[];
          if(p.n===q.n){hechos++;c.texto(`${hechos} de ${pares}`);c.despues(300,()=>{[p,q].forEach(k=>{k.classList.add('ok');const z=k.getBoundingClientRect();EFE.chispas(z.left+z.width/2,z.top+z.height/2,8,55);});SON.bien();});if(hechos===pares)c.despues(1000,()=>c.fin(int<=pares*1.8?3:int<=pares*2.6?2:1,`Encontraste las ${pares} parejas en ${int} intentos.`));}
          else{quieto=true;c.despues(c.nivel===0?1100:800,()=>{p.classList.remove('ab');q.classList.remove('ab');quieto=false;});}};});
    }});

  // La primera respuesta siempre es la correcta; el juego las revuelve.
  const CHICOS=[['¿Dónde está Papá Noel?','santa','muneco','pinguino'],['¿Quién tiene la nariz roja?','reno','pinguino','vela'],['¿Cuál se derrite con el sol?','muneco','campana','regalo'],['¿Cuál hace tilín, tilín?','campana','bota','bunuelo'],['¿Qué va en la punta del árbol?','estrella','bunuelo','bota'],['¿Cuál se come?','bunuelo','vela','campana'],['¿Cuál prendemos el Día de las Velitas?','vela','bota','reno'],['¿Cuál se abre en Navidad?','regalo','muneco','estrella'],['¿Cuál se pone en el pie?','bota','campana','baston'],['¿Cuál pájaro vive en el frío?','pinguino','reno','duende'],['¿Con cuál hacemos música en la novena?','maracas','regalo','vela'],['¿Dónde colgamos las luces?','pino','bunuelo','pandereta']];
  const MEDIANOS=[['¿Qué día es la Navidad?','25 de diciembre','31 de octubre','7 de agosto','1 de enero'],['¿Qué se prende en Colombia la noche del 7 de diciembre?','Velitas y faroles','Una chimenea','Un horno','Un ventilador'],['¿Cuántos días dura la Novena de Aguinaldos?','9 días','3 días','12 días','30 días'],['¿En qué ciudad nació Jesús?','Belén','Roma','Bogotá','París'],['¿Cómo se llama el reno de la nariz roja?','Rodolfo','Pancho','Trueno','Copito'],['¿Qué lleva la masa del buñuelo?','Queso','Chocolate','Arroz','Tomate'],['¿Cómo se llama la mamá de Jesús?','María','Ana','Marta','Sara'],['¿Qué guio a los Reyes Magos?','Una estrella','Un mapa','Un río','Una paloma'],['Según la tradición, ¿cuántos son los Reyes Magos?','3','2','5','10'],['¿Qué se come junto al buñuelo en Navidad?','Natilla','Sushi','Lasaña','Cereal'],['¿Cómo se llama la escena del nacimiento de Jesús con figuritas?','Pesebre','Carroza','Museo','Castillo'],['¿Cómo se llaman las canciones de Navidad?','Villancicos','Rancheras','Himnos','Trabalenguas']];
  const GRANDES=[['¿Qué día se celebran los Reyes Magos?','6 de enero','24 de diciembre','8 de diciembre','31 de diciembre'],['¿Qué regalos llevaron los Reyes Magos?','Oro, incienso y mirra','Plata, pan y vino','Oro, miel y trigo','Seda, sal y flores'],['¿Qué día empieza la Novena de Aguinaldos?','16 de diciembre','1 de diciembre','7 de diciembre','24 de diciembre'],['¿Qué se celebra el 28 de diciembre?','Día de los Inocentes','Día de las Velitas','Año Nuevo','Nochebuena'],['“Joyeux Noël” es “Feliz Navidad” en…','Francés','Italiano','Alemán','Portugués'],['¿Qué estación es en Australia cuando llega la Navidad?','Verano','Invierno','Otoño','Primavera'],['Según la tradición, ¿quién hizo el primer pesebre?','San Francisco de Asís','Simón Bolívar','San Pedro','Cristóbal Colón'],['¿Cómo se llaman los Reyes Magos?','Melchor, Gaspar y Baltasar','Pedro, Pablo y Juan','Hugo, Paco y Luis','José, Simón y Andrés'],['¿Cuántas puntas suele tener un copo de nieve?','6','4','5','9'],['¿En qué idioma se escribió primero “Noche de paz”?','Alemán','Español','Inglés','Francés'],['4 duendes envuelven 6 regalos cada uno. ¿Cuántos son?','24','10','20','46'],['¿Cómo se llama la noche del 24 de diciembre?','Nochebuena','Nochevieja','Noche de velitas','Noche de Reyes']];

  // Ronda de preguntas con opciones de texto o de dibujo.
  function ronda(c,{n,nombres,crear,seg,fin}){
    let i=0,ok=0;
    (function sig(){
      if(i>=n)return fin(ok,n);
      const {q,clase='',ops,buena,fotos,decir}=crear(i);let parar=()=>{},ya=false;c.texto(`${i+1} de ${n}`);
      c.area.innerHTML=`<div class="preg"><div class="q ${clase}">${q}</div><div class="ops ${fotos?'fotos':''}">${ops.map((o,k)=>`<button ${fotos?`aria-label="${ARTE.nombres[o]}"`:''}>${fotos?`<i>${ARTE.svg(o)}</i>`:`<svg class="f" viewBox="0 0 24 24">${FIG[k]}</svg>${nombres?ARTE.nombres[o]:o}`}</button>`).join('')}</div></div>`;
      const pres=c.area.querySelector('.pres');if(pres)poneMuneco(pres,'valen');
      const caja=c.area.querySelector('.ops'),bs=[...caja.children];
      const cerrar=k=>{if(ya)return;ya=true;parar();SON.callar();const bien=ops[k]===buena;caja.classList.add('ya');c.area.querySelector('.q').classList.add('ya');bs[ops.indexOf(buena)].classList.add('buena');if(bien){ok++;SON.bien();const z=bs[k].getBoundingClientRect();EFE.chispas(z.left+z.width/2,z.top+z.height/2,14,100);}else{if(k>=0)bs[k].classList.add('mala');SON.mal();}i++;c.despues(bien?1100:1900,sig);};
      bs.forEach((b,k)=>b.onclick=()=>cerrar(k));if(seg)parar=c.tiempo(seg,()=>cerrar(-1));if(c.nivel===0)SON.decir(decir);
    })();
  }
  const nota=(ok,n)=>ok>=n*.8?3:ok>=n*.5?2:1;

  APP.registrar({id:'trivia',nombre:'Trivia navideña',icono:'campana',
    ayuda:['Escucha la pregunta y toca el dibujo correcto.','Responde 6 preguntas de Navidad. Tienes 20 segundos en cada una.','Responde 6 preguntas de Navidad. Tienes 15 segundos en cada una.'],
    iniciar(c){const l=barajar([CHICOS,MEDIANOS,GRANDES][c.nivel]).slice(0,6);
      ronda(c,{n:6,seg:[0,20,15][c.nivel],crear:i=>({clase:'habla',q:`<div class="pres"></div><span>${l[i][0]}</span>`,decir:l[i][0],ops:barajar(l[i].slice(1)),buena:l[i][1],fotos:c.nivel===0}),fin:(ok,n)=>c.fin(nota(ok,n),`Acertaste ${ok} de ${n}.`)});}});

  APP.registrar({id:'sombras',nombre:'¿Quién se escondió?',icono:'pinguino',
    ayuda:['Mira la sombra y toca quién es.','Mira la sombra y adivina quién es.','Las sombras están giradas y tienes 8 segundos. ¿Quién es?'],
    iniciar(c){const t=['santa','reno','muneco','duende','pinguino','jengibre','campana','baston','bota','farol','vela','pino','trineo','maracas','regalo','estrella'],l=barajar(t).slice(0,6);
      ronda(c,{n:6,nombres:true,seg:[0,0,8][c.nivel],crear:i=>{const g=c.nivel===2?[150,-120,95,180,-80,130][i]:0;return{q:`<div style="transform:rotate(${g}deg) scale(${g?.85:1})">${ARTE.svg(l[i])}</div>`,clase:'sombra',decir:'¿Quién es?',ops:barajar([l[i],...barajar(t.filter(x=>x!==l[i])).slice(0,c.nivel?3:2)]),buena:l[i],fotos:c.nivel===0};},fin:(ok,n)=>c.fin(nota(ok,n),`Descubriste ${ok} de ${n}.`)});}});
})();
