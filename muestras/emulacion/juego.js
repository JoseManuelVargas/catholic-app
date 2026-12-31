// Emulación para validar el recorrido. Es una referencia de diseño, no el código del juego.
{
const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const app = $('#app'), capa = $('#capa');
const GUIA = 'San Juan Bosco';
const MOMENTOS = ['Repaso', 'Relato', 'Descubrimiento', 'Práctica', 'Memoria', 'Vida', 'Oración', 'Cierre'];
const NOMBRE = {
  'M01-L01-A01': 'El nombre escondido', 'M01-L01-A02': 'Trazar la señal de la cruz', 'M01-L01-A03': 'A quién nombramos',
  'M01-L02-A01': 'El mapa en pedazos', 'M01-L02-A02': 'Las doce piedras', 'M01-L02-A03': 'De quién habla cada frase',
  'M01-L03-A01': 'Hecho o creado', 'M01-L03-A02': 'Para qué me creó Dios', 'M01-L03-A03': 'Dios cuida de todos',
  'M01-L04-A01': 'Verdad o corregir', 'M01-L04-A02': 'Completar el Gloria', 'M01-L04-A03': 'Buscar en el Jordán',
  'M01-L05-A01': 'Ángel, niño y perro', 'M01-L05-A02': 'El camino de Tobías', 'M01-L05-A03': 'La prueba de los ángeles',
  'M01-L06-A01': 'Encender la lámpara', 'M01-L06-A02': 'Ordenar la historia', 'M01-L06-A03': 'La estrella de la promesa'
};
const LUGAR = ['La casa de Antioquía', 'Entrada de la catacumba', 'Primera sala', 'Sala del agua', 'Galería larga', 'Última sala'];
const NUM = ['Una', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve', 'Diez', 'Once', 'Doce'];
const SVGI = {
  voz: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12v8h5l7 6V6l-7 6zM21 11q4 5 0 10M25 7q8 9 0 18"/></svg>',
  pausa: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 7v18M21 7v18"/></svg>',
  atras: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M20 6L9 16l11 10"/></svg>'
};
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const mezcla = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pausa = ms => { const t = turno; return new Promise(ok => setTimeout(() => t == turno && ok(), ms)); };
const hoy = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

// ---------- Estado ----------
let S = { v: 1, perfiles: [], act: 0, cfg: { voz: 1, son: 1, letra: 1, limite: 0, mov: 1 }, rev: 0 };
const CLAVE = 'ruta-credo-emulacion';
const guarda = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch (_) {} };
const P = () => S.perfiles[S.act];
const nuevoPerfil = () => ({ apodo: '', av: { f: 0, piel: 2, pelo: 0, corte: 0, ropa: 1, cabeza: 1, apoyo: 0 }, pos: {}, hechas: {}, res: {}, cierre: 0, dia: { f: hoy(), n: 0 } });
const abierta = i => S.rev || i == 0 || P().hechas[LECCIONES[i - 1].id];
const aplica = () => { document.documentElement.style.setProperty('--esc', S.cfg.letra); document.body.classList.toggle('sinmov', !S.cfg.mov); };

// ---------- Voz y sonido ----------
let ultimo = ['', ''];
const TONO = { 'Santa Inés': [1.35, 1], 'Santa Cecilia': [1.2, .98], 'San Ireneo': [.75, .9], 'San Calixto': [.85, .92], 'San Justino': [.9, .94], 'San Bernabé': [.95, .95], Narra: [1.05, .95] };
let voces = [];
const cargaVoces = () => { try { voces = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)).sort((a, b) => pref(a) - pref(b)); } catch (_) {} };
const pref = v => { const i = ['es-CO', 'es-MX', 'es-US', 'es-419'].indexOf(v.lang.replace('_', '-')); return i < 0 ? 9 : i; };
try { cargaVoces(); speechSynthesis.addEventListener('voiceschanged', cargaVoces); } catch (_) {}
const calla = () => { try { speechSynthesis.cancel(); } catch (_) {} };
function decir(quien, textos, alEmpezar) {
  calla();
  if (!S.cfg.voz) return;
  try {
    [].concat(textos).forEach((t, i) => {
      const u = new SpeechSynthesisUtterance(t.replace(/[«»]/g, '').replace(/…/g, '.')), z = TONO[quien] || [1, .95];
      u.lang = 'es-CO'; if (voces[0]) { u.voice = voces[0]; u.lang = voces[0].lang; }
      u.pitch = z[0]; u.rate = z[1];
      if (alEmpezar) { u.onstart = () => alEmpezar(i, 1); u.onend = () => alEmpezar(i, 0); }
      speechSynthesis.speak(u);
    });
  } catch (_) {}
}
let ac;
function nota(f, t = 0, dur = .5, tipo = 'sine', vol = .13) {
  if (!S.cfg.son) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state == 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), z = ac.currentTime + t;
    o.type = tipo; o.frequency.setValueAtTime(f, z); g.gain.setValueAtTime(0, z); g.gain.linearRampToValueAtTime(vol, z + .02); g.gain.exponentialRampToValueAtTime(.0008, z + dur);
    o.connect(g).connect(ac.destination); o.start(z); o.stop(z + dur + .05);
  } catch (_) {}
}
const ESCALA = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880, 1047, 1175];
const SON = {
  hop: () => { nota(330, 0, .18, 'triangle'); nota(440, .12, .3, 'triangle'); }, sway: () => { nota(220, 0, .8); nota(294, .15, .8); },
  pop: () => { nota(523, 0, .8); nota(784, .1, 1); }, vuela: () => [880, 1047, 988, 1175].forEach((f, i) => nota(f, i * .11, .16)),
  baja: () => [784, 659, 523].forEach((f, i) => nota(f, i * .2, .7)), calma: () => [262, 330, 392].forEach(f => nota(f, 0, 2.4, 'sine', .07)),
  bien: () => { nota(523, 0, .3, 'triangle'); nota(659, .1, .3, 'triangle'); nota(784, .2, .5, 'triangle'); }, casi: () => nota(247, 0, .35, 'triangle', .08), toca: () => nota(392, 0, .15, 'triangle', .08),
  viaje: () => [262, 330, 392, 523, 440, 392, 523].forEach((f, i) => nota(f, i * .22, .7, 'triangle', .1))
};

// ---------- Estructura común ----------
let turno = 0;
const nuevoTurno = () => { turno++; calla(); capa.hidden = true; capa.innerHTML = ''; return turno; };
const espera = f => { const t = turno; return new Promise(ok => f(v => { if (t == turno) ok(v); })); };
function dialogo(html) { capa.innerHTML = `<div role="dialog" aria-modal="true">${html}</div>`; capa.hidden = false; const b = $('button', capa); if (b) b.focus(); }
const cierra = () => { capa.hidden = true; capa.innerHTML = ''; };
const barra = (medio, izq, der = '') => `<header id="bar"><button class="ic" id="izq" aria-label="${izq[1]}">${SVGI[izq[0]]}</button>${medio}${der}</header>`;

function panel(quien, texto, { ops = '', voz = texto, alEmpezar } = {}) {
  ultimo = [quien, voz];
  $('#panel').innerHTML = `<div class="dice"><div class="ret">${retrato(quien)}</div><div class="txt" aria-live="polite"><small>${quien == 'Narra' ? 'La historia' : quien}</small><p>${[].concat(texto).join(' ')}</p></div><button class="oir" aria-label="Oír otra vez">${SVGI.voz}</button></div>${ops ? `<div class="ops">${ops}</div>` : ''}`;
  $('.oir').onclick = () => { S.cfg.voz ? decir(...ultimo) : (S.cfg.voz = 1, decir(...ultimo), S.cfg.voz = 0); };
  $('#panel').scrollTop = 0;
  decir(quien, voz, alEmpezar);
}
async function linea(quien, texto, boton = 'Seguir') {
  panel(quien, texto, { ops: `<button class="b" data-seguir>${boton}</button>` });
  await espera(ok => $('[data-seguir]').onclick = ok);
}
function escena(html, todo = 0) { mide.disconnect(); mide.observe($('#stage')); $('#stage').innerHTML = `<div id="vista" class="${todo ? 'todo' : ''}">${html}</div>`; }
let foco = 480;
const mide = new ResizeObserver(() => { if ($('#vista')) centra(foco, 0); });
function centra(x, suave = 1) { foco = x; const v = $('#vista'), s = v && v.firstElementChild; if (s) v.scrollTo({ left: x / 960 * s.clientWidth - v.clientWidth / 2, behavior: suave && S.cfg.mov ? 'smooth' : 'auto' }); }
function tablero(html) { let t = $('#tab'); if (!t) { t = document.createElement('div'); t.id = 'tab'; $('#stage').append(t); } t.innerHTML = `<div class="tb">${html}</div>`; t.scrollTop = 0; return t; }
const quitaTablero = () => { const t = $('#tab'); if (t) t.remove(); };

// Escalera de ayuda: pista, ejemplo, respuesta
class Ayuda {
  constructor(a) { this.a = a; this.err = 0; }
  fallo(extra) { this.err++; SON.casi(); panel(GUIA, extra || [this.a.pista, this.a.ejemplo, this.a.resp][Math.min(this.err, 3) - 1]); return this.err; }
}

