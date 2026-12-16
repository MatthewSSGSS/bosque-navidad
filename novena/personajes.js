(() => {
  'use strict';
  const N = window.NOVENA, C = N.color;
  const { rojo:R, rojoSombra:RS, rojoLuz:RL, blanco:B, blancoSombra:BS, tinta:T, vela:L, bombillo:O } = C;
  const oro='#F5B23A', oroS='#B66B21', vino='#852339', vinoS='#591D31', hilo='#FFC899';
  const ficha = {
    tere:{cy:-463,k:1,menton:69,cadera:-191,bajada:48,sx:67,sy:-350,largo:161,mano:.94,
      mi:[-58,-247,'sostener'],md:[97,-214,'puno'],cuello:22,puno:16,
      piel:'#EEA06B',s:'#BB6040',l:'#FFCC89',pelo:'#D3C5B7',ceja:'#795045',iris:'#80422A',
      ojo:31,ancho:17,alto:14,boca:43,bw:25,bh:19},
    nico:{cy:-595,k:1,menton:92,cadera:-302,bajada:96,sx:76,sy:-449,largo:245,mano:1.13,
      mi:[-97,-220,'puno'],md:[111,-219,'puno'],cuello:27,puno:17,
      piel:'#AF5D3C',s:'#7B382B',l:'#EF9857',pelo:'#271D22',ceja:'#321E20',iris:'#71391F',
      ojo:33,ancho:19,alto:15,boca:53,bw:29,bh:23},
    valen:{cy:-345,k:1,menton:84,cadera:-125,bajada:34,sx:46,sy:-225,largo:119,mano:.81,
      mi:[-73,-121,'puno'],md:[121,-181,'sostener'],cuello:17,puno:12,
      piel:'#EF9961',s:'#C65F43',l:'#FFD181',pelo:'#48212A',ceja:'#572327',iris:'#964421',
      ojo:34,ancho:23,alto:22,boca:46,bw:29,bh:23},
    andres:{cy:-365,k:1.32,menton:94,cadera:0,bajada:20,sx:128,sy:-144,largo:249,mano:1.39,
      mi:[-111,92,'puno'],md:[181,-180,'sostener'],cuello:39,puno:32,
      piel:'#BA6745',s:'#853B2F',l:'#F6A45F',pelo:'#271D22',ceja:'#321E20',iris:'#71391F',
      ojo:33,ancho:19,alto:15,boca:53,bw:29,bh:23}
  };
  let numero = 0;
  const P = (d,c,mas='') => `<path fill="${c}" d="${d}" ${mas}/>`;
  const S = (d,c,w=2,mas='') => P(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${mas}`);
  const E = (x,y,rx,ry,c,mas='') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${mas}/>`;
  const Q = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const G = (nombre,contenido,mas='') => `<g ${nombre ? 'data-p="'+nombre+'"' : ''} ${mas}>${contenido}</g>`;
  const tr = (t,c) => G('',c,`transform="${t}"`);
  const en = (x,y,c) => tr(`translate(${x} ${y})`,c);
  const ambos = f => [-1,1].map(i => f(i,i<0?'I':'D')).join('');
  const par = contenido => ambos(i=>tr(`scale(${i} 1)`,contenido));
  const repetir = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const clip = (id,c) => `<clipPath id="${id}">${c}</clipPath>`;
  const dentro = (id,c) => G('',c,`clip-path="url(#${id})"`);
  const ref = n => `data-p="${n}"`;
  const ruta = n => P('M0 0',T,ref(n));
  const poner = (n,t) => n.setAttribute('transform',t);
  const curva = (n,d) => n.setAttribute('d',d);

  N.dibujarPersonaje = function(id,contenedor) {
    const d = ficha[id];
    if (!d) throw new Error('Personaje desconocido: '+id);
    const pref = 'personajes-'+(++numero)+'-', Tere=id==='tere', V=id==='valen', A=id==='andres', Nico=id==='nico';
    const {piel,s,l,pelo,ceja,iris} = d;
    const pivotes = {};
    function res(nombre,x,y,c) {
      pivotes[nombre] = [x,y];
      return G(nombre,c);
    }

    function lazoRojo() {
      return par(P('M0 0 C13 -22 27 -20 26 -9 C30 6 28 18 16 13 Q5 10 0 0',R)
        + P('M2 0 Q22 -6 26 -1 Q24 15 2 0',RS)
        + S('M9 -7 Q19 -17 22 -12','#FF8250',3))
        + Q(-7,-8,14,16,5,RL)+S('M-4 4 L-4 -3',hilo);
    }

    function cabello() {
      if (Tere) return [
        res('mona',0,-63,
          P('M-41 -65 C-50 -89 -27 -100 -9 -96 C13 -101 39 -91 38 -70 Q40 -47 0 -46Z','#AE9D97')
          +P('M-40 -65 C-52 -88 -20 -105 10 -95 Q-9 -92 -9 -72 Q-16 -90 -40 -65',B)
          +S('M-27 -78 Q-20 -90 -6 -92 M1 -93 Q20 -88 21 -78',BS,4)
          +tr('translate(22 -75) rotate(18)',P('M-20 4 Q-21 -3 -15 -1 Q-14 -11 -7 -6 Q-1 -16 5 -6 Q14 -12 14 -2 Q24 -4 20 6Z',R)+S('M-12 2 L8 1',RL,3)))
        +P('M-70 29 C-99 -7 -88 -48 -61 -60 Q-31 -74 3 -65 C47 -76 89 -59 83 -12 Q85 15 66 35Z','#A19392'),
        P('M-77 6 C-95 -45 -58 -75 -16 -68 Q0 -70 9 -61 C30 -74 83 -60 81 -17 Q82 3 70 9 Q71 -29 50 -35 C29 -37 12 -47 7 -58 C-1 -32 -33 -29 -53 -27 Q-69 -20 -69 4Z',pelo)
        +P('M-79 -2 Q-94 -59 -31 -69 L-5 -68 Q-61 -62 -71 -23Z',B)
        +P('M6 -64 Q-3 -35 -40 -36 C-55 -36 -57 -19 -40 -18 C-63 -12 -72 -42 -43 -49 Q-11 -51 6 -64',B)
        +S('M-66 -42 Q-55 -58 -36 -59 M17 -62 Q26 -50 41 -48',B,4)
        +P('M24 -66 Q41 -38 63 -41 Q41 -34 24 -66','#B7A8A5')
      ];
      if (V) return [
        ambos((i,u)=>res('cola'+u,79*i,-45,tr(`scale(${i} 1)`,
          P('M68 -40 C86 -86 123 -85 126 -61 C149 -58 149 -31 136 -23 C158 -1 131 23 119 15 Q97 39 86 13 Q63 0 68 -40','#351B24')
          +P('M81 -42 Q102 -86 123 -61 Q141 -40 116 -31 Q137 -20 127 -5 Q114 8 102 -5 Q119 -1 115 -18 C79 -11 85 -35 81 -42',pelo)
          +P('M86 -53 Q103 -80 120 -62 Q107 -67 104 -55 Q114 -49 114 -40 Q102 -53 86 -53','#773432')
          +P('M128 -36 Q149 -23 128 -7 Q138 -18 128 -36','#642832'))))
        +P('M-79 32 Q-107 -47 -60 -76 C-29 -102 31 -101 64 -73 Q99 -49 80 39Z','#331923'),
        P('M-86 6 C-104 -49 -61 -99 -4 -95 C55 -97 95 -66 86 5 L74 -13 Q69 -18 65 -39 Q59 -35 45 -40 Q53 -44 46 -57 Q31 -38 6 -40 L11 -47 Q-5 -35 -31 -40 L-19 -49 Q-47 -32 -64 -43 Q-68 -12 -86 6',pelo)
        +P('M-86 -6 C-100 -56 -47 -104 7 -94 Q-45 -89 -57 -64 Q-79 -54 -86 -6','#A64330')
        +P('M-62 -42 Q-47 -84 -8 -83 Q-38 -70 -39 -50 L-37 -61 Q-48 -45 -62 -42 M-24 -50 Q-13 -80 23 -79 Q-3 -69 -6 -46 L-8 -59Z','#70302D')
        +S('M-80 -38 Q-70 -60 -54 -67',l,3)
        +ambos((i,u)=>res('mono'+u,i*81,-51,tr(`translate(${i*81} -51) rotate(${i*29}) scale(.87)`,lazoRojo())))
      ];
      const base = P('M-76 10 Q-101 -100 -37 -102 L46 -95 Q93 -80 74 16 L61 32 L-67 28Z',pelo);
      return [base,(A ?
        P('M-76 7 Q-99 -41 -74 -67 C-96 -93 -48 -124 -24 -108 C-4 -129 33 -119 44 -103 Q85 -102 78 -64 Q99 -33 73 6 Q74 -38 53 -56 Q6 -32 -45 -52 Q-68 -52 -68 6Z',pelo)
        +P('M-81 -65 C-91 -100 -44 -120 -9 -99 Q-48 -95 -56 -74 Q-24 -92 2 -84 Q-53 -45 -81 -65','#4C3131')
        +P('M-82 -77 Q-73 -116 -22 -108 Q-66 -109 -82 -77 M-12 -110 Q12 -128 36 -109 Q18 -118 -12 -110','#C26A41')
        +S('M15 -95 Q40 -93 48 -80','#4C3131',5) :
        P('M-76 8 Q-84 -24 -78 -43 Q-100 -58 -81 -79 Q-86 -102 -61 -104 Q-53 -125 -28 -116 C-15 -132 5 -123 14 -117 Q35 -132 50 -110 Q76 -113 76 -89 Q98 -80 82 -57 Q93 -44 77 -28 L71 9 L65 4 Q70 -27 52 -50 Q39 -42 27 -53 Q10 -39 -5 -51 Q-25 -35 -43 -51 Q-68 -42 -68 5Z',pelo)
        +P('M-83 -75 Q-87 -104 -61 -104 Q-54 -126 -29 -116 Q-10 -134 10 -118 Q-12 -122 -23 -101 Q-47 -108 -47 -89 Q-67 -96 -83 -75','#935139')
        +P('M-79 -65 Q-64 -97 -39 -81 Q-40 -103 -14 -101 Q-9 -115 9 -109 Q-5 -105 -2 -91 Q-25 -95 -26 -73 Q-49 -67 -52 -55 Q-58 -78 -79 -65 M16 -70 Q36 -108 59 -85 Q29 -90 16 -70','#4A3030')
        +S('M-80 -88 Q-77 -100 -62 -101 M-53 -111 Q-46 -117 -36 -115',l,3))
      ];
    }

    function cabeza() {
      const [atras,frente] = cabello();
      const cara = Tere ? 'M-72 -19 Q-70 -69 4 -68 Q71 -69 72 -14 C71 6 87 23 68 42 Q50 62 21 64 Q1 75 -22 65 C-67 60 -88 35 -73 6Z' :
        V ? 'M-80 -13 C-82 -64 -50 -79 0 -79 Q85 -82 80 -6 C82 10 93 24 78 48 C64 71 31 85 0 84 Q-61 82 -82 42 Q-89 23 -80 -13' :
        'M-73 -30 Q-76 -85 -5 -86 Q71 -84 74 -31 L69 31 Q66 60 40 76 Q22 93 -3 92 Q-25 91 -39 77 C-64 61 -69 42 -70 24Z';
      const barba = A ?
        P('M-71 0 L-59 15 Q-52 40 -29 37 Q-9 31 0 37 Q12 30 30 37 Q52 43 60 13 L72 -1 Q74 54 58 68 Q36 96 4 95 Q-27 99 -55 72 Q-75 59 -71 0',pelo)
        + P('M-38 45 Q-19 35 0 40 Q24 36 38 46 Q34 75 10 76 L-2 74 Q-30 81 -38 45',piel,ref('menton'))
        +S('M-61 38 l4 9 M-58 52 l6 9 M-32 77 l8 6 M42 70 l7 -6','#583434',3)
        : Nico ? P('M-70 7 Q-58 41 -42 44 Q-38 71 -12 72 L0 68 Q29 79 43 43 Q60 36 70 5 Q68 60 38 78 Q0 109 -39 77 Q-72 56 -70 7','#60342D','opacity=".46"')
        +par(S('M48 47 l-2 5 M54 40 l-1 5 M38 63 l-3 4 M14 77 l-1 3 M20 75 l-1 3','#77392C',1.8)) : '';
      const mejillas = par(E(V?55:50,V?31:25,V?22:19,V?12:10,V?'#ED6C50':'#DA5F49',`opacity="${V||Tere ? .59 : .29}"`)
        +(V? E(46,29,2,2,s)+E(55,35,2.2,2.2,s)+E(62,27,1.8,1.8,s)+E(37,34,1.5,1.5,s):'')
        +(Tere?S('M53 9 q6 0 9 -3 M54 13 l7 1 M33 34 q6 2 7 8 M28 54 q-9 5 -17 4','#B66042',1.8):''));
      const nariz = V ? P('M-9 23 Q-7 16 2 18 Q12 20 9 25 Q4 30 -6 27Z',s)+E(-2,21,7,3,l) :
        Tere? P('M-5 11 Q-7 18 -13 24 C-15 34 12 36 13 25 Q14 21 6 17 L4 11Z',s)+P('M-6 12 Q-6 18 -12 22 C-12 31 12 32 11 22 L5 11Z',piel)+E(-4,22,6,3,l) :
        P('M1 -6 C1 8 -19 19 -15 25 Q-12 32 -3 31 C4 38 24 29 15 21 Q10 17 7 2Z',s)
        +P('M-1 -8 Q1 6 -12 18 C-22 27 5 30 12 23 Q16 21 9 16 L5 -4Z',piel)
        +P('M-12 22 Q-10 16 -5 16 Q4 15 6 20 Q-2 23 -12 22',l)+S('M8 28 Q11 25 14 27','#682E25',2.4);
      const gafas = Tere ? G('gafas',S('M-74 -2 L-54 7 M74 -2 L54 7 M-11 12 Q0 3 11 12',oroS,5)
        +par(E(32,12,22,22,'none',`stroke="${oroS}" stroke-width="4"`)
        +E(32,11,22,22,'none',`stroke="${L}" stroke-width="3"`)
        +S('M16 17 Q18 25 27 28',B,2.3))) : '';
      const ojos = ambos((i,u)=>{
        const nombre=pref+'ojo'+u, r=V?14.5:Tere?9:10.8;
        return G('ojo'+u,clip(nombre,P('M0 0',B,ref('abertura'+u)))
          +dentro(nombre,Q(-30,-30,60,60,0,'#FFF9EE')
          +G('iris'+u,E(0,0,r,r+1,T)+E(0,1,r-1.7,r-.8,iris)+E(0,-1,.67*r,.77*r,T)
            +E(-r*.32,-r*.44,r*.29,r*.29,'white')+E(.42*r,.29*r,1.5,1.5,B))
          +S('M0 0','#803C35',7,ref('sombra'+u)+' opacity=".21"'))
          +S('M0 0',T,V?4:3.4,ref('superior'+u))
          +S('M0 0',s,1.9,ref('inferior'+u))
          +S('M0 0',s,1.8,ref('pliegue'+u))
          +(V?tr(`scale(${i} 1)`,P('M16 -6 Q24 -5 27 -10 Q27 0 19 1Z',T),):''));
      });
      const cejas = ambos((i,u)=>G('ceja'+u,tr(`scale(${i} 1)`,P(V||Tere ?
        'M-15 -3 C-6 -10 13 -8 19 3 Q5 -5 -11 1 Q-16 3 -15 -3' :
        'M-20 -4 C-8 -13 17 -10 24 3 Q7 -3 -13 3 C-19 5 -23 1 -20 -4',ceja))));
      const boca = G('boca',clip(pref+'boca',ruta('hueco'))
        +dentro(pref+'boca',Q(-48,-26,96,70,0,'#591727')
          +E(0,0,22,12,'#F47569',ref('lengua'))
          +P('M0 0',B,ref('dientes')))
        +S('M0 0','#71291F',3,ref('labio'))
        +S('M0 0',s,2,ref('barbilla')));
      const orejas = ambos((i,u)=>G('oreja'+u,tr(`scale(${i} 1)`,
        P('M-9 2 C-9 -24 22 -22 18 1 Q16 24 -4 19Z',i<0?l:piel)
        +P('M1 -1 Q10 -14 13 -1 Q6 -4 8 7 Q0 15 1 -1',s))));
      const aretes = Tere ? ambos((i,u)=>en(70*i,24,res('arete'+u,0,0,
        E(0,0,5,5,oro)+S('M0 3 V9',oroS,3)
        +E(0,14,6,9,'none',`stroke="${oro}" stroke-width="4"`)+S('M-6 14 Q-6 7 0 6',O,2.6)))) : '';
      return G('cabeza',G('peloAtras',atras)+G('orejas',orejas)
        +G('cara',clip(pref+'cara',P(cara,piel))+P(cara,piel)
        +dentro(pref+'cara',P('M38 -80 C91 -10 67 70 -41 78 L-48 86 L5 112 L102 75 L105 -86Z',s)
        +P('M-41 -68 Q-81 -24 -70 6 Q-85 40 -39 68 Q-75 53 -93 35 L-108 -54Z',l)
        +P('M-84 -15 Q-54 -40 -25 -33 Q19 -27 62 -39 L80 -15 L88 -82 L-83 -82Z',s,'opacity=".34"')
        +G('mejillas',mejillas)+barba))
        +boca+G('nariz',nariz)+ojos+gafas
        +(Tere ? G('peloFrente',frente)+cejas : cejas+G('peloFrente',frente))+G('accesorios',aretes));
    }

    function animarCara(p,b) {
      const giro=p.giro, x=giro*19, y=p.cabeceo*7;
      function mover(n,dx,dy,extra='') { poner(g[n],`translate(${dx} ${dy}) ${extra}`); }
      mover('peloAtras',-3*giro,-y*.23);
      mover('peloFrente',5*giro,y*.49);
      mover('accesorios',-giro*6,0);
      const alegria=N.limitar((p.sonrisa-.4)/.6);
      const mejillas=p.mejillas+(1-p.mejillas)*alegria;
      mover('mejillas',x*.54,y-5*mejillas);
      mover('nariz',x*1.23,y);
      if (A) mover('menton',x*.84,y);
      if (Tere) mover('gafas',x*.85,y);
      for (const i of [-1,1]) {
        const u=i<0?'I':'D', lejano=Math.max(0,i*giro);
        mover('oreja'+u,(V?79:69)*i-giro*6,6-y*.3);
        const ox=x*.89+d.ojo*i, oy=y+lejano*1.5;
        const es=`scale(${1-lejano*.23} 1)`;
        mover('ojo'+u,ox,oy,es);
        const altura=d.alto+(V?8:Tere?11:13)+p.cejaY*(V?3:Tere?6:5);
        const angulo=p.cejaRot*(p.cejaRot>0 ? 27*.6 : 20);
        mover('ceja'+u,ox,oy-altura+i*.8,`rotate(${-i*angulo}) ${es}`);
        mover('iris'+u,p.miraX*d.ancho*.42+giro*1.7,p.miraY*d.alto*.37,`scale(${1-.19*Math.max(0,p.cejaY)**3})`);
        const w=d.ancho, a=d.alto*(1+.18*p.cejaY), cierre=p.parpado, h=1-cierre;
        const arriba= -a*1.36*(Nico ? .9 : 1)*h+4*cierre;
        const abajo= (a*1.18-8*mejillas)*h+4*cierre;
        const sup=`M${-w} 0 C${-w*.85} ${arriba} ${w*.75} ${arriba} ${w} 0`;
        const inf=`C${w*.75} ${abajo} ${-w*.85} ${abajo} ${-w} 0`;
        curva(g['abertura'+u],sup+' '+inf+'Z');
        curva(g['superior'+u],sup);
        curva(g['sombra'+u],sup);
        curva(g['inferior'+u],`M${w} 0 ${inf}`);
        curva(g['pliegue'+u],`M${-w*.69} ${arriba*.5-5} Q0 ${arriba-8} ${w*.55} ${arriba*.57-6}`);
      }
      mover('boca',x*(A ? .84 : 1),y+d.boca,`scale(${1-Math.abs(giro)*.12} 1)`);
      const w=d.bw*b.ancho, h=d.bh*b.alto, r=b.redondez;
      // Elevar ambas comisuras sin cambiar la abertura central del fonema.
      const sonrisa=Math.max(0,p.sonrisa);
      const alza=(sonrisa*(18-6*sonrisa)+alegria*h*r*.35)*(1-.6*r**4);
      const borde=h*r*r*.22-alza-Math.min(0,p.sonrisa)*(1-r*.85)*8;
      const punta=w*(.58+r*.48-.2*alegria*(1-r));
      const sup=`M${-w} ${borde} C${-punta} ${-h*.35-borde*.33} ${punta} ${-h*.35-borde*.33} ${w} ${borde}`;
      const inf=`C${punta} ${h-borde*.33} ${-punta} ${h-borde*.33} ${-w} ${borde}Z`;
      curva(g.hueco,sup+' '+inf);
      curva(g.labio,sup);
      curva(g.barbilla,`M-6 ${h*.75+5} q6 2 12 0`);
      const base=h*(b.dientes-.24), mitad=w*.8;
      const falta = V ? `L7 ${base} V${base-6} H0 V${base}` : '';
      curva(g.dientes,`M-40 -25 H40 V${base-7} Q${mitad} ${base} 10 ${base} ${falta} Q${-mitad} ${base} -40 ${base-7}Z`);
      g.dientes.setAttribute('opacity',b.dientes>0?Math.min(1,b.dientes*8):0);
      mover('lengua',1,12+h*(.75-b.lengua));
    }

    function piernas() {
      if (A) return '';
      if (Nico) return par(
        P('M-1 -316 L75 -316 Q85 -261 76 -211 L87 -41 L82 -24 L28 -25 Q20 -79 23 -126 L14 -151 L22 -149 L-1 -255Z','#46414A')
        +P('M-1 -296 L38 -275 L17 -277 L37 -166 L29 -168 L48 -145 L39 -137 L45 -50 L76 -47 L33 -39 L28 -25 L20 -130 L14 -151 L22 -149 L-1 -250Z','#302D37')
        +S('M70 -248 Q66 -177 76 -62 M32 -34 L78 -35','#655961',3)
        +S('M72 -277 Q68 -255 51 -249','#2F2A36',3))
        +S('M-77 -265 L-73 -176 L-80 -54',hilo,4);
      if (V) return ambos((i,u)=>
        G('muslo'+u,S('M0 0 V45',piel,39)+S('M-8 0 V36',s,14))
        +G('media'+u,P('M-18 1 C-18 -22 18 -23 18 1 L16 55 H-15Z',piel)
          +P('M-16 2 Q-9 13 2 8 Q-3 20 8 24 L-16 20Z',s)
          +P('M-18 19 L18 19 L16 59 H-16Z',B)
          +Q(-20,18,40,11,4,BS)+Q(-20,14,40,11,4,B)+S('M-16 33 H16',R,3)));
      return par(P('M25 -123 L77 -115 L68 -21 L34 -18Z',piel)
        +P('M26 -110 L69 -101 L65 -62 L45 -66 L49 -21 L33 -21Z',s));
    }
    function zapatos() {
      if (A) return '';
      if (Tere) return par(
        P('M31 -27 Q37 -41 51 -28 Q63 -38 70 -26 C87 -28 99 -16 95 -6 Q90 3 35 -2 Q26 -9 31 -27',vinoS)
        +P('M43 -25 Q57 -41 76 -23 L60 -12Z',vino)
        +S('M30 -8 Q66 -2 93 -9',BS,8)
        +S('M32 -8 Q62 -3 93 -9',oroS,3,'stroke-dasharray="1 5"')
        +S('M36 -34 L68 -17 M68 -35 L45 -15',B,5));
      return par(tr(V?'translate(0 0) scale(.78 .84)':'',
        P('M27 -34 Q30 -44 40 -40 Q55 -34 65 -42 Q75 -49 82 -35 C88 -23 117 -28 115 -8 Q111 1 28 -4 Q21 -14 27 -34',V?oro:B)
        +P('M27 -37 Q44 -41 48 -17 L87 -17 Q111 -25 115 -8 Q81 -2 26 -8Z',V?'#D97822':BS)
        +P('M65 -41 Q79 -53 84 -34 L98 -24 L75 -17Z',V?L:'#FFFDF3')
        +S('M65 -32 l12 -3 M72 -26 l12 -3',V?B:'#BC9E91',4)
        +S('M29 -9 Q71 -4 111 -9',V?B:'#FFF9E9',10)
        +S('M28 -4 Q67 1 112 -4',V?oroS:'#B89579',3)));
    }

    function vestido() {
      const falda='M-71 -356 Q-49 -386 0 -379 Q73 -380 83 -338 L79 -258 C92 -204 134 -118 117 -82 C83 -58 -62 -55 -118 -79 C-130 -134 -109 -187 -87 -236Z';
      return clip(pref+'falda',P(falda,B))+P(falda,vino)
        +dentro(pref+'falda',
          P('M-120 -64 Q-111 -208 -58 -246 Q-84 -155 -76 -72 L-64 -116 Q-57 -81 -24 -58Z','#A63242')
          +P('M-84 -256 Q-35 -232 64 -277 Q102 -236 128 -83 L58 -63 Q83 -93 49 -201 Q53 -82 20 -64 Q45 -180 4 -231 Q-61 -214 -84 -256',vinoS)
          +repetir(10,j=>repetir(10,i=>E(-118+i*26+(j%2)*12,-307+j*25+Math.sin(i*.7)*5,2.65,2.9,B)))
          +S('M-123 -91 Q-36 -60 123 -93','#CD5060',3)+S('M-94 -237 Q-133 -103 -112 -74',L,9))
        +P('M-88 -343 Q-78 -378 -29 -382 Q-15 -352 0 -346 Q20 -355 32 -382 Q92 -380 93 -332 L90 -271 Q53 -254 0 -275 Q-61 -250 -94 -275Z',RS)
        +P('M-91 -333 Q-88 -370 -37 -382 Q-28 -348 6 -330 L-26 -286 Q-52 -266 -96 -288Z',R)
        +P('M31 -380 Q75 -376 89 -349 Q51 -341 12 -300 Q-16 -275 -57 -285 Q30 -346 31 -380',RL)
        +P('M90 -347 Q47 -334 13 -298 Q-23 -273 -65 -282 Q-32 -264 10 -278 Q47 -262 94 -285Z',R)
        +S('M-89 -317 Q-56 -300 -38 -309 M-88 -324 Q-62 -311 -44 -315 M16 -294 Q64 -280 85 -295 M26 -301 Q61 -291 84 -303','#FF7760',2.5,'stroke-dasharray="5 5"')
        +S('M-88 -330 Q-86 -366 -43 -374',L,5)
        +repetir(8,i=>tr(`translate(${-79+8*i} ${-352+i*3}) rotate(18)`,
          S('M0 0 l3 4 l3 -4 M1 9 l3 4 l3 -4','#F65441',2.4)))
        +res('flecos',0,-278,repetir(19,i=>{
          const x=i*9-81, y=-279+8*Math.sin((i+2)*.52);
          return S(`M${x} ${y} l${x*.05} 12`,B,4)+E(x+x*.05,y+13,3,3,BS);
        }))
        +P('M-25 -382 Q-17 -363 0 -356 Q23 -365 25 -382Z',piel)
        +par(P('M0 -356 Q23 -362 25 -382 L51 -372 Q49 -345 21 -331 Q7 -334 0 -356',B)
          +P('M2 -356 L19 -338 Q31 -339 47 -356 Q29 -321 13 -334Z',BS))
        +E(0,-347,9,9,oroS)+E(-1,-349,8,8,oro)+E(-3,-352,3,3,O);
    }
    function polo() {
      return P('M-89 -451 Q-70 -480 -27 -482 L27 -482 Q79 -474 91 -450 L75 -322 L81 -301 Q29 -287 -79 -299 L-73 -331Z',R)
        +P('M70 -462 L88 -435 L74 -323 L81 -302 L-73 -301 L-72 -318 Q-31 -301 12 -320 L-28 -328 Q25 -323 55 -341 L38 -370 L60 -359Z',RS)
        +P('M-77 -450 Q-53 -464 -34 -455 L-48 -423 Q-71 -386 -59 -332 L-76 -310Z',RL)
        +S('M-86 -444 Q-80 -463 -43 -473 M-75 -408 L-70 -348',L,5)
        +S('M-60 -347 Q-47 -340 -24 -344 M-21 -309 L51 -314',RS,3)
        +P('M-28 -484 L1 -434 L29 -484Z',piel)
        +Q(-7,-444,15,41,3,RS)+E(0,-419,3,3,B)+E(0,-433,3,3,B)
        +par(P('M25 -489 Q40 -487 52 -476 L43 -435 L26 -442 L0 -428 Q22 -459 25 -489',BS)
          +P('M24 -489 L48 -477 L39 -443 L27 -448 L0 -430 Q24 -470 24 -489',B))
        +P('M-78 -310 Q-12 -302 78 -309 L78 -288 Q8 -280 -79 -288Z','#482A26')
        +Q(-18,-306,36,24,5,'#D1A076')+Q(-12,-300,24,12,2,'#533129')
        +par(Q(44,-310,10,26,3,'#655962'))
        +tr('translate(-64 -290) rotate(16)',Q(-4,-8,8,69,2,'#BBB2A6')+P('M-3 58 L3 58 L5 71 L-5 71Z','#98929A')
          +Q(-10,-36,20,46,8,'#35303B')+Q(-5,-31,8,33,3,oro)+S('M-3 -27 V-9',O,2)+Q(-15,-4,30,15,4,C.madera))
        +res('cable',67,-299,repetir(3,j=>E(70+j*4,-262+j*2,26,32,'none','stroke="#29202A" stroke-width="5"'))
          +S('M54 -237 Q83 -213 97 -240 Q111 -270 93 -283 M54 -282 Q44 -266 48 -251','#71606A',3)
          +Q(61,-306,19,23,4,oroS)+Q(62,-305,16,13,3,oro));
    }
    function jardinera() {
      return P('M-59 -224 Q-42 -247 -16 -247 L20 -247 Q52 -244 63 -219 L50 -134 L-51 -134Z',B)
        +P('M47 -224 L56 -197 L44 -136 L-51 -136 L-50 -169 Q3 -146 23 -171Z',BS)
        +P('M-18 -248 Q-11 -217 7 -229 Q16 -234 18 -248Z',piel)
        +S('M-18 -244 Q-9 -223 0 -227 Q11 -226 18 -244',BS,5)
        +P('M-43 -202 Q0 -197 42 -202 L47 -165 Q63 -143 63 -94 Q38 -84 8 -91 L0 -114 L-7 -90 Q-45 -84 -64 -96 Q-64 -141 -47 -167Z',R)
        +P('M33 -197 L42 -199 L47 -165 Q62 -136 63 -96 L41 -92 Q58 -113 31 -137 L47 -135 Q29 -153 33 -197 M-3 -136 L17 -113 L27 -113 L16 -102 L22 -91 L9 -91Z',RS)
        +P('M-48 -170 Q-29 -146 0 -152 L-29 -140 L-45 -111 L-61 -111Z',RL)
        +par(P('M22 -196 L29 -244 L45 -238 L39 -191Z',R)
          +S('M31 -238 L26 -200',RL,3)
          +E(31,-197,6,6,oroS)+E(30,-199,5,5,L)
          +P('M5 -101 Q37 -96 64 -108 L67 -94 Q33 -84 7 -89Z',RL)
          +S('M9 -94 Q39 -90 61 -99',hilo,2,'stroke-dasharray="4 4"'))
        +P('M-24 -183 Q0 -179 24 -183 L20 -158 Q0 -142 -21 -158Z',RS)
        +P('M-24 -185 Q0 -181 24 -185 L19 -163 Q0 -148 -20 -163Z',RL)
        +S('M-20 -181 L-17 -166 Q0 -152 16 -165 L19 -181',hilo,2,'stroke-dasharray="3 4"')
        +S('M-54 -137 L-60 -112 M-42 -228 L-41 -212',L,4);
    }
    function sueter() {
      return P('M-158 -139 Q-145 -193 -35 -199 L42 -198 Q148 -177 160 -144 L174 18 L-169 18Z',C.musgo)
        +P('M82 -154 Q98 -62 44 0 L172 0 L146 -163Z',C.musgoSombra)
        +repetir(10,i=>en(-108+24*i,0,S('M0 -120 V0','#4D692D',3)+repetir(8,j=>S(`M-6 ${-116+j*15} l6 6 l6 -6`,'#789646',3))))
        +S('M-144 -147 Q-121 -174 -94 -172',L,6)
        +res('bufanda',-47,-144,tr('translate(-42 -136) rotate(12)',
          Q(-25,0,52,119,8,'#C3741D')+Q(-24,0,43,111,7,oro)
          +repetir(6,i=>S(`M${-21+i*8} 107 v21`,L,5))+S('M-21 84 H18 M-20 94 H18',O,4)))
        +P('M-77 -213 Q-99 -206 -87 -163 C-93 -128 52 -104 90 -153 Q108 -174 85 -212Z','#C1731B')
        +P('M-83 -199 Q-50 -170 92 -185 Q102 -158 63 -146 Q-6 -128 -86 -166Z',oro)
        +P('M-78 -216 Q-4 -190 79 -217 Q101 -209 85 -188 Q39 -162 -80 -187 Q-94 -200 -78 -216',L)
        +S('M-81 -202 Q-47 -178 2 -182 M-73 -163 Q-37 -150 3 -151',O,5);
    }

    function pandereta() {
      const madera='#9D4623', chapa='#AAA199';
      return en(51,-42,
        [R,B,'#FFCE29'].map((c,i)=>{
          const x=20+13*i,y=49-8*i;
          return res('cinta'+(i+1),x,y,tr(`translate(${x} ${y}) rotate(${15-i*18})`,
            P('M-7 0 C7 29 -13 35 -10 62 Q-8 77 -15 87 L-3 82 L3 91 C17 65 -4 63 6 42 Q16 25 7 0Z',c)
            +S('M-6 14 Q-4 23 -7 33 M-7 59 Q-8 50 -5 46',i===1?BS:hilo,2)
            +P('M-6 40 L7 34 L2 47 L-9 54Z',madera,'opacity=".26"')));
        }).join('')
        +E(3,5,62,62,madera)+E(0,0,62,62,'#ED913D')+E(0,0,53,53,oroS)
        +E(0,1,50,50,BS)+E(1,4,47,47,'#FFF0C9')
        +S('M-56 0 A56 56 0 0 1 4 -56',L,4)
        +S('M-42 0 Q-38 -36 -5 -42',B,4)
        +repetir(5,i=>tr(`rotate(${-17+i*72})`,
          Q(-17,-64,34,16,6,madera)+S('M0 -69 V-47',oroS,4)
          +[-1,1].map(j=>en(0,-57+j*5,E(0,1,14,4,'#67554C')+E(0,-1,14,4,chapa)
            +P('M-13 -1 Q-6 -7 1 -4 L5 -2Z',B)+E(0,-1,3,2,'#80614A'))).join('')
          +E(23,-51,2.5,2.5,L)))
      );
    }
    function libro() {
      return tr('translate(-10 -38) rotate(-12)',
        Q(-37,-52,78,106,7,RS)+Q(-34,-50,73,100,5,BS)
        +S('M-30 47 H36 M-30 43 H36',B,2)
        +Q(-40,-57,77,100,6,R)+Q(-40,-57,11,100,5,RS)
        +S('M-34 -51 V34 M-26 -53 H29',RL,2)
        +S('M-30 -42 H-39 M-30 30 H-39',L,3)
        +P('M12 44 V62 L19 56 L26 63 V44',oro));
    }
    function bunuelo() {
      return en(4,-34,E(0,0,33,32,'#B7511A')
        +P('M-31 8 Q-38 -14 -19 -26 C11 -44 40 -13 26 10 Q7 38 -21 20Z','#F49624')
        +P('M-32 2 Q-28 -35 8 -30 Q20 -28 21 -19 Q-3 -25 -6 -13 L-16 -12 Q-22 -11 -26 4Z',L)
        +S('M-27 -10 Q-19 -24 -5 -25',O,3)
        +E(18,6,3,2,oroS)+E(12,12,1.5,2,RS)+E(-12,-6,2,2,oroS)+E(9,-9,2.5,2,oro)
        +E(-3,9,3,2,L)+E(0,4,1.4,1.4,L));
    }
    function tableta() {
      return tr(`scale(${1/d.mano}) translate(-12 -207)`,
        Q(0,0,190,250,16,'#25212B')+Q(3,3,184,244,14,'#403641')
        +Q(11,15,168,217,6,'#ACCED1')+P('M16 15 H130 L11 180 V20Z','#D0E5DC')
        +E(95,8,3,3,T)+Q(76,238,38,4,2,'#807479'));
    }

    function mano(u) {
      const palma = E(0,0,16,16,piel)+P('M-15 -3 Q-26 15 -12 26 Q9 35 17 19 L16 -6Z',piel);
      const pulgar = P('M-14 1 C-22 2 -32 17 -25 21 Q-22 24 -15 17 L-6 15Z',piel)
        +S('M-24 16 Q-22 10 -17 9',l,3);
      const abierta = palma+pulgar+repetir(4,j=>tr(`translate(${j*8-11} 20) rotate(${15-j*11})`,
        Q(-4.7,-5,9.4,[28,32,29,23][j],5,piel)+S('M-4 4 V13',s,1.3)));
      const dedos = repetir(4,j=>en(j*8-11,j===3?-3:0,
        Q(-5,8,10,19,5,s)+Q(-5,8,10,16,5,piel)+S('M-2 21 h3',l,1.5)));
      const puno=palma+dedos+P('M-17 -2 Q-29 15 -16 19 C-9 21 -4 8 1 8 Q-4 2 -13 6Z',piel)
        +S('M-20 13 Q-15 21 -6 10',s,1.8);
      const senalar=E(0,0,16,16,piel)+Q(-9,-14,35,31,10,piel)
        +Q(9,-16,44,11,6,piel)+S('M20 -13 H45',l,3)
        +repetir(3,j=>Q(9,-5+j*8,20-j*2,10,6,s)+Q(8,-5+j*8,20-j*2,8,5,piel))
        +P('M-7 -13 Q6 -25 18 -17 L27 -8 Q23 1 15 -6 L9 -9 L1 -4Z',piel);
      const objeto = Tere && u==='I'?libro():V && u==='D'?pandereta():A && u==='D'?bunuelo():'';
      const apoyo = E(0,0,17,17,piel)+E(6,-5,17,16,s);
      const agarre = tr(`scale(${u==='I'?-1:1} 1)`,
        P('M-14 -2 Q-10 -21 8 -25 C17 -26 16 -16 10 -14 L5 -9 Q22 -12 23 0 Q24 15 8 18 Q-10 20 -14 -2',piel)
        +S('M-10 -8 Q-3 -20 7 -21',l,3)
        +repetir(4,i=>tr(`translate(${i*7-4} ${3-i*2}) rotate(-13)`,Q(-3,-5,8,16,4,s)+Q(-4,-7,8,16,4,piel)+S('M-1 -4 V-1',l,1.7))));
      return G('mano'+u,tr(`scale(${u==='I'?-1:1} 1)`,
        G('abierta'+u,abierta)+G('puno'+u,puno)+G('senalar'+u,senalar))
        +G('sostener'+u,apoyo+objeto+(Nico&&u==='D'?G('tableta',tableta()):'')+agarre));
    }

    function brazo(u) {
      const largo=d.largo/2, r=d.puno, manga=A?C.musgo:Tere?vino:V?B:R;
      const sombra=A?C.musgoSombra:Tere?vinoS:V?BS:RS;
      const alto=A?largo:Tere?largo*.78:largo*.59;
      const w = r*(A?1.28:1.46);
      const base=A?manga:piel, osc=A?sombra:s;
      const tramo = (fin,ancho) =>
        P(`M${-r} 0 Q${-r-3} ${largo*.4} ${-ancho} ${fin} A${ancho} ${ancho} 0 0 0 ${ancho} ${fin} Q${r+3} ${largo*.4} ${r} 0 A${r} ${r} 0 0 0 ${-r} 0Z`,base)
        +P(`M${r*.59} -4 Q${r*.76} ${largo*.7} ${ancho*.43} ${fin+2} L${ancho} ${fin} Q${r+3} ${largo*.4} ${r} 0Z`,osc)
        +S(`M${2-r} 2 Q${-r} ${largo*.3} ${2-ancho} ${fin-4}`,A?C.musgoLuz:l,3.3)
        +(A?repetir(4,i=>en(0,13+19*i,
          S('M-11 0 l6 6 l6 -6 M5 0 l6 6 l6 -6','#779646',3))):'');
      const ropa = P(`M${-w} 0 C${-w} ${-w*1.48} ${w} ${-w*1.48} ${w} 0 L${w*.94} ${alto} Q0 ${alto+10} ${-w} ${alto}Z`,manga)
        +P(`M${.45*w} ${-w*.84} Q${w*1.1} ${-w*.6} ${w} 0 L${w*.94} ${alto} L${w*.33} ${alto} L${w*.51} ${alto*.67} L0 ${alto*.34} L${w*.58} ${alto*.58}Z`,sombra)
        +S(`M${2-w} ${alto*.75} L${2-w} 0 Q${2-w} ${-w*.69} ${-w*.46} ${-w*.82}`,V?O:L,3.5)
        +S(`M${-w} ${alto-3} Q0 ${alto+5} ${w*.93} ${alto-3}`,Nico?B:sombra,Nico?9:4);
      return [G('brazo'+u,tramo(largo,r)+ropa),
        G('ante'+u,tramo(largo,A?25:r*.79)
          +(A?Q(-29,93,58,32,8,C.musgoSombra)+repetir(6,i=>S(`M${i*9-22} 99 v20`,C.musgo,4)):'')
          +E(0,largo,r*.86,r*.86,piel)),mano(u)];
    }
    const izq=brazo('I'), der=brazo('D');
    const cuerpo = Tere?vestido():Nico?polo():V?jardinera():sueter();
    const tronco = G('torso',izq[0]+der[0]
      +G('cuello',S('M0 0',piel,d.cuello*2,ref('baseCuello'))+S('M0 0',s,d.cuello*2,ref('sombraCuello')))
      +cuerpo+cabeza()+izq[1]+der[1]+izq[2]+der[2]);
    const raiz = document.createElementNS('http://www.w3.org/2000/svg','g');
    raiz.setAttribute('data-personaje',id);
    raiz.innerHTML = A ? clip(pref+'busto',Q(-600,-800,1200,800,0,B))+dentro(pref+'busto',G('piernas','')+tronco) :
      G('sombra',E(0,-4,Tere?116:V?86:134,V?10:14,'#763020','opacity=".34"'))
      +G('piernas',piernas())+zapatos()+tronco;
    contenedor.appendChild(raiz);
    const g = {raiz};
    for (const n of raiz.querySelectorAll('[data-p]')) g[n.dataset.p]=n;

    function cuello(x,y) {
      const fin = Tere?-371:Nico?-463:V?-243:-177;
      curva(g.baseCuello,`M${x} ${y} L0 ${fin}`);
      curva(g.sombraCuello,`M${x} ${y} L${x*.72} ${y*.72+fin*.28}`);
    }
    function gesto(u,nombre,objetoD) {
      if (Nico && u==='D') {
        const visible=objetoD==='tableta';
        g.tableta.setAttribute('display',visible?'inline':'none');
        if (visible) nombre='sostener';
      }
      for (const tipo of ['abierta','puno','senalar','sostener'])
        g[tipo+u].setAttribute('display',nombre===tipo?'inline':'none');
    }
    function resorte(nombre,a) {
      poner(g[nombre],`rotate(${a} ${pivotes[nombre].join(' ')})`);
    }
    return { datos:d, piezas:g, cara:animarCara, cuello, gesto, resorte };
  };
})();

