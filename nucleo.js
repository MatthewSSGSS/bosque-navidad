// Pantallas, perfiles, árbol y comunicación con la pantalla del salón.
(() => {
  'use strict';
  const $=(s,r=document)=>r.querySelector(s), app=$('#app'), capa=$('#capa');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
  const barajar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const EST='<path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z"/>';
  const estrellas=n=>`<span class="est">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${i<=n?'si':''}">${EST}</svg>`).join('')}</span>`;
  const trazo=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC={atras:trazo('<path d="M15 4l-8 8 8 8"/>'),gente:trazo('<circle cx="9" cy="8" r="4"/><path d="M2 21c0-5 3-7 7-7s7 2 7 7M17 5a4 4 0 0 1 0 7M19 15c2 1 3 3 3 6"/>'),
    son:()=>SON.activo()?trazo('<path d="M4 9v6h4l5 4V5L8 9zM17 9c1.5 2 1.5 4 0 6M20 6c3 4 3 8 0 12"/>'):trazo('<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>')};
  const AVATARES=['reno','pinguino','duende','muneco','jengibre','santa','bunuelo','estrella'];
  const JUEGOS=[],VAR={};
  // El juego de cada bola depende de la edad.
  const deEdad=(id,n)=>VAR[id+n]||JUEGOS.find(j=>j.id===id);
  let mem={ronda:'',perfiles:[]}, yo=null, porPrender=null, detener=null; const pendientes=new Set();
  try{mem={...mem,...JSON.parse(localStorage.bosque||'{}')};}catch(e){}
  const guardar=()=>{try{localStorage.bosque=JSON.stringify(mem);}catch(e){}};
  const salir=()=>{yo=null;cerrarCapa();entrada();};

  async function enviar(p){
    pendientes.add(p.id);
    try{
      const r=await fetch(window.NUBE||'api/arbol',{method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify({id:p.id,nombre:p.nombre,avatar:p.avatar,juegos:p.juegos,ronda:mem.ronda})});
      if(r.status===400){pendientes.delete(p.id);return;} if(!r.ok)return;
      const d=await r.json(); if(d.ocupado)return; pendientes.delete(p.id); if(d.error)return;
      if(d.reiniciar){mem={ronda:d.ronda,perfiles:[]};pendientes.clear();guardar();salir();return;}
      if(d.quitado){mem.perfiles=mem.perfiles.filter(x=>x.id!==p.id);guardar();if(yo&&yo.id===p.id)salir();return;}
      mem.ronda=d.ronda;p.puesto=d.puesto;guardar();
    }catch(e){/* sin conexión: queda pendiente y se reintenta */}
  }
  setInterval(()=>mem.perfiles.filter(p=>pendientes.has(p.id)).forEach(enviar),6000);

  function abrirCapa(html){capa.innerHTML=html;capa.hidden=false;}
  function cerrarCapa(){capa.hidden=true;capa.innerHTML='';}
  function botonSon(b){b.onclick=()=>{SON.alternar();b.innerHTML=IC.son();};}
  function confeti(donde,n){const c=['#DA291C','#F5B23A','#5DB77D','#7CC8FF','#FFF6EA'];for(let i=0;i<n;i++){const p=document.createElement('i');p.className='papel';p.style.cssText=`left:${Math.random()*100}%;background:${c[i%5]};--dx:${Math.random()*160-80}px;--g:${Math.random()*1400-700}deg;animation-duration:${2.4+Math.random()*2.4}s;animation-delay:${Math.random()*.9}s`;p.onanimationend=()=>p.remove();donde.appendChild(p);}}

  function entrada(){
    if(detener)detener(); porPrender=null;
    let av=AVATARES[Math.floor(Math.random()*8)], nivel=-1;
    app.innerHTML=`<section class="entrada"><div class="quien"></div><h1>Prende tu árbol de Navidad</h1>
      ${mem.perfiles.length?`<div class="otros">${mem.perfiles.map((p,i)=>`<button data-i="${i}"><i>${ARTE.svg(p.avatar)}</i><span>${esc(p.nombre)}</span>${Object.keys(p.juegos).length} de 6</button>`).join('')}</div><p>¿Juega otro niño en este celular?</p>`:'<p>Juega los 6 juegos y enciende todas las luces.</p>'}
      <form class="ficha baston"><div><label for="nom">¿Cómo te llamas?</label><input id="nom" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Tu nombre"></div>
      <div><span class="rot">Escoge tu personaje</span><div class="caras">${AVATARES.map(a=>`<button type="button" data-a="${a}" aria-label="${ARTE.nombres[a]}" aria-pressed="${a===av}">${ARTE.svg(a)}</button>`).join('')}</div></div>
      <div><span class="rot">¿Cuántos años tienes?</span><div class="edades">${['4 a 6','7 a 9','10 a 13'].map((e,i)=>`<button type="button" data-n="${i}" aria-pressed="false"><b>${e}</b>años</button>`).join('')}</div></div>
      <button class="boton" disabled>¡A jugar!</button></form></section>`;
    poneMuneco($('.quien'),'valen');
    const ir=$('.ficha .boton'),nom=$('#nom'),limpio=()=>nom.value.normalize('NFC').replace(/[^\p{L}\p{N} .'-]/gu,'').trim().slice(0,14),ver=()=>ir.disabled=!(limpio()&&nivel>=0);
    nom.oninput=ver;
    app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{av=b.dataset.a;SON.pop();app.querySelectorAll('[data-a]').forEach(x=>x.setAttribute('aria-pressed',x===b));});
    app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{nivel=+b.dataset.n;SON.pop();nom.blur();app.querySelectorAll('[data-n]').forEach(x=>x.setAttribute('aria-pressed',x===b));ver();});
    app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{yo=mem.perfiles[+b.dataset.i];SON.clic();casa();});
    $('.ficha').onsubmit=e=>{e.preventDefault();if(ir.disabled)return;
      yo={id:Array.from({length:14},()=>'abcdefghijkmnpqrstuvwxyz23456789'[Math.floor(Math.random()*32)]).join(''),nombre:limpio(),avatar:av,nivel,juegos:{},puesto:0};
      mem.perfiles.push(yo);guardar();enviar(yo);SON.gana();casa();if(nivel===0)SON.decir(`¡Hola, ${yo.nombre}! Toca una bola del árbol para jugar.`);};
  }

  function casa(){
    const nuevo=porPrender;porPrender=null;ARTE.iconos=Object.fromEntries(JUEGOS.map(j=>[j.id,deEdad(j.id,yo.nivel).icono]));
    const n=Object.keys(yo.juegos).length, antes={...yo.juegos}; if(nuevo)delete antes[nuevo];
    app.innerHTML=`<section class="casa"><header><div class="yo"><i>${ARTE.svg(yo.avatar)}</i><span>${esc(yo.nombre)}</span></div><button class="redondo son" aria-label="Sonido">${IC.son()}</button><button class="redondo gente" aria-label="Cambiar de niño">${IC.gente}</button></header>
      <div class="elarbol">${ARTE.arbol(true)}</div><p class="va"><b>${n===0?'Toca una bola para jugar':n<6?`Llevas ${n} de 6. ¡Toca otra bola!`:'¡Tu árbol está encendido!'}</b></p></section>`;
    ARTE.pintarArbol(app,antes); botonSon($('.son')); $('.gente').onclick=()=>{SON.clic();entrada();};
    app.querySelectorAll('.adorno').forEach(b=>{const j=deEdad(b.dataset.g,yo.nivel),ir=()=>{SON.clic();presentar(j);};b.setAttribute('aria-label',j.nombre);b.onclick=ir;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')ir();};});
    if(nuevo){const quien=yo,marca=$('.elarbol');setTimeout(()=>{if(!marca.isConnected)return;ARTE.pintarArbol(app,quien.juegos);[0,1,2,3].forEach(i=>setTimeout(()=>SON.luz(i+1),i*130));if(n===6)setTimeout(()=>{if(marca.isConnected)logro(quien);},1300);},450);}
  }

  async function logro(p){
    abrirCapa(`<div class="logro"><h2>¡Prendiste tu árbol, ${esc(p.nombre)}!</h2><p class="puesto" hidden></p><div class="dos"><div>${ARTE.arbol()}</div><div class="v"></div></div><p>Mira la pantalla: ahí está el tuyo.</p><button class="boton otro">Que juegue otro niño</button><button class="boton claro sigo">Seguir jugando</button></div>`);
    ARTE.pintarArbol(capa,p.juegos);poneMuneco($('.v',capa),'valen',true);confeti(capa,60);EFE.fuegos(capa,6);SON.gana();if(p.nivel===0)SON.decir(`¡Muy bien, ${p.nombre}! ¡Prendiste tu árbol!`);
    $('.otro',capa).onclick=()=>{cerrarCapa();entrada();};$('.sigo',capa).onclick=()=>{cerrarCapa();casa();};
    if(!p.puesto)await enviar(p);
    const e=$('.puesto',capa);if(e&&p.puesto){e.textContent=`Árbol número ${p.puesto} del bosque`;e.hidden=false;}
  }

  function presentar(j){
    const t=j.ayuda[yo.nivel];
    abrirCapa(`<div class="cuadro baston"><div class="dibujo">${ARTE.svg(j.icono)}</div><h2>${j.nombre}</h2><p>${t}</p><button class="boton ya">¡Jugar!</button><button class="boton claro no">Volver</button></div>`);
    if(yo.nivel===0)SON.decir(t);
    $('.ya',capa).onclick=()=>{SON.callar();SON.clic();cerrarCapa();jugar(j);};$('.no',capa).onclick=()=>{SON.callar();cerrarCapa();};
  }

  function jugar(j){
    app.innerHTML=`<section class="juego"><header><button class="redondo atras" aria-label="Salir">${IC.atras}</button><div class="medio">${j.nombre}</div><div class="mini">${ARTE.arbol()}</div><button class="redondo son" aria-label="Sonido">${IC.son()}</button></header><div class="tiempo" hidden><i></i></div><div class="area"></div></section>`;
    botonSon($('.son'));ARTE.pintarArbol($('.mini'),yo.juegos);
    const area=$('.area'),medio=$('.medio'),barra=$('.tiempo'),relojes=[];let vivo=true;
    document.body.classList.add('jugando');
    const parar=detener=()=>{vivo=false;document.body.classList.remove('jugando');relojes.forEach(clearTimeout);SON.callar();detener=null;};
    const c={area,nivel:yo.nivel,get W(){return area.clientWidth;},get H(){return area.clientHeight;},
      texto:s=>medio.textContent=s,
      despues(ms,f){relojes.push(setTimeout(()=>vivo&&f(),ms));},
      cuadro(f){let u=0;const g=t=>{if(!vivo)return;const d=u?Math.min(.05,(t-u)/1000):0;u=t;f(d);requestAnimationFrame(g);};requestAnimationFrame(g);},
      // Barra de tiempo. Devuelve una función para detenerla antes.
      tiempo(s,f){barra.hidden=false;const i=barra.firstChild;let q=s,on=true;const g0={};let u=0;const g=t=>{if(!vivo||!on)return;if(u)q-=Math.min(.25,(t-u)/1000);u=t;i.style.transform=`scaleX(${Math.max(0,q/s)})`;if(q<=0){on=false;f();return;}requestAnimationFrame(g);};requestAnimationFrame(g);return()=>{on=false;};},
      mover(f){const g=e=>f(e.clientX-area.getBoundingClientRect().left);area.addEventListener('pointermove',g);area.addEventListener('pointerdown',g);},
      mas(x,y,t,col='#FFE08A'){const e=document.createElement('b');e.className='mas';e.textContent=t;e.style.cssText=`left:${x}px;top:${y}px;color:${col}`;e.onanimationend=()=>e.remove();area.appendChild(e);const q=area.getBoundingClientRect();if(/\+/.test(t))EFE.chispas(q.left+x+18,q.top+y+26,8,58);else{area.classList.remove('golpe');void area.offsetWidth;area.classList.add('golpe');}},
      fin(n,msg){if(!vivo)return;parar();terminar(j,n,msg);}};
    $('.atras').onclick=()=>{parar();SON.clic();casa();};
    j.iniciar(c);
  }

  function terminar(j,n,msg){
    const primera=!yo.juegos[j.id],antes={...yo.juegos}; if(primera)porPrender=j.id;
    yo.juegos[j.id]=Math.max(n,yo.juegos[j.id]||0);guardar();enviar(yo);SON.gana();
    const t=['','¡Bien hecho!','¡Muy bien!','¡Increíble!'][n];
    abrirCapa(`<div class="cuadro baston"><div class="dibujo suarbol">${ARTE.arbol()}</div><h2>${t}</h2>${estrellas(n)}<p>${msg}</p><button class="boton v">Ver mi árbol</button><button class="boton claro o">Jugar otra vez</button></div>`);
    ARTE.pintarArbol(capa,antes);const caja=$('.suarbol',capa),ahora={...yo.juegos};setTimeout(()=>{if(caja.isConnected){ARTE.pintarArbol(caja,ahora);if(primera)SON.luz(4);}},900);
    if(n===3)confeti(capa,40); if(yo.nivel===0)SON.decir(`${t} ${msg}`);
    const ir=f=>()=>{SON.callar();cerrarCapa();f();};
    $('.v',capa).onclick=ir(casa);$('.o',capa).onclick=ir(()=>jugar(j));
  }

  window.APP={JUEGOS,registrar:j=>JUEGOS.push(j),variante:(id,nivel,v)=>{VAR[id+nivel]={...v,id,ayuda:[v.ayuda,v.ayuda,v.ayuda]};},barajar,
    arrancar(){
      const o=ARTE.GRUPOS.map(g=>g[0]);JUEGOS.sort((a,b)=>o.indexOf(a.id)-o.indexOf(b.id));
      const f=$('#fondo');f.innerHTML=ARTE.fondo();EFE.nieve(f,22);f.insertAdjacentHTML('beforeend',ARTE.guirnalda());
      document.addEventListener('pointerdown',e=>{if(e.target.closest('button,.adorno')&&!e.target.closest('.hueco-d'))EFE.chispas(e.clientX,e.clientY,7,46);});
      document.addEventListener('contextmenu',e=>e.preventDefault());
      EFE.vigilar();entrada();mem.perfiles.forEach(enviar);
    }};
})();