async function pregunta(quien, q, ops, { iconos } = {}) { // ops: [texto, respuesta]; la primera es la correcta
  let err = 0; const orden = mezcla(ops.map((_, i) => i));
  const lee = (k, on) => { if (k) { const b = $$('.op')[k - 1]; if (b) b.classList.toggle('lee', !!on); } };
  panel(quien, q, { ops: orden.map(i => `<button class="op" data-i="${i}">${iconos ? ico(iconos[i]) : ''}<span>${ops[i][0]}</span></button>`).join(''), voz: [[].concat(q).join(' '), ...orden.map(i => ops[i][0])], alEmpezar: lee });
  await espera(ok => $$('.op').forEach(b => b.onclick = () => {
    const i = +b.dataset.i, t = $('.dice p');
    if (i) {
      err++; SON.casi(); b.classList.add('mal'); setTimeout(() => b.classList.add('fuera'), 380); b.disabled = true;
      t.textContent = ops[i][1] || 'Casi. Mira la otra respuesta.'; ultimo = [quien, t.textContent]; decir(...ultimo);
    } else { SON.bien(); $$('.op').forEach(o => { o.disabled = true; if (o != b) o.classList.add('fuera'); }); b.classList.add('bien'); setTimeout(ok, 550); }
  }));
  if (ops[0][1]) await linea(quien, ops[0][1]);
  return err;
}

