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
  // Azar fijo: los dibujos salen iguales siempre.
  const dado=n=>()=>{n=(n*16807)%2147483647;return n/2147483647;};
  const lin=(id,x,y,...c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x}" y2="${y}">${c.map((k,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const rad=(id,c,x=.5,y=.5)=>`<radialGradient id="${id}" cx="${x}" cy="${y}" r=".75">${c.map(([o,k,a=1])=>`<stop offset="${o}" stop-color="${k}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
  const brillo=(id,c)=>`<radialGradient id="${id}"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".22" stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const bola=(id,a,b,c)=>rad(id,[[0,a],[.45,b],[1,c]],.35,.3);
  const pinoNieve=P('M-6 -8h12v14h-12z','#4A2A22')+P('M0 -66 Q18 -26 42 -4 Q20 6 0 -1 Q-20 6 -42 -4 Q-18 -26 0 -66Z','url(#gPino)')+P('M0 -92 Q14 -56 34 -34 Q16 -25 0 -32 Q-16 -25 -34 -34 Q-14 -56 0 -92Z','url(#gPino)')+P('M0 -116 Q10 -88 25 -66 Q12 -58 0 -64 Q-12 -58 -25 -66 Q-10 -88 0 -116Z','url(#gPino)')
    +P('M0 -116 Q10 -88 25 -66 Q16 -72 11 -76 Q6 -68 0 -78 Q-6 -68 -11 -76 Q-16 -72 -25 -66 Q-10 -88 0 -116Z M-34 -34 Q-24 -44 -17 -56 Q-12 -44 -6 -48 Q0 -38 7 -48 Q12 -44 17 -56 Q24 -44 34 -34 Q24 -38 16 -36 Q8 -42 0 -36 Q-8 -42 -16 -36 Q-24 -38 -34 -34Z M-42 -4 Q-30 -14 -23 -25 Q-16 -12 -9 -16 Q0 -8 9 -16 Q16 -12 23 -25 Q30 -14 42 -4 Q30 -8 21 -4 Q10 -10 0 -5 Q-10 -10 -21 -4 Q-30 -8 -42 -4Z','#F6FBFF');
  const DEFS=`<svg style="position:absolute;width:0;height:0" aria-hidden="true"><defs>
    ${lin('gCielo',0,1,'#070D2E','#101E5A','#2B3F96','#6C6FC0','#E9A9B8')}${lin('gMont',0,1,'#8FA3DC','#4D63AE')}${lin('gMont2',0,1,'#5873BE','#33498F')}${lin('gNieve1',0,1,'#C9DDF6','#8FB2DF')}${lin('gNieve2',0,1,'#E9F4FF','#B4D0EF')}${lin('gNieve3',0,1,'#FFFFFF','#D6E8FA')}
    ${rad('gLuna',[[0,'#FFFDF0'],[.6,'#FFF0BF'],[1,'#F5CF86']],.4,.35)}<radialGradient id="gHalo"><stop offset="0" stop-color="#FFF1C2" stop-opacity=".75"/><stop offset=".35" stop-color="#FFE1A0" stop-opacity=".26"/><stop offset="1" stop-color="#FFE1A0" stop-opacity="0"/></radialGradient>
    <radialGradient id="gVent"><stop offset="0" stop-color="#FFD98A" stop-opacity=".9"/><stop offset="1" stop-color="#FFB84D" stop-opacity="0"/></radialGradient>
    ${lin('gPino',1,.35,'#3E9A78','#1C6A55','#0E4540')}${lin('gRama0',1,.28,'#3CAA6C','#1E8050','#0C4B32')}${lin('gRama1',1,.28,'#48B878','#238A57','#0F5438')}${lin('gRama2',1,.28,'#58C888','#2B9761','#145F40')}${lin('gRama3',1,.28,'#74DB9F','#35A56D','#196B49')}
    ${lin('gOro',.8,1,'#FFF3B8','#FFC93C','#B96E12')}${lin('gMaceta',1,.1,'#F4513F','#D4241A','#8C130D')}${lin('gMar',0,1,'#A9573F','#7A3A2C')}
    ${rad('gPerla',[[0,'#FFFFFF'],[.65,'#FFF4E0'],[1,'#EBC998']],.38,.3)}${rad('gEst',[[0,'#FFFBD6'],[.45,'#FFD54F'],[1,'#F09A1A']],.4,.35)}<radialGradient id="gAura"><stop offset="0" stop-color="#FFF6C9" stop-opacity=".95"/><stop offset=".4" stop-color="#FFD75E" stop-opacity=".45"/><stop offset="1" stop-color="#FFC93C" stop-opacity="0"/></radialGradient>
    ${bola('bR','#FF9C8A','#E0301F','#8E120B')}${bola('bA','#B9E2FF','#3D8BE0','#1B4A91')}${bola('bO','#FFF2B0','#FFBE2E','#B26A0C')}${bola('bM','#F0C8FF','#A45BE0','#5A2494')}
    ${GRUPOS.map(g=>brillo('l_'+g[0],g[2])).join('')}<g id="pinoNieve">${pinoNieve}</g></defs></svg>`;
  document.body.insertAdjacentHTML('afterbegin',DEFS);

  // Cada piso del árbol: punta, base, ancho, número de picos y color.
  const PISOS=[[330,592,246,9,0],[225,458,198,7,1],[130,334,148,5,2],[56,216,98,3,3]];
  const picos=([,y,w,n])=>{const p=[];for(let k=0;k<n;k++){const x=q=>300+w-2*w*q/n,c=q=>y+14*Math.sin(Math.PI*q/n);p.push(`Q${x(k+.5).toFixed(1)} ${(c(k+.5)+28).toFixed(1)} ${x(k+1).toFixed(1)} ${c(k+1).toFixed(1)}`);}return p.join(' ');};
  const piso=f=>{const [a,y,w,,c]=f,orilla=picos(f),z=dado(77+c*31);let cl='',os='';
    for(let k=0;k<46;k++){const u=.2+.76*z(),v=z()*2-1,x=300+v*w*u**1.35*.9,yy=a+(y-a)*u,l=13+z()*12,d=`M${x.toFixed(1)} ${yy.toFixed(1)}l${(v*11).toFixed(1)} ${l.toFixed(1)}`;if(v<.15+z()*.3)cl+=d;else os+=d;}
    return P(`M300 ${a} Q${300+w*.42} ${a+(y-a)*.66} ${300+w} ${y} ${orilla} Q${300-w*.42} ${a+(y-a)*.66} 300 ${a}Z`,`url(#gRama${c})`)+S(cl,'#A6F0BF',3.2,'opacity=".42"')+S(os,'#06301F',3.2,'opacity=".4"')
      +(c<3?E(300,PISOS[c+1][1]+20,PISOS[c+1][2]*.86,20,'#04281A','opacity=".34"'):'')+`<g transform="translate(0 4)">${S(`M${300+w} ${y} ${orilla}`,'#9CC7E6',9)}</g>`+S(`M${300+w} ${y} ${orilla}`,'#FFFFFF',8);};
  const filas=[[230,176,300,216,370,176,4],[182,290,300,338,418,290,5],[136,412,300,462,464,412,7],[88,546,300,600,512,546,8]];
  const puntos=filas.flatMap(([x,y,cx,cy,X,Y,n])=>Array.from({length:n},(_,i)=>{const u=(i+.5)/n,w=1-u;return[w*w*x+2*w*u*cx+u*u*X,w*w*y+2*w*u*cy+u*u*Y];}));
  const colg=[[300,256],[238,376],[362,376],[186,500],[300,512],[414,500]];
  const bolitas=[[300,146,'bR'],[232,264,'bA'],[368,264,'bM'],[300,384,'bO'],[172,392,'bR'],[430,392,'bA'],[243,534,'bM'],[357,534,'bR'],[120,530,'bO'],[480,530,'bO']];
  const chispa4='M0 -16Q2 -2 16 0Q2 2 0 16Q-2 2 -16 0Q-2 -2 0 -16Z';
  // Con toca=true los adornos son los botones de los juegos.
  function arbol(toca=false){
    const luces=puntos.map(([x,y],i)=>{const g=GRUPOS[(i*5+Math.floor(i/6))%6];x=+x.toFixed(1);y=+y.toFixed(1);return `<g class="luz" data-g="${g[0]}" style="--i:${i%5};--k:${i}">${C(x,y,36,`url(#l_${g[0]})`,'class="halo"')+Q(x-4,y-17,8,8,2,'#9A6A1B')+E(x,y,10,12,g[2],'class="foco"')+E(x-3,y-4,3,4.5,'#fff','class="brillo"')}</g>`;}).join('');
    const ad=GRUPOS.map((g,i)=>{const [x,y]=colg[i];return `<g class="adorno" data-g="${g[0]}" style="--i:${i}" ${toca?'role="button" tabindex="0"':''}>${C(x,y,36,'#0B3E2B','class="hueco"')}<g class="cosa">${C(x,y,66,'url(#gAura)','class="luce"')+C(x+3,y+6,46,'#05261A','opacity=".4"')+Q(x-9,y-58,18,15,3,'url(#gOro)')+C(x,y,47,'url(#gOro)','class="aro"')+C(x,y,39,'url(#gPerla)')+en((window.ARTE.iconos||{})[g[0]]||g[1],x-31,y-30,62)+E(x-18,y-26,13,6,'#fff',`opacity=".75" transform="rotate(-38 ${x-18} ${y-26})"`)}</g><g class="notas"></g>${toca?C(x,y,58,'transparent'):''}</g>`;}).join('');
    const rayos=Array.from({length:12},(_,k)=>`<path transform="rotate(${k*30} 300 46)" d="M300 46L${k%2?288:282} ${k%2?-62:-92}H${k%2?312:318}Z" fill="#FFE58A"/>`).join('');
    const dest=[[204,150],[408,212],[150,330],[470,352],[96,470],[512,470],[260,92],[348,330]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path class="destello" style="--i:${i}" d="${chispa4}" fill="#FFF8D0"/></g>`).join('');
    return `<svg class="arbol ${toca?'toca':''}" viewBox="40 -22 520 748" ${toca?'':'aria-hidden="true"'}>${E(300,708,236,18,'#8DB4DC','opacity=".55"')+E(300,704,222,13,'#FFFFFF','opacity=".85"')}<g class="ramas">${Q(268,588,64,72,4,'url(#gMar)')+PISOS.map(piso).join('')
      +filas.map(f=>{const d=`M${f[0]} ${f[1]} Q${f[2]} ${f[3]} ${f[4]} ${f[5]}`;return S(d,'#8A5A12',4)+S(d,'#FFD35A',9,'stroke-dasharray=".1 13"');}).join('')+bolitas.map(([x,y,c])=>Q(x-4,y-17,8,7,2,'#B97A1A')+C(x,y,12,`url(#${c})`)+E(x-4,y-5,3.5,2.5,'#fff','opacity=".8"')).join('')
      +P('M222 642 H378 L360 708 H240Z','url(#gMaceta)')+S('M236 676 L256 690 L276 674 L300 690 L324 674 L344 690 L364 676','#FFD35A',5)+Q(212,628,176,25,9,'url(#gOro)')}</g>
      ${en('regaloVerde',104,610,98)+en('regaloAzul',398,602,106)+en('regalo',178,648,62)+en('regaloDorado',366,656,54)}${luces}${ad}<g class="punta"><g class="rayos">${rayos}</g>${C(300,46,120,'url(#gAura)','class="aura"')}<svg class="laestrella" x="234" y="-22" width="132" height="132" viewBox="0 0 200 200" style="overflow:visible">${P(ESTRELLA,'url(#gEst)','stroke="#FFE27A" stroke-width="12" stroke-linejoin="round"')+P('M100 10 L127 68 L190 76 L143 119 L156 182 L100 150 L100 104Z','#E08A12','opacity=".35"')+ojos(84,116,94,7)+cachetes(70,130,108,'#EF7B45')+S('M86 110 Q100 124 114 110',T,5)}</svg></g><g class="destellos">${dest}</g></svg>`;
  }
  const chispa=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 -10L3 -3.2 10 -3 4.5 1.5 6.5 8.5 0 4.5-6.5 8.5-4.5 1.5-10 -3-3 -3.2Z"/>`;
  function pintarArbol(raiz,juegos){
    const a=raiz.querySelector('.arbol'),toca=a.classList.contains('toca');
    a.querySelectorAll('[data-g]').forEach(n=>n.classList.toggle('si',!!juegos[n.dataset.g]));
    if(toca)a.querySelectorAll('.adorno').forEach((n,i)=>{const e=juegos[n.dataset.g]||0,[x,y]=colg[i];n.querySelector('.notas').innerHTML=e?Q(x-38,y+32,76,24,12,'#2B1712')+`<g>${[1,2,3].map(k=>`<g fill="${k<=e?'#FFC93C':'#75625A'}">${chispa(x-22+(k-1)*22,y+44,.95)}</g>`).join('')}</g>`:'';});
    const n=GRUPOS.filter(g=>juegos[g[0]]).length;a.style.setProperty('--avance',n/6);a.classList.toggle('completo',n===6);return n;
  }
  // Guirnalda de pino con bombillos, frutos y moños.
  function guirnalda(){
    let h='';const L=150,z=dado(9),col=GRUPOS.map(g=>g);
    for(let k=0;k<12;k++){const x0=k*L;h+=S(`M${x0} 6 Q${x0+L/2} 72 ${x0+L} 6`,'#0F4A33',22);const t=['','',''];
      for(let i=0;i<=34;i++){const u=i/34,x=x0+L*u,y=6+2*u*(1-u)*66;for(let m=0;m<4;m++){const a=z()*6.28,l=13+z()*10;t[m%3]+=`M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a)*l).toFixed(1)} ${(Math.sin(a)*l*.85+3).toFixed(1)}`;}}
      h+=S(t[0],'#13593D',4)+S(t[1],'#23835A',3.4)+S(t[2],'#56BD85',2.6)+S(`M${x0} 2 Q${x0+L/2} 62 ${x0+L} 2`,'#FFD35A',6,'stroke-dasharray=".1 11"');
      [.35,.65].forEach(u=>{const x=x0+L*u,y=10+2*u*(1-u)*66;h+=C(x-5,y,5,'url(#bR)')+C(x+5,y+2,5,'url(#bR)')+C(x,y-6,5,'url(#bR)');});
      [.2,.5,.8].forEach((u,i)=>{const x=x0+L*u,y=24+2*u*(1-u)*66,c=col[(k*3+i)%6];h+=C(x,y,26,`url(#l_${c[0]})`,`class="titila" style="--i:${k*3+i}"`)+Q(x-3.5,y-14,7,7,2,'#B97A1A')+E(x,y,8,10,c[2])+E(x-2.5,y-3,2.4,3.6,'#fff','opacity=".9"');});}
    for(let k=1;k<12;k++){h+=`<g transform="translate(${k*L} 10)">${P('M-4 4 L-18 38 L-7 33 L0 42 L2 6Z',RS)+P('M4 4 L18 38 L7 33 L0 42 L-2 6Z','url(#gMaceta)')+P('M0 2 Q-26 -20 -33 2 Q-30 22 0 7Z','url(#gMaceta)')+P('M0 2 Q26 -20 33 2 Q30 22 0 7Z',RS)+S('M-25 0 Q-15 -6 -6 2 M25 0 Q15 -6 6 2','#FFB3A3',2.5,'opacity=".7"')+C(0,4,8,'url(#gOro)')}</g>`;}
    return `<svg class="guirnalda" viewBox="0 0 1800 78" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${h}</svg>`;
  }
  // Papá Noel cruzando el cielo, con su estela de brillos.
  function vuelo(){
    const ren=(x,y,i)=>`<g transform="translate(${x} ${y})"><g class="trota" style="--i:${i}">${S('M-14 8 L-27 20 M-8 9 L-14 25 M12 8 L26 14 M8 9 L18 24',MS,5)+E(0,0,22,12,M)+P('M10 -4 L24 -27 L36 -22 L20 5Z',M)+E(36,-26,12,7,M)+S('M30 -32 L25 -48 M27 -40 L18 -44 M34 -32 L38 -47 M36 -40 L45 -44',ML,3.5)+(i===2?C(48,-25,15,'url(#l_regalos)'):'')+C(48,-25,4,R)+C(37,-28,1.8,T)+P('M8 -11 L14 -13 L23 4 L18 7Z',R)}</g></g>`;
    const z=dado(5),cola=Array.from({length:16},(_,i)=>`<g transform="translate(${(196-i*12.5).toFixed(0)} ${(150+i*2.2+(z()-.5)*34).toFixed(0)}) scale(${(.9-i*.045).toFixed(2)})"><path class="destello" style="--i:${i}" d="${chispa4}" fill="${i%2?'#FFE58A':'#fff'}"/></g>`).join('');
    return `<svg class="vuelo" viewBox="0 0 660 200" aria-hidden="true">${cola}${S('M320 128 Q400 116 446 112 M320 132 Q460 124 600 82','#F5D9A0',2.5)+en('santa',222,38,84)+en('trineo',200,64,124)+ren(406,118,0)+ren(496,98,1)+ren(586,78,2)}</svg>`;
  }
  // Tren navideño que cruza el pueblo.
  function tren(){
    const rueda=(x,y,q)=>`<g transform="translate(${x} ${y})"><g class="rueda">${C(0,0,q,'#2B2140')+C(0,0,q*.72,'url(#gOro)')+S(`M${-q*.6} 0H${q*.6} M0 ${-q*.6}V${q*.6}`,'#7A4310',3)}</g></g>`;
    const vag=(x,f,f2,cosas)=>cosas.map(([n,dx,t])=>en(n,x+dx,98-t,t)).join('')+Q(x,88,130,50,9,f)+Q(x,120,130,18,7,f2)+S(`M${x+8} 96 Q${x+35} 112 ${x+65} 97 Q${x+95} 112 ${x+122} 96`,'#FFE9A8',3)+[.16,.38,.62,.84].map((u,k)=>C(x+130*u,105,10,`url(#l_${GRUPOS[k][0]})`,`class="titila" style="--i:${k+x}"`)+C(x+130*u,105,4.5,GRUPOS[k][2])).join('')+rueda(x+30,142,14)+rueda(x+100,142,14)+Q(x+130,128,18,6,2,'#2B2140');
    return `<svg class="tren" viewBox="0 0 660 160" aria-hidden="true">${vag(6,'#2E8B57','#1D6140',[['regalo',6,58],['regaloDorado',64,64]])+vag(154,'#3E74C4','#28518F',[['muneco',8,74],['pinguino',66,70]])+vag(302,'#F0A828','#B9740F',[['duende',6,74],['reno',62,76]])}
      ${Q(520,66,104,56,24,'url(#gMaceta)')+Q(450,34,82,90,8,'url(#gMaceta)')+Q(440,24,102,14,7,'#FFF6EA')+Q(464,48,46,36,6,'#FFDD8A')+en('santa',462,40,50)+Q(582,30,24,42,3,'#2B2140')+Q(574,22,40,12,5,'url(#gOro)')+Q(548,52,20,18,8,'url(#gOro)')+Q(444,112,186,20,6,'#2B2140')+P('M626 112 L656 144 H618Z','url(#gOro)')+C(626,92,30,'url(#l_trivia)')+C(626,92,9,'#FFF3B0')}${rueda(480,138,20)+rueda(540,142,16)+rueda(592,142,16)}
      ${[0,1,2,3].map(k=>C(594,14,9,'#fff',`class="humo" style="--i:${k}"`)).join('')}</svg>`;
  }
  // Noche con aurora, luna, montañas, bosque y pueblo nevado.
  function noche(){
    const z=dado(21),casa=(x,y,k,f,f2)=>`<g transform="translate(${x} ${y}) scale(${k})">${C(-12,-11,40,'url(#gVent)','class="vela" style="--i:'+(x%7)+'"')+C(13,-11,34,'url(#gVent)')+[0,1,2].map(i=>C(19,-68,7,'#fff',`class="humo" style="--i:${i+x%3}"`)).join('')+Q(14,-62,10,26,0,'#7A3B32')+Q(11,-66,16,7,3,'#fff')+Q(-27,-31,54,39,3,f)+Q(8,-31,19,39,2,f2)+P('M-38 -26 Q-20 -36 0 -60 Q20 -36 38 -26 Q34 -18 26 -23 Q18 -16 8 -22 Q0 -15 -9 -22 Q-18 -16 -27 -23 Q-34 -18 -38 -26Z','#fff')+P('M0 -60 Q20 -36 38 -26 Q34 -18 26 -23 Q18 -16 10 -22Z','#BFD9F2')+Q(-21,-18,14,15,2,'#FFE08C')+Q(8,-18,14,15,2,'#FFD06B')+S('M-14 -18V-3 M-21 -11H-7 M15 -18V-3 M8 -11H22',f2,2)+Q(-5,-9,10,17,3,'#5E3220')+C(0,-13,5,'#2E8B57')+C(0,-9.5,1.8,R)}</g>`;
    const uso=(x,y,k)=>`<use href="#pinoNieve" transform="translate(${x} ${y}) scale(${k})"/>`;
    const faro=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${C(0,-74,44,'url(#gVent)','class="vela" style="--i:3"')+Q(-2.5,-62,5,64,2,'#2B2140')+P('M-8 -64 H8 L10 -84 H-10Z','#FFE9A8')+P('M-13 -84 L0 -96 L13 -84Z','#2B2140')+E(0,-90,12,5,'#fff')+C(-7,-50,4,'#2E8B57')+C(7,-50,4,'#2E8B57')+C(0,-48,5,R)}</g>`;
    let pol='';for(let k=0;k<110;k++)pol+=`M${(z()*1600).toFixed(0)} ${(z()**1.3*470).toFixed(0)}h.1`;
    const est=Array.from({length:22},(_,i)=>{const x=40+i*72+z()*40,y=80+z()*300;return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${(.35+z()*.5).toFixed(2)})"><path class="titila" style="--i:${i}" d="${chispa4}" fill="#FFF8DC"/></g>`;}).join('');
    const lejos=Array.from({length:34},(_,k)=>{const x=k*49+z()*22,h=40+z()*38,y=650+Math.sin(k*.7)*18;return `M${(x-h*.28).toFixed(0)} ${y.toFixed(0)}L${x.toFixed(0)} ${(y-h).toFixed(0)}L${(x+h*.28).toFixed(0)} ${y.toFixed(0)}Z`;}).join('');
    return `<svg class="noche" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${Q(0,0,1600,900,0,'url(#gCielo)')+S(pol,'#E8EEFF',2.6,'opacity=".75"')}${est}
      ${C(930,250,230,'url(#gHalo)')+C(930,250,60,'url(#gLuna)')+C(910,236,11,'#EAC98A','opacity=".6"')+C(948,268,15,'#EAC98A','opacity=".5"')+C(946,224,7,'#EAC98A','opacity=".6"')}
      ${P('M-20 620 L120 430 L210 520 L340 360 L470 540 L600 420 L740 560 L900 400 L1040 540 L1180 380 L1330 530 L1450 420 L1620 600 V900 H-20Z','url(#gMont)')+P('M120 430 L160 470 L140 480 L122 466 L102 486 L84 478Z M340 360 L398 440 L370 434 L346 456 L322 430 L286 426Z M600 420 L644 464 L618 470 L600 458 L580 474 L552 466Z M900 400 L958 458 L926 462 L902 446 L878 468 L836 464Z M1180 380 L1238 440 L1206 446 L1182 428 L1156 452 L1116 448Z M1450 420 L1500 470 L1472 474 L1452 460 L1430 476 L1400 464Z','#F2F7FF')}
      ${P('M0 660 Q220 540 470 630 Q700 510 930 620 Q1180 520 1380 630 Q1500 590 1600 620 V900 H0Z','url(#gMont2)')+P(lejos,'#24407F')+P('M0 706 Q300 610 640 690 Q980 590 1300 690 Q1460 650 1600 668 V900 H0Z','url(#gNieve1)')}
      ${[[40,690,.72],[300,660,.62],[345,668,.75],[545,676,.8],[590,684,.6],[700,684,.66],[1000,646,.7],[1052,650,.85],[1130,658,.7],[1268,682,.65],[1392,684,.8],[1540,672,.85]].map(a=>uso(...a)).join('')}
      ${[[150,684,1,'#B85A44','#8E4032'],[228,668,.9,'#C98A3C','#9A6424'],[440,674,1.02,'#6C5AA8','#4C3D82'],[640,696,.92,'#B85A44','#8E4032'],[792,674,1,'#3F7F74','#2A5C54'],[880,660,.9,'#C98A3C','#9A6424'],[1206,676,1.04,'#B85A44','#8E4032'],[1322,692,.92,'#6C5AA8','#4C3D82'],[1474,678,1,'#3F7F74','#2A5C54']].map(a=>casa(...a)).join('')}
      ${P('M0 770 Q380 664 820 746 Q1240 670 1600 758 V900 H0Z','url(#gNieve2)')+[[100,762,.7],[520,728,.62],[1100,726,.62],[1500,744,.7]].map(a=>faro(...a)).join('')+[[24,806,1.5],[90,800,1.05],[1580,806,1.6],[1508,800,1.1],[255,776,.95],[1338,776,1]].map(a=>uso(...a)).join('')}
      ${P('M0 838 Q480 760 1000 832 Q1300 866 1600 812 V900 H0Z','url(#gNieve3)')}</svg>`;
  }
  const fondo=()=>noche()+'<div class="aurora"><i></i><i></i><i></i></div><i class="fugaz"></i><i class="fugaz b"></i>'+vuelo();
  window.ARTE={A,svg,en,nombres,arbol,pintarArbol,noche,fondo,tren,guirnalda,vuelo,GRUPOS};
})();
