// Dibujos del juego. Todos viven en una caja de 200 x 200.
(() => {
  'use strict';
  const P=(d,c,m='')=>`<path d="${d}" fill="${c}" ${m}/>`;
  const S=(d,c,w=6,m='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${m}/>`;
  const E=(x,y,rx,ry,c,m='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${m}/>`;
  const C=(x,y,r,c,m='')=>E(x,y,r,r,c,m);
  const Q=(x,y,w,h,r,c,m='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${m}/>`;
  const T='#2B1712',B='#FFF6EA',BS='#E6D3BF',R='#DA291C',RS='#A81B14',RL='#F2604C',O='#F5B23A',OS='#C77B1E',OL='#FFE08A',V='#2E8B57',VS='#1D6140',VL='#5DB77D',M='#8A4F30',MS='#5E3220',ML='#B87646',PI='#F3B183',PS='#D98A5E';
  const ojos=(x1,x2,y,r=7)=>[x1,x2].map(x=>E(x,y,r,r*1.2,T)+C(x+r*.3,y-r*.5,r*.35,'#fff')).join('');
  const cachetes=(x1,x2,y,c='#F08A6C')=>E(x1,y,10,7,c,'opacity=".65"')+E(x2,y,10,7,c,'opacity=".65"');
  const ESTRELLA='M100 10 L127 68 L190 76 L143 119 L156 182 L100 150 L44 182 L57 119 L10 76 L73 68Z';
  const A={};
  const en=(n,x,y,t)=>`<svg x="${x}" y="${y}" width="${t}" height="${t}" viewBox="0 0 200 200">${A[n]}</svg>`;

  A.estrella=P(ESTRELLA,O,`stroke="${O}" stroke-width="10" stroke-linejoin="round"`)+P('M100 10 L127 68 L190 76 L143 119 L156 182 L100 150 L100 104Z',OS,'opacity=".45"')+ojos(84,116,94,7)+cachetes(70,130,108,'#EF7B45')+S('M86 110 Q100 124 114 110',T,5);
  A.santa=P('M34 194 Q34 138 100 132 Q166 138 166 194Z',R)+P('M122 134 Q166 144 166 194 H132Z',RS)+Q(36,172,129,14,0,T)+Q(86,167,30,24,5,O)+Q(94,174,14,10,2,T)
    +C(100,94,42,PI)+ojos(84,116,88)+cachetes(74,126,102)
    +P('M57 92 Q48 152 100 166 Q152 152 143 92 Q132 116 100 110 Q68 116 57 92Z',B)+P('M120 112 Q143 112 143 92 Q152 152 100 166 Q128 148 120 112Z',BS)
    +P('M100 106 Q82 98 70 112 Q84 124 100 114 Q116 124 130 112 Q118 98 100 106Z','#fff')+S('M92 126 Q100 133 108 126',RS,4)+E(100,101,9,7,PS)
    +P('M54 74 Q60 20 108 18 Q152 22 170 62 Q150 56 146 74Z',R)+P('M118 19 Q152 22 170 62 Q150 56 146 74 H128 Q140 44 118 19Z',RS)+Q(47,66,106,19,9,B)+C(170,66,13,B);
  A.reno=S('M70 62 Q50 46 48 18 M54 42 Q38 40 30 26 M130 62 Q150 46 152 18 M146 42 Q162 40 170 26',ML,9)
    +P('M52 194 Q54 142 100 140 Q146 142 148 194Z',M)+P('M118 142 Q146 148 148 194 H122Z',MS)
    +E(44,82,22,12,M,'transform="rotate(20 44 82)"')+E(156,82,22,12,MS,'transform="rotate(-20 156 82)"')+E(44,83,12,6,PS,'transform="rotate(20 44 83)"')
    +P('M58 88 Q58 48 100 48 Q142 48 142 88 Q148 152 100 154 Q52 152 58 88Z',M)+P('M122 53 Q142 62 142 88 Q148 152 100 154 Q136 130 122 53Z',MS,'opacity=".7"')
    +E(100,126,35,26,ML)+ojos(80,120,86,8)+E(100,114,17,14,R)+E(94,109,5,4,RL)+S('M86 138 Q100 149 114 138',T,4)+Q(58,152,84,17,8,R)+Q(112,160,20,32,6,RS);
  A.muneco=S('M52 122 L18 92 M30 103 L26 84 M30 103 L14 106 M148 122 L182 92 M170 103 L174 84 M170 103 L186 106',M,6)
    +C(100,144,50,'#F4FAFF')+P('M118 98 A50 50 0 0 1 100 194 Q142 166 118 98Z','#C9DDEC')+C(100,75,36,'#F4FAFF')+P('M112 41 A36 36 0 0 1 100 111 Q130 88 112 41Z','#C9DDEC')
    +C(100,140,5,T)+C(100,160,5,T)+C(100,178,5,T)+ojos(86,114,67,6)+S('M84 90 Q100 104 116 90',T,4)+P('M98 73 L136 83 L98 86 Q92 80 98 73Z','#F0862A')
    +P('M66 100 Q100 122 134 100 L138 115 Q100 136 62 115Z',R)+P('M116 116 L134 110 L142 152 L122 154Z',RS)+Q(74,6,52,38,5,'#43323A')+Q(74,30,52,10,0,R)+Q(60,40,80,9,4,'#43323A');
  A.duende=P('M46 194 Q48 144 100 142 Q152 144 154 194Z',V)+P('M122 144 Q154 150 154 194 H126Z',VS)+P('M62 148 L76 168 L88 150 L100 170 L112 150 L124 168 L138 148 Q100 134 62 148Z',R)+Q(48,182,105,9,0,T)+Q(90,178,20,16,3,O)
    +P('M62 100 Q34 78 22 84 Q30 116 64 118Z',PI)+P('M138 100 Q166 78 178 84 Q170 116 136 118Z',PS)+C(100,104,42,PI)+ojos(84,116,102,8)+cachetes(74,126,120)+E(100,114,6,5,PS)+S('M84 126 Q100 141 116 126',T,4)
    +P('M54 84 Q62 34 112 12 Q122 8 130 18 Q136 50 146 84Z',V)+P('M112 12 Q122 8 130 18 Q136 50 146 84 H124Z',VS)+P('M50 78 L62 94 L76 80 L88 94 L100 80 L112 94 L126 80 L138 94 L150 78 Q100 62 50 78Z',R)+C(122,14,11,O)+C(119,11,4,OL);
  A.pinguino=E(78,190,20,8,O)+E(122,190,20,8,O)+P('M46 120 Q18 140 24 168 Q42 162 52 146Z','#3C5079')+P('M154 120 Q182 140 176 168 Q158 162 148 146Z','#2D3D61')
    +P('M44 118 Q44 38 100 38 Q156 38 156 118 Q160 190 100 190 Q40 190 44 118Z','#4A618F')+P('M122 43 Q156 54 156 118 Q160 190 100 190 Q148 150 122 43Z','#374A73')
    +P('M60 128 Q58 68 82 68 Q96 68 100 80 Q104 68 118 68 Q142 68 140 128 Q142 182 100 182 Q58 182 60 128Z',B)+ojos(82,118,90,7)+cachetes(70,130,106)+P('M86 98 Q100 90 114 98 Q100 118 86 98Z',O)
    +P('M56 120 Q100 140 144 120 L146 134 Q100 154 54 134Z',V)+P('M62 136 L80 142 L74 170 L56 164Z',VS)+P('M60 56 Q66 22 104 16 Q138 22 142 56Z',R)+Q(54,48,92,14,7,B)+C(102,16,11,B);
  A.jengibre=P('M100 14 C136 14 144 48 130 68 C142 76 172 66 178 82 C184 100 160 106 140 106 C136 126 162 160 148 180 C130 196 112 168 100 152 C88 168 70 196 52 180 C38 160 64 126 60 106 C40 106 16 100 22 82 C28 66 58 76 70 68 C56 48 64 14 100 14Z','#C87A3C')+P('M112 16 C136 18 144 48 130 68 C142 76 172 66 178 82 C184 100 160 106 140 106 C136 126 162 160 148 180 C136 190 124 178 112 166 C138 160 120 120 124 100 C128 80 126 40 112 16Z','#A35A26')
    +ojos(86,114,42,6)+S('M84 56 Q100 70 116 56',B,4)+S('M34 80 Q38 88 34 96 M166 80 Q162 88 166 96 M58 170 Q66 164 76 174 M142 170 Q134 164 124 174',B,5)+C(100,90,6,R)+C(100,110,6,V)+C(100,130,6,O);
  function regalo(c,cs,l=O,ls=OS){return P('M100 52 Q60 6 44 30 Q36 52 100 56 Q164 52 156 30 Q140 6 100 52Z',l)+P('M100 52 Q140 6 156 30 Q164 52 100 56Z',ls)+C(100,50,10,l)+Q(34,88,132,100,8,c)+P('M128 88 H158 Q166 88 166 96 V180 Q166 188 158 188 H128Z',cs)+Q(24,58,152,36,8,c)+P('M130 58 H168 Q176 58 176 66 V86 Q176 94 168 94 H130Z',cs)+Q(34,94,132,6,0,'#000','opacity=".16"')+Q(88,58,24,130,0,l)+Q(102,58,10,130,0,ls);}
  A.regalo=regalo(R,RS); A.regaloVerde=regalo(V,VS,B,BS); A.regaloAzul=regalo('#3E74C4','#28518F'); A.regaloDorado=regalo(O,OS,R,RS);
  A.campana=C(100,176,15,OS)+P('M38 160 Q56 144 58 98 Q60 48 100 46 Q140 48 142 98 Q144 144 162 160 Q162 170 152 170 H48 Q38 170 38 160Z',O)+P('M116 49 Q140 58 142 98 Q144 144 162 160 Q162 170 152 170 H124 Q136 110 116 49Z',OS)+S('M74 96 Q76 72 90 64',OL,7)+P('M100 44 Q70 6 52 26 Q48 48 100 48 Q152 48 148 26 Q130 6 100 44Z',R)+C(100,42,10,RS);
  A.baston=S('M128 182 V74 Q126 28 88 28 Q54 30 54 66',B,28)+`<g stroke="${R}" stroke-width="12">`+['M114 160 L142 144','M114 126 L142 110','M114 92 L142 76','M108 60 L132 44','M82 44 L86 14','M62 56 L40 42'].map(d=>`<path d="${d}"/>`).join('')+'</g>'+P('M122 118 Q84 92 80 116 Q82 140 122 122 Q164 146 168 122 Q164 96 122 118Z',V)+C(124,120,9,VS);
  A.bota=P('M62 44 H132 V112 Q134 122 152 128 Q182 138 178 166 Q176 182 158 182 H84 Q62 182 62 160Z',R)+P('M112 44 H132 V112 Q134 122 152 128 Q182 138 178 166 Q176 182 158 182 H128 Q154 160 112 130Z',RS)+Q(52,22,92,36,16,B)+P('M120 22 H128 Q144 22 144 40 Q144 58 128 58 H114Z',BS)+P('M62 148 Q84 146 92 182 H84 Q62 182 62 160Z',V)+en('estrella',76,76,44);
  A.esfera=Q(86,20,28,26,5,OS)+S('M92 20 Q100 2 108 20',O,6)+C(100,112,70,R)+P('M128 48 A70 70 0 0 1 100 182 Q156 130 128 48Z',RS)+S('M34 102 L54 118 L77 102 L100 118 L123 102 L146 118 L166 102',OL,9)+E(68,74,14,9,'#fff','opacity=".5" transform="rotate(-40 68 74)"');
  A.farol=S('M76 34 Q100 2 124 34',ML,6)+P('M56 48 L144 48 L154 168 L46 168Z','#FFC85A')+P('M112 48 H144 L154 168 H120Z','#F0962F')+P('M56 48 H76 L70 168 H46Z','#FFE3A0')+Q(50,32,100,20,6,R)+Q(40,164,120,20,6,RS)+P('M100 86 Q122 116 110 136 Q100 146 90 136 Q78 116 100 86Z','#fff')+S('M85 52 L81 164 M115 52 L119 164',OS,4);
  A.vela=E(100,178,66,14,OS)+E(100,172,66,12,O)+Q(72,82,56,92,8,B)+Q(106,82,22,92,8,BS)+P('M72 92 V84 Q100 72 128 84 V118 Q120 126 116 110 Q110 98 102 106 V134 Q92 142 90 124 V104 Q80 96 72 106Z','#FFFDF7')+S('M100 82 V66',T,5)+P('M100 10 Q128 48 112 66 Q100 76 88 66 Q72 48 100 10Z','#F5932A')+P('M100 36 Q114 56 106 64 Q100 69 94 64 Q86 56 100 36Z',OL);
  A.bunuelo=C(100,104,70,'#E08A2B')+P('M128 40 A70 70 0 0 1 100 174 Q156 126 128 40Z','#B9611B')+E(72,72,22,14,'#F8BF62','transform="rotate(-35 72 72)"')+C(60,132,4,'#B9611B')+C(92,56,4,'#B9611B')+C(132,72,4,'#FFD98E')+ojos(82,118,104,8)+cachetes(66,134,120,'#D9552C')+S('M84 124 Q100 140 116 124',T,5);
  A.carbon=P('M36 150 L28 102 L62 58 L110 46 L158 72 L174 122 L148 164 L80 172Z','#4A4452')+P('M110 46 L158 72 L174 122 L148 164 L118 124Z','#322D39')+P('M62 58 L110 46 L96 84 L58 98Z','#6E6679')+ojos(84,122,118,6)+S('M76 106 L90 110 M130 106 L116 110',B,4)+S('M90 144 Q102 134 114 144',B,4);
  A.pino=Q(86,160,28,32,4,M)+P('M100 88 L172 166 Q100 186 28 166Z',VS)+P('M100 50 L156 122 Q100 140 44 122Z',V)+P('M100 12 L140 78 Q100 92 60 78Z',VL)+[[84,66,R],[116,72,O],[68,112,O],[104,118,R],[134,112,'#69B5E8'],[56,156,'#69B5E8'],[90,164,O],[124,162,R],[150,156,O]].map(a=>C(a[0],a[1],6,a[2])).join('')+`<svg x="80" y="-4" width="40" height="40" viewBox="0 0 200 200">${P(ESTRELLA,O)}</svg>`;
  A.pandereta=S('M150 130 Q166 156 150 190 M160 124 Q186 146 178 184',R,9)+C(96,96,82,M)+C(96,96,64,'#FFF0D2')+P('M122 38 A64 64 0 0 1 96 160 Q144 122 122 38Z','#E8D0A8')+[0,60,120,180,240,300].map(a=>`<g transform="rotate(${a} 96 96)">${Q(80,14,32,18,6,MS)+E(96,20,14,4,'#E6E8EC')+E(96,27,14,4,'#AEB4BF')}</g>`).join('')+en('estrella',64,64,64);
  A.maracas=`<g transform="rotate(-24 70 110)">${Q(62,104,16,82,8,ML)+E(70,66,36,44,R)+P('M84 26 Q106 34 106 66 Q106 108 70 110 Q98 78 84 26Z',RS)+S('M38 60 L48 72 L60 60 L72 72 L84 60 L96 72 L102 62',OL,6)}</g><g transform="rotate(24 136 116)">${Q(128,112,16,78,8,ML)+E(136,76,34,42,V)+P('M150 38 Q170 46 170 76 Q170 116 136 118 Q162 88 150 38Z',VS)+S('M106 70 L115 82 L126 70 L137 82 L148 70 L159 82 L166 72',OL,6)}</g>`;
  A.trineo=S('M14 176 H150 Q186 176 184 140',OS,9)+S('M52 148 V176 M126 148 V176',OS,8)+en('regaloVerde',56,42,72)+en('regaloAzul',100,56,56)+P('M16 72 Q44 70 54 108 H128 Q150 108 160 82 L180 86 Q180 150 134 152 H54 Q24 150 16 72Z',R)+P('M128 108 Q150 108 160 82 L180 86 Q180 150 134 152 H100 Q130 140 128 108Z',RS)+S('M30 96 Q40 134 60 134 H130',O,5);
  A.trineoAtras=S('M44 112 V188 M156 112 V188',OS,11)+P('M34 108 Q40 92 60 92 H140 Q160 92 166 108 L156 168 Q154 178 144 178 H56 Q46 178 44 168Z',R)+P('M128 92 H140 Q160 92 166 108 L156 168 Q154 178 144 178 H122Z',RS)+S('M56 108 H144 L138 162 H62Z',O,5)+P('M58 94 Q62 60 100 58 Q138 60 142 94Z',R)+P('M62 62 Q64 18 100 8 Q136 18 138 62Z',R)+P('M112 12 Q136 22 138 62 H118Z',RS)+Q(56,54,88,16,8,B)+C(100,10,12,B);
  A.saco=P('M52 58 Q10 120 30 172 Q36 190 100 190 Q164 190 170 172 Q190 120 148 58Z',M)+P('M128 58 H148 Q190 120 170 172 Q164 190 100 190 Q158 150 128 58Z',MS)+E(100,54,62,17,ML)+E(100,52,52,11,'#2E1810')+en('estrella',66,92,68);
  const nombres={santa:'Papá Noel',reno:'El reno',muneco:'El muñeco de nieve',duende:'El duende',pinguino:'El pingüino',jengibre:'La galleta',regalo:'El regalo',campana:'La campana',estrella:'La estrella',baston:'El bastón de dulce',bota:'La bota',esfera:'La bola de Navidad',farol:'El farol',vela:'La vela',bunuelo:'El buñuelo',pino:'El árbol',pandereta:'La pandereta',maracas:'Las maracas',trineo:'El trineo',saco:'El saco de regalos'};
  const svg=(n,cls='')=>`<svg class="dib ${cls}" viewBox="0 0 200 200" aria-hidden="true">${A[n]}</svg>`;

  // Árbol personal: cada juego prende 4 bombillos y cuelga su adorno.
  const GRUPOS=[['regalos','regalo','#FF6A55'],['memoria','jengibre','#FFB05C'],['trivia','campana','#FFE066'],['trineo','trineo','#7CC8FF'],['duendes','duende','#8CE6A0'],['sombras','pinguino','#E3A6FF']];
  // Cada piso del árbol: punta, base, ancho y número de picos.
  const PISOS=[[330,592,246,9,'#1B6A45','#135034'],[225,458,198,7,'#23794F','#195C3B'],[130,334,148,5,'#2C8A5B','#1F6B46'],[56,216,98,3,'#37A06B','#277E53']];
  const picos=([,y,w,n],desde,hasta)=>{const p=[];for(let k=desde;k<hasta;k++){const x=k2=>300+w-2*w*k2/n;const curva=k2=>y+14*Math.sin(Math.PI*k2/n);p.push(`Q${x(k+.5).toFixed(1)} ${(curva(k+.5)+26).toFixed(1)} ${x(k+1).toFixed(1)} ${curva(k+1).toFixed(1)}`);}return p.join(' ');};
  const piso=f=>{const [a,y,w,n,c,s]=f,m=Math.floor(n/2);const orilla=picos(f,0,n);
    return P(`M300 ${a} Q${300+w*.42} ${a+(y-a)*.66} ${300+w} ${y} ${orilla} Q${300-w*.42} ${a+(y-a)*.66} 300 ${a}Z`,c)+P(`M300 ${a} Q${300+w*.42} ${a+(y-a)*.66} ${300+w} ${y} ${picos(f,0,m)} Q${300+w*.3} ${a+(y-a)*.7} 300 ${a}Z`,s)
      +S(`M${300+w} ${y} ${orilla}`,'#EAF6FF',7,'opacity=".9"');};
  const filas=[[230,176,300,216,370,176,4],[182,290,300,338,418,290,5],[136,412,300,462,464,412,7],[88,546,300,600,512,546,8]];
  const puntos=filas.flatMap(([x,y,cx,cy,X,Y,n])=>Array.from({length:n},(_,i)=>{const u=(i+.5)/n,w=1-u;return[w*w*x+2*w*u*cx+u*u*X,w*w*y+2*w*u*cy+u*u*Y];}));
  const colg=[[300,256],[238,376],[362,376],[186,500],[300,512],[414,500]];
  // Con toca=true los adornos son los botones de los juegos.
  function arbol(toca=false){
    const luces=puntos.map(([x,y],i)=>{const g=GRUPOS[(i*5+Math.floor(i/6))%6];x=+x.toFixed(1);y=+y.toFixed(1);return `<g class="luz" data-g="${g[0]}" style="--i:${i%5}">${C(x,y,29,g[2],'class="halo"')+C(x,y,11.5,g[2],'class="foco"')+C(x-3,y-4,3.5,'#fff','class="brillo"')}</g>`;}).join('');
    const ad=GRUPOS.map((g,i)=>{const [x,y]=colg[i];return `<g class="adorno" data-g="${g[0]}" style="--i:${i}" ${toca?'role="button" tabindex="0"':''}>${C(x,y,36,'#0F4530','class="hueco"')}<g class="cosa">${C(x,y+4,46,'#0B3122','opacity=".35"')+C(x,y,46,'#C77B1E','class="aro"')+C(x,y,40,B)+Q(x-9,y-56,18,14,3,OS)+en(g[1],x-32,y-32,64)}</g><g class="notas"></g>${toca?C(x,y,58,'transparent'):''}</g>`;}).join('');
    return `<svg class="arbol ${toca?'toca':''}" viewBox="40 -22 520 748" ${toca?'':'aria-hidden="true"'}><g class="ramas">${E(300,706,210,14,'#0B1A3A','opacity=".22"')+Q(270,590,60,70,4,M)+Q(304,590,26,70,0,MS)+PISOS.map(piso).join('')
      +filas.map(f=>S(`M${f[0]} ${f[1]} Q${f[2]} ${f[3]} ${f[4]} ${f[5]}`,'#E9B949',6)).join('')+P('M224 642 H376 L358 708 H242Z',R)+P('M318 642 H376 L358 708 H310Z',RS)+Q(214,630,172,24,8,O)+Q(310,630,76,24,8,OS)}</g>
      ${en('regaloVerde',110,616,92)+en('regaloAzul',396,608,100)+en('regalo',182,650,60)}${luces}${ad}<g class="punta">${C(300,46,96,OL,'class="aura"')}<svg x="238" y="-18" width="124" height="124" viewBox="0 0 200 200">${A.estrella}</svg></g></svg>`;
  }
  const chispa=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 -10L3 -3.200 10 -3 4.500 1.500 6.500 8.500 0 4.500-6.500 8.500-4.500 1.500-10 -3-3 -3.200Z"/>`;
  function pintarArbol(raiz,juegos){
    const a=raiz.querySelector('.arbol'),toca=a.classList.contains('toca');
    a.querySelectorAll('[data-g]').forEach(n=>n.classList.toggle('si',!!juegos[n.dataset.g]));
    if(toca)a.querySelectorAll('.adorno').forEach((n,i)=>{const e=juegos[n.dataset.g]||0,[x,y]=colg[i];n.lastElementChild.previousElementSibling.innerHTML=e?Q(x-38,y+32,76,24,12,'#2B1712')+`<g>${[1,2,3].map(k=>`<g fill="${k<=e?'#FFC93C':'#75625A'}">${chispa(x-22+(k-1)*22,y+44,.95)}</g>`).join('')}</g>`:'';});
    const n=GRUPOS.filter(g=>juegos[g[0]]).length;a.style.setProperty('--avance',n/6);a.classList.toggle('completo',n===6);return n;
  }
  // Guirnalda de pino con bombillos y moños para la parte de arriba.
  function guirnalda(){
    let h='';const L=150,col=['#FF6A55','#FFE066','#7CC8FF','#8CE6A0','#FFB05C'];
    for(let k=0;k<12;k++){const x0=k*L;h+=S(`M${x0} 8 Q${x0+L/2} 74 ${x0+L} 8`,'#17593A',19);
      for(let i=0;i<=16;i++){const u=i/16,x=x0+L*u,y=8+2*u*(1-u)*66,t=(1-2*u)*.8;h+=S(`M${x.toFixed(1)} ${y.toFixed(1)} l${(-12-t*4).toFixed(1)} ${(13+(i%3)*3)} M${x.toFixed(1)} ${y.toFixed(1)} l${(12-t*4).toFixed(1)} ${12+(i%2)*4} M${x.toFixed(1)} ${y.toFixed(1)} l-9 -11 M${x.toFixed(1)} ${y.toFixed(1)} l10 -10`,i%2?'#2C8A5B':'#1F6F48',4);}
      [.2,.5,.8].forEach((u,i)=>{const x=x0+L*u,y=20+2*u*(1-u)*66,c=col[(k*3+i)%5];h+=C(x,y,17,c,`class="titila" opacity=".3" style="--i:${k*3+i}"`)+C(x,y,8,c)+C(x-2,y-3,2.4,'#fff');});}
    for(let k=1;k<12;k++){const x=k*L;h+=`<g transform="translate(${x} 10)">${P('M-4 4 L-16 34 L-6 30 L0 38 L2 6Z',RS)+P('M4 4 L16 34 L6 30 L0 38 L-2 6Z',R)+P('M0 2 Q-24 -16 -28 2 Q-26 18 0 6Z',R)+P('M0 2 Q24 -16 28 2 Q26 18 0 6Z',RS)+C(0,4,7,RL)}</g>`;}
    return `<svg class="guirnalda" viewBox="0 0 1800 62" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${h}</svg>`;
  }
  // Papá Noel cruzando el cielo.
  function vuelo(){
    const ren=(x,y)=>`<g transform="translate(${x} ${y})">${S('M-14 8 L-27 20 M-8 9 L-14 25 M12 8 L26 14 M8 9 L18 24',MS,5)+E(0,0,22,12,M)+P('M10 -4 L24 -27 L36 -22 L20 5Z',M)+E(36,-26,12,7,M)+S('M30 -32 L25 -48 M27 -40 L18 -44 M34 -32 L38 -47 M36 -40 L45 -44',ML,3.5)+C(48,-25,4,R)+C(37,-28,1.800,T)+P('M8 -11 L14 -13 L23 4 L18 7Z',R)}</g>`;
    return `<svg class="vuelo" viewBox="0 0 460 170" aria-hidden="true">${S('M120 108 Q200 96 246 92 M120 112 Q260 104 400 62','#F5D9A0',2.500)+en('santa',22,18,84)+en('trineo',0,44,124)+ren(206,98)+ren(296,78)+ren(386,58)}</svg>`;
  }
  // Noche con luna, pueblo nevado y pinos, para los fondos.
  function noche(){
    const casa=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${Q(14,-62,10,24,0,'#7A3B32')+E(19,-63,9,4,'#F4FAFF')+Q(-26,-30,52,38,2,'#A8543F')+Q(6,-30,20,38,0,'#853E31')+P('M-36 -26 L0 -58 L36 -26Z','#F4FAFF')+P('M0 -58 L36 -26 L14 -26Z','#C6DDF0')+C(-12,-12,20,'#FFC766','opacity=".22"')+Q(-19,-18,13,14,2,'#FFD27A')+Q(6,-18,13,14,2,'#FFC157')+Q(-5,-10,9,18,2,'#5E3220')}</g>`;
    const pin=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${Q(-5,-8,10,12,0,'#4A2A22')+P('M0 -64 L36 -4 H-36Z','#174F3D')+P('M0 -88 L29 -34 H-29Z','#1D6049')+P('M0 -108 L21 -66 H-21Z','#247257')+P('M0 -108 L21 -66 L9 -73 L0 -66 L-9 -73 L-21 -66Z M-29 -34 L-15 -60 L-9 -46 L0 -40 L9 -46 L15 -60 L29 -34 L16 -40 L0 -33 L-16 -40Z','#F4FAFF')}</g>`;
    const est=[[80,90],[210,150],[330,80],[470,190],[610,110],[760,160],[900,90],[1040,190],[1180,230],[1480,290],[1550,190],[150,270],[700,260],[1060,300],[420,310],[560,350],[860,330]].map(([x,y],i)=>C(x,y,i%3?2.5:4.5,'#FFF6DA',`class="titila" style="--i:${i}"`)).join('');
    return `<svg class="noche" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${Q(0,0,1600,900,0,'#122048')+P('M0 330 Q800 190 1600 330 V900 H0Z','#1A2D62')+P('M0 500 Q800 360 1600 500 V900 H0Z','#26407C')}${est}${C(930,250,104,'#FFE9B0','opacity=".1"')+C(930,250,78,'#FFE9B0','opacity=".16"')+C(930,250,56,'#FFF1C9')+C(912,236,10,'#F0D79A')+C(946,266,14,'#F0D79A')+C(944,226,6,'#F0D79A')}
      ${P('M0 640 Q220 500 470 610 Q700 470 930 600 Q1180 480 1380 610 Q1500 560 1600 600 V900 H0Z','#3A5A97')+P('M0 700 Q300 590 640 680 Q980 570 1300 680 Q1460 640 1600 660 V900 H0Z','#A9C8E8')}
      ${[[60,680,.8],[300,652,.75],[560,672,.85],[690,680,.7],[1010,640,.8],[1120,652,.95],[1400,676,.85],[1545,664,.9]].map(a=>pin(...a)).join('')}${[[150,672,1],[230,660,.9],[440,664,1],[625,684,.85],[790,664,1],[880,650,.9],[1210,664,1],[1320,680,.9],[1480,668,1]].map(a=>casa(...a)).join('')}
      ${P('M0 760 Q380 650 820 738 Q1240 660 1600 750 V900 H0Z','#DCEBF7')+[[30,790,1.5],[1580,790,1.6],[250,770,1.1],[1340,770,1.15]].map(a=>pin(...a)).join('')+P('M0 830 Q480 750 1000 826 Q1300 860 1600 806 V900 H0Z','#F4FAFF')}</svg>`;
  }
  window.ARTE={A,svg,en,nombres,arbol,pintarArbol,noche,guirnalda,vuelo,GRUPOS};
})();