// ---------- Actividades ----------
const JUEGOS = {
  async letras(a, m) {
    const H = new Ayuda(a), hay = new Set();
    const t = tablero(`<div class="letras">${[...m.palabra].map((l, i) => `<button data-i="${i}" aria-label="Letra ${l}">${l}</button>`).join('')}</div>`);
    await espera(ok => $$('.letras button', t).forEach(b => b.onclick = () => {
      const i = +b.dataset.i;
      if (hay.has(i)) return;
      if (m.ok.includes(i)) { hay.add(i); b.classList.add('si'); b.classList.remove('pi'); nota(ESCALA[hay.size + 1], 0, .5, 'triangle'); }
      else { const n = H.fallo(); const f = m.ok.find(k => !hay.has(k)); $$('.letras button', t)[f].classList.add('pi'); if (n > 2) m.ok.forEach(k => { hay.add(k); $$('.letras button', t)[k].classList.add('si'); }); }
      if (hay.size == m.ok.length) setTimeout(ok, 800);
    }));
    return H.err;
  },

  async trazar(a) {
    const H = new Ayuda(a);
    const F = [{ n: 'Signarse', v: ['Por la señal de la Santa Cruz,', 'de nuestros enemigos', 'líbranos, Señor, Dios nuestro.'], p: [[0, -192], [0, -157], [0, -114]], cr: 1 }, { n: 'Santiguarse', v: ['En el nombre del Padre,', 'y del Hijo,', 'y del Espíritu', 'Santo. Amén.'], p: [[0, -188], [0, -112], [-34, -138], [34, -138]], cr: 0 }];
    for (let ronda = 0; ronda < 3; ronda++) for (const f of F) {
      const guia = ronda == 0; let n = 0, ayuda = guia, base = H.err;
      const t = tablero(`<p class="gra" style="font-size:20px">${f.n}. ${guia ? 'Con guía' : 'Ahora, sin guía'} (${ronda + 1} de 3)</p><svg id="tz" viewBox="-80 -216 160 128" style="height:min(46vh,360px);width:100%;touch-action:none"></svg><p class="gra" id="voz">&nbsp;</p>`);
      const pinta = () => {
        $('#tz').innerHTML = peregrino(P().av, { h: 200, espalda: 1, gorro: '', silla: 0, brazos: 'abajo' }) +
          (f.cr ? f.p.slice(0, n).map(z => ln(`M${z[0]} ${z[1] - 9}V${z[1] + 9}M${z[0] - 8} ${z[1] - 1}H${z[0] + 8}`, '#FFD35C', 4)).join('') : (n > 1 ? ln(`M0 -188V-112`, '#FFD35C', 5) : '') + (n > 3 ? ln('M-34 -138H34', '#FFD35C', 5) : '')) +
          (ayuda && n && n < f.p.length ? `<path d="M${f.p[n - 1]}L${f.p[n]}" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 4" fill="none"/>` : '') +
          f.p.map((z, i) => `<g data-i="${i}" role="button" tabindex="0" aria-label="${['Frente', f.cr ? 'Boca' : 'Pecho', f.cr ? 'Pecho' : 'Hombro izquierdo', 'Hombro derecho'][i]}" style="cursor:pointer"><circle cx="${z[0]}" cy="${z[1]}" r="15" fill="#fff" opacity="0"/><circle cx="${z[0]}" cy="${z[1]}" r="8.5" fill="${i < n ? '#55693F' : '#FFF8E8'}" stroke="#3A2A1E" stroke-width="2"/>${ayuda && i >= n ? `<text x="${z[0]}" y="${z[1] + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#3A2A1E" pointer-events="none">${i + 1}</text>` : ''}</g>`).join('') +
          (ayuda && n < f.p.length ? `<circle class="aro" cx="${f.p[n][0]}" cy="${f.p[n][1]}" r="14" fill="none" stroke="#E3B04B" stroke-width="4"/>` : '');
      };
      pinta();
      await espera(ok => {
        const z = $('#tz'); let baja = 0;
        const paso = i => { $('#voz').textContent = f.v[i]; decir(GUIA, f.v[i]); nota(ESCALA[i + 3], 0, .5, 'triangle'); n++; pinta(); if (n == f.p.length) { z.onpointerdown = z.onpointermove = null; setTimeout(ok, 1500); } };
        const toca = i => { if (i == n) paso(i); else if (i > n) { if (guia) panel(GUIA, a.pista); else { H.fallo(!f.cr && i == 3 && n == 2 ? 'Casi. Primero va el hombro izquierdo.' : ''); if (H.err - base > 0) ayuda = true; pinta(); } } };
        const cual = ev => { const g = document.elementFromPoint(ev.clientX, ev.clientY), k = g && g.closest('[data-i]'); return k ? +k.dataset.i : -1; };
        z.onpointerdown = ev => { baja = 1; const i = cual(ev); if (i >= 0) toca(i); };
        z.onpointermove = ev => { if (baja && ev.buttons && cual(ev) == n && n < f.p.length) paso(n); };
        z.onkeydown = ev => { const k = ev.target.closest('[data-i]'); if (k && (ev.key == 'Enter' || ev.key == ' ')) { ev.preventDefault(); const i = +k.dataset.i; toca(i); const s = $(`[data-i="${Math.min(n, f.p.length - 1)}"]`, z); if (s) s.focus(); } };
      });
    }
    return H.err;
  },

  async colocar(a, m) {
    const H = new Ayuda(a), n = m.piezas.length, puesta = {}, malas = new Set(); let sel = null;
    if (m.previo) {
      const t = tablero(`<svg class="dib" viewBox="0 0 420 220"><rect width="420" height="220" rx="14" fill="url(#cielo)"/><rect y="170" width="420" height="50" fill="#7D9450"/><g fill="none" stroke="#3A2A1E" stroke-width="3" stroke-dasharray="7 8"><path d="M150 176V110H270V176ZM136 112L210 66L284 112Z"/></g></svg><div class="ops"><button class="b" id="cons">Construir</button></div>`);
      panel(GUIA, [a.instr[0], a.instr[1]]);
      let k = 0;
      await espera(ok => $('#cons', t).onclick = () => { SON.casi(); k++; panel(GUIA, k == 1 ? 'No pasa nada. Prueba otra vez.' : 'Sin materiales no podemos construir.'); if (k > 1) { $('#cons', t).disabled = true; setTimeout(ok, 1800); } });
      panel(GUIA, a.instr[2]);
    }
    const t = tablero(`<div class="cas ${m.forma}">${m.casillas.map((c, i) => `<button class="ca" data-s="${i}">${m.forma == 'orden' ? `<span class="cap">${i + 1}</span>` : ''}${ico(c.i)}${c.t ? `<span class="cap">${c.t}</span>` : ''}<span class="hu" style="display:contents"></span></button>`).join('')}</div><div class="pzs ${m.forma == 'mapa' ? 'mp' : ''}">${mezcla(m.piezas.map((_, i) => i)).map(i => `<button class="pz" data-p="${i}" ${m.piezas[i].t ? '' : `aria-label="Pieza ${i + 1}"`}>${ico(m.piezas[i].i)}${m.piezas[i].t ? `<span>${m.piezas[i].t}</span>` : ''}</button>`).join('')}</div>`);
    const pz = i => $(`[data-p="${i}"]`, t), ca = i => $(`[data-s="${i}"]`, t);
    const marca = () => { $$('.pz', t).forEach(b => b.classList.toggle('sel', +b.dataset.p === sel)); };
    const pon = i => { if (puesta[i]) return; puesta[i] = 1; const b = pz(i); b.classList.remove('sel'); b.classList.add('puesta'); const s = document.createElement('span'); s.className = b.className; s.dataset.p = i; s.innerHTML = b.innerHTML; b.remove(); $('.hu', ca(m.piezas[i].g)).append(s); $$('.ca', t).forEach(c => c.classList.remove('pista')); };
    await espera(ok => {
      const fin = () => Object.keys(puesta).length == n && setTimeout(ok, 900);
      const intenta = (i, s) => {
        sel = null; marca();
        if (m.forma != 'grupos' && $('.pz', ca(s))) return;
        if (m.piezas[i].g == s) { nota(ESCALA[Object.keys(puesta).length + 2], 0, .5, 'triangle'); pon(i); return fin(); }
        malas.add(i); const b = pz(i); b.classList.remove('mal'); void b.offsetWidth; b.classList.add('mal');
        const k = H.fallo();
        if (k == 1) { m.forma == 'orden' && !puesta[0] ? pon(0) : ca(m.piezas[i].g).classList.add('pista'); }
        else if (k == 2) pon(puesta[m.ej] ? i : m.ej);
        else m.piezas.forEach((_, j) => pon(j));
        fin();
      };
      $$('.pz', t).forEach(b => {
        const i = +b.dataset.p; let x0, y0, cl;
        b.onpointerdown = ev => { x0 = ev.clientX; y0 = ev.clientY; b.setPointerCapture(ev.pointerId); };
        b.onpointermove = ev => { if (x0 === undefined || !ev.buttons) return; if (!cl && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 10) { cl = b.cloneNode(true); cl.className = 'pz sel vuela-pz'; cl.style.width = b.offsetWidth + 'px'; document.body.append(cl); b.style.opacity = .3; } if (cl) { cl.style.left = ev.clientX - b.offsetWidth / 2 + 'px'; cl.style.top = ev.clientY - b.offsetHeight / 2 + 'px'; } };
        b.onpointerup = b.onpointercancel = ev => { x0 = undefined; if (!cl) return; cl.remove(); cl = null; b.style.opacity = ''; b.dataset.arr = 1; setTimeout(() => delete b.dataset.arr, 50); const d = ev.type == 'pointerup' && document.elementFromPoint(ev.clientX, ev.clientY), c = d && d.closest('.ca'); if (c && t.contains(c)) intenta(i, +c.dataset.s); };
        b.onclick = () => { if (b.dataset.arr || puesta[i]) return; SON.toca(); sel = sel === i ? null : i; marca(); if (sel !== null && m.piezas[i].t) decir(GUIA, m.piezas[i].t); };
      });
      $$('.ca', t).forEach(c => c.onclick = () => { if (sel !== null) intenta(sel, +c.dataset.s); else { const z = m.casillas[+c.dataset.s].t; if (z) decir(GUIA, z); } });
    });
    if (m.toca) {
      panel(GUIA, m.toca[0]);
      await espera(ok => $$('.ca', t).forEach(c => c.onclick = () => { if (+c.dataset.s == m.toca[1]) { SON.bien(); c.classList.add('sel'); setTimeout(ok, 700); } else { SON.casi(); panel(GUIA, 'Mira otra vez las escenas.'); ca(m.toca[1]).classList.add('pista'); } }));
    }
    return m.min ? Math.max(H.err > 2 ? 3 : 0, malas.size - (n - m.min)) : H.err;
  },

  async piedras(a, m) {
    const pos = [...Array(m.total)].map((_, i) => [50 + (i % 6) * 100 + (i > 5 ? 0 : 0), i < 6 ? 70 + Math.sin(i) * 16 : 176 + Math.sin(i) * 16]).map((z, i) => i > 5 ? [600 - z[0], z[1]] : z);
    const t = tablero(`<svg id="pi" viewBox="0 0 600 240" style="width:100%"><path d="M0 74H520C600 76 600 176 520 176H0" fill="none" stroke="#D9BC84" stroke-width="74"/>${pos.map((z, i) => `<g data-i="${i}" role="button" tabindex="0" aria-label="Hueco ${i + 1}" style="cursor:pointer"><ellipse cx="${z[0]}" cy="${z[1]}" rx="36" ry="28" fill="#8a6a45" stroke="#5b3f26" stroke-width="3" stroke-dasharray="6 6"/><g class="pd"></g></g>`).join('')}</svg><p class="gra" id="cta">Toca un hueco</p>`);
    let n = 0; const H = $$('#pi>[data-i]', t);
    await espera(ok => H.forEach((g, i) => { const f = () => { if (g.dataset.ok) return; g.dataset.ok = 1; const z = pos[i]; n++; $('.pd', g).innerHTML = e(z[0], z[1], 38, 30, '#B9AF9C') + `<text x="${z[0]}" y="${z[1] + 10}" text-anchor="middle" font-size="28" font-weight="700" fill="#3A2A1E">${n}</text>`; nota(ESCALA[n - 1], 0, .6, 'triangle'); $('#cta', t).textContent = NUM[n - 1]; decir(GUIA, NUM[n - 1]); if (n == m.total) setTimeout(ok, 1200); }; g.onclick = f; g.onkeydown = ev => { if (ev.key == 'Enter' || ev.key == ' ') { ev.preventDefault(); f(); } }; }));
    return 0;
  },

  async verdad(a, m) {
    const H = new Ayuda(a), malas = new Set();
    for (const k of mezcla(m.frases.map((_, i) => i))) {
      const [f, v] = m.frases[k];
      const t = tablero(`<p class="gra">${f}.</p><div class="ops"><button class="b v" data-v="1">Es verdad</button><button class="b" data-v="0">Hay que corregirla</button></div>`);
      decir(GUIA, f);
      const salir = await espera(ok => $$('[data-v]', t).forEach(b => b.onclick = () => {
        if (+b.dataset.v == v) { SON.bien(); $$('[data-v]', t).forEach(z => z.disabled = true); const j = k == 3; if (j) panel(GUIA, 'Jesús no es una parte. Es Dios entero.'); setTimeout(() => ok(0), j ? 2600 : 800); }
        else { malas.add(k); if (H.fallo() > 2) { b.disabled = true; setTimeout(() => ok(1), 2600); } }
      }));
      if (salir) break;
    }
    return Math.max(H.err > 2 ? 3 : 0, malas.has(m.clave) ? 1 : 0, malas.size - (m.frases.length - m.min));
  },

  async completar(a, m) {
    const H = new Ayuda(a); let cuenta = 0;
    for (const letras of m.otras ? [0] : [1, 0]) {
      const ini = H.err; let n = 0;
      const t = tablero(`<p class="frase">${m.texto.map((x, i) => x + (i < m.palabras.length ? `<span class="hueco" data-h="${i}">${letras ? m.palabras[i].split(' ').map(w => w[0] + '…').join(' ') : '&nbsp;'}</span>` : '')).join('')}</p><div class="pzs">${mezcla([...m.palabras, ...(m.otras || [])]).map(w => `<button class="pz" data-w="${w}">${w}</button>`).join('')}</div>`);
      if (!letras && !m.otras) panel(GUIA, 'Otra vez, ahora sin letras de ayuda.');
      const hu = i => $(`[data-h="${i}"]`, t); hu(0).classList.add('sel');
      const pon = () => { const h = hu(n); h.textContent = m.palabras[n]; h.className = 'hueco lleno'; $(`[data-w="${m.palabras[n]}"]`, t).style.visibility = 'hidden'; n++; if (hu(n)) hu(n).classList.add('sel'); };
      await espera(ok => $$('[data-w]', t).forEach(b => b.onclick = () => {
        if (n >= m.palabras.length) return;
        if (b.dataset.w == m.palabras[n]) { nota(ESCALA[n + 3], 0, .5, 'triangle'); pon(); }
        else { b.classList.remove('mal'); void b.offsetWidth; b.classList.add('mal'); const k = H.fallo(m.otras ? 'Casi. Prueba con otra palabra.' : ''); if (k == 2 && !m.otras) pon(); if (k > 2) while (n < m.palabras.length) pon(); }
        if (n == m.palabras.length) { decir(GUIA, m.texto.map((x, i) => x + (m.palabras[i] || '')).join('')); setTimeout(ok, 2200); }
      }));
      cuenta = H.err - ini;
    }
    return cuenta;
  },

  async buscar(a, m, i) {
    const H = new Ayuda(a);
    escena(escenaSVG(i, true)); quitaTablero(); panel(GUIA, a.instr); centra(480, 0);
    await pausa(1800);
    for (const [k, q, r] of m.puntos) {
      panel(GUIA, q); let marcado = 0;
      await espera(ok => $('#vista>svg').onclick = ev => {
        const z = punto(ev), E = ESCENAS[i].el, d = E[k], cerca = Math.hypot(z.x - d.x, z.y - d.y), otro = m.puntos.some(p => p[0] != k && Math.hypot(z.x - E[p[0]].x, z.y - E[p[0]].y) < cerca);
        if (cerca < d.rad * 1.3 && !otro) { mueve(k); SON[d.mov](); $$('.aro').forEach(x => x.remove()); $('#vista>svg').onclick = null; panel(GUIA, r); setTimeout(ok, 2400); }
        else { H.fallo(); if (!marcado) { marcado = 1; aro(d); centra(d.x); } }
      });
    }
    return H.err;
  },

  async varios(a, m) {
    const H = new Ayuda(a);
    for (const [q, bien] of m.rondas) {
      const t = tablero(`<p class="gra">${q}</p><div class="cas filas">${m.quien.map((w, i) => `<button class="ca" data-q="${i}" aria-pressed="false">${ico(w[0])}<span class="cap">${w[1]}</span></button>`).join('')}</div><div class="ops"><button class="b" id="ya">Listo</button></div>`), si = new Set();
      decir(GUIA, H.err || m.rondas[0][0] != q ? q : [...a.instr, q]);
      const pinta = () => $$('[data-q]', t).forEach(b => { const s = si.has(+b.dataset.q); b.classList.toggle('sel', s); b.setAttribute('aria-pressed', s); b.style.background = s ? '#dcebf4' : ''; });
      await espera(ok => {
        $$('[data-q]', t).forEach(b => b.onclick = () => { const i = +b.dataset.q; si.has(i) ? si.delete(i) : si.add(i); SON.toca(); pinta(); });
        $('#ya', t).onclick = () => {
          if (si.size == bien.length && bien.every(i => si.has(i))) { SON.bien(); $('#ya', t).disabled = true; $$('[data-q]', t).forEach(b => b.classList.toggle('pista', si.has(+b.dataset.q))); return setTimeout(ok, 900); }
          if (H.fallo() > 2) { si.clear(); bien.forEach(i => si.add(i)); pinta(); $('#ya', t).disabled = true; setTimeout(ok, 3000); }
        };
      });
    }
    return H.err;
  },

  async recorrer(a, m) {
    const H = new Ayuda(a); let n = 0;
    const t = tablero(`<div class="via">${m.paradas.map((z, i) => `<button class="pa" data-i="${i}"><span>${ico(z[0])}</span><div><b>${z[1]}</b><br><em></em></div></button>`).join('')}</div><div class="ops"><button class="b" id="ya" hidden>Seguir</button></div>`);
    await espera(ok => {
      $$('.pa', t).forEach(b => b.onclick = () => {
        const i = +b.dataset.i; if (i < n) return decir(GUIA, m.paradas[i][2]);
        if (i > n) { H.fallo(H.err ? a.pista : ''); return $$('.pa', t)[n].classList.add('pi'); }
        b.classList.remove('pi'); b.classList.add('si'); $('em', b).textContent = m.paradas[i][2]; panel(GUIA, `${m.paradas[i][1]}. ${m.paradas[i][2]}`); nota(ESCALA[i + 3], 0, .6, 'triangle'); n++;
        if (n == m.paradas.length) $('#ya', t).hidden = false;
      });
      $('#ya', t).onclick = ok;
    });
    if (m.despues) { panel(GUIA, 'Completa la oración a tu ángel.'); await JUEGOS.completar(a, m.despues); }
    return H.err;
  },

  async lampara(a, m) {
    const H = new Ayuda(a);
    const t = tablero(`<svg class="dib" viewBox="-110 -80 220 130" style="background:#3a2016;border-radius:14px"><g id="lz">${lampara(0, 0, 1.2, 0)}</g></svg><div class="cas filas">${mezcla([0, 1, 2]).map(i => `<button class="ca" data-o="${i}">${ico(m.ops[i][0])}<span class="cap">${m.ops[i][1]}</span></button>`).join('')}</div>`);
    await espera(ok => $$('[data-o]', t).forEach(b => b.onclick = () => {
      const enciende = () => { $('#lz', t).innerHTML = lampara(0, 0, 1.2, 1); SON.pop(); $$('[data-o]', t).forEach(z => z.disabled = true); setTimeout(ok, 1700); };
      if (b.dataset.o == '0') return enciende();
      const k = H.fallo(); b.style.visibility = 'hidden'; if (k > 2) enciende();
    }));
    return H.err;
  }
};

