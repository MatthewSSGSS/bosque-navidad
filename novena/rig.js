(() => {
  'use strict';
  const N = window.NOVENA;
  const { limitar, suave, interpolar, azar } = N;
  const rad = Math.PI / 180;
  // Proporciones respecto a la abertura base del personaje.
  const formas = {
    A: [.64, 0, .12, 0, 0], B: [.91, .27, .14, .9, 0],
    C: [.92, .59*1.25, .44, .34, .28], D: [1, 1.25, .65, .22, .4],
    E: [.43, .88, 1, 0, .21], F: [.245, .51, 1, 0, 0],
    G: [.65, .34, .51, .57, 0], H: [.84, .52, .42, .23, .76],
    X: [.51, 0, .49, 0, 0]
  };
  function formaBoca(letra) {
    const [ancho, alto, redondez, dientes, lengua] = formas[letra] || formas.X;
    return { ancho, alto, redondez, dientes, lengua };
  }
  function bocaEn(visemas, t) {
    // Integrar una ventana de 60 ms sobre intervalos ordenados y sin solape.
    // El tiempo sin fonema se queda en X, incluso entre dos palabras.
    const inicio = t - .03, fin = t + .03;
    let i = 0, j = visemas.length;
    while (i < j) {
      const m = (i + j) >> 1;
      if (visemas[m].end <= inicio) i = m + 1;
      else j = m;
    }
    const reposo = formaBoca('X'), boca = { ...reposo };
    for (; i < visemas.length && visemas[i].start < fin; ++i) {
      const v = visemas[i], forma = formaBoca(v.value);
      if (v.start <= inicio && v.end >= fin) return forma;
      const peso = suave((v.end - inicio)/.06) - suave((v.start - inicio)/.06);
      for (const k in boca) boca[k] += peso * (forma[k] - reposo[k]);
    }
    return boca;
  }

  function vida(id, t) {
    const semilla = azar(id), fase = semilla() * 6.283185;
    const respiracion = Math.sin(2 * Math.PI * t / 3.2 + fase);
    let inicio = .6 + semilla() * 2.7, parpadeo = 0;
    const pulso = s => suave(Math.min(s / .065, (.16 - s) / .095));
    while (inicio <= t) {
      const doble = semilla() < .19;
      parpadeo = Math.max(pulso(t - inicio), doble ? pulso(t - inicio - .24) : 0);
      inicio += 2 + semilla() * 3;
    }
    const u = (t + fase) / 1.27, i = Math.floor(u);
    const a = azar(id + ':' + (i - 1)), b = azar(id + ':' + i);
    const salto = () => interpolar(a(), b(), suave((u - i) * 15)) - .5;
    return { respiracion, parpadeo, miraX: salto() * .19, miraY: salto() * .13 };
  }

  // Desplazamientos angulares en grados. Integración semiimplícita a 60 Hz.
  const resortes = {
    tere: ['areteI', 'areteD', 'mona', 'flecos'],
    nico: ['cable'], valen: ['colaI', 'colaD', 'monoI', 'monoD', 'cinta1', 'cinta2', 'cinta3'],
    andres: ['bufanda']
  };
  function pasoResorte({ x = 0, v = 0 } = {}, objetivo = 0, dt = 1/60, rigidez = 125, friccion = 13) {
    v += ((objetivo - x) * rigidez - v * friccion) * dt;
    return { x: x + dt * v, v };
  }

  // Dos huesos iguales. La tangente del alcance es continua en el comienzo del estiramiento.
  function brazo(sx, sy, mx, my, largo, sentido) {
    const dx = mx - sx, dy = my - sy, d = Math.hypot(dx, dy);
    const ux = d ? dx/d : 0, uy = d ? dy/d : 1;
    const exceso = Math.max(0, d/largo - 1);
    const alcance = Math.min(largo, d) + largo * .04 * Math.tanh(exceso / .04);
    const h = Math.sqrt(Math.max(0, largo*largo - alcance*alcance)) * .5 * sentido;
    return { x: sx + ux*alcance, y: sy + uy*alcance,
      cx: sx + ux*alcance/2 - uy*h, cy: sy + uy*alcance/2 + ux*h };
  }
  const mover = (x,y) => `translate(${x} ${y})`;
  const rotar = a => `rotate(${a})`;
  const escalar = (x,y=x) => `scale(${x} ${y})`;
  const transformar = (n, ...lista) => n.setAttribute('transform', lista.join(' '));
  function hueso(n,x,y,X,Y,largo) {
    transformar(n, mover(x,y), rotar(Math.atan2(y-Y,x-X)/rad + 90),
      escalar(1, Math.hypot(X-x,Y-y)/largo));
  }

  function crearPersonaje(id, contenedorSVG) {
    const dibujo = N.dibujarPersonaje(id, contenedorSVG);
    const { piezas: g, datos: d } = dibujo;
    const pose = {
      x:0, y:0, escala:1, inclin:0, agacha:0, estira:0,
      cabRot:0, cabX:0, cabY:0, giro:0, cabeceo:0, miraX:0, miraY:0,
      parpado:0, cejaY:0, cejaRot:0, sonrisa:.32, mejillas:0, habla:0,
      manoIx:d.mi[0], manoIy:d.mi[1], manoIrot:0, gestoI:d.mi[2], codoI:1,
      manoDx:d.md[0], manoDy:d.md[1], manoDrot:0, gestoD:d.md[2], codoD:(id==='andres'||id==='valen')?1:-1, objetoD:''
    };
    const manosActuales = {};
    function aplicar(t, extras = {}) {
      // El motor pasa vida(id,t) en extras. No se acumulan cambios entre cuadros.
      const p = pose, aire = extras.respiracion || 0, energia = extras.energia ?? p.habla;
      const agacha = limitar(p.agacha), estira = limitar(p.estira,-1,1);
      const cadera = d.cadera, caida = agacha * d.bajada - estira * d.bajada * .21;
      const vertical = 1 + .055*estira + .009*aire - .044*agacha;
      const horizontal = 1 - .028*estira + .036*agacha;
      transformar(g.raiz, mover(p.x,p.y), escalar(p.escala));
      if (id === 'valen') {
        // Separar las rodillas, con los dos tobillos fijos en sus tenis.
        for (const lado of ['I','D']) {
          const signo = lado === 'I' ? -1 : 1;
          const x = 36 + agacha*32, y = -80 + .45*caida;
          hueso(g['muslo'+lado], signo*34,cadera+caida,signo*x,y,45);
          hueso(g['media'+lado], signo*x,y,signo*39,-24,56);
        }
      } else {
        transformar(g.piernas, mover(0,-21), escalar(1,1 + caida/(cadera+21)), mover(0,21));
      }
      transformar(g.torso, mover(0,cadera+caida), rotar(p.inclin), escalar(horizontal,vertical), mover(0,-cadera));
      const hx = p.cabX, hy = d.cy + p.cabY + 6*p.cabeceo - 3*energia - aire;
      const ang = p.cabRot + energia*1.6;
      transformar(g.cabeza, mover(hx,hy), rotar(ang), escalar(d.k));
      // El extremo superior del cuello sigue un punto interno de la mandíbula.
      dibujo.cuello(hx - d.k*d.menton*.57*Math.sin(ang*rad),
        hy + d.k*d.menton*.57*Math.cos(ang*rad));
      dibujo.cara({ ...p, giro:limitar(p.giro,-1,1), miraX:limitar(p.miraX+(extras.miraX||0),-1,1),
        miraY:limitar(p.miraY+(extras.miraY||0),-1,1), parpado:limitar(p.parpado+(extras.parpadeo||0)) },
        extras.boca || formaBoca(energia > .1 ? 'C' : 'X'));
      for (const lado of ['I','D']) {
        const sx = lado==='I' ? -d.sx : d.sx, sy = d.sy;
        const m = 'mano'+lado;
        const { x, y, cx, cy } = brazo(sx,sy,p[m+'x'],p[m+'y'],d.largo,Math.sign(p['codo'+lado]) || 1);
        hueso(g['brazo'+lado],sx,sy,cx,cy,d.largo/2);
        hueso(g['ante'+lado],cx,cy,x,y,d.largo/2);
        transformar(g[m], mover(x,y), rotar(p[m+'rot']), escalar(d.mano));
        dibujo.gesto(lado, p['gesto'+lado], p.objetoD);
        const a = p.inclin*rad, u = horizontal*x, v = vertical*(y-cadera);
        manosActuales[lado] = { x:p.x+p.escala*(u*Math.cos(a)-v*Math.sin(a)),
          y:p.y+p.escala*(cadera+caida+u*Math.sin(a)+v*Math.cos(a)), localX:x, localY:y };
      }
      for (const nombre of resortes[id]) {
        const r = extras.resortes?.[nombre] ?? 0;
        dibujo.resorte(nombre, typeof r === 'number' ? r : r.x);
      }
    }
    function limites() {
      const b = g.raiz.getBBox(), s = pose.escala;
      const x = pose.x + b.x*s, y = pose.y + b.y*s, ancho = b.width*s, alto = (id==='andres'? Math.min(b.height,-b.y) : b.height)*s;
      return { x, y, ancho, alto, xMin:x, yMin:y, xMax:x+ancho, yMax:y+alto };
    }
    aplicar(0);
    return { pose, aplicar, manos: () => ({ I:{...manosActuales.I}, D:{...manosActuales.D} }), limites };
  }
  Object.assign(N, { crearPersonaje, vida, formaBoca, bocaEn, resortes, pasoResorte });
})();

