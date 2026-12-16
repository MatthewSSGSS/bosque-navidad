(() => {
  'use strict';
  const color = {
    rojo: '#DA291C', rojoSombra: '#A81B14', rojoLuz: '#F0503F',
    blanco: '#FFF6EA', blancoSombra: '#EAD9C4',
    pared: '#D98F5F', paredSombra: '#A85F3F', paredLuz: '#F2B57E',
    madera: '#7A4128', maderaSombra: '#552A1B', maderaLuz: '#A0603A',
    piso: '#8C4A32', pisoSombra: '#6E3726', noche: '#16264A', nocheLuz: '#24407A',
    musgo: '#5E7D3A', musgoSombra: '#3F5A2A', musgoLuz: '#86A552',
    vela: '#FFD27A', bombillo: '#FFF1C2', tinta: '#2B1712'
  };
  // Generador independiente por semilla, numérica o de texto.
  function azar(semilla) {
    let n = 2166136261;
    for (const c of String(semilla)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
    return () => {
      let z = n = (n + 0x6D2B79F5) | 0;
      z = Math.imul(z ^ z >>> 15, z | 1);
      z ^= z + Math.imul(z ^ z >>> 7, z | 61);
      return ((z ^ z >>> 14) >>> 0) / 4294967296;
    };
  }
  const limitar = (x, a = 0, b = 1) => Math.max(a, Math.min(x, b));
  const interpolar = (a, b, u) => a + (b - a) * u;
  const suave = u => (u = limitar(u), u * u * (3 - 2 * u));
  window.NOVENA = { color, azar, limitar, interpolar, suave };
})();