// ---------- Escena viva ----------
function punto(ev) { const s = $('#vista>svg'), q = s.createSVGPoint(); q.x = ev.clientX; q.y = ev.clientY; return q.matrixTransform(s.getScreenCTM().inverse()); }
function mueve(k) { const g = $(`#vista .el[data-n="${k}"]`), d = ESCENAS[+$('#vista>svg').dataset.e].el[k]; g.classList.remove(d.mov); void g.getBoundingClientRect(); g.classList.add(d.mov); }
function aro(d) { $$('.aro').forEach(x => x.remove()); $('#vista>svg').insertAdjacentHTML('beforeend', `<g class="aro"><circle cx="${d.x}" cy="${d.y}" r="${Math.min(d.rad, 74)}" fill="none" stroke="#3A2A1E" stroke-width="11"/><circle cx="${d.x}" cy="${d.y}" r="${Math.min(d.rad, 74)}" fill="none" stroke="#FFD35C" stroke-width="6"/></g>`); }

// ---------- Los ocho momentos ----------
const M = [
  async function repaso(L, i) {
    const n = L.repaso.preg.length || 1, xs = [...Array(n)].map((_, k) => 480 + (k - (n - 1) / 2) * 150);
    escena(escenaSVG(i, false, `<rect width="960" height="540" fill="#1c0f08" opacity=".42" id="osc"/>` + xs.map((x, k) => `<g class="lz" data-k="${k}" style="cursor:pointer">${lampara(x - 6, 270, 1.05, 0)}</g>`).join('')));
    centra(480, 0);
    const prende = k => { $(`.lz[data-k="${k}"]`).innerHTML = lampara(xs[k] - 6, 270, 1.05, 1); $('#osc').setAttribute('opacity', .42 * (1 - (k + 1) / n)); SON.pop(); };
    for (const [k, t] of L.repaso.intro.entries()) if (L.repaso.preg.length || k < L.repaso.intro.length - 1) await linea(GUIA, t); else {
      panel(GUIA, t); aro({ x: xs[0], y: 262, rad: 80 });
      await espera(ok => $('#vista>svg').onclick = ev => { const z = punto(ev); if (Math.hypot(z.x - xs[0], z.y - 262) < 130) { $('#vista>svg').onclick = null; $$('.aro').forEach(x => x.remove()); prende(0); SON.viaje(); setTimeout(ok, 1900); } });
    }
    for (const [k, [q, b, w]] of L.repaso.preg.entries()) { await pregunta(GUIA, q, [[b, ''], ...w.map(x => [x, ''])]); prende(k); await pausa(500); }
  },

  async function relato(L, i) {
    const E = ESCENAS[i].el; let n = 0;
    escena(escenaSVG(i, [], i == 5 ? '<rect class="sombraF" width="960" height="540" fill="#120a18" opacity="0"/>' : '')); centra(E[0].x, 0);
    await linea(L.testigo, L.testini);
    panel('Narra', 'Toca donde brilla el círculo.'); aro(E[0]);
    const svg = $('#vista>svg');
    svg.setAttribute('tabindex', '0');
    const sombra = v => { const s = $('.sombraF'); if (s) s.setAttribute('opacity', v); };
    await espera(ok => {
      let reloj;
      const toca = () => {
        const d = E[n], T = L.toques[n];
        clearTimeout(reloj); $$('.aro').forEach(x => x.remove());
        $(`#vista .el[data-n="${n}"]`).classList.add('on'); mueve(n); SON[d.mov]();
        if (i == 5 && n == 3) sombra(.5); if (i == 5 && n == 5) sombra(0);
        n++;
        const ult = n == E.length;
        panel('Narra', T[1], ult ? { ops: '<button class="b" data-seguir>Seguir</button>' } : {});
        if (ult) { svg.onclick = libre; $('[data-seguir]').onclick = ok; }
        else reloj = setTimeout(() => { if ($('#vista>svg') == svg) { aro(E[n]); centra(E[n].x); } }, 1500);
      };
      svg.onclick = ev => { const z = punto(ev), d = E[n]; if (Math.hypot(z.x - d.x, z.y - d.y) < d.rad + 26) toca(); };
      svg.onkeydown = ev => { if (n < E.length && (ev.key == 'Enter' || ev.key == ' ')) { ev.preventDefault(); toca(); } };
    });
    $('#vista').classList.add('todo');
    panel(L.testigo, L.testfin, { ops: '<p style="font-size:18px;align-self:center">Toca lo que quieras.</p><button class="b" data-seguir>Seguir</button>' });
    svg.onclick = libre;
    await espera(ok => $('[data-seguir]').onclick = ok);
    function libre(ev) { const z = punto(ev); let m = -1, dm = 1e9; E.forEach((d, k) => { const q = Math.hypot(z.x - d.x, z.y - d.y); if (q < dm) { dm = q; m = k; } }); if (dm < 130) { mueve(m); SON[E[m].mov](); decir('Narra', L.toques[m][1]); } }
  },

  (L, i, sub) => actividades(L, i, 'd', sub),
  (L, i, sub) => actividades(L, i, 'p', sub),

  async function memoria(L, i) {
    escena(escenaSVG(i, true)); centra(480, 0);
    for (const [q, r] of L.memoria) {
      tablero(`<p class="gra" style="color:var(--almagra)">${q}</p><p class="gra">${r}</p>`);
      panel(GUIA, 'Escucha bien la respuesta.', { ops: '<button class="b" data-seguir>Seguir</button>', voz: [q, r] });
      await espera(ok => $('[data-seguir]').onclick = ok);
      const w = r.split(' '), k = Math.min(w.length, w.length < 3 ? w.length : w.length < 7 ? 3 : 4), tr = [];
      for (let z = 0; z < k; z++) tr.push(w.slice(Math.round(z * w.length / k), Math.round((z + 1) * w.length / k)).join(' '));
      if (k > 1) {
        const t = tablero(`<p class="gra" style="color:var(--almagra)">${q}</p><p class="gra" id="arm" style="min-height:2.6em">&nbsp;</p><div class="pzs">${mezcla(tr).map(x => `<button class="pz" style="font-size:20px">${x}</button>`).join('')}</div>`);
        panel(GUIA, 'Ahora ármala. Toca las piezas en orden.');
        let n = 0;
        await espera(ok => $$('.pz', t).forEach(b => b.onclick = () => {
          if (b.textContent == tr[n]) { n++; b.style.visibility = 'hidden'; $('#arm', t).textContent = tr.slice(0, n).join(' '); nota(ESCALA[n + 2], 0, .5, 'triangle'); if (n == k) { decir(GUIA, r); setTimeout(ok, 1500); } }
          else { SON.casi(); b.classList.remove('mal'); void b.offsetWidth; b.classList.add('mal'); const s = $$('.pz', t).find(z => z.textContent == tr[n] && z.style.visibility != 'hidden'); s.classList.add('sel'); setTimeout(() => s.classList.remove('sel'), 900); }
        }));
      }
      tablero(`<p class="gra" style="color:var(--almagra)">${q}</p><p class="gra">${r}</p>`);
      await linea(GUIA, 'Dila en voz alta, si quieres.');
    }
  },

  async function vida(L, i) {
    escena(vidaSVG(i)); centra(480, 0);
    await linea('Narra', L.vida.sit[0]);
    for (;;) {
      const ord = mezcla([0, 1, 2]);
      panel(GUIA, L.vida.sit[1], { ops: ord.map(k => `<button class="op" data-i="${k}"><span>${L.vida.ops[k][0]}</span></button>`).join(''), voz: [L.vida.sit[1], ...ord.map(k => L.vida.ops[k][0])], alEmpezar: (k, on) => { const b = k && $$('.op')[k - 1]; if (b) b.classList.toggle('lee', !!on); } });
      const k = await espera(ok => $$('.op').forEach(b => b.onclick = () => ok(+b.dataset.i)));
      const [, r, bien] = L.vida.ops[k]; SON[bien ? 'calma' : 'toca']();
      await linea('Narra', r, bien ? 'Seguir' : 'Elegir de nuevo');
      if (bien) return;
    }
  },

  async function oracion(L, i) {
    escena(oracionSVG(i)); centra(390, 0); $('#lec').classList.add('quieto'); $('.dots').style.visibility = 'hidden';
    panel(GUIA, L.orac.g.join(' ') + `<br><span class="rez">${L.orac.v.join(' ')}</span>`, { ops: '<button class="b s" data-seguir>Seguir</button>', voz: [...L.orac.g, ...L.orac.v] });
    await espera(ok => $('[data-seguir]').onclick = ok);
    $('#lec').classList.remove('quieto'); $('.dots').style.visibility = '';
  },

  async function cierre(L, i) {
    escena(escenaSVG(i, true)); centra(480, 0); SON.viaje();
    await linea(GUIA, L.cierre);
    tablero(`<div class="es gr"><div>${ESTAMPA[i]()}</div><b>${L.est[0]}</b><span>${L.est[1]}</span></div>`);
    SON.pop();
    await linea('Narra', `${L.est[0]}. ${L.est[1]}`, 'Guardar en mi álbum');
    panel(GUIA, L.fam, { ops: `<button class="b s" id="solo">También a solas</button><button class="b" data-seguir>Volver al mapa</button>` });
    $('#solo').onclick = () => { $('.dice p').textContent = L.solo; ultimo = [GUIA, L.solo]; decir(...ultimo); $('#solo').remove(); };
    await espera(ok => $('[data-seguir]').onclick = ok);
  }
];

