// Dibujos sencillos de la emulación. Todo es SVG hecho aquí, sin imágenes de terceros.
// Cada elemento de una escena se dibuja una vez y se muestra dos: en línea (dormido) y a color (despierto).

const PIEL = ['#F3CDA8', '#E3B083', '#C98F5F', '#A86F43', '#7D4E2E', '#5A3722'];
const PELO = ['#2A1B14', '#5B3620', '#9A6A34', '#D3A24C', '#8C3F22'];
const ROPA = ['#9C3B28', '#2C4A66', '#55693F', '#C98A2B', '#7A4B73', '#E9DFC8'];

// ---------- Piezas básicas ----------
const grads = {};
function tono(hex, f) { // f > 0 aclara, f < 0 oscurece
  const n = parseInt(hex.slice(1), 16), m = f > 0 ? 255 : 0, k = Math.abs(f);
  return '#' + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v + (m - v) * k).toString(16).padStart(2, '0')).join('');
}
function C(c) { // color con volumen: luz arriba a la izquierda, sombra abajo a la derecha
  if (!/^#[0-9a-f]{6}$/i.test(c)) return c;
  const id = 'g' + c.slice(1);
  if (!grads[id]) {
    grads[id] = 1;
    document.getElementById('defs').insertAdjacentHTML('beforeend',
      `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2=".55"><stop offset="0" stop-color="${tono(c, .28)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${tono(c, -.32)}"/></linearGradient>`);
  }
  return `url(#${id})`;
}
const p = (d, c, x = '') => `<path d="${d}" fill="${C(c)}" ${x}/>`;
const e = (cx, cy, rx, ry, c, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C(c)}" ${x}/>`;
const r = (x, y, w, h, rx, c, z = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${C(c)}" ${z}/>`;
const tk = (d, c, w) => `<path class="tk" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ln = (d, c = '#3A2A1E', w = 2) => `<path class="ln" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const so = (cx, cy, rx, ry = 6) => `<ellipse class="so" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#1c0f08" opacity=".28"/>`;
const en = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${c}</g>`;
const brillo = (cx, cy, rad, o = .9) => `<circle class="br" cx="${cx}" cy="${cy}" r="${rad}" fill="url(#brillo)" opacity="${o}"/>`;

// ---------- Personas ----------
const BRAZOS = {
  abajo: [[-24, -130, -40, -104, -33, -78], [24, -130, 40, -104, 33, -78]],
  orante: [[-24, -130, -50, -118, -54, -156], [24, -130, 50, -118, 54, -156]],
  saluda: [[-24, -130, -40, -104, -33, -78], [24, -130, 50, -122, 52, -162]],
  da: [[-24, -130, -36, -100, -8, -98], [24, -130, 40, -102, 58, -108]],
  senala: [[-24, -130, -40, -104, -33, -78], [24, -130, 46, -120, 70, -136]],
  reza: [[-24, -130, -42, -94, -4, -116], [24, -130, 42, -94, 4, -116]],
  abraza: [[-24, -130, -10, -108, 26, -112], [24, -130, 44, -112, 52, -118]]
};
function persona(o) {
  const v = Object.assign({ x: 0, y: 0, h: 150, t: '#E9DFC8', m: '', piel: PIEL[1], pelo: PELO[1], corte: 'corto', barba: 0, nimbo: '', brazos: 'abajo', velo: '', rodillas: 0, ojos: 1, gira: 0, piernas: '', cab: 1, espalda: 0, trae: '', gorro: '', gafas: 0, cinto: '#7A4B2A', capa: '', oido: 0, silla: 0, falda: 0 }, o);
  const s = v.h / 200, d = v.rodillas ? 52 : v.silla ? 34 : 0, T = -144 + d;
  let g = so(0, 0, 44, 8);
  // nimbo
  if (v.nimbo) {
    g += `<circle cx="0" cy="${-170 + d}" r="35" fill="#F3D27A" opacity=".45"/><circle class="ln" cx="0" cy="${-170 + d}" r="35" fill="none" stroke="#E3B04B" stroke-width="4"/>`;
    if (v.nimbo == 'cruz') g += ln(`M0 ${-205 + d}V${-190 + d}M-35 ${-170 + d}H-20M20 ${-170 + d}H35`, '#9C3B28', 6);
  }
  if (v.silla) g += `<circle class="ln" cx="-8" cy="-34" r="33" fill="none" stroke="#4b4f55" stroke-width="6"/>` + ln('M-8 -34L14 -56M-8 -34L-30 -58M-8 -34L-8 -2', '#8b9097', 2) + tk('M-34 -96V-46H30V-14H42', '#4b4f55', 6);
  // pelo largo o velo por detrás
  if (v.velo) g += p(`M-26 ${-172 + d}C-28 ${-206 + d} 28 ${-206 + d} 26 ${-172 + d}C28 ${-150 + d} 38 ${-120 + d} 36 ${-86 + d}H-36C-38 ${-120 + d} -28 ${-150 + d} -26 ${-172 + d}Z`, v.velo);
  else if (v.corte == 'largo') g += p(`M-23 ${-172 + d}C-26 ${-202 + d} 26 ${-202 + d} 23 ${-172 + d}C24 ${-150 + d} 32 ${-136 + d} 27 ${-116 + d}H-27C-32 ${-136 + d} -24 ${-150 + d} -23 ${-172 + d}Z`, v.pelo);
  else if (v.corte == 'trenzas') g += tk(`M-20 ${-160 + d}Q-34 ${-140 + d} -28 ${-112 + d}M20 ${-160 + d}Q34 ${-140 + d} 28 ${-112 + d}`, v.pelo, 10);
  // cuerpo
  if (v.piernas) {
    if (v.silla) g += tk('M-8 -58H26V-18', v.piernas, 17) + e(32, -10, 13, 7, '#3b2a20');
    else g += e(-13, -4, 13, 7, '#3b2a20') + e(13, -4, 13, 7, '#3b2a20') + tk('M-12 -66V-14M12 -66V-14', v.piernas, 18);
    g += v.falda ? p(`M-24 ${T + 40}L-36 -34H36L24 ${T + 40}Z`, v.piernas) : '';
    g += p(`M-20 ${T}C-32 ${T + 10} -28 ${T + 50} -27 ${T + 88}H27C28 ${T + 50} 32 ${T + 10} 20 ${T}Q0 ${T - 6} -20 ${T}Z`, v.t);
  } else if (v.rodillas) {
    g += p(`M-20 ${T}C-34 ${T + 20} -30 -34 -48 -5Q0 8 48 -5C30 -34 34 ${T + 20} 20 ${T}Q0 ${T - 8} -20 ${T}Z`, v.t) + ln(`M-10 -50Q-14 -24 -26 -8M12 -50Q12 -24 24 -8`, tono(v.t, -.4), 2.5);
  } else {
    g += e(-13, -3, 12, 6, v.zapato || v.piel) + e(13, -3, 12, 6, v.zapato || v.piel) +
      p(`M-20 -144C-34 -130 -31 -70 -39 -8Q0 5 39 -8C31 -70 34 -130 20 -144Q0 -152 -20 -144Z`, v.t) +
      ln('M-12 -76L-18 -10M9 -76L13 -8M-2 -70L-3 -8', tono(v.t, -.38), 2.5);
    if (v.cinto) g += p('M-31 -90Q0 -81 31 -90L31 -81Q0 -72 -31 -81Z', v.cinto);
  }
  if (v.franjas) g += ln('M-13 -142L-20 -8M13 -142L20 -8', v.franjas, 5);
  if (v.botones) g += ln('M0 -136V-12', '#0c0a0c', 1.5) + [0, 1, 2, 3, 4, 5].map(i => `<circle class="so" cx="4" cy="${-128 + i * 19}" r="2" fill="#6d6670"/>`).join('');
  // manto: cruza del hombro izquierdo a la cadera derecha
  if (v.m) g += p(`M-24 ${T}C-42 ${T + 24} -42 ${T + 90} -42 ${Math.min(-14, T + 132)}L-18 ${Math.min(-10, T + 136)}C-16 ${T + 90} 2 ${T + 50} 25 ${T + 4}Q0 ${T - 12} -24 ${T}Z`, v.m) + ln(`M-30 ${T + 30}Q-32 ${T + 80} -31 ${Math.min(-16, T + 128)}M-16 ${T + 20}Q-24 ${T + 70} -24 ${Math.min(-14, T + 128)}`, tono(v.m, -.4), 2.5);
  if (v.capa) g += v.espalda
    ? p(`M-22 ${T - 2}C-46 ${T + 14} -44 ${T + 70} -46 ${T + 100}Q0 ${T + 112} 46 ${T + 100}C44 ${T + 70} 46 ${T + 14} 22 ${T - 2}Q0 ${T - 8} -22 ${T - 2}Z`, v.capa) + ln(`M-20 ${T + 30}L-24 ${T + 98}M0 ${T + 24}V${T + 102}M20 ${T + 30}L24 ${T + 98}`, tono(v.capa, -.35), 2.5)
    : p(`M-22 ${T - 2}C-44 ${T + 10} -44 ${T + 44} -46 ${T + 66}L0 ${T + 82}L46 ${T + 66}C44 ${T + 44} 44 ${T + 10} 22 ${T - 2}Q0 ${T + 12} -22 ${T - 2}Z`, v.capa) + ln(`M-42 ${T + 54}L0 ${T + 69}L42 ${T + 54}`, tono(v.capa, .45), 4);
  // brazos
  const mang = v.manga || v.t, os = tono(/^#/.test(mang) ? mang : '#999999', -.16);
  for (const [i, b] of BRAZOS[v.brazos].entries()) {
    if (v.capa && v.brazos == 'abajo') continue;
    g += tk(`M${b[0]} ${b[1] + d}Q${b[2]} ${b[3] + d} ${b[4]} ${b[5] + d}`, i ? os : tono(os, .1), 15) + `<circle cx="${b[4]}" cy="${b[5] + d}" r="7.5" fill="${v.piel}"/>`;
  }
  g += en(0, d, 1, v.trae);
  // cabeza
  let c = r(-7, -152, 14, 14, 4, tono(v.piel, -.15));
  c += e(-19, -168, 4, 6, v.piel) + e(19, -168, 4, 6, v.piel) + e(0, -169, 19.5, 22, v.piel);
  if (v.cuello) c += p('M-12 -147Q0 -140 12 -147V-141Q0 -134 -12 -141Z', '#ffffff');
  if (v.espalda) c += v.velo ? '' : e(0, -172, 21, 23, v.pelo) + (v.corte == 'largo' ? p('M-20 -170H20L24 -122H-24Z', v.pelo) : '');
  else {
    if (v.barba) c += p(v.barba > 1 ? 'M-20 -170C-22 -140 -8 -128 0 -124C8 -128 22 -140 20 -170C14 -158 8 -160 0 -160C-8 -160 -14 -158 -20 -170Z' : 'M-20 -170C-20 -148 -10 -143 0 -142C10 -143 20 -148 20 -170C15 -158 8 -160 0 -160C-8 -160 -15 -158 -20 -170Z', v.canas || v.pelo);
    c += v.ojos ? `<ellipse class="oj" cx="-7.5" cy="-170" rx="2.6" ry="3.4" fill="#2a1a12"/><ellipse class="oj" cx="7.5" cy="-170" rx="2.6" ry="3.4" fill="#2a1a12"/><circle class="oj" cx="-6.6" cy="-171.3" r=".9" fill="#fff"/><circle class="oj" cx="8.4" cy="-171.3" r=".9" fill="#fff"/>` : ln('M-11 -170Q-7.5 -167 -4 -170M4 -170Q7.5 -167 11 -170', '#2a1a12', 1.8);
    c += ln('M-11.5 -177Q-7.5 -179.5 -4 -177.5M4 -177.5Q7.5 -179.5 11.5 -177', v.canas || v.pelo, 1.8) + ln('M0 -168Q-2.5 -163 1 -162.5', tono(v.piel, -.35), 1.6) + ln(v.triste ? 'M-5 -153.5Q0 -156.5 5 -153.5' : 'M-6 -156.5Q0 -151.5 6 -156.5', '#8c3b2b', 2);
    c += `<g class="oj" fill="#d9674a" opacity=".28"><circle cx="-12" cy="-162" r="4"/><circle cx="12" cy="-162" r="4"/></g>`;
    if (v.gafas) c += ln('M-14 -170a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0M1 -170a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0M-1 -170H1', '#23303d', 1.8);
    const pe = v.canas || v.pelo;
    if (v.corte == 'calvo') c += p('M-20 -172C-23 -182 -19 -188 -16 -188C-17 -180 -17 -176 -18 -166ZM20 -172C23 -182 19 -188 16 -188C17 -180 17 -176 18 -166Z', pe);
    else if (v.corte == 'ondas') c += p('M-21 -166C-27 -176 -24 -190 -16 -193C-12 -201 0 -201 4 -197C14 -200 23 -192 22 -183C26 -178 22 -170 20 -166C19 -176 16 -181 10 -183C2 -181 -6 -181 -12 -184C-17 -180 -18 -174 -21 -166Z', pe);
    else if (v.corte == 'rizado') c += [[-17, -180], [-11, -189], [0, -193], [11, -189], [17, -180], [-20, -171], [20, -171]].map(q => e(q[0], q[1], 8, 8, pe)).join('');
    else c += p('M-20.5 -166C-26 -200 26 -200 20.5 -166C18 -180 8 -183 -3 -184C-12 -183 -18 -178 -20.5 -166Z', pe);
    if (v.velo) c += p('M-22 -160C-30 -206 30 -206 22 -160C20 -182 12 -188 0 -188C-12 -188 -20 -182 -22 -160Z', v.velo);
  }
  if (v.oido) c += tk('M20 -174q6 4 1 11', '#2C4A66', 3.5);
  if (v.gorro == 'sombrero') c += e(0, -183, 36, 7, '#D9B36A') + p('M-19 -184C-18 -206 18 -206 19 -184Z', '#D9B36A') + ln('M-19 -187Q0 -182 19 -187', '#3A2A1E', 4);
  if (v.gorro == 'gorro') c += p('M-22 -178C-24 -210 24 -210 22 -178Q0 -186 -22 -178Z', '#55693F') + ln('M-21 -181Q0 -189 21 -181', '#E9DFC8', 4) + e(0, -206, 6, 6, '#E9DFC8');
  if (v.corona) c += [-16, -9, 0, 9, 16].map((x, i) => e(x, -190 - (i % 4 ? 3 : 0) - (i == 2 ? 3 : 0), 5, 5, i % 2 ? '#ffffff' : '#C9485B')).join('');
  g += `<g transform="translate(0 ${d - 150 * (v.cab - 1) * -1}) scale(${v.cab})">${c}</g>`;
  return `<g transform="translate(${v.x} ${v.y}) scale(${v.gira ? -s : s} ${s})">${g}</g>`;
}

const cordero = en(-2, -98, .5, e(0, 0, 30, 19, '#FBF7EC') + e(28, -14, 12, 10, '#F4E9D4') + e(20, -16, 4, 8, '#E5D3B5') + `<circle class="oj" cx="31" cy="-16" r="2" fill="#2a1a12"/>`);
const pergaminoM = en(0, -100, 1, r(-20, -13, 40, 26, 2, '#F1E1BC') + r(-25, -15, 7, 30, 3, '#C98A2B') + r(18, -15, 7, 30, 3, '#C98A2B') + ln('M-12 -5H12M-12 1H12M-12 7H6', '#7a5a3a', 1.5));
const libroM = en(0, -98, 1, r(-22, -15, 44, 30, 3, '#9C3B28') + r(-19, -13, 38, 25, 2, '#F6EDDA') + ln('M0 -13V12M-14 -6H-5M-14 0H-5M5 -6H14M5 0H14', '#7a5a3a', 1.5));
const lampM = en(58, -114, 1, p('M-14 0Q0 14 18 -2L24 -8L14 -6Q0 -12 -14 0Z', '#B5713A') + p('M22 -10Q15 -22 23 -32Q32 -20 26 -10Z', '#FFD35C') + brillo(24, -20, 26, .8));
const liraM = en(4, -104, 1, tk('M-12 14C-26 -8 -14 -20 -16 -30M12 14C26 -8 14 -20 16 -30M-17 -26H17', '#C98A2B', 5) + r(-15, 10, 30, 9, 4, '#C98A2B') + ln('M-7 -26V10M0 -26V10M7 -26V10', '#F6EDDA', 1.5));

const QUIEN = {
  bosco: { zapato: '#1b1518', t: '#2B262B', pelo: '#2E1E17', corte: 'ondas', cinto: '', botones: 1, cuello: 1, nimbo: 1, piel: PIEL[0] },
  savio: { t: '#4A3A2E', piernas: '#5C5348', pelo: '#6B4326', cuello: 1, nimbo: 1, piel: PIEL[0], cab: 1.12 },
  'San Bernabé': { t: '#EFE6D2', m: '#C98A2B', pelo: '#5B3620', barba: 2, nimbo: 1, trae: pergaminoM, brazos: 'reza' },
  'San Calixto': { t: '#EFE6D2', franjas: '#4a2f3a', pelo: '#3A261B', barba: 1, nimbo: 1, brazos: 'da', trae: lampM },
  'Santa Cecilia': { t: '#F7F1E2', m: '#E3B04B', velo: '#F3E6C3', pelo: '#6B4326', nimbo: 1, corona: 1, trae: liraM, brazos: 'reza', piel: PIEL[0] },
  'San Justino': { t: '#D8C6A0', m: '#6F7F8C', pelo: '#3A261B', barba: 2, nimbo: 1, trae: pergaminoM, brazos: 'reza' },
  'Santa Inés': { t: '#FBF7EC', velo: '#F6EFE0', pelo: '#7A4B2A', nimbo: 1, trae: cordero, brazos: 'reza', piel: PIEL[0], cab: 1.1 },
  'San Ireneo': { t: '#EFE6D2', m: '#55693F', pelo: '#8f8a83', canas: '#B9B4AB', corte: 'calvo', barba: 2, nimbo: 1, trae: libroM, brazos: 'reza' },
  tomas: { t: '#C98A2B', piernas: '#2C4A66', pelo: PELO[0], corte: 'rizado', cab: 1.2, piel: PIEL[3] },
  valentina: { t: '#9C3B28', piernas: '#2C4A66', falda: 1, pelo: PELO[1], corte: 'trenzas', cab: 1.2, piel: PIEL[2] },
  samuel: { t: '#55693F', piernas: '#6B5A48', pelo: PELO[1], gafas: 1, cab: 1.22, piel: PIEL[1] },
  juana: { t: '#7A4B73', piernas: '#3a3f4a', pelo: PELO[0], corte: 'largo', cab: 1.16, piel: PIEL[4] },
  jesus: { t: '#FBF4E2', m: '#9C3B28', pelo: '#4E2F1C', corte: 'largo', barba: 1, nimbo: 'cruz', cinto: '' },
  maria: { t: '#EED9CF', m: '#2C5A8C', velo: '#2C5A8C', pelo: '#4E2F1C', nimbo: 1, brazos: 'reza', cinto: '' }
};
const q = (n, o = {}) => persona(Object.assign({}, QUIEN[n], o));

function peregrino(a, o = {}) {
  return persona(Object.assign({ t: '#EADFC8', piernas: a.f ? '#7A5A3A' : '#5C4A3A', falda: a.f, piel: PIEL[a.piel], pelo: PELO[a.pelo], corte: ['corto', 'largo', 'rizado', 'trenzas'][a.corte], capa: ROPA[a.ropa], gorro: ['', 'sombrero', 'gorro'][a.cabeza], gafas: a.apoyo == 1, oido: a.apoyo == 2, silla: a.apoyo == 3, cab: 1.2 }, o));
}

function perro(x, y, s = 1, c = '#8D9096', echado = 0) {
  const cl = tono(c, .3), os = tono(c, -.25);
  return en(x, y, s, so(0, 0, 44, 7) + (echado
    ? `<g class="cola">${tk('M-46 -12Q-66 -8 -58 -2', os, 9)}</g>` + p('M-52 -2C-56 -34 -10 -40 22 -32L36 -2Z', c) + tk('M20 -5H46', cl, 10)
    : `<g class="cola">${tk('M-26 -14Q-54 -20 -48 -44', os, 11)}</g>` + p('M-32 -2C-40 -44 -14 -62 8 -70L24 -44L22 -2Z', c) + p('M2 -56C6 -40 16 -34 22 -40L20 -20Q8 -26 2 -56Z', cl) + tk('M14 -36V-6M-14 -14H-2V-6', c, 11) + e(18, -4, 9, 5, cl) + e(-2, -4, 9, 5, cl)) +
    en(echado ? 36 : 16, echado ? -30 : -76, 1, p('M-18 -10L-16 -36L-4 -20ZM8 -20L18 -36L20 -10Z', os) + p('M-20 -8C-20 -28 22 -28 22 -8C22 2 30 6 28 14C24 22 8 22 2 16C-12 18 -20 8 -20 -8Z', c) + p('M4 0C14 -4 26 4 28 12C24 21 8 21 2 14Z', cl) + e(25, 7, 5, 4, '#1f1a1a') + `<circle class="oj" cx="5" cy="-6" r="3" fill="#2a1a12"/><circle class="oj" cx="6" cy="-7" r="1" fill="#fff"/>`));
}

// ---------- Naturaleza y objetos ----------
const arbol = (x, y, s = 1, c = '#5F7A3F', f = '') => en(x, y, s, so(0, 0, 34) + p('M-9 0C-5 -30 -6 -50 -12 -74H12C6 -50 5 -30 10 0Z', '#7A4B2A') + e(-24, -88, 30, 26, c) + e(24, -90, 30, 26, tono(c, -.08)) + e(0, -112, 34, 30, tono(c, .08)) + (f ? [[-30, -84], [-8, -112], [16, -92], [34, -84], [8, -128]].map(z => e(z[0], z[1], 6, 6, f)).join('') : ''));
const mata = (x, y, s = 1, c = '#5F7A3F') => en(x, y, s, e(-30, -18, 28, 22, c) + e(28, -18, 30, 22, tono(c, -.1)) + e(0, -30, 32, 28, tono(c, .06)) + ln('M-34 -14Q-30 -24 -24 -14M-4 -28Q0 -40 6 -28M24 -14Q30 -26 36 -14', tono(c, -.4), 2.5));
const flor = (x, y, s = 1, c = '#C9485B') => en(x, y, s, tk('M0 0Q3 -16 0 -30', '#55693F', 4) + p('M0 -10Q14 -22 18 -10Q8 -4 0 -10Z', '#6E8A4A') + [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-42" rx="7" ry="10" fill="${C(c)}" transform="rotate(${a} 0 -32)"/>`).join('') + e(0, -32, 5, 5, '#E3B04B'));
const pez = (x, y, s = 1, c = '#C98A2B') => en(x, y, s, p('M-34 0L-58 -20V20Z', tono(c, -.15)) + p('M-42 0C-20 -30 24 -28 44 0C24 28 -20 30 -42 0Z', c) + p('M-6 -21Q6 -36 20 -18Z', tono(c, -.2)) + ln('M20 -12Q12 0 20 12M4 -10Q-2 0 4 10M-12 -8Q-17 0 -12 8', tono(c, -.4), 2.5) + `<circle class="oj" cx="30" cy="-5" r="3.6" fill="#1d120c"/>`);
const ave = (x, y, s = 1, c = '#F4EBD6') => en(x, y, s, p('M-26 4L-48 -4L-44 12Z', tono(c, -.15)) + p('M-30 4C-20 -16 10 -18 24 -10C30 -20 44 -18 44 -8L54 -4L43 0C36 18 -14 22 -30 4Z', c) + `<g class="ala">${p('M-6 -4C-14 -34 -34 -40 -46 -36C-34 -26 -30 -4 12 4Z', tono(c, -.08))}</g><circle class="oj" cx="38" cy="-9" r="2.4" fill="#1d120c"/>`);
const oveja = (x, y, s = 1) => en(x, y, s, so(0, 0, 38) + tk('M-18 -24V-4M18 -24V-4M-8 -22V-4M8 -22V-4', '#5b4636', 6) + [[-22, -36], [0, -46], [22, -38], [-10, -28], [12, -28]].map(z => e(z[0], z[1], 20, 16, '#F6EFDF')).join('') + e(38, -48, 13, 12, '#6b5342') + e(30, -54, 9, 7, '#F6EFDF') + `<circle class="oj" cx="42" cy="-50" r="2.2" fill="#fff"/>`);
const ciervo = (x, y, s = 1) => en(x, y, s, so(0, 0, 42) + tk('M-26 -46V-4M-16 -44V-4M18 -46V-4M27 -46V-4', '#8a552e', 7) + p('M-36 -66C-20 -76 14 -74 30 -70L40 -98L54 -92C50 -64 40 -42 26 -40H-26C-38 -44 -42 -58 -36 -66Z', '#B5713A') + e(54, -100, 16, 11, '#B5713A') + e(38, -110, 5, 10, '#8a552e') + tk('M44 -110Q36 -130 46 -146M42 -126L30 -136M52 -110Q58 -130 72 -140M58 -126L72 -124', '#6b4326', 4) + `<circle class="oj" cx="58" cy="-103" r="2.6" fill="#1d120c"/>` + e(69, -98, 4, 3.5, '#2a1a12'));
const leon = (x, y, s = 1) => en(x, y, s, so(0, 0, 48) + `<g class="cola">${tk('M-40 -40Q-66 -46 -60 -70', '#C98A2B', 6)}${e(-59, -74, 8, 9, '#8a552e')}</g>` + p('M-42 -56C-20 -66 20 -66 30 -56L30 -4H18V-26H-26V-4H-40Z', '#D69A3E') + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="34" cy="-92" rx="13" ry="16" fill="${C('#8a552e')}" transform="rotate(${a} 34 -70)"/>`).join('') + e(34, -70, 21, 20, '#E0A94E') + `<circle class="oj" cx="27" cy="-73" r="2.6" fill="#1d120c"/><circle class="oj" cx="42" cy="-73" r="2.6" fill="#1d120c"/>` + p('M30 -67H39L34.5 -61Z', '#5b2f1b') + ln('M34.5 -61V-57M28 -56Q34 -52 41 -56', '#5b2f1b', 2));
const sol = (x, y, s = 1) => en(x, y, s, brillo(0, 0, 80) + `<g class="gira">${[...Array(12)].map((_, i) => `<path d="M-6 -36L0 -58L6 -36Z" fill="#E9B23C" transform="rotate(${i * 30})"/>`).join('')}</g>` + e(0, 0, 32, 32, '#F2C14E'));
const estre = (x, y, s = 1, c = '#F2C14E') => `<path d="M0 -20L5.5 -6.5L20 -5.5L9 4L12.5 18L0 10.5L-12.5 18L-9 4L-20 -5.5L-5.5 -6.5Z" fill="${C(c)}" transform="translate(${x} ${y}) scale(${s})"/>`;
const luna = (x, y, s = 1) => en(x, y, s, p('M8 -30A31 31 0 1 0 28 16A26 26 0 0 1 8 -30Z', '#EFE3BF'));
const olas = (x, y, w, h, c = '#3F7393') => { let d = `M${x} ${y}`; for (let i = 0; i < w / 40; i++) d += `q10 -9 20 0t20 0`; return p(d + `V${y + h}H${x}Z`, c); };
const lineaOla = (x, y, w, c = '#CFE3E6') => { let d = `M${x} ${y}`; for (let i = 0; i < w / 40; i++) d += `q10 -9 20 0t20 0`; return ln(d, c, 3); };
const casa = (x, y, s = 1, c = '#EAD6AE', t = '#9C3B28') => en(x, y, s, so(0, 0, 60) + r(-50, -70, 100, 70, 2, c) + p('M-60 -68L0 -108L60 -68Z', t) + r(-13, -42, 26, 42, 12, '#5b3620') + `<g class="vent">` + r(-40, -54, 18, 18, 3, '#F2C14E') + r(22, -54, 18, 18, 3, '#F2C14E') + '</g>');
const barco = (x, y, s = 1) => en(x, y, s, tk('M0 0V-104', '#6b4326', 6) + p('M4 -100C50 -92 58 -50 46 -22H4Z', '#F1E1BC') + p('M-4 -92C-34 -80 -40 -46 -36 -22H-4Z', '#E0CB9C') + p('M-76 -14C-50 -6 50 -6 78 -18C72 16 46 28 0 28S-66 18 -76 -14Z', '#8a552e') + ln('M-68 2C-40 10 40 10 70 0', '#5b3620', 3));
const panes = (x, y, s = 1) => en(x, y, s, e(0, 0, 40, 20, '#C98A2B') + ln('M-22 -8L-12 8M-4 -12L6 8M14 -10L24 6', '#8a552e', 3.5));
const cruz = (x, y, s = 1) => en(x, y, s, r(-9, -120, 18, 150, 3, '#8a552e') + r(-48, -86, 96, 18, 3, '#96602F') + ln('M-4 -112V22M-42 -79H42', '#6b3f20', 2));
const lampara = (x, y, s = 1, on = 1) => en(x, y, s, p('M-34 0Q-30 24 0 26Q26 24 34 2L52 -10L46 -16L28 -8Q0 -18 -34 0Z', '#B5713A') + tk('M-34 2Q-54 -6 -44 14Q-40 20 -28 16', '#96602F', 6) + `<g class="llama" ${on ? '' : 'visibility="hidden"'}>${brillo(48, -34, 70)}${p('M42 -14Q34 -34 48 -54Q64 -32 54 -14Z', '#FFC94A')}${p('M45 -15Q42 -28 49 -38Q57 -26 51 -15Z', '#FFF1BC')}</g>`);
const paloma = (x, y, s = 1) => en(x, y, s, brillo(0, 0, 80) + p('M-8 -6C-44 -42 -76 -30 -84 -14C-60 -14 -44 6 -14 12Z', '#FFFFFF') + p('M8 -6C44 -42 76 -30 84 -14C60 -14 44 6 14 12Z', '#F2EFE8') + p('M-12 28C-18 0 -12 -24 0 -26C12 -24 18 0 12 28L20 48H-20Z', '#FFFFFF') + e(0, 34, 11, 11, '#FFFFFF') + p('M-4 42L0 54L4 42Z', '#C98A2B') + `<circle class="oj" cx="-4" cy="34" r="1.8" fill="#2a1a12"/><circle class="oj" cx="4" cy="34" r="1.8" fill="#2a1a12"/>`);
const alas = (s = 1) => en(0, 0, s, p('M-16 -136C-60 -196 -104 -178 -100 -120C-98 -84 -66 -52 -40 -40C-44 -80 -30 -104 -16 -110Z', '#F8EFD8') + p('M16 -136C60 -196 104 -178 100 -120C98 -84 66 -52 40 -40C44 -80 30 -104 16 -110Z', '#EADCBB') + ln('M-88 -124Q-70 -92 -48 -66M-72 -140Q-58 -110 -38 -86M88 -124Q70 -92 48 -66M72 -140Q58 -110 38 -86', '#C9B07A', 2.5));
const angel = o => `<g transform="translate(${o.x} ${o.y})">${brillo(0, -o.h * .6, o.h * .95)}${en(0, 0, o.h / 200, alas())}${persona(Object.assign({ t: '#FBF4E2', pelo: '#9A6A34', corte: 'largo', nimbo: 1, cinto: '#E3B04B' }, o, { x: 0, y: 0 }))}</g>`;
const serpiente = (x, y, s = 1) => en(x, y, s, tk('M-20 44C24 40 26 22 0 14C-26 6 -24 -14 4 -18C22 -20 26 -30 18 -38', '#6B7A35', 10) + e(15, -42, 11, 7, '#6B7A35') + `<circle class="oj" cx="18" cy="-44" r="2" fill="#1d120c"/>` + ln('M25 -40L36 -38M36 -38L41 -42M36 -38L41 -34', '#9C3B28', 2));
const pergamino = (x, y, s = 1) => en(x, y, s, r(-74, -62, 148, 124, 3, '#F3E4C0') + [...Array(12)].map((_, i) => ln(`M-56 ${-50 + i * 9}H${i % 3 ? 54 : 40}`, '#6b4b30', 3)).join('') + r(-84, -72, 168, 16, 8, '#C98A2B') + r(-84, 56, 168, 16, 8, '#C98A2B'));
const templo = (x, y, s = 1) => en(x, y, s, p('M-60 -60L0 -96L60 -60Z', '#C9A66B') + r(-54, -60, 108, 10, 0, '#E9D3A2') + [-44, -18, 8, 34].map(a => r(a, -50, 11, 42, 0, '#F1E1BC')).join('') + r(-58, -8, 116, 10, 0, '#D9BC84'));

// ---------- Fondos ----------
const nichos = [12, 890].map(x => [60, 160, 260, 360].map(y => `<rect x="${x}" y="${y}" width="58" height="58" rx="26" fill="#1f100a"/><path d="M${x} ${y + 56}h58" stroke="#7b5236" stroke-width="4"/>`).join('')).join('');
const ARCO = 'M84 506V196C84 78 262 30 480 30s396 48 396 166v310z';
const muroFresco = `<rect width="960" height="540" fill="url(#roca)"/>${nichos}<path d="${ARCO}" fill="url(#yeso)"/>
<g fill="none" stroke="#b08d61" stroke-width="2" opacity=".55"><path d="M150 120l22 26-8 30M804 150l-26 18 6 34M430 60l12 22M690 470l-20 14M230 480l26-10"/></g>`;
const marcoFresco = `<path d="${ARCO}" fill="none" stroke="#9C3B28" stroke-width="12"/><path d="M98 500V200C98 92 270 44 480 44s382 48 382 156v300" fill="none" stroke="#C98A2B" stroke-width="3"/><rect y="506" width="960" height="34" fill="#2b170f"/><rect y="506" width="960" height="6" fill="#6d452c"/>`;
const casaAntioquia = `<rect width="960" height="540" fill="url(#cal)"/><rect width="960" height="44" fill="#7A4B2A"/>${[40, 170, 300, 430, 560, 690, 820].map(x => `<rect x="${x}" y="40" width="26" height="18" fill="#5b3620"/>`).join('')}
<rect y="392" width="960" height="148" fill="url(#piso)"/><g stroke="#9b6e45" stroke-width="2" opacity=".5"><path d="M0 430H960M0 480H960M80 392L20 540M240 392L200 540M400 392L390 540M560 392L575 540M720 392L765 540M880 392L950 540"/></g><rect y="378" width="960" height="16" fill="#9C3B28"/>`;

// ---------- Escenas: siete elementos por lección ----------
// Cada elemento: x, y, rad = zona de toque; mov = movimiento; d = dibujo. "orden" es el orden de pintado.
const T1 = '#C98A2B', T2 = '#6F7F8C', T3 = '#7A8C57', T4 = '#B5654A';
const tobias = o => persona(Object.assign({ t: '#C98A2B', piel: PIEL[1], pelo: PELO[0], cab: 1.08 }, o));
const rafael = o => persona(Object.assign({ t: '#EFE6D2', m: '#6E8A7A', pelo: '#9A6A34', corte: 'largo' }, o));
const tobit = o => persona(Object.assign({ t: '#B9A27C', m: '#7A4B2A', canas: '#D8D3C8', corte: 'calvo', barba: 2 }, o));
const baston = tk('M44 -120V-2', '#6b4326', 6);
const nube = (x, y, s) => en(x, y, s, e(-26, 0, 28, 14, '#FFFFFF') + e(8, -8, 30, 18, '#FFFFFF') + e(36, 2, 24, 12, '#F2EDE0'));

const ESCENAS = [
  { fondo: casaAntioquia, orden: [6, 5, 0, 4, 1, 3, 2], el: [
    { x: 118, y: 290, rad: 90, mov: 'pop', d: r(56, 150, 128, 242, 60, '#6b4326') + r(68, 164, 104, 228, 50, '#BFE0EA') + `<path d="M68 392V300q50 -40 104 0v92z" fill="#D9BC84"/>` + brillo(120, 260, 110, .8) + p('M172 172L206 190V410L172 392Z', '#8a552e') + ln('M182 196V392M194 200V398', '#5b3620', 3) },
    { x: 250, y: 380, rad: 80, mov: 'hop', d: persona({ x: 226, y: 470, h: 172, t: T2, piel: PIEL[3], pelo: PELO[0], barba: 1, brazos: 'saluda' }) + persona({ x: 296, y: 486, h: 160, t: T4, velo: '#E9DFC8', piel: PIEL[2] }) + persona({ x: 178, y: 494, h: 104, t: T1, piel: PIEL[3], pelo: PELO[0], corte: 'rizado', cab: 1.25 }) },
    { x: 482, y: 440, rad: 90, mov: 'hop', d: persona({ x: 430, y: 452, h: 150, t: T3, piel: PIEL[1], barba: 1, brazos: 'da' }) + persona({ x: 540, y: 452, h: 140, t: '#D8C6A0', velo: '#B5654A', piel: PIEL[2], brazos: 'da', gira: 1 }) + r(376, 444, 220, 20, 6, '#8a552e') + r(394, 462, 14, 54, 3, '#6b4326') + r(564, 462, 14, 54, 3, '#6b4326') + panes(486, 420, 1) + panes(430, 434, .6) + panes(550, 434, .6) },
    { x: 760, y: 400, rad: 100, mov: 'sway', d: persona({ x: 676, y: 470, h: 160, t: '#EFE6D2', velo: '#2C4A66', piel: PIEL[1], brazos: 'da', trae: en(62, -112, 1, p('M-10 -10H10L7 12H-7Z', '#B5713A')) }) + r(850, 392, 52, 56, 12, '#EFE6D2') + persona({ x: 838, y: 464, h: 130, t: '#D8C6A0', piel: PIEL[1], barba: 1, pelo: PELO[0] }) + r(716, 446, 190, 20, 5, '#8a552e') + r(724, 462, 12, 40, 3, '#6b4326') + r(886, 462, 12, 40, 3, '#6b4326') + p('M720 446C730 416 780 410 880 424V452H720Z', '#9C3B28') + ln('M740 440Q790 424 872 434', '#6d2517', 3) },
    { x: 560, y: 290, rad: 80, mov: 'calma', d: brillo(560, 260, 130, .55) + persona({ x: 500, y: 382, h: 148, t: '#E9DFC8', m: T1, barba: 2, brazos: 'orante' }) + persona({ x: 572, y: 384, h: 138, t: '#D8C6A0', velo: '#6E8A7A', brazos: 'orante', piel: PIEL[2] }) + persona({ x: 634, y: 386, h: 98, t: T4, brazos: 'reza', cab: 1.22, piel: PIEL[1] }) },
    { x: 806, y: 206, rad: 80, mov: 'sway', d: r(746, 130, 120, 124, 8, '#7A4B2A') + r(756, 140, 100, 104, 4, '#9FCADB') + `<clipPath id="vtn"><rect x="756" y="140" width="100" height="104"/></clipPath><g clip-path="url(#vtn)">` + persona({ x: 806, y: 342, h: 180, t: '#7A8C57', pelo: PELO[2], piel: PIEL[1], barba: 1 }) + '</g>' + r(738, 246, 136, 14, 4, '#8a552e') },
    { x: 440, y: 130, rad: 120, mov: 'pop', d: `<text class="tx" x="446" y="150" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="60" letter-spacing="4" fill="#9C3B28">CRISTIANOS</text>` + ln('M262 172Q446 182 634 168', '#9C3B28', 5) }
  ] },
  { fondo: muroFresco, marco: marcoFresco, orden: [2, 3, 1, 4, 5, 0, 6], el: [
    { x: 480, y: 210, rad: 80, mov: 'calma', d: brillo(480, 180, 160, .85) + q('jesus', { x: 480, y: 330, h: 210, brazos: 'orante' }) },
    { x: 200, y: 420, rad: 85, mov: 'sway', d: barco(204, 414, 1.05) + persona({ x: 186, y: 412, h: 86, t: T4, barba: 1, brazos: 'saluda' }), fijo: olas(108, 440, 190, 58) + lineaOla(116, 462, 170) },
    { x: 214, y: 220, rad: 80, mov: 'pop', d: r(136, 196, 44, 90, 2, '#E0C592') + r(184, 164, 56, 122, 2, '#EAD6AE') + r(244, 206, 50, 80, 2, '#D9BC84') + p('M178 166L212 138L246 166Z', '#9C3B28') + templo(270, 206, .5) + `<g class="vent">` + [[148, 212], [148, 242], [196, 184], [218, 184], [196, 216], [218, 216], [258, 224], [274, 224]].map(z => r(z[0], z[1], 11, 16, 5, '#5b3620')).join('') + '</g>' + persona({ x: 160, y: 306, h: 62, t: T2 }) + persona({ x: 226, y: 310, h: 66, t: T1, velo: '#E9DFC8' }) + persona({ x: 268, y: 308, h: 64, t: T4, brazos: 'saluda' }) },
    { x: 756, y: 230, rad: 85, mov: 'hop', d: casa(706, 262, .72) + casa(796, 256, .62, '#E9DFC8', '#B5654A') + arbol(842, 270, .55) + persona({ x: 728, y: 306, h: 76, t: T3, barba: 1, brazos: 'da' }) + persona({ x: 776, y: 306, h: 70, t: '#E9DFC8', velo: T4 }) + persona({ x: 806, y: 306, h: 46, t: T1, cab: 1.3 }) },
    { x: 764, y: 420, rad: 85, mov: 'hop', d: p('M660 494C700 430 760 450 780 410C796 380 850 380 862 372V494Z', '#CDA66C') + persona({ x: 726, y: 474, h: 110, t: T2, barba: 1, brazos: 'da', trae: baston }) + persona({ x: 792, y: 458, h: 106, t: T1, brazos: 'abraza', gira: 1, barba: 2 }) },
    { x: 400, y: 320, rad: 85, mov: 'hop', d: [[322, 308, T3], [358, 300, T1], [394, 306, T2], [566, 306, T4], [602, 300, T3], [638, 308, T1]].map((z, i) => persona({ x: z[0], y: z[1], h: 108, t: '#E9DFC8', m: z[2], barba: i % 3 ? 1 : 2, pelo: PELO[i % 3], brazos: 'saluda', gira: i > 2 })).join('') + [[336, 352, T4], [376, 356, T2], [414, 352, T1], [548, 352, T2], [586, 356, T1], [626, 352, T4]].map((z, i) => persona({ x: z[0], y: z[1], h: 112, t: '#E0D0AC', m: z[2], barba: i == 2 ? 0 : 1, pelo: PELO[(i + 1) % 3], brazos: 'saluda', gira: i > 2 })).join('') },
    { x: 480, y: 430, rad: 80, mov: 'pop', d: brillo(480, 430, 110, .6) + pergamino(480, 428, .82) }
  ] },
  { fondo: muroFresco, marco: marcoFresco, orden: [0, 1, 3, 2, 4, 5, 6], el: [
    { x: 480, y: 170, rad: 110, mov: 'pop', d: `<path d="${ARCO}" fill="url(#cielo)"/>` + brillo(480, 180, 330) + `<g opacity=".5">${[...Array(12)].map((_, i) => `<path d="M-10 -60L0 -210L10 -60Z" fill="#FFF3C4" transform="translate(480 180) rotate(${i * 30})"/>`).join('')}</g>`, linea: ln('M480 60V110M480 230V280M370 170H420M540 170H590M402 92L436 126M558 92L524 126M402 248L436 214M558 248L524 214') + `<circle cx="480" cy="170" r="36"/>` },
    { x: 210, y: 380, rad: 90, mov: 'sway', d: olas(90, 350, 420, 156) + lineaOla(110, 384, 360) + lineaOla(130, 424, 330) + lineaOla(104, 464, 380) + p('M400 506C430 400 560 350 700 366C800 376 850 400 870 410V506Z', '#B98C55') },
    { x: 740, y: 330, rad: 90, mov: 'sway', d: p('M410 506C450 410 570 362 700 376C800 386 846 408 870 418V506Z', '#7D9450') + arbol(790, 406, 1.05, '#5F7A3F', '#C9485B') + arbol(690, 392, .85, '#6E8A4A') + flor(600, 416, .8) + flor(640, 420, .7, '#7A4B73') + flor(850, 470, .8, '#E9DFC8') + flor(744, 440, .7, '#C98A2B') },
    { x: 720, y: 140, rad: 100, mov: 'pop', d: sol(262, 150, .95) + luna(700, 136, 1.1) + [[600, 90, .6], [640, 170, .5], [770, 190, .6], [780, 110, .5], [560, 130, .4], [390, 86, .4]].map(z => estre(...z)).join('') },
    { x: 220, y: 330, rad: 95, mov: 'vuela', d: pez(210, 440, .95) + pez(330, 474, .6, '#B5654A') + ave(260, 262, .95) + ave(380, 230, .75, '#D9E3E8') + ave(170, 220, .6, '#EFD9A6') },
    { x: 660, y: 450, rad: 90, mov: 'hop', d: ciervo(600, 470, .82) + leon(706, 486, .86) + oveja(806, 494, .8) },
    { x: 470, y: 400, rad: 90, mov: 'calma', d: brillo(470, 360, 120, .7) + persona({ x: 436, y: 500, h: 176, t: '#6E8A4A', piel: PIEL[2], corte: 'corto', barba: 1, cinto: '', pelo: PELO[0] }) + persona({ x: 502, y: 500, h: 168, t: '#6E8A4A', piel: PIEL[2], corte: 'largo', cinto: '', pelo: PELO[1] }) + mata(424, 506, 1.75, '#5F7A3F') + mata(516, 508, 1.75, '#6E8A4A') + flor(470, 470, .8) + flor(404, 466, .6, '#E9DFC8') }
  ] },
  { fondo: muroFresco, marco: marcoFresco, orden: [5, 0, 1, 2, 3, 4, 6], el: [
    { x: 330, y: 450, rad: 95, mov: 'sway', d: p('M90 360C160 350 250 372 300 420L300 506H90Z', '#B98C55') + p('M870 350C800 346 700 372 660 420V506H870Z', '#B98C55') + p('M280 506C300 420 330 396 360 390H610C650 400 670 430 690 506Z', '#3F7393') + lineaOla(330, 420, 280) + lineaOla(310, 462, 340) + arbol(140, 372, .7) + mata(790, 372, .8) + persona({ x: 770, y: 440, h: 92, t: T4, velo: '#E9DFC8' }) + persona({ x: 816, y: 446, h: 98, t: T2, barba: 1 }) },
    { x: 290, y: 330, rad: 80, mov: 'hop', d: persona({ x: 290, y: 436, h: 186, t: '#A8794A', piel: PIEL[2], corte: 'rizado', barba: 2, pelo: PELO[0], brazos: 'senala', nimbo: 1, cinto: '#5b3620' }) },
    { x: 480, y: 320, rad: 80, mov: 'calma', d: brillo(480, 300, 170, .7) + q('jesus', { x: 480, y: 470, h: 210, m: '', brazos: 'reza', ojos: 1 }) + p('M402 434q20 -9 39 0t39 0t39 0t39 0V506H402Z', 'rgb(59,108,139)') },
    { x: 480, y: 440, rad: 80, mov: 'calma', d: brillo(480, 436, 130, .8) + `<g fill="none" class="ln" stroke="#F3E6C3" stroke-width="4"><ellipse class="ln" cx="480" cy="440" rx="62" ry="12"/><ellipse class="ln" cx="480" cy="446" rx="104" ry="22"/><ellipse class="ln" cx="480" cy="454" rx="146" ry="32"/></g>` + [[420, 416], [544, 418], [390, 446], [570, 448]].map(z => estre(z[0], z[1], .4, '#FFF3C4')).join('') },
    { x: 480, y: 176, rad: 75, mov: 'baja', d: paloma(480, 186, .72) },
    { x: 480, y: 84, rad: 80, mov: 'pop', d: `<path d="${ARCO}" fill="url(#cielo)" opacity=".9"/>` + brillo(480, 40, 300) + `<g fill="none" stroke="#FFF3C4" stroke-width="6" opacity=".9"><path class="ln" d="M400 60Q480 130 560 60"/><path class="ln" d="M350 60Q480 180 610 60"/><path class="ln" d="M300 70Q480 230 660 70"/></g>` + nube(250, 130, 1) + nube(720, 130, 1), linea: ln('M400 56Q480 116 560 56M350 60Q480 160 610 60M300 72Q480 206 660 72') },
    { x: 706, y: 230, rad: 85, mov: 'pop', d: brillo(706, 236, 130) + [[706, 196], [670, 258], [742, 258]].map(z => `<circle cx="${z[0]}" cy="${z[1]}" r="40" fill="#FFF0B8" opacity=".75"/><circle class="ln" cx="${z[0]}" cy="${z[1]}" r="40" fill="none" stroke="#C98A2B" stroke-width="3"/>`).join('') + `<circle cx="706" cy="238" r="20" fill="#FFFFFF"/>` }
  ] },
  { fondo: muroFresco, marco: marcoFresco, orden: [2, 4, 6, 1, 0, 3, 5], el: [
    { x: 306, y: 380, rad: 80, mov: 'hop', d: tobias({ x: 270, y: 476, h: 136, brazos: 'saluda' }) + rafael({ x: 344, y: 470, h: 164, brazos: 'da', trae: baston, gira: 1 }) },
    { x: 160, y: 370, rad: 80, mov: 'sway', d: casa(150, 344, .8) + tobit({ x: 150, y: 480, h: 150, ojos: 0, brazos: 'saluda' }) + perro(214, 490, .56, '#B5713A') },
    { x: 480, y: 430, rad: 80, mov: 'baja', d: p('M400 506C410 440 430 400 470 380H540C560 410 570 450 580 506Z', '#3F7393') + lineaOla(430, 424, 110) + lineaOla(414, 462, 150) + en(484, 420, 1, `<g transform="rotate(-38)">${pez(0, 0, 1.15, '#6E8A7A')}</g>`) + e(452, 448, 7, 9, '#CFE3E6') + e(520, 440, 6, 8, '#CFE3E6') },
    { x: 610, y: 430, rad: 80, mov: 'hop', d: tobias({ x: 612, y: 494, h: 132, brazos: 'da', trae: en(40, -96, 1, pez(0, 0, .8, '#6E8A7A')) }) },
    { x: 690, y: 270, rad: 85, mov: 'calma', d: r(610, 176, 160, 150, 6, '#EAD6AE') + p('M596 180L690 116L784 180Z', '#9C3B28') + r(626, 196, 128, 130, 4, '#4b3524') + brillo(690, 230, 80, .9) + lampara(676, 226, .42) + tobias({ x: 660, y: 330, h: 104, rodillas: 1, brazos: 'reza' }) + persona({ x: 720, y: 330, h: 104, rodillas: 1, brazos: 'reza', t: '#B5654A', velo: '#E9DFC8', pelo: PELO[1] }) },
    { x: 800, y: 410, rad: 85, mov: 'hop', d: arbol(838, 384, .7) + tobit({ x: 822, y: 486, h: 140, brazos: 'abraza', gira: 1 }) + tobias({ x: 768, y: 490, h: 132, brazos: 'abraza' }) + perro(716, 496, .5, '#B5713A') },
    { x: 470, y: 200, rad: 90, mov: 'calma', d: brillo(470, 210, 210, .8) + angel({ x: 470, y: 344, h: 210, m: '#6E8A7A', brazos: 'saluda' }) }
  ] },
  { fondo: muroFresco, marco: marcoFresco, orden: [0, 6, 5, 1, 2, 4, 3], el: [
    { x: 250, y: 370, rad: 95, mov: 'sway', d: `<path d="${ARCO}" fill="url(#cielo)" opacity=".75"/>` + p('M90 506V400C240 350 420 372 520 384C660 396 780 370 870 392V506Z', '#7D9450') + arbol(150, 410, .9, '#5F7A3F', '#C98A2B') + arbol(820, 400, .85, '#6E8A4A') + ave(320, 190, .6) + flor(560, 440, .7) + flor(620, 452, .6, '#7A4B73') + persona({ x: 236, y: 494, h: 172, t: '#6E8A4A', piel: PIEL[2], barba: 1, cinto: '', pelo: PELO[0] }) + persona({ x: 304, y: 494, h: 164, t: '#6E8A4A', piel: PIEL[2], corte: 'largo', cinto: '', pelo: PELO[1] }) + mata(222, 504, 1.7, '#5F7A3F') + mata(318, 506, 1.7, '#6E8A4A') },
    { x: 480, y: 220, rad: 90, mov: 'pop', d: brillo(480, 210, 170, .7) + arbol(480, 454, 2.2, '#4F7340', '#C9485B') },
    { x: 484, y: 380, rad: 70, mov: 'sway', d: serpiente(482, 388, 1) },
    { x: 320, y: 380, rad: 75, mov: 'calma', d: [[332, 424, 352, 372], [258, 424, 274, 376]].map(z => tk(`M${z[0]} ${z[1]}Q${z[0] + 18} ${z[1] - 22} ${z[2]} ${z[3]}`, PIEL[2], 13) + e(z[2] + 3, z[3] - 13, 14, 14, '#C9485B') + tk(`M${z[2] + 3} ${z[3] - 27}q2 -7 8 -9`, '#55693F', 4)).join(''), oscurece: 1 },
    { x: 690, y: 440, rad: 85, mov: 'sway', d: mata(690, 500, 2.5, '#4F6A38') + mata(610, 504, 1.4, '#5F7A3F') + mata(770, 504, 1.5, '#5F7A3F') + [[660, 440], [716, 446]].map(z => e(z[0] - 8, z[1], 7, 8, '#FFFFFF') + e(z[0] + 8, z[1], 7, 8, '#FFFFFF') + `<circle class="oj" cx="${z[0] - 7}" cy="${z[1] + 1}" r="3.4" fill="#2a1a12"/><circle class="oj" cx="${z[0] + 9}" cy="${z[1] + 1}" r="3.4" fill="#2a1a12"/>`).join('') },
    { x: 640, y: 250, rad: 85, mov: 'calma', d: brillo(640, 270, 220) + brillo(640, 270, 120), linea: `<circle cx="640" cy="260" r="34"/>` + ln('M640 200V180M640 320V340M580 260H560M700 260H720M598 218L584 204M682 218L696 204M598 302L584 316M682 302L696 316') },
    { x: 770, y: 150, rad: 80, mov: 'pop', d: brillo(770, 150, 150) + estre(770, 150, 2) + ln('M770 200Q740 300 800 390', '#F2C14E', 5) }
  ] }
];

// on = lista de elementos despiertos (true = todos)
function escenaSVG(i, on = true, extra = '') {
  const E = ESCENAS[i];
  return `<svg viewBox="0 0 960 540" class="esc" data-e="${i}" role="group" aria-label="Escena de la lección ${i + 1}">${E.fondo}${E.orden.map(n => {
    const a = E.el[n], act = on === true || (on || []).includes(n);
    return `<g class="el ${act ? 'on' : ''}" data-n="${n}"><g class="lin">${a.linea || a.d}</g><g class="col">${a.fijo || ''}<g class="m">${a.d}</g></g></g>`;
  }).join('')}${E.marco || ''}${extra}</svg>`;
}
const recorte = (i, vb, on = true) => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${escenaSVG(i, on).replace('<svg viewBox="0 0 960 540"', '<svg viewBox="0 0 960 540" width="960" height="540"')}</svg>`;

// ---------- Iconos y piezas de actividades (100 x 100) ----------
const busto = (c, vb = '-46 -214 92 92') => `<svg x="0" y="0" width="100" height="100" viewBox="${vb}">${c}</svg>`;
const cuerpo = (n) => { const c = persona({ h: 200, t: '#EADFC8', piernas: '#5C4A3A', capa: '', cab: 1.12, piel: PIEL[2] }); const z = { frente: [[0, -196]], pecho: [[0, -122]], hombros: [[-23, -136], [23, -136]] }[n]; return busto(c + z.map(a => `<circle class="br" cx="${a[0]}" cy="${a[1]}" r="13" fill="#E3B04B" opacity=".75"/><circle cx="${a[0]}" cy="${a[1]}" r="8" fill="#9C3B28" stroke="#fff" stroke-width="3"/>`).join(''), '-56 -218 112 112'); };
const tresLuces = f => f.map((v, i) => { const x = [22, 50, 78][i]; return (v ? brillo(x, 50, 26) : '') + `<circle cx="${x}" cy="50" r="13" fill="${v ? '#F2C14E' : '#5b4a3e'}" stroke="#3A2A1E" stroke-width="2.5"/>`; }).join('');
const mapaDib = r(0, 0, 200, 160, 0, '#E9D3A2') + p('M0 120C50 90 90 130 130 96C160 74 180 84 200 70V100C180 108 160 104 140 122C100 156 60 120 0 150Z', '#3F7393') + ln('M20 34C60 20 70 70 100 60C140 46 130 24 176 34', '#9C3B28', 5) + casa(30, 44, .3) + templo(172, 40, .34) + arbol(76, 104, .3) + arbol(150, 142, .3) + cruz(104, 50, .22) + barco(60, 126, .24) + estre(178, 130, .7, '#C98A2B');
const ICO = {
  luz: () => brillo(50, 50, 50) + en(50, 50, .75, sol(0, 0, .8)),
  cruz: () => cruz(50, 74, .6), templo: () => templo(50, 88, .74), corazon: () => p('M50 86C6 54 14 18 36 18C46 18 50 28 50 32C50 28 54 18 64 18C86 18 94 54 50 86Z', '#C24B3A'),
  martillo: () => en(50, 54, 1, `<g transform="rotate(-35)">${r(-5, -20, 10, 62, 4, '#96602F')}${r(-24, -36, 48, 20, 4, '#7d858c')}</g>`),
  pan: () => panes(50, 54, 1), silla: () => tk('M30 14V86M30 52H70V86', '#8a552e', 9) + r(26, 46, 48, 11, 4, '#B5713A') + ln('M30 22H36M30 34H36', '#8a552e', 4),
  dibujo: () => r(14, 18, 72, 64, 3, '#FFFFFF') + casa(44, 74, .42) + `<circle cx="70" cy="34" r="8" fill="#E3B04B"/>` + r(76, 50, 7, 40, 2, '#C24B3A'),
  estrellas: () => r(6, 6, 88, 88, 16, '#22384f') + estre(34, 40, .9) + estre(68, 30, .6) + estre(62, 68, .75), angel: () => busto(alas() + persona({ h: 200, t: '#FBF4E2', pelo: '#9A6A34', corte: 'largo', nimbo: 1 }), '-80 -216 160 160'),
  libro: () => p('M50 28C36 16 20 18 10 22V80C22 74 38 76 50 86C62 76 78 74 90 80V22C80 18 64 16 50 28Z', '#F6EDDA') + ln('M50 28V86M20 36H40M20 48H40M60 36H80M60 48H80', '#7a5a3a', 3) + ln('M10 22V80C22 74 38 76 50 86C62 76 78 74 90 80V22', '#9C3B28', 4),
  manos: () => tk('M14 74Q34 80 50 66M86 74Q66 80 50 66', PIEL[1], 15) + panes(50, 48, .6), cielo: () => r(6, 6, 88, 88, 16, '#6FA6C4') + brillo(50, 30, 44) + nube(48, 66, .8),
  pajaro: () => ave(48, 56, .85, '#7FA3B8'), semillas: () => [[34, 40], [54, 32], [66, 52], [42, 62], [60, 72], [28, 60]].map(z => `<g transform="rotate(${z[0]} ${z[0]} ${z[1]})">${e(z[0], z[1], 10, 6, '#C98A2B')}</g>`).join(''),
  pez: () => pez(54, 50, .8), agua: () => olas(10, 40, 80, 40) + lineaOla(12, 56, 76) + lineaOla(12, 70, 76), flor: () => flor(50, 94, 1.6), sol: () => sol(50, 50, .78), oveja: () => oveja(44, 84, 1), hierba: () => tk('M20 88Q22 56 14 40M36 88Q38 44 32 24M52 88Q52 50 58 28M68 88Q68 56 80 40M82 88Q84 70 92 60', '#6E8A4A', 7),
  nino: () => busto(q('samuel', { h: 200, gafas: 0, pelo: PELO[0] }), '-50 -224 100 100'), familia: () => `<svg width="100" height="100" viewBox="-70 -160 140 140">${persona({ x: -26, h: 150, t: T4, velo: '', corte: 'largo', piel: PIEL[2], brazos: 'abraza' })}${persona({ x: 28, h: 104, t: T1, cab: 1.25, piel: PIEL[2] })}</svg>`,
  perro: () => perro(46, 92, .95), frente: () => cuerpo('frente'), pecho: () => cuerpo('pecho'), hombros: () => cuerpo('hombros'),
  luces: () => tresLuces([1, 1, 1]), luces1: () => tresLuces([1, 0, 1]), luces2: () => en(0, 14, 1, tresLuces([1, 0, 1])) + ln('M12 30Q50 4 88 30', '#E3B04B', 5),
  bautismo: () => p('M14 40H86C84 62 68 70 58 72V84H70V92H30V84H42V72C32 70 16 62 14 40Z', '#D9CBB0') + e(50, 40, 36, 9, '#3F7393') + tk('M62 10Q50 14 50 34', '#8FC0D4', 6), premio: () => p('M28 16H72V40C72 58 60 64 50 64S28 58 28 40Z', '#E3B04B') + tk('M28 24H14Q14 46 32 46M72 24H86Q86 46 68 46', '#C98A2B', 6) + r(44, 62, 12, 16, 0, '#C98A2B') + r(30, 78, 40, 11, 3, '#8a552e'),
  jardin: () => arbol(50, 92, .68, '#5F7A3F', '#C9485B') + flor(18, 94, .6) + flor(84, 94, .6, '#7A4B73'), serpiente: () => serpiente(48, 52, .95), fruto: () => e(50, 56, 26, 26, '#C9485B') + tk('M50 32Q52 18 60 14', '#55693F', 5) + p('M54 26Q72 12 80 24Q68 36 54 26Z', '#6E8A4A'), arbusto: () => mata(50, 90, 1.1) + [[36, 58], [64, 60]].map(z => e(z[0] - 5, z[1], 5, 6, '#FFFFFF') + e(z[0] + 6, z[1], 5, 6, '#FFFFFF') + `<circle cx="${z[0] - 4}" cy="${z[1]}" r="2.4" fill="#2a1a12"/><circle cx="${z[0] + 7}" cy="${z[1]}" r="2.4" fill="#2a1a12"/>`).join(''),
  estrella: () => brillo(50, 50, 50) + estre(50, 52, 1.7), encuentro: () => `<svg width="100" height="100" viewBox="230 316 170 170">${ESCENAS[4].el[0].d}</svg>`, casa: () => `<svg width="100" height="100" viewBox="590 110 200 230">${ESCENAS[4].el[4].d}</svg>`, abrazo: () => `<svg width="100" height="100" viewBox="710 340 160 160">${ESCENAS[4].el[5].d}</svg>`,
  adaneva: () => `<svg width="100" height="100" viewBox="180 310 180 190">${ESCENAS[5].el[0].d.slice(ESCENAS[5].el[0].d.indexOf('<g transform="translate(236'))}</svg>`, maria: () => busto(q('maria', { h: 200 }), '-52 -214 104 104'), jesus: () => busto(q('jesus', { h: 200 }), '-52 -214 104 104')
};
function ico(n) {
  if (!n) return '';
  if (/^mapa/.test(n)) { const i = +n[4]; return `<svg class="ico" viewBox="${i % 2 * 100} ${(i >> 1) * 80} 100 80" aria-hidden="true">${mapaDib}</svg>`; }
  return `<svg class="ico" viewBox="0 0 100 100" aria-hidden="true">${ICO[n]()}</svg>`;
}
const retrato = n => n == 'Narra' ? `<svg viewBox="-60 -70 130 120" aria-hidden="true">${lampara(0, 0, 1)}</svg>` : `<svg viewBox="-48 -216 96 96" aria-hidden="true">${q(n == 'San Juan Bosco' ? 'bosco' : n, { h: 200 })}</svg>`;

// ---------- Estampas, vida y oración ----------
const ESTAMPA = [
  () => `<svg viewBox="0 0 300 380"><rect width="300" height="380" fill="url(#cielo)"/>${brillo(150, 160, 190)}<path d="M0 320Q150 260 300 320V380H0Z" fill="${C('#7D9450')}"/>${cruz(150, 270, 1.35)}${flor(70, 340, .9)}${flor(230, 344, .9, '#E9DFC8')}${flor(110, 362, .7, '#7A4B73')}</svg>`,
  () => recorte(1, '330 90 300 290'), () => recorte(2, '330 60 330 440'), () => recorte(3, '350 70 260 420'), () => recorte(4, '330 60 280 440'),
  () => `<svg viewBox="0 0 300 380"><rect width="300" height="380" fill="#22384f"/>${brillo(150, 90, 200)}${estre(150, 90, 3)}${[[50, 60], [250, 50], [70, 170], [240, 180]].map(z => estre(z[0], z[1], .5)).join('')}<path d="M0 300Q150 250 300 300V380H0Z" fill="${C('#55693F')}"/><path d="M120 380Q170 330 140 270H160Q200 330 180 380Z" fill="${C('#D9BC84')}"/></svg>`
];
const barrio = `<rect width="960" height="540" fill="url(#cielo)"/><path d="M0 330L160 170L300 290L470 130L640 280L780 190L960 320V540H0Z" fill="${'#6E8A6A'}"/><rect y="420" width="960" height="120" fill="#CDB288"/><path d="M0 420H960" stroke="#a58a60" stroke-width="6"/>`;
const casaC = (x, c, t) => en(x, 424, 1.7, casa(0, 0, 1, c, t));
const cuarto = `<rect width="960" height="540" fill="#EBD3B0"/><rect y="410" width="960" height="130" fill="#A8794A"/><rect y="400" width="960" height="12" fill="#7A4B2A"/><rect x="120" y="90" width="170" height="150" rx="6" fill="#fff"/><rect x="132" y="102" width="146" height="126" fill="#8FC0D4"/><path d="M205 102V228M132 165H278" stroke="#fff" stroke-width="8"/>`;
const VIDA = [
  () => barrio + casaC(150, '#E9C46A', '#9C3B28') + r(560, 190, 320, 236, 6, '#F0E2C4') + r(540, 176, 360, 26, 6, '#9C3B28') + r(680, 292, 90, 134, 6, '#2C4A66') + r(590, 240, 60, 60, 4, '#8FC0D4') + r(800, 240, 60, 60, 4, '#8FC0D4') + `<text x="720" y="272" text-anchor="middle" font-family="Andika" font-weight="700" font-size="30" fill="#3A2A1E">Escuela</text>` + q('tomas', { x: 460, y: 506, h: 250, triste: 1 }),
  () => barrio + casaC(150, '#7FA3B8', '#9C3B28') + casaC(820, '#E9C46A', '#B5654A') + arbol(480, 440, 1.4) + q('valentina', { x: 380, y: 512, h: 250, brazos: 'da' }) + persona({ x: 590, y: 512, h: 246, t: '#3F7393', piernas: '#6B5A48', pelo: PELO[0], cab: 1.18, piel: PIEL[4], brazos: 'saluda', gira: 1 }),
  () => barrio + arbol(640, 480, 2.5) + en(640, 366, 1.3, p('M-40 0Q0 34 40 0Q20 8 0 6Q-20 8 -40 0Z', '#8a552e') + e(-12, -4, 10, 10, '#7FA3B8') + e(12, -4, 10, 10, '#7FA3B8') + p('M-14 -10L-10 -20L-6 -10ZM10 -10L14 -20L18 -10Z', '#E3B04B')) + q('samuel', { x: 400, y: 510, h: 240, brazos: 'senala' }),
  () => barrio + casaC(140, '#B5654A', '#7A4B2A') + casaC(840, '#6E8A7A', '#9C3B28') + q('juana', { x: 380, y: 512, h: 262, brazos: 'da' }) + persona({ x: 590, y: 512, h: 250, t: '#C98A2B', piernas: '#3a3f4a', pelo: PELO[2], cab: 1.16, piel: PIEL[1], brazos: 'saluda', gira: 1 }),
  () => cuarto + r(600, 330, 260, 18, 4, '#8a552e') + r(620, 346, 18, 130, 2, '#6b4326') + r(824, 346, 18, 130, 2, '#6b4326') + p('M560 500L580 470L596 496ZM610 506L640 480L650 508ZM530 508L546 488L556 510Z', '#CFE3E6') + q('tomas', { x: 420, y: 510, h: 256, triste: 1 }) + perro(230, 510, 1.1, '#C99A62'),
  () => cuarto + r(620, 370, 300, 60, 8, '#9C3B28') + r(610, 300, 20, 190, 4, '#6b4326') + r(640, 340, 80, 36, 14, '#FFFFFF') + en(540, 470, 1, `<g transform="rotate(14)">${r(-50, -36, 100, 72, 3, '#8a552e')}${r(-40, -26, 80, 52, 1, '#8FC0D4')}${ln('M-30 -22L4 6L-8 24M4 6L36 -10', '#3A2A1E', 3)}</g>`) + q('valentina', { x: 390, y: 510, h: 256, triste: 1 })
];
const vidaSVG = i => `<svg viewBox="0 0 960 540" role="img" aria-label="Situación de la vida diaria">${VIDA[i]()}</svg>`;
function oracionSVG(i, av) {
  const nocheF = `<rect width="960" height="540" fill="url(#roca)"/>`;
  const f = [
    () => nocheF + brillo(480, 210, 330) + cruz(480, 300, 1.7),
    () => nocheF + brillo(480, 210, 330) + pergamino(440, 220, 1.6) + lampara(650, 300, 1.2),
    () => `<svg width="960" height="540" viewBox="0 0 960 540">${escenaSVG(2)}</svg><rect width="960" height="540" fill="#FFC871" opacity=".18"/>`,
    () => nocheF + brillo(480, 170, 380) + olas(-10, 330, 1000, 220) + lineaOla(60, 370, 840) + lineaOla(140, 410, 680) + `<ellipse cx="480" cy="370" rx="150" ry="14" fill="#FFF3C4" opacity=".6"/>`,
    () => nocheF + [0, 1, 2, 3].map(k => `<path d="M${120 + k * 90} 520V${220 + k * 34}Q480 ${30 + k * 70} ${840 - k * 90} ${220 + k * 34}V520Z" fill="${tono('#5a3424', k * .12)}"/>`).join('') + brillo(480, 340, 170) + [180, 780].map(x => lampara(x, 260, .8)).join(''),
    () => `<rect width="960" height="540" fill="#22384f"/>` + brillo(480, 130, 330) + estre(480, 130, 2.6) + `<path d="M0 430Q480 340 960 430V540H0Z" fill="${C('#55693F')}"/><path d="M420 540Q520 460 470 390H490Q570 460 540 540Z" fill="${C('#D9BC84')}"/>`
  ][i]();
  return `<svg viewBox="0 0 960 540" role="img" aria-label="Imagen quieta para rezar">${f}${q('savio', { x: 250, y: 520, h: 190, rodillas: av ? 0 : 0, piernas: '', t: '#4A3A2E', rodillas: 1, brazos: 'reza', ojos: 0 })}${perro(120, 524, .9, '#8D9096', 1)}</svg>`;
}
