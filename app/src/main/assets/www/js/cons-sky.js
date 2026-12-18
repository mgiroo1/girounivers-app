/* Girounivers · v5.7: figuras corregidas/completas y todas las constelaciones nuevas también en el mapa del cielo.
   Fuente única: G.CON_EXTRA (y G.ZODIAC) → sirve a la ilustración del catálogo y a G.cons (cielo). */
window.G = window.G || {};
(function (G) {
  if (!G.CON_EXTRA) G.CON_EXTRA = {};
  const X = G.CON_EXTRA;
  const E = name => { const s = G.starByName && G.starByName[name]; return s ? [name, name, s.ra0 / 15, s.dec0, s.mag, null, null] : null; };
  const N = (name, ra, dec, mag, es, en, col) => [name, name, ra, dec, mag, es || null, en || null, col];
  const rows = list => list.map(r => (typeof r === 'string' ? E(r) : r)).filter(Boolean);

  // ----- redefiniciones de constelaciones que ya estaban en el cielo -----
  X.hercules && (X.hercules.ab = 'Her');
  X.aguila = { n: ['Águila', 'Eagle'], ab: 'Aql', ecl: false,
    st: rows(['Tarazed', 'Altair', 'Alshain', 'δ Aql', 'θ Aql', 'λ Aql', 'ζ Aql']),
    ln: [['Tarazed', 'Altair', 'Alshain'], ['Altair', 'δ Aql', 'θ Aql'], ['δ Aql', 'λ Aql'], ['ζ Aql', 'δ Aql']] };
  X.cisne = { n: ['Cisne', 'Swan'], ab: 'Cyg', ecl: false,
    st: rows(['Deneb', 'Sadr', 'Gienah', 'Albireo', 'δ Cyg']).concat([
      N('η Cyg', 19.938, 35.083, 3.89), N('ι Cyg', 19.495, 51.73, 3.79), N('κ Cyg', 19.285, 53.368, 3.77), N('ζ Cyg', 21.215, 30.227, 3.2)]),
    ln: [['Deneb', 'Sadr', 'η Cyg', 'Albireo'], ['κ Cyg', 'ι Cyg', 'δ Cyg', 'Sadr', 'Gienah', 'ζ Cyg']] };
  X.dragon = { n: ['Dragón', 'Dragon'], ab: 'Dra', ecl: false,
    st: rows(['Eltanin', 'Rastaban', 'Grumium', 'ν Dra', 'Thuban', 'Altais', 'Aldhibah']).concat([
      N('Edasich', 15.415, 59.03, 3.29), N('θ Dra', 16.031, 58.565, 4.01), N('η Dra', 16.399, 61.514, 2.74), N('κ Dra', 12.558, 69.788, 3.87),
      N('Giausar', 11.523, 69.331, 3.84), N('ε Dra', 19.803, 70.268, 3.83), N('χ Dra', 18.351, 72.733, 3.57), N('ψ Dra', 17.896, 72.149, 4.58)]),
    ln: [['Eltanin', 'Rastaban', 'ν Dra', 'Grumium', 'Eltanin'], ['Grumium', 'Altais', 'ε Dra', 'χ Dra', 'ψ Dra', 'Aldhibah', 'η Dra', 'θ Dra', 'Edasich', 'Thuban', 'κ Dra', 'Giausar']] };
  X.centauro = { n: ['Centauro', 'Centaurus'], ab: 'Cen', ecl: false,
    st: rows(['Rigil Kent', 'Hadar', 'Menkent', 'Muhlifain', 'ε Cen', 'ζ Cen', 'η Cen']).concat([
      N('δ Cen', 12.139, -50.723, 2.6), N('σ Cen', 12.692, -50.23, 3.91), N('ρ Cen', 12.919, -52.37, 3.96), N('ι Cen', 13.343, -36.712, 2.75),
      N('μ Cen', 13.824, -42.474, 3.04), N('ν Cen', 13.826, -41.688, 3.41), N('κ Cen', 14.986, -42.104, 3.13)]),
    ln: [['Rigil Kent', 'Hadar'], ['Hadar', 'ε Cen', 'ζ Cen', 'η Cen', 'κ Cen'], ['ζ Cen', 'μ Cen', 'ν Cen', 'Menkent', 'ι Cen'], ['ε Cen', 'ρ Cen', 'σ Cen', 'Muhlifain', 'δ Cen']],
    ex2: [['Omega Centauri (NGC 5139)', 'Omega Centauri (NGC 5139)', 13.447, -47.48, 'c', 'El mayor cúmulo globular de la Vía Láctea: millones de estrellas a unos 17 000 años luz. A simple vista parece una estrella difusa.', 'The largest globular cluster of the Milky Way: millions of stars about 17,000 light-years away. To the naked eye it looks like a fuzzy star.'],
      ['Centaurus A (NGC 5128)', 'Centaurus A (NGC 5128)', 13.425, -43.02, 'g', 'Galaxia activa a unos 12 millones de años luz, cruzada por una banda de polvo.', 'An active galaxy about 12 million light-years away, crossed by a dust lane.']] };
  X.pegaso = { n: ['Pegaso', 'Pegasus'], ab: 'Peg', ecl: false,
    st: rows(['Markab', 'Scheat', 'Algenib', 'Enif', 'Homam']).concat([E('Alpheratz') || N('Alpheratz', 0.139, 29.09, 2.06),
      N('Biham', 22.171, 6.198, 3.53), N('Matar', 22.717, 30.221, 2.94), N('μ Peg', 22.833, 24.602, 3.48), N('λ Peg', 22.775, 23.566, 3.95), N('ι Peg', 22.117, 25.345, 3.76), N('κ Peg', 21.744, 25.646, 4.13)]),
    ln: [['Markab', 'Scheat', 'Alpheratz', 'Algenib', 'Markab'], ['Markab', 'Homam', 'Biham', 'Enif'], ['Scheat', 'Matar'], ['Scheat', 'μ Peg', 'λ Peg', 'ι Peg', 'κ Peg']] };

  // ----- ajustes sobre los signos del zodiaco (fichas de Teoría + catálogo + cielo) -----
  const Z = G.ZODIAC || {};
  const has = (z, n) => z.st.some(r => r[0] === n);
  const add = (z, list) => list.forEach(r => { if (!has(z, r[0])) z.st.push(r); });
  if (Z.tauro) {
    Z.tauro.ln = [['Tianguan', 'Aldebarán', 'θ2 Tau', 'γ Tau', 'δ1 Tau', 'Ain', 'Elnath'], ['γ Tau', 'λ Tau', 'ο Tau'], ['Ain', 'Alcíone']];
    const al = Z.tauro.st.find(r => r[0] === 'Alcíone');
    if (al) { al[5] = 'Alcíone (η Tauri) es la más brillante de las Pléyades (M45), el cúmulo que se une a la «V» de las Híades con una línea desde Ain (ε Tauri). Está a unos 440 años luz.'; al[6] = 'Alcyone (η Tauri) is the brightest of the Pleiades (M45), the cluster joined to the Hyades “V” by a line from Ain (ε Tauri). It lies about 440 light-years away.'; }
    const p = Z.tauro.p; if (p && p[2] && !p[2][0].includes('Pléyades (M45), la línea')) { p[2][0] += ' En el mapa, una línea une la «V» de las Híades con las Pléyades (M45), que quedan a la altura del cuerno norte.'; p[2][1] += ' On the map, a line joins the Hyades “V” with the Pleiades (M45), up near the northern horn.'; }
  }
  if (Z.escorpio) {
    // cabeza en tridente: Graffias, Dschubba y π Sco salen hacia Antares; la cola queda como estaba
    Z.escorpio.ln = [['Graffias', 'Antares'], ['Dschubba', 'σ Sco', 'Antares'], ['π Sco', 'Antares'], ['Antares', 'τ Sco', 'Larawag', 'μ1 Sco', 'ζ2 Sco', 'η Sco', 'Sargas', 'ι1 Sco', 'Girtab', 'Shaula', 'Lesath']];
  }
  if (Z.piscis) {
    add(Z.piscis, [N('λ Psc', 23.700, 1.78, 4.5), N('κ Psc', 23.449, 1.256, 4.9), N('φ Psc', 1.229, 24.58, 4.65), N('υ Psc', 1.332, 27.26, 4.74), N('τ Psc', 1.194, 30.09, 4.51)]);
    Z.piscis.ln = [['θ Psc', 'ι Psc', 'λ Psc', 'κ Psc', 'γ Psc', 'θ Psc'], ['β Psc', 'γ Psc'], ['ι Psc', 'ω Psc', 'δ Psc', 'ε Psc', 'μ Psc', 'ν Psc', 'Alrescha'], ['ν Psc', 'ο Psc', 'η Psc', 'φ Psc', 'τ Psc', 'υ Psc', 'φ Psc']];
  }
  if (Z.acuario) {
    add(Z.acuario, [N('μ Aqr', 21.07, -8.983, 4.73), N('ν Aqr', 21.158, -11.37, 4.5), N('θ Aqr', 22.28, -7.783, 4.16), N('ι Aqr', 22.107, -13.87, 4.27), N('τ2 Aqr', 22.826, -13.59, 4.0), N('88 Aqr', 23.877, -21.17, 3.66)]);
    Z.acuario.ln = [['ν Aqr', 'Albali', 'μ Aqr', 'Sadalsuud', 'Sadalmelik', 'Sadachbia', 'ζ Aqr'], ['ζ Aqr', 'π Aqr'], ['Sadachbia', 'π Aqr'], ['Sadalmelik', 'θ Aqr', 'ι Aqr'], ['ζ Aqr', 'η Aqr', 'Hudoor', 'τ2 Aqr', 'Skat', '88 Aqr']];
  }

  // nombres en inglés de las constelaciones nuevas (si la app no los tenía ya)
  if (G.D) Object.entries({ 'Cáncer': 'Cancer', 'Piscis': 'Pisces', 'Ofiuco': 'Ophiuchus', 'Ballena': 'Cetus', 'Hidra': 'Hydra', 'Delfín': 'Delphinus', 'Flecha': 'Sagitta', 'Cuervo': 'Corvus', 'Copa': 'Crater', 'Liebre': 'Lepus',
    'Corona Austral': 'Corona Australis', 'Pez Austral': 'Piscis Austrinus', 'Lagarto': 'Lacerta', 'Triángulo': 'Triangulum', 'Cabellera de Berenice': 'Coma Berenices', 'Perros de Caza': 'Canes Venatici',
    'Lobo': 'Lupus', 'Tucán': 'Tucana', 'Grulla': 'Grus', 'Escudo': 'Scutum', 'Serpiente': 'Serpens', 'Quilla': 'Carina', 'Vela': 'Vela' }).forEach(([es, en]) => { if (G.D[es] === undefined) G.D[es] = en; });

  // ----- sincronizar con el cielo: estrellas nuevas + G.cons -----
  const R = Math.PI / 180, NOW = (Date.now() - Date.UTC(2000, 0, 1, 12)) / 31557600000;
  let seq = 0;
  function star(row, abbr) {
    const nm = row[0], ra0 = row[2] * 15, dec0 = row[3];
    const dist = t => Math.hypot(((t.ra0 - ra0 + 540) % 360 - 180) * Math.cos(dec0 * R), t.dec0 - dec0);
    // mismo nombre solo cuenta si es la misma estrella (p. ej. «Gienah» es ε Cyg y γ Crv)
    const same = G.starByName[nm];
    if (same && same.ra0 != null && dist(same) < 0.5) return same;
    let best = null, bd = 0.12;
    G.stars.forEach(s => { if (s.ra0 == null) return; const dr = (s.ra0 - ra0 + 540) % 360 - 180, d = Math.hypot(dr * Math.cos(dec0 * R), s.dec0 - dec0); if (d < bd) { bd = d; best = s; } });
    if (best) return best;
    const eq = G.astro.precess(ra0, dec0, NOW);
    const s = { id: 'cs-' + (abbr || 'x').toLowerCase() + '-' + (seq++), name: nm, ra: eq.ra, dec: eq.dec, ra0, dec0, mag: row[4], con: abbr || '', kind: 'star' };
    G.stars.push(s); if (!G.starByName[nm]) G.starByName[nm] = s; if (G.starById) G.starById[s.id] = s;
    return s;
  }
  function sync(id, spec) {
    if (!spec || !spec.st || !spec.ln) return;
    const abbr = spec.ab, by = {};
    spec.st.forEach(r => { by[r[0]] = star(r, abbr); });
    const lines = spec.ln.map(l => l.map(n => by[n]).filter(Boolean)).filter(l => l.length > 1);
    const used = new Set(); lines.forEach(l => l.forEach(s => used.add(s)));
    let x = 0, y = 0, z = 0; used.forEach(s => { x += Math.cos(s.dec * R) * Math.cos(s.ra * R); y += Math.cos(s.dec * R) * Math.sin(s.ra * R); z += Math.sin(s.dec * R); });
    const n = Math.hypot(x, y, z) || 1, ra = G.astro.norm(Math.atan2(y, x) / R), dec = Math.asin(z / n) / R;
    const c = G.cons.find(q => q.id === id);
    if (c) { c.lines = lines; c.ra = ra; c.dec = dec; }
    else G.cons.push({ id, name: spec.n[0], abbr, lines, ra, dec, kind: 'constellation' });
  }
  try {
    const todo = Object.keys(X).map(id => [id, X[id]]);
    ['tauro', 'escorpio', 'piscis', 'acuario', 'cancer'].forEach(id => { if (Z[id]) todo.push([id, { n: Z[id].n, ab: Z[id].ab, st: Z[id].st, ln: Z[id].ln }]); });
    todo.forEach(t => sync(t[0], t[1]));
    G.starById = G.starById || {}; G.stars.forEach(s => { G.starById[s.id] = s; });
    if (G.sky && G.sky.state) G.sky.state.dirty = true;
  } catch (err) { try { console.warn('cons-sky', err); } catch (_) { } }
})(window.G);