async function actividades(L, i, cual, sub = 0) {
  escena(escenaSVG(i, true)); centra(480, 0);
  for (const [n, a] of L.acts.filter(x => x.m == cual).entries()) {
    if (n < sub) continue;
    S.sub = n;
    const m = a.mec;
    if (!m.previo && m.k != 'buscar') panel(GUIA, a.instr);
    let err = await JUEGOS[m.k](a, m, i);
    SON.bien(); await linea(GUIA, a.logro);
    quitaTablero();
    if (a.comp) err = await pregunta(GUIA, a.comp[0], a.comp[1]);
    P().res[`${L.id}-${a.obj}`] = err == 0 ? 'sin_ayuda' : err < 3 ? 'con_ayuda' : 'por_reforzar'; guarda();
    if (m.k == 'buscar') escena(escenaSVG(i, true));
  }
}

// ---------- Saltos para evaluar ----------
// Un paso es un momento de la lección o una de sus actividades: [momento, actividad, nombre]
const pasos = L => MOMENTOS.flatMap((m, k) => k == 2 || k == 3 ? L.acts.filter(a => a.m == 'dp'[k - 2]).map((a, n) => [k, n, NOMBRE[`${L.id}-${a.id}`]]) : [[k, 0, m]]);
function salta(i) { // no guarda ningún resultado de lo que se salta
  const ps = pasos(LECCIONES[i]), sig = ps[ps.findIndex(z => z[0] == S.mom && z[1] == S.sub) + 1];
  if (sig) leccion(i, sig[0], sig[1]); else { termina(i); mapa(1, 1); }
}
function lista(i = 0) {
  calla();
  dialogo(`<h2>Ir a una actividad</h2><select id="li" aria-label="Lección">${LECCIONES.map((l, k) => `<option value="${k}" ${k == i ? 'selected' : ''}>${k + 1}. ${LUGAR[k]}</option>`).join('')}</select><div class="ir">${pasos(LECCIONES[i]).map(z => `<button class="pi2" data-m="${z[0]}" data-n="${z[1]}" ${S.donde[0] == 'leccion' && S.donde[1] == i && z[0] == S.mom && z[1] == S.sub ? 'aria-pressed="true"' : ''}>${z[2]}</button>`).join('')}</div><button class="b" id="d1">Cerrar</button>`);
  $('#li').onchange = ev => lista(+ev.target.value); $('#d1').onclick = cierra;
  $$('.ir button').forEach(b => b.onclick = () => leccion(i, +b.dataset.m, +b.dataset.n));
}

// ---------- S06 Lección ----------
async function leccion(i, desde, sub = 0) {
  const t = nuevoTurno(), L = LECCIONES[i], p = P();
  let k = desde ?? (p.hechas[L.id] ? 0 : p.pos[L.id] || 0);
  S.donde = ['leccion', i]; S.mom = k; S.sub = sub;
  app.innerHTML = barra(`<div class="dots" role="img"></div>`, ['pausa', 'Pausa'], '<button id="salta">Saltar</button>') + `<div id="lec"><div id="stage"></div><div id="panel"></div></div>`;
  $('#izq').onclick = () => pausar(i);
  $('#salta').onclick = () => salta(i);
  for (; k < 8; k++) {
    S.mom = k; S.sub = sub; quitaTablero();
    $('.dots').innerHTML = MOMENTOS.map((_, z) => `<i class="${z < k ? 'h' : z == k ? 'a' : ''}"></i>`).join(''); $('.dots').setAttribute('aria-label', `Momento ${k + 1} de 8: ${MOMENTOS[k]}`);
    await M[k](L, i, sub); sub = 0;
    if (t != turno) return;
    p.pos[L.id] = k + 1; guarda();
  }
  termina(i); mapa(i, 1);
}
function termina(i) { const p = P(), id = LECCIONES[i].id; if (!p.hechas[id]) { if (p.dia.f != hoy()) p.dia = { f: hoy(), n: 0 }; p.dia.n++; } p.hechas[id] = 1; delete p.pos[id]; guarda(); }
function pausar(i) {
  calla();
  dialogo(`<h2>Pausa</h2><button class="b" id="d1">Seguir</button><button class="b s" id="d2">Repetir este momento</button><button class="b s" id="d4">Ir a una actividad</button><button class="b s" id="d3">Volver al mapa</button>`);
  $('#d1').onclick = cierra; $('#d2').onclick = () => leccion(i, S.mom); $('#d3').onclick = () => { P().pos[LECCIONES[i].id] = S.mom; guarda(); mapa(i); };
  $('#d4').onclick = () => lista(i);
}

// ---------- S01 a S04 ----------
function portada() {
  nuevoTurno(); S.donde = ['portada'];
  app.innerHTML = `<div id="port"><svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="960" height="540" fill="url(#cielo)"/>${brillo(480, 150, 300)}${nube(250, 110, 1.3)}${nube(700, 80, 1.1)}<path d="M0 350Q170 210 340 320T700 300T960 330V540H0Z" fill="#6E8A6A"/>${en(480, 318, 1.3, templo(0, 0, 1) + r(-4, -132, 8, 40, 0, '#8a552e') + r(-14, -122, 28, 7, 0, '#8a552e'))}<path d="M0 400Q240 300 480 330T960 380V540H0Z" fill="${C('#7D9450')}"/><path d="M400 540Q500 440 440 390T486 318H500Q560 370 540 420T620 540Z" fill="${C('#E0C592')}"/>${arbol(200, 420, 1.4)}${arbol(780, 420, 1.5, '#6E8A4A', '#C9485B')}${flor(300, 500, 1.2)}${flor(680, 506, 1.2, '#7A4B73')}${flor(340, 528, 1, '#E9DFC8')}${q('savio', { x: 388, y: 524, h: 200, brazos: 'saluda' })}${q('bosco', { x: 482, y: 528, h: 280, brazos: 'da' })}${perro(592, 530, 1.35)}</svg>
  <div class="ti"><div><h1>La Ruta del Credo</h1><p>Emulación para validar, con dibujos sencillos</p></div><div class="fila"><button class="b" id="jugar">Jugar</button><button class="b s" id="revisar">Revisar, todo abierto</button></div></div></div>`;
  const va = rev => { S.rev = rev; SON.viaje(); guarda(); S.perfiles.length ? perfiles() : adulto(); };
  $('#jugar').onclick = () => va(0); $('#revisar').onclick = () => va(1);
}
function adulto() {
  nuevoTurno(); S.donde = ['adulto'];
  app.innerHTML = barra('<h1>Para el adulto</h1>', ['atras', 'Volver']) + `<main class="hoja"><div><h2>Antes de empezar</h2><div class="pap"><p>La Ruta del Credo es una catequesis en forma de juego para niños de 7 a 10 años. No sustituye a los padres ni a la parroquia: los ayuda.</p><p>No pide nombres, no tiene anuncios ni compras, y no registra si el niño reza ni qué responde en las situaciones de la vida.</p><p>Los textos son borradores y esperan la revisión de un sacerdote o catequista.</p></div><fieldset><legend>¿Cómo va a jugar?</legend><div class="fila"><button class="pi2" data-v="1">Con voz</button><button class="pi2" data-v="0">Leo solo</button></div></fieldset><button class="b" id="ok">Crear mi peregrino</button></div></main>`;
  const pinta = () => $$('[data-v]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v == S.cfg.voz));
  $$('[data-v]').forEach(b => b.onclick = () => { S.cfg.voz = +b.dataset.v; pinta(); decir(GUIA, 'Así suena la voz.'); }); pinta();
  $('#izq').onclick = portada; $('#ok').onclick = () => crear();
}
function perfiles() {
  nuevoTurno(); S.donde = ['perfiles'];
  app.innerHTML = barra('<h1>¿Quién va a jugar?</h1>', ['atras', 'Volver']) + `<main class="hoja"><div><div class="alb">${S.perfiles.map((p, i) => `<button class="es" data-i="${i}"><div><svg viewBox="-60 -224 120 160">${peregrino(p.av, { h: 200 })}</svg></div><b>${esc(p.apodo || 'Peregrino ' + (i + 1))}</b></button>`).join('')}${S.perfiles.length < 4 ? '<button class="es no" id="mas"><div>Crear otro peregrino</div><b>Nuevo</b></button>' : ''}</div></div></main>`;
  $('#izq').onclick = portada; $$('[data-i]').forEach(b => b.onclick = () => { S.act = +b.dataset.i; guarda(); mapa(); }); if ($('#mas')) $('#mas').onclick = () => crear();
}
function crear(edita) {
  nuevoTurno(); S.donde = ['crear'];
  const p = edita !== undefined ? JSON.parse(JSON.stringify(S.perfiles[edita])) : nuevoPerfil(), a = p.av;
  const tx = (k, os) => os.map((o, i) => `<button class="pi2" data-k="${k}" data-v="${i}">${o}</button>`).join(''), co = (k, cs, n) => cs.map((c, i) => `<button class="sw" data-k="${k}" data-v="${i}" style="background:${c}" aria-label="${n} ${i + 1}"></button>`).join('');
  app.innerHTML = barra('<h1>Mi peregrino</h1>', ['atras', 'Volver']) + `<main class="hoja"><div class="av" style="display:grid"><div class="fig"><svg viewBox="-70 -230 140 240"></svg></div><div style="display:flex;flex-direction:column;gap:14px">
  <fieldset><legend>Figura</legend><div class="fila">${tx('f', ['Peregrino', 'Peregrina'])}</div></fieldset><fieldset><legend>Piel</legend><div class="fila">${co('piel', PIEL, 'Tono')}</div></fieldset>
  <fieldset><legend>Pelo</legend><div class="fila">${tx('corte', ['Corto', 'Largo', 'Rizado', 'Trenzas'])}</div><div class="fila" style="margin-top:10px">${co('pelo', PELO, 'Color de pelo')}</div></fieldset>
  <fieldset><legend>Ruana</legend><div class="fila">${co('ropa', ROPA, 'Color de ruana')}</div></fieldset><fieldset><legend>Cabeza</legend><div class="fila">${tx('cabeza', ['Nada', 'Sombrero', 'Gorro'])}</div></fieldset>
  <fieldset><legend>Apoyos</legend><div class="fila">${tx('apoyo', ['Ninguno', 'Gafas', 'Ayuda auditiva', 'Silla de ruedas'])}</div></fieldset>
  <label style="font-size:18px"><b>Apodo, si quieres</b><br><input id="apodo" maxlength="12" autocomplete="off" placeholder="Sin tu nombre completo"></label><button class="b" id="ok">¡Listo!</button></div></div></main>`;
  $('#apodo').value = p.apodo;
  const pinta = () => { $('.fig svg').innerHTML = peregrino(a, { h: 200, brazos: 'saluda' }); $$('[data-k]').forEach(b => b.setAttribute('aria-pressed', a[b.dataset.k] == +b.dataset.v)); };
  $$('[data-k]').forEach(b => b.onclick = () => { a[b.dataset.k] = +b.dataset.v; SON.toca(); pinta(); }); pinta();
  $('#izq').onclick = () => edita !== undefined ? padres() : S.perfiles.length ? perfiles() : adulto();
  $('#ok').onclick = () => { p.apodo = $('#apodo').value.trim(); if (edita !== undefined) { S.perfiles[edita] = p; guarda(); return padres(); } S.perfiles.push(p); S.act = S.perfiles.length - 1; guarda(); mapa(); };
}

// ---------- S05 Mapa ----------
const NODOS = [[170, 190], [420, 300], [660, 380], [900, 320], [1140, 390], [1380, 320]];
function mapa(ult, recien) {
  nuevoTurno(); S.donde = ['mapa'];
  const p = P(), hechas = LECCIONES.map(l => !!p.hechas[l.id]), todas = hechas.every(Boolean);
  let act = hechas.indexOf(false); if (act < 0) act = 6;
  const NX = [...NODOS, [1580, 226]], donde = NX[act];
  const camino = 'M60 268H190C270 268 300 372 420 378S560 458 660 458S800 398 900 398S1040 468 1140 468S1290 398 1380 398S1500 300 1580 300H1680';
  const nodo = (z, i) => {
    const ab = abierta(i), h = hechas[i];
    return `<g class="nodo" data-i="${i}" role="button" tabindex="0" aria-disabled="${!ab}" aria-label="${LUGAR[i]}: ${LECCIONES[i].t}. ${h ? 'Terminada' : ab ? 'Disponible' : 'Cerrada'}">
    <path d="M${z[0] - 76} ${z[1] + 76}V${z[1] - 10}A76 76 0 0 1 ${z[0] + 76} ${z[1] - 10}V${z[1] + 76}Z" fill="${h ? '#E3B04B' : ab ? '#FFF3D6' : '#6d4a34'}"/>
    <clipPath id="ar${i}"><path d="M${z[0] - 67} ${z[1] + 67}V${z[1] - 10}A67 67 0 0 1 ${z[0] + 67} ${z[1] - 10}V${z[1] + 67}Z"/></clipPath>
    <g clip-path="url(#ar${i})" opacity="${ab ? 1 : .45}"><svg x="${z[0] - 72}" y="${z[1] - 82}" width="144" height="152" viewBox="${['60 90 500 420', '270 60 420 440', '270 60 420 440', '260 40 440 460', '260 60 420 440', '150 40 470 470'][i]}" preserveAspectRatio="xMidYMid slice">${escenaSVG(i, h).replace('<svg ', '<svg width="960" height="540" ')}</svg></g>
    ${i == act && !recien ? `<path class="aro" d="M${z[0] - 84} ${z[1] + 84}V${z[1] - 10}A84 84 0 0 1 ${z[0] + 84} ${z[1] - 10}V${z[1] + 84}Z" fill="none" stroke="#FFD35C" stroke-width="7"/>` : ''}
    <rect x="${z[0] - 108}" y="${z[1] + 82}" width="216" height="34" rx="12" fill="${ab ? '#F6EDDA' : '#8a6a52'}"/><text x="${z[0]}" y="${z[1] + 105}" text-anchor="middle" font-size="17" font-weight="700" fill="${ab ? '#3A2A1E' : '#fff'}">${LUGAR[i]}</text>
    ${h ? `<circle cx="${z[0] + 66}" cy="${z[1] - 60}" r="17" fill="#55693F" stroke="#fff" stroke-width="3"/><path d="M${z[0] + 58} ${z[1] - 60}l6 7 11-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : ''}</g>`;
  };
  const gx = donde[0] + (act == 6 ? -150 : 118), gy = [268, 424, 500, 440, 506, 440, 316][act];
  app.innerHTML = barra(`<h1>Los primeros cristianos</h1>`, ['atras', 'Cambiar de peregrino'], '<button id="pad">Padres</button>') +
  `<div id="mapa"><svg viewBox="0 0 1680 540" font-family="Andika, sans-serif"><rect width="1680" height="300" fill="url(#cielo)"/>${sol(420, 80, .7)}${nube(620, 90, 1.3)}${nube(980, 70, 1)}${nube(300, 60, .8)}
  <path d="M0 230Q200 170 420 216T900 200T1400 206T1680 190V320H0Z" fill="#7D9450"/>${arbol(40, 262, .8)}${arbol(640, 246, .8)}${arbol(760, 236, .6)}${arbol(1010, 236, .8, '#6E8A4A')}${arbol(1230, 238, .65)}${templo(870, 232, .8)}${casa(1130, 232, .6)}
  <path d="M0 268H290C340 268 350 250 420 250H1450C1500 250 1500 262 1540 262H1680V540H0Z" fill="url(#tierra)"/>
  <path d="M330 268H500V400H330ZM560 300H760V482H560ZM800 238V420H1000V280H800ZM1040 306H1240V492H1040ZM1280 262H1480V420H1280Z" fill="#24120b" opacity=".55"/>
  ${[[540, 340], [780, 450], [1020, 330], [1262, 450]].map(z => `<path d="M${z[0] - 8} ${z[1] - 10}q8 10 0 20m0-20q8 10 0 20" stroke="#b08d61" fill="none" stroke-width="3"/>`).join('')}
  <path d="${camino}" fill="none" stroke="#C9A66B" stroke-width="30" stroke-linecap="round"/><path d="${camino}" fill="none" stroke="#F1E1BC" stroke-width="5" stroke-dasharray="4 18" stroke-linecap="round"/>
  ${NODOS.map(nodo).join('')}
  <g class="nodo" id="fin" role="button" tabindex="0" aria-disabled="${!(todas || S.rev)}" aria-label="Recordar el camino" opacity="${todas || S.rev ? 1 : .6}">${brillo(1580, 226, todas ? 110 : 40)}${cruz(1580, 262, .62)}<rect x="1484" y="306" width="188" height="34" rx="12" fill="#F6EDDA"/><text x="1578" y="329" text-anchor="middle" font-size="17" font-weight="700" fill="#3A2A1E">Recordar el camino</text>${act == 6 ? `<circle class="aro" cx="1580" cy="220" r="74" fill="none" stroke="#FFD35C" stroke-width="7"/>` : ''}</g>
  <g font-size="17" font-weight="700" fill="#F6EDDA" text-anchor="middle"><rect x="1496" y="372" width="170" height="128" rx="16" fill="#5a3424"/><text x="1581" y="402">Próximas épocas</text><g font-size="15" font-weight="400"><text x="1581" y="428">Nicea, siglo IV</text><text x="1581" y="450">Un monasterio</text><text x="1581" y="472">Cartagena de Indias</text></g></g>
  <g id="grupo">${q('bosco', { x: gx, y: gy, h: 104, brazos: 'saluda' })}${peregrino(p.av, { x: gx + 48, y: gy + 8, h: 84 })}<g id="grigio" style="cursor:pointer">${perro(gx - 44, gy + 8, .5)}</g></g></svg></div>
  <div id="mbar"><div class="dice"><div class="ret">${retrato(GUIA)}</div><div class="txt" aria-live="polite"><small>${GUIA}</small><p id="mt"></p></div></div><nav><button class="b s" id="alb">Álbum</button><button class="b s" id="rin">Oración</button><button class="b s" id="ira">Ir a…</button></nav></div>`;
  const di = t => { $('#mt').textContent = t; decir(GUIA, t); };
  di(recien && !todas ? '¡Se abrió un lugar nuevo! Descansa o sigue.' : todas ? 'El camino está lleno de color. ¿Lo recordamos?' : act == 0 && !ult ? 'Empecemos por la casa de Antioquía. ¡Tócala!' : 'Sigamos el camino. Toca el lugar que brilla.');
  const v = $('#mapa'), s = $('svg', v), foco = NX[act][0]; v.scrollLeft = foco / 1680 * s.clientWidth - v.clientWidth / 2;
  const tecla = f => ev => { if (ev.key == 'Enter' || ev.key == ' ') { ev.preventDefault(); f(); } };
  $$('.nodo[data-i]').forEach(g => {
    const i = +g.dataset.i, f = () => {
      if (!abierta(i)) { SON.casi(); return di('Ese lugar se abre al terminar el anterior.'); }
      if (S.cfg.limite && p.dia.f == hoy() && p.dia.n >= S.cfg.limite && !hechas[i]) return di('Por hoy es suficiente. Mañana seguimos el camino.');
      SON.pop(); leccion(i);
    }; g.onclick = f; g.onkeydown = tecla(f);
  });
  const fi = () => todas || S.rev ? recordar() : (SON.casi(), di('Primero recorramos los seis lugares.')); $('#fin').onclick = fi; $('#fin').onkeydown = tecla(fi);
  $('#grigio').onclick = () => { nota(180, 0, .12, 'square', .05); nota(150, .18, .14, 'square', .05); di('Grigio mueve la cola. ¡Está contento!'); };
  $('#izq').onclick = perfiles; $('#pad').onclick = puerta; $('#alb').onclick = album; $('#rin').onclick = rincon; $('#ira').onclick = () => lista(Math.min(act, 5));
}

// Cierre del módulo: una pregunta por lección, sin perder
async function recordar() {
  const t = nuevoTurno(); S.donde = ['mapa'];
  app.innerHTML = barra(`<div class="dots"></div>`, ['atras', 'Volver al mapa']) + `<div id="lec"><div id="stage"></div><div id="panel"></div></div>`;
  $('#izq').onclick = () => mapa();
  const Q = LECCIONES.map(l => l.acts.map(a => a.comp).filter(Boolean)[0] || [l.memoria[0][0], [[l.memoria[0][1], ''], ['', '']]]);
  Q[3] = LECCIONES[3].acts[2].comp;
  for (let k = 0; k < 6; k++) {
    $('.dots').innerHTML = Q.map((_, z) => `<i class="${z < k ? 'h' : z == k ? 'a' : ''}"></i>`).join('');
    escena(escenaSVG(k, true)); centra(480, 0); await pregunta(GUIA, Q[k][0], Q[k][1]); if (t != turno) return;
  }
  P().cierre = 1; guarda(); SON.viaje();
  await linea(GUIA, 'Recorriste todo el camino de los primeros cristianos.', 'Volver al mapa'); mapa();
}

// ---------- S08 Álbum y S09 Rincón de oración ----------
function album() {
  nuevoTurno(); S.donde = ['album']; const p = P();
  app.innerHTML = barra('<h1>Mi álbum</h1>', ['atras', 'Volver al mapa']) + `<main class="hoja"><div><div class="alb">${LECCIONES.map((l, i) => p.hechas[l.id] ? `<button class="es" data-i="${i}"><div>${ESTAMPA[i]()}</div><b>${l.est[0]}</b></button>` : `<div class="es no"><div>Esta estampa espera en el camino</div><b>${LUGAR[i]}</b></div>`).join('')}</div></div></main>`;
  $('#izq').onclick = () => mapa();
  $$('[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i, l = LECCIONES[i]; dialogo(`<div class="es gr"><div>${ESTAMPA[i]()}</div><b>${l.est[0]}</b><span>${l.est[1]}</span></div><button class="b" id="d1">Cerrar</button>`); decir('Narra', `${l.est[0]}. ${l.est[1]}`); $('#d1').onclick = () => { calla(); cierra(); }; });
}
const ORACIONES = ['La señal de la cruz', 'El comienzo del Credo', 'Gracias por crearme', 'El Gloria', 'Ángel de mi guarda', 'Pedir perdón'];
function rincon() {
  nuevoTurno(); S.donde = ['rincon']; const p = P(), hay = LECCIONES.map((l, i) => i).filter(i => p.hechas[LECCIONES[i].id]);
  app.innerHTML = barra('<h1>Rincón de oración</h1>', ['atras', 'Volver al mapa']) + `<main class="hoja"><div><p>${hay.length ? 'Elige una oración y reza sin prisa.' : 'Aquí estarán las oraciones que aprendas en el camino.'}</p><div class="fila">${hay.map(i => `<button class="b s" data-i="${i}">${ORACIONES[i]}</button>`).join('')}</div></div></main>`;
  $('#izq').onclick = () => mapa();
  $$('[data-i]').forEach(b => b.onclick = () => {
    const i = +b.dataset.i, l = LECCIONES[i]; nuevoTurno();
    app.innerHTML = barra(`<h1>${ORACIONES[i]}</h1>`, ['atras', 'Volver']) + `<div id="lec" class="quieto"><div id="stage"></div><div id="panel"></div></div>`;
    escena(oracionSVG(i)); centra(390, 0); const v = i == 0 ? l.acts[1].voz : l.orac.v;
    panel(GUIA, `<span class="rez">${v.join(' ')}</span>`, { voz: v, ops: '<button class="b s" data-seguir>Terminar</button>' }); $('#izq').onclick = $('[data-seguir]').onclick = rincon;
  });
}

// ---------- S10 Puerta y S11 Zona de padres ----------
function puerta() {
  let fallos = 0;
  const nueva = () => {
    const a = 12 + Math.random() * 7 | 0, b = 12 + Math.random() * 7 | 0;
    dialogo(`<h2>Solo para adultos</h2><p>¿Cuánto es ${a} × ${b}?</p><input id="res" inputmode="numeric" autocomplete="off" aria-label="Resultado"><p id="av" style="font-size:17px;min-height:1.4em">${fallos ? 'No es ese número. Aquí va otra operación.' : ''}</p>${S.rev ? `<p style="font-size:16px">Modo revisión: la respuesta es ${a * b}.</p>` : ''}<button class="b" id="d1">Entrar</button><button class="b s" id="d2">Volver al mapa</button>`);
    const f = () => { if (+$('#res').value == a * b) return padres(); if (++fallos > 2) return cierra(); nueva(); };
    $('#d1').onclick = f; $('#res').onkeydown = ev => ev.key == 'Enter' && f(); $('#d2').onclick = cierra; $('#res').focus();
  };
  nueva();
}
function padres(abre = 'avance') {
  nuevoTurno(); S.donde = ['mapa']; const p = P(), c = S.cfg;
  const MA = { sin_ayuda: 'logrado', con_ayuda: 'logrado con ayuda', por_reforzar: 'conviene reforzarlo' };
  const OB = { 'M01-L01-O1': 'De dónde viene el nombre de cristiano', 'M01-L01-O2': 'Hacer la señal de la cruz', 'M01-L01-O3': 'A quién nombramos al santiguarnos', 'M01-L02-O1': 'Qué es el Credo', 'M01-L02-O2': 'Cuántos artículos tiene', 'M01-L02-O3': 'De quién habla cada frase', 'M01-L03-O1': 'Solo Dios crea de la nada', 'M01-L03-O2': 'Para qué nos creó Dios', 'M01-L03-O3': 'Dios cuida de lo que creó', 'M01-L04-O1': 'El Gloria', 'M01-L04-O2': 'Un solo Dios en tres Personas', 'M01-L04-O3': 'El Bautismo del Señor', 'M01-L05-O1': 'Qué son los ángeles', 'M01-L05-O2': 'Mi ángel de la guarda', 'M01-L05-O3': 'La prueba de los ángeles', 'M01-L06-O1': 'La historia del primer pecado', 'M01-L06-O2': 'La gracia y el Bautismo', 'M01-L06-O3': 'El Salvador prometido' };
  const sec = (id, t, h) => `<details ${id == abre ? 'open' : ''}><summary>${t}</summary><div class="pap">${h}</div></details>`, sw = (k, os) => `<div class="fila">${os.map(o => `<button class="pi2" data-c="${k}" data-v="${o[1]}" aria-pressed="${c[k] == o[1]}">${o[0]}</button>`).join('')}</div>`;
  const con = LECCIONES.filter(l => p.hechas[l.id] || S.rev);
  app.innerHTML = barra('<h1>Zona de padres</h1>', ['atras', 'Volver al mapa']) + `<main class="hoja"><div>
  ${sec('avance', 'Avance', LECCIONES.map(l => { const o = Object.keys(p.res).filter(k => k.startsWith(l.id)); return `<p><b>${l.t}</b>: ${p.hechas[l.id] ? 'terminada' : p.pos[l.id] ? 'en curso' : 'sin empezar'}.</p>${o.length ? `<ul>${o.map(k => `<li>${OB[k]}: ${MA[p.res[k]]}</li>`).join('')}</ul>` : ''}`; }).join('') + '<p>La oración y las respuestas de la vida diaria no se registran.</p>')}
  ${sec('hablar', 'Para conversar', con.length ? con.map(l => `<p><b>${l.t}.</b> ${l.adulto}</p>`).join('') : '<p>Aquí aparece una guía de un minuto al terminar cada lección.</p>')}
  ${sec('ajustes', 'Ajustes', `<p><b>Voz</b></p>${sw('voz', [['Con voz', 1], ['Sin voz', 0]])}<p><b>Sonidos</b></p>${sw('son', [['Sí', 1], ['No', 0]])}<p><b>Tamaño de letra</b></p>${sw('letra', [['Normal', 1], ['Grande', 1.15], ['Muy grande', 1.3]])}<p><b>Movimiento</b></p>${sw('mov', [['Sí', 1], ['Reducido', 0]])}<p><b>Lecciones nuevas por día</b></p>${sw('limite', [['Sin límite', 0], ['1', 1], ['2', 2], ['3', 3]])}`)}
  ${sec('perfiles', 'Peregrinos', S.perfiles.map((x, i) => `<div class="fila" style="margin:8px 0"><b style="flex:1 1 120px">${esc(x.apodo || 'Peregrino ' + (i + 1))}</b><button class="pi2" data-ed="${i}">Editar</button><button class="pi2" data-bo="${i}">Borrar</button></div>`).join(''))}
  ${sec('doctrina', 'Doctrina y fuentes', `<p>Los textos son borradores. Esperan la revisión de un sacerdote o catequista. Las citas marcadas «por cotejar» no se han leído todavía en la fuente elegida.</p><p>Las frases de los santos son adaptaciones para niños, no citas.</p>${LECCIONES.map(l => `<p><b>${l.t}.</b> ${l.base} <b>${l.testigo}:</b> ${l.tb}</p>`).join('')}`)}
  ${sec('priv', 'Privacidad', '<p>En esta emulación se guardan solo en este navegador el peregrino, las lecciones y los ajustes. Nada se envía. Si el navegador no permite guardar, el avance se pierde al cerrar.</p><button class="b s" id="todo">Borrar todo</button>')}
  ${sec('sobre', 'Qué es provisional en esta emulación', '<ul><li>Los dibujos: el arte final tendrá aspecto 3D de talla de madera pintada.</li><li>La voz es la del navegador, y los sonidos son tonos simples.</li><li>Los repasos de otros días y el borde dorado de lección dominada no están.</li><li>El peregrino tiene menos opciones que en el diseño.</li></ul>')}</div></main>`;
  $('#izq').onclick = () => mapa();
  $$('[data-c]').forEach(b => b.onclick = () => { c[b.dataset.c] = +b.dataset.v; aplica(); guarda(); $$(`[data-c="${b.dataset.c}"]`).forEach(z => z.setAttribute('aria-pressed', z == b)); if (b.dataset.c == 'voz') decir(GUIA, 'Así suena la voz.'); });
  $$('[data-ed]').forEach(b => b.onclick = () => crear(+b.dataset.ed));
  const confirma = (t, f) => { dialogo(`<h2>${t}</h2><p>No se puede deshacer.</p><button class="b s" id="d2">No, volver</button><button class="b" id="d1">Sí, borrar</button>`); $('#d2').onclick = cierra; $('#d1').onclick = f; };
  $$('[data-bo]').forEach(b => b.onclick = () => confirma('¿Borrar este peregrino?', () => { S.perfiles.splice(+b.dataset.bo, 1); S.act = 0; guarda(); S.perfiles.length ? padres('perfiles') : portada(); }));
  $('#todo').onclick = () => confirma('¿Borrar todo?', () => { S.perfiles = []; S.act = 0; guarda(); portada(); });
}

// ---------- Inicio ----------
function empieza(d) {
  let g = d && d.v ? d : null, vuelve = !!g;
  if (!g) try { g = JSON.parse(localStorage.getItem(CLAVE)); } catch (_) {}
  if (g && g.v == 1) S = Object.assign(S, g, { cfg: Object.assign(S.cfg, g.cfg) });
  aplica();
  if (vuelve && P() && S.donde) { if (S.donde[0] == 'leccion') return leccion(S.donde[1], S.mom, S.sub); if (S.donde[0] != 'portada') return mapa(); }
  portada();
}
document.addEventListener('visibilitychange', () => document.hidden && calla());
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => S);
if (hot && hot.ready) hot.ready(empieza); else empieza(hot && hot.data);
}
