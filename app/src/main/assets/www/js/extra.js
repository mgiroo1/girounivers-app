/* Girounivers · v2.2: posiciones en el cielo de agujeros negros y objetos Messier, constelación del Lagarto y exoplanetas */
window.G = window.G || {};
(function (G) {
  const hm = s => { const [h, m] = s.trim().split(' ').map(Number); return (h + m / 60) * 15; };
  const dm = s => { const neg = s.trim().startsWith('-'); const [d, m] = s.replace(/[+-]/, '').trim().split(' ').map(Number); return (neg ? -1 : 1) * (d + m / 60); };
  const NOW = (Date.now() - Date.UTC(2000, 0, 1, 12)) / 31557600000;
  const add = (id, name, alias, ra, dec, mag, type, label, minor) => {
    if (G.dsos.some(o => o.id === id)) return;
    const eq = G.astro.precess(hm(ra), dm(dec), NOW);
    G.dsos.push({ id, name, ra: eq.ra, dec: eq.dec, mag, type, alias, label, minor: !!minor, kind: 'dso' });
  };

  // ---- agujeros negros (coordenadas J2000) ----
  const BHPOS = {
    'ton-618': ['TON 618', '12 28.4', '+31 28.6', 15.9],
    'sagitario-a': ['Sgr A*', '17 45.7', '-29 00.5', 0],
    'm87-estrella': ['M87*', '12 30.8', '+12 23.5', 8.6],
    'cygnus-x-1': ['Cyg X-1', '19 58.4', '+35 12.1', 8.9],
    'gaia-bh1': ['Gaia BH1', '17 28.7', '-00 34.8', 13.8],
    'gaia-bh3': ['Gaia BH3', '19 39.3', '+14 56.0', 11.2],
    'ngc-4889': ['NGC 4889', '13 00.1', '+27 58.6', 11.4],
    'holm-15a': ['Holm 15A', '00 41.8', '-09 18.2', 14.0]
  };
  const seed = id => G.catalogSeeds.find(s => s.id === id);
  Object.keys(BHPOS).forEach(id => {
    const b = BHPOS[id], s = seed(id); if (!s) return;
    add(id, s.name, b[0], b[1], b[2], b[3], 'bh', s.sub);
  });

  // ---- objetos Messier (J2000) ----
  const MESSIER = `
M1|05 34.5|+22 01|8.4
M2|21 33.5|-00 49|6.5
M3|13 42.2|+28 23|6.2
M4|16 23.6|-26 32|5.6
M5|15 18.6|+02 05|5.6
M6|17 40.1|-32 13|4.2
M7|17 53.9|-34 49|3.3
M8|18 03.8|-24 23|6.0
M9|17 19.2|-18 31|7.7
M10|16 57.1|-04 06|6.6
M11|18 51.1|-06 16|6.3
M12|16 47.2|-01 57|6.7
M13|16 41.7|+36 28|5.8
M14|17 37.6|-03 15|7.6
M15|21 30.0|+12 10|6.2
M16|18 18.8|-13 47|6.4
M17|18 20.8|-16 11|7.0
M18|18 19.9|-17 08|7.5
M19|17 02.6|-26 16|6.8
M20|18 02.6|-23 02|9.0
M21|18 04.6|-22 30|6.5
M22|18 36.4|-23 54|5.1
M23|17 56.8|-19 01|6.9
M24|18 16.9|-18 30|4.6
M25|18 31.6|-19 15|6.5
M26|18 45.2|-09 24|8.0
M27|19 59.6|+22 43|7.4
M28|18 24.5|-24 52|6.8
M29|20 23.9|+38 32|7.1
M30|21 40.4|-23 11|7.2
M31|00 41.8|+41 16|3.4
M32|00 42.8|+40 52|8.1
M33|01 33.9|+30 39|5.7
M34|02 42.0|+42 47|5.5
M35|06 08.9|+24 20|5.3
M36|05 36.1|+34 08|6.3
M37|05 52.4|+32 33|6.2
M38|05 28.7|+35 50|7.4
M39|21 32.2|+48 26|4.6
M40|12 22.4|+58 05|8.4
M41|06 47.0|-20 44|4.6
M42|05 35.4|-05 27|4.0
M43|05 35.6|-05 16|9.0
M44|08 40.1|+19 59|3.7
M45|03 47.0|+24 07|1.6
M46|07 41.8|-14 49|6.0
M47|07 36.6|-14 30|5.2
M48|08 13.8|-05 48|5.5
M49|12 29.8|+08 00|8.4
M50|07 03.2|-08 20|6.3
M51|13 30.0|+47 11|8.4
M52|23 24.2|+61 35|7.3
M53|13 12.9|+18 10|7.6
M54|18 55.1|-30 29|7.6
M55|19 40.0|-30 58|6.3
M56|19 16.6|+30 11|8.3
M57|18 53.6|+33 02|8.8
M58|12 37.7|+11 49|9.7
M59|12 42.0|+11 39|9.6
M60|12 43.7|+11 33|8.8
M61|12 21.9|+04 28|9.7
M62|17 01.2|-30 07|6.5
M63|13 15.8|+42 02|8.6
M64|12 56.7|+21 41|8.5
M65|11 18.9|+13 05|9.3
M66|11 20.2|+12 59|8.9
M67|08 50.4|+11 49|6.1
M68|12 39.5|-26 45|7.8
M69|18 31.4|-32 21|7.6
M70|18 43.2|-32 18|7.9
M71|19 53.8|+18 47|8.2
M72|20 53.5|-12 32|9.3
M73|20 59.0|-12 38|9.0
M74|01 36.7|+15 47|9.4
M75|20 06.1|-21 55|8.5
M76|01 42.4|+51 34|10.1
M77|02 42.7|+00 02|8.9
M78|05 46.7|+00 03|8.3
M79|05 24.5|-24 33|7.7
M80|16 17.0|-22 59|7.3
M81|09 55.6|+69 04|6.9
M82|09 55.8|+69 41|8.4
M83|13 37.0|-29 52|7.6
M84|12 25.1|+12 53|9.1
M85|12 25.5|+18 12|9.1
M86|12 26.2|+12 57|8.9
M87|12 30.8|+12 24|8.6
M88|12 32.1|+14 26|9.6
M89|12 35.7|+12 33|9.8
M90|12 36.8|+13 10|9.5
M91|12 35.5|+14 30|10.2
M92|17 17.1|+43 08|6.4
M93|07 44.6|-23 52|6.0
M94|12 50.9|+41 08|8.2
M95|10 44.0|+11 42|9.7
M96|10 46.8|+11 49|9.2
M97|11 14.8|+55 01|9.9
M98|12 13.9|+14 55|10.1
M99|12 18.9|+14 26|9.9
M100|12 23.0|+15 50|9.3
M101|14 03.2|+54 21|7.9
M102|15 06.5|+55 46|9.9
M103|01 33.2|+60 42|7.4
M104|12 40.0|-11 37|8.0
M105|10 47.8|+12 35|9.3
M106|12 18.9|+47 19|8.4
M107|16 32.5|-13 03|7.9
M108|11 11.5|+55 40|10.0
M109|11 57.6|+53 23|9.8
M110|00 40.4|+41 41|8.5
`;
  const GAL = { sp: 1, sb: 1, el: 1, le: 1, ir: 1 }, NEB = { em: 1, pl: 1, re: 1, sn: 1 }, GLO = { gl: 1 };
  {
    MESSIER.trim().split('\n').forEach(l => {
      const p = l.split('|'), n = +p[0].slice(1), id = 'm' + n, s = seed(id);
      if (!s) return; // los Messier ya dibujados en el mapa (21 de ellos) tienen otro id y no se duplican
      const t = G.messierType[n];
      add(id, s.name, 'M' + n, p[1], p[2], parseFloat(p[3]), GAL[t] ? 'galaxy' : NEB[t] ? 'nebula' : GLO[t] ? 'globular' : 'cluster', s.sub, true);
    });
  }

  // ---- exoplanetas (categoría nueva en el catálogo) ----
  const X = [
    ['lich', 'Lich (PSR B1257+12)', 'Exoplaneta · Vir', 'Lich (PSR B1257+12)', 'Vir', ['Draugr ≈ 0,02 masas terrestres; Poltergeist ≈ 4,3; Phobetor ≈ 3,9', 'Draugr ≈ 0.02 Earth masses; Poltergeist ≈ 4.3; Phobetor ≈ 3.9'], ['25, 66 y 98 días (Draugr, Poltergeist y Phobetor)', '25, 66 and 98 days (Draugr, Poltergeist and Phobetor)'], ['aprox. 2 300 años luz', 'approx. 2,300 light-years'],
      { desc: 'Un púlsar de milisegundo con tres planetas: los primeros exoplanetas confirmados de la historia.', info: 'Lich es el nombre del púlsar PSR B1257+12, el cadáver de una estrella que explotó como supernova. Gira sobre sí mismo cada 6,2 milisegundos y emite un haz de ondas de radio que barre la Tierra como un faro. Lo orbitan tres planetas: Draugr (menos masivo que Mercurio, unas 0,02 masas terrestres), Poltergeist y Phobetor (cada uno de unas 4 masas terrestres). Es un entorno hostil, bañado en radiación, y probablemente se formaron después de la explosión a partir de restos de la estrella.', myth: 'Aleksander Wolszczan y Dale Frail los detectaron en 1992 con el radiotelescopio de Arecibo, al notar pequeñas irregularidades en los pulsos del púlsar causadas por la atracción de los planetas. Fue el primer descubrimiento confirmado de exoplanetas, tres años antes de 51 Pegasi b. En 2015 la IAU los bautizó con nombres de criaturas de la fantasía y el folclore: Lich (un hechicero no muerto), Draugr, Poltergeist y Phobetor.' },
      { desc: 'A millisecond pulsar with three planets: the first confirmed exoplanets in history.', info: 'Lich is the name of the pulsar PSR B1257+12, the corpse of a star that exploded as a supernova. It spins every 6.2 milliseconds and emits a beam of radio waves that sweeps past Earth like a lighthouse. Three planets orbit it: Draugr (less massive than Mercury, about 0.02 Earth masses), Poltergeist and Phobetor (each about 4 Earth masses). It is a hostile place bathed in radiation, and the planets probably formed after the explosion from leftover debris of the star.', myth: 'Aleksander Wolszczan and Dale Frail detected them in 1992 with the Arecibo radio telescope, noticing small irregularities in the pulsar’s pulses caused by the pull of the planets. It was the first confirmed discovery of exoplanets, three years before 51 Pegasi b. In 2015 the IAU named them after creatures from fantasy and folklore: Lich (an undead sorcerer), Draugr, Poltergeist and Phobetor.' }],
    ['j1407b', 'J1407b', 'Exoplaneta · Cen', 'J1407b', 'Cen', ['anillos de unos 90 millones de km de radio (aprox. 0,6 UA)', 'rings about 90 million km in radius (approx. 0.6 AU)'], ['probablemente en torno a 10 años (incierto)', 'probably around 10 years (uncertain)'], ['aprox. 430 años luz', 'approx. 430 light-years'],
      { desc: 'Un «súper Saturno»: un objeto con un sistema de anillos unas 200 veces mayor que el de Saturno.', info: 'Sus anillos, de unos 90 millones de km de radio, tienen al menos una treintena de bandas y huecos, algunos de los cuales podrían ser lunas en formación. Si estuviera en nuestro cielo, sería mucho más grande que la Luna llena. Su masa no se conoce bien: podría ser un planeta gigante o una enana marrón. Su estrella, V1400 Centauri, es muy joven (unos 16 millones de años).', myth: 'Se detectó porque en 2007 sus anillos taparon la estrella durante unos 56 días, con oscilaciones de brillo muy complejas, vistas por el proyecto SuperWASP. El hallazgo lo publicó en 2012 un equipo liderado por Eric Mamajek. No se ha vuelto a ver un tránsito igual.' },
      { desc: 'A “super Saturn”: an object with a ring system about 200 times larger than Saturn’s.', info: 'Its rings, about 90 million km in radius, have at least thirty or so bands and gaps, some of which could be moons forming. If it were in our sky, it would look far bigger than the full Moon. Its mass is not well known: it could be a giant planet or a brown dwarf. Its star, V1400 Centauri, is very young (about 16 million years old).', myth: 'It was detected because in 2007 its rings blocked the star for about 56 days, with very complex brightness fluctuations seen by the SuperWASP project. The discovery was published in 2012 by a team led by Eric Mamajek. A similar transit has not been seen again.' }],
    ['proxima-b', 'Próxima b', 'Exoplaneta · Cen', 'Proxima b', 'Cen', ['≥ 1,07 masas terrestres (masa mínima)', '≥ 1.07 Earth masses (minimum mass)'], ['11,2 días', '11.2 days'], ['4,24 años luz', '4.24 light-years'],
      { desc: 'El exoplaneta más cercano al Sistema Solar, en la zona habitable de Próxima Centauri.', info: 'Orbita a solo 0,05 UA de su estrella, una enana roja pequeña y fría, y da una vuelta cada 11,2 días. Tiene una masa mínima de unas 1,07 veces la terrestre y está en la zona donde el agua líquida sería posible, aunque Próxima Centauri lanza fuertes llamaradas de rayos X que podrían haber dañado su atmósfera. Se desconoce si tiene atmósfera.', myth: 'Anunciado en agosto de 2016 por la campaña «Pale Red Dot» con el espectrógrafo HARPS del ESO en Chile, midiendo el leve bamboleo de la estrella. Es un objetivo soñado para futuras sondas interestelares.' },
      { desc: 'The closest exoplanet to the Solar System, in the habitable zone of Proxima Centauri.', info: 'It orbits just 0.05 AU from its star, a small, cool red dwarf, once every 11.2 days. Its minimum mass is about 1.07 times Earth’s and it lies where liquid water could exist, although Proxima Centauri emits strong X-ray flares that may have damaged its atmosphere. Whether it has an atmosphere is unknown.', myth: 'Announced in August 2016 by the “Pale Red Dot” campaign using ESO’s HARPS spectrograph in Chile, measuring the star’s tiny wobble. It is a dream target for future interstellar probes.' }],
    ['trappist-1', 'Sistema TRAPPIST-1', 'Exoplaneta · Aqr', 'TRAPPIST-1 system', 'Aqr', ['7 planetas rocosos de tamaño parecido a la Tierra', '7 rocky planets of roughly Earth’s size'], ['de 1,5 a 19 días (según el planeta)', '1.5 to 19 days (depending on the planet)'], ['aprox. 40 años luz', 'approx. 40 light-years'],
      { desc: 'Una enana roja diminuta con siete planetas rocosos, todos más cerca de su estrella que Mercurio del Sol.', info: 'Es el sistema con más planetas de tipo terrestre conocido. Varios (e, f y g) están en la zona habitable. Los planetas están tan juntos que desde la superficie de uno se verían los demás como lunas grandes en el cielo. Las observaciones del telescopio James Webb de los dos planetas interiores (b y c) no han encontrado atmósferas densas.', myth: 'Su nombre viene del telescopio belga TRAPPIST (TRAnsiting Planets and PlanetesImals Small Telescope) en Chile, que halló los tres primeros en 2016. En febrero de 2017, con ayuda del telescopio espacial Spitzer, se anunciaron los siete.' },
      { desc: 'A tiny red dwarf with seven rocky planets, all closer to their star than Mercury is to the Sun.', info: 'It is the system with the most Earth-like planets known. Several (e, f and g) lie in the habitable zone. The planets are so close together that from the surface of one you would see the others as large moons. James Webb Space Telescope observations of the two innermost planets (b and c) have found no thick atmospheres.', myth: 'Its name comes from the Belgian TRAPPIST telescope (TRAnsiting Planets and PlanetesImals Small Telescope) in Chile, which found the first three in 2016. In February 2017, with help from the Spitzer Space Telescope, all seven were announced.' }],
    ['51-pegasi-b', '51 Pegasi b', 'Exoplaneta · Peg', '51 Pegasi b', 'Peg', ['≥ 0,47 masas de Júpiter (masa mínima)', '≥ 0.47 Jupiter masses (minimum mass)'], ['4,23 días', '4.23 days'], ['aprox. 51 años luz', 'approx. 51 light-years'],
      { desc: 'El primer exoplaneta descubierto alrededor de una estrella como el Sol, en 1995.', info: 'Un «Júpiter caliente»: un gigante gaseoso que orbita a solo 0,05 UA de su estrella y da una vuelta cada 4,2 días, con una temperatura de más de 1 000 °C. Su existencia sorprendió porque nadie esperaba planetas gigantes tan cerca de su estrella.', myth: 'Descubierto en octubre de 1995 por Michel Mayor y Didier Queloz (Observatorio de Ginebra) midiendo la velocidad radial de la estrella. Recibieron el Premio Nobel de Física en 2019. Tiene el nombre oficial Dimidium.' },
      { desc: 'The first exoplanet found around a Sun-like star, in 1995.', info: 'A “hot Jupiter”: a gas giant orbiting just 0.05 AU from its star, completing a revolution every 4.2 days, with a temperature above 1,000 °C. Its existence was a surprise because nobody expected giant planets so close to their stars.', myth: 'Discovered in October 1995 by Michel Mayor and Didier Queloz (Geneva Observatory) by measuring the star’s radial velocity. They received the 2019 Nobel Prize in Physics. Its official name is Dimidium.' }],
    ['kepler-452-b', 'Kepler-452 b', 'Exoplaneta · Cyg', 'Kepler-452 b', 'Cyg', ['aprox. 1,6 veces el radio de la Tierra', 'approx. 1.6 times Earth’s radius'], ['384,8 días', '384.8 days'], ['aprox. 1 400 años luz', 'approx. 1,400 light-years'],
      { desc: 'Un planeta algo mayor que la Tierra que orbita en la zona habitable de una estrella parecida al Sol.', info: 'Su año dura 385 días, casi como el terrestre, y su estrella es de tipo G2, como el Sol, aunque unos 1 500 millones de años más vieja y un 20 % más brillante. No se sabe si es rocoso o una versión pequeña de Neptuno.', myth: 'Anunciado en julio de 2015 con datos del telescopio espacial Kepler de la NASA; la prensa lo apodó «el primo de la Tierra».' },
      { desc: 'A planet somewhat larger than Earth orbiting in the habitable zone of a Sun-like star.', info: 'Its year lasts 385 days, almost like Earth’s, and its star is a G2 type, like the Sun, but about 1.5 billion years older and 20% brighter. It is not known whether it is rocky or a small Neptune-like world.', myth: 'Announced in July 2015 with data from NASA’s Kepler space telescope; the press nicknamed it “Earth’s cousin”.' }],
    ['hd-209458-b', 'HD 209458 b', 'Exoplaneta · Peg', 'HD 209458 b', 'Peg', ['aprox. 1,4 veces el radio de Júpiter', 'approx. 1.4 times Jupiter’s radius'], ['3,52 días', '3.52 days'], ['aprox. 159 años luz', 'approx. 159 light-years'],
      { desc: 'El primer planeta visto pasar por delante de su estrella (tránsito) y el primero con atmósfera detectada.', info: 'Un Júpiter caliente que orbita a 0,047 UA de su estrella. El calor evapora parte de su atmósfera, que forma una larga cola de hidrógeno. Con el telescopio Hubble se detectó sodio en su atmósfera en 2001.', myth: 'Conocido como «Osiris». Su tránsito se observó por primera vez en 1999, lo que permitió medir su tamaño y, junto con la velocidad radial, su densidad real.' },
      { desc: 'The first planet seen crossing the face of its star (a transit) and the first with a detected atmosphere.', info: 'A hot Jupiter orbiting 0.047 AU from its star. The heat evaporates part of its atmosphere, forming a long tail of hydrogen. Sodium was detected in its atmosphere with the Hubble Space Telescope in 2001.', myth: 'Nicknamed “Osiris”. Its transit was first observed in 1999, which made it possible to measure its size and, together with radial velocity, its true density.' }],
    ['55-cancri-e', '55 Cancri e', 'Exoplaneta · Cnc', '55 Cancri e', 'Cnc', ['aprox. 1,9 veces el radio de la Tierra · unas 8 masas terrestres', 'approx. 1.9 times Earth’s radius · about 8 Earth masses'], ['17,7 horas (0,74 días)', '17.7 hours (0.74 days)'], ['aprox. 41 años luz', 'approx. 41 light-years'],
      { desc: 'Una «supertierra» rocosa tan cerca de su estrella que su año dura menos de un día.', info: 'Su cara diurna alcanza temperaturas superiores a 2 000 °C, lo bastante para que la superficie esté fundida en gran parte. Como orbita tan cerca, siempre muestra la misma cara a su estrella. Observaciones del telescopio James Webb (2024) sugieren que podría tener una atmósfera espesa.', myth: 'Su estrella, 55 Cancri A, se ve a simple vista en un cielo oscuro. Los nombres oficiales de planeta y estrella son Janssen y Copernicus.' },
      { desc: 'A rocky “super-Earth” so close to its star that its year lasts less than a day.', info: 'Its dayside reaches temperatures above 2,000 °C, enough for much of the surface to be molten. Because it orbits so close, it always shows the same face to its star. James Webb Space Telescope observations (2024) suggest it may have a thick atmosphere.', myth: 'Its star, 55 Cancri A, is visible to the naked eye in a dark sky. The official names of the planet and star are Janssen and Copernicus.' }],
    ['wasp-12-b', 'WASP-12 b', 'Exoplaneta · Aur', 'WASP-12 b', 'Aur', ['aprox. 1,9 veces el radio de Júpiter', 'approx. 1.9 times Jupiter’s radius'], ['1,09 días', '1.09 days'], ['aprox. 1 400 años luz', 'approx. 1,400 light-years'],
      { desc: 'Un gigante gaseoso con forma de huevo que su estrella está devorando poco a poco.', info: 'La gravedad de la estrella lo deforma, y su órbita se encoge unos 30 milisegundos al año. Se estima que será destruido en unos 3 millones de años. Su atmósfera supera los 2 500 °C y se escapa hacia la estrella.', myth: 'Descubierto en 2008 por el proyecto SuperWASP. La reducción de su órbita se confirmó observando sus tránsitos durante más de una década.' },
      { desc: 'An egg-shaped gas giant that its star is slowly devouring.', info: 'The star’s gravity distorts it, and its orbit shrinks by about 30 milliseconds per year. It is expected to be destroyed in about 3 million years. Its atmosphere exceeds 2,500 °C and is escaping towards the star.', myth: 'Discovered in 2008 by the SuperWASP project. The shrinking of its orbit was confirmed by observing its transits over more than a decade.' }],
    ['hr-8799', 'Sistema HR 8799', 'Exoplaneta · Peg', 'HR 8799 system', 'Peg', ['4 gigantes de 5 a 10 masas de Júpiter', '4 giants of 5 to 10 Jupiter masses'], ['de decenas a centenares de años', 'tens to hundreds of years'], ['aprox. 129 años luz', 'approx. 129 light-years'],
      { desc: 'Cuatro planetas gigantes fotografiados directamente, no deducidos de su efecto sobre la estrella.', info: 'Son jóvenes (la estrella tiene unos 30 millones de años), siguen calientes y por eso brillan en infrarrojo. Orbitan entre unas 15 y 70 UA de su estrella, mucho más lejos que cualquier planeta que detectemos por tránsitos. Se han observado moverse a lo largo de los años.', myth: 'Los tres exteriores (b, c y d) se anunciaron en 2008 y el cuarto (e) en 2010, usando telescopios Keck y Gemini. Fue el primer sistema multiplanetario captado en imagen.' },
      { desc: 'Four giant planets photographed directly, not inferred from their effect on the star.', info: 'They are young (the star is about 30 million years old), still hot, and therefore shine in infrared. They orbit between about 15 and 70 AU from their star, much farther out than any planet we find by transits. They have been seen moving over the years.', myth: 'The three outer ones (b, c and d) were announced in 2008 and the fourth (e) in 2010, using the Keck and Gemini telescopes. It was the first multi-planet system captured in an image.' }],
    ['kepler-16-b', 'Kepler-16 b', 'Exoplaneta · Cyg', 'Kepler-16 b', 'Cyg', ['aprox. 0,75 veces el radio de Júpiter', 'approx. 0.75 times Jupiter’s radius'], ['228,8 días', '228.8 days'], ['aprox. 245 años luz', 'approx. 245 light-years'],
      { desc: 'Un planeta que orbita dos estrellas a la vez, como el Tatooine de «La guerra de las galaxias».', info: 'Es del tamaño de Saturno y gira alrededor de un par de estrellas (una naranja y una roja) que se orbitan entre sí cada 41 días. Es frío y probablemente gaseoso, por lo que no es habitable.', myth: 'Anunciado en septiembre de 2011 con datos del telescopio Kepler. Fue el primer planeta circumbinario confirmado que transita ambas estrellas.' },
      { desc: 'A planet orbiting two stars at once, like Tatooine from Star Wars.', info: 'It is Saturn-sized and circles a pair of stars (one orange, one red) that orbit each other every 41 days. It is cold and probably gaseous, so it is not habitable.', myth: 'Announced in September 2011 with Kepler telescope data. It was the first confirmed circumbinary planet found by transits.' }],
    ['toi-700-d', 'TOI-700 d', 'Exoplaneta · Dor', 'TOI-700 d', 'Dor', ['aprox. 1,07 veces el radio de la Tierra', 'approx. 1.07 times Earth’s radius'], ['37,4 días', '37.4 days'], ['aprox. 100 años luz', 'approx. 100 light-years'],
      { desc: 'Un planeta casi del tamaño de la Tierra en la zona habitable de una enana roja, descubierto por TESS.', info: 'Está en la zona donde podría haber agua líquida, y probablemente muestra siempre la misma cara a su estrella. Más adelante se halló otro planeta de tamaño terrestre en el mismo sistema (TOI-700 e).', myth: 'Anunciado en enero de 2020: fue el primer planeta de tamaño terrestre en zona habitable hallado por el satélite TESS de la NASA.' },
      { desc: 'A nearly Earth-sized planet in the habitable zone of a red dwarf, discovered by TESS.', info: 'It lies where liquid water might exist, and probably always shows the same face to its star. Another Earth-sized planet was later found in the same system (TOI-700 e).', myth: 'Announced in January 2020: it was the first Earth-sized planet in a habitable zone found by NASA’s TESS satellite.' }],
    ['hd-189733-b', 'HD 189733 b', 'Exoplaneta · Vul', 'HD 189733 b', 'Vul', ['aprox. 1,1 veces el radio de Júpiter', 'approx. 1.1 times Jupiter’s radius'], ['2,22 días', '2.22 days'], ['aprox. 64 años luz', 'approx. 64 light-years'],
      { desc: 'Un Júpiter caliente de color azul intenso, uno de los exoplanetas más estudiados.', info: 'Su color azul, medido con el telescopio Hubble en 2013, no viene de océanos sino de nubes de partículas de silicatos en una atmósfera a unos 1 000 °C, donde incluso podría «llover vidrio» de lado por vientos de miles de km/h. Es uno de los primeros planetas del que se midió un mapa de temperaturas.', myth: 'Su estrella está en la constelación de la Zorra, junto a la Nebulosa Dumbbell (M27).' },
      { desc: 'A deep-blue hot Jupiter, one of the most studied exoplanets.', info: 'Its blue colour, measured with the Hubble Space Telescope in 2013, comes not from oceans but from clouds of silicate particles in an atmosphere at around 1,000 °C, where it may even “rain glass” sideways in winds of thousands of km/h. It was one of the first planets to have a temperature map measured.', myth: 'Its star lies in the constellation Vulpecula, near the Dumbbell Nebula (M27).' }],
    ['psr-b1257-12', 'PSR B1257+12', 'Exoplaneta · Vir', 'PSR B1257+12', 'Vir', ['3 planetas, de 0,02 a 4 masas terrestres', '3 planets, from 0.02 to 4 Earth masses'], ['25, 66 y 98 días', '25, 66 and 98 days'], ['aprox. 2 300 años luz', 'approx. 2,300 light-years'],
      { desc: 'Los primeros exoplanetas confirmados de la historia, orbitando un púlsar.', info: 'Un púlsar es el resto de una estrella que explotó como supernova. Sus tres planetas (Draugr, Poltergeist y Phobetor) se descubrieron por pequeñas variaciones en el ritmo exacto de los pulsos de radio. Draugr, de unas 0,02 masas terrestres, es el planeta de menor masa que se conoce.', myth: 'Descubiertos en 1992 por Aleksander Wolszczan y Dale Frail con el radiotelescopio de Arecibo, tres años antes que 51 Pegasi b. Los nombres vienen de criaturas del folclore y los sueños.' },
      { desc: 'The first confirmed exoplanets in history, orbiting a pulsar.', info: 'A pulsar is the remnant of a star that exploded as a supernova. Its three planets (Draugr, Poltergeist and Phobetor) were found from tiny variations in the exact rhythm of its radio pulses. Draugr, at about 0.02 Earth masses, is the lowest-mass planet known.', myth: 'Discovered in 1992 by Aleksander Wolszczan and Dale Frail with the Arecibo radio telescope, three years before 51 Pegasi b. The names come from creatures of folklore and dreams.' }]
  ];
  G.SEEDEN = G.SEEDEN || {}; G.TEXTS = G.TEXTS || {};
  const D = G.D = G.D || {};
  D['Exoplanetas'] = 'Exoplanets';
  X.forEach(x => {
    const [id, name, sub, nameEn, con, size, period, dist, es, en] = x;
    if (!seed(id)) G.catalogSeeds.push({ id, cat: 'exoplaneta', name, sub, desc: '', info: '', myth: '', size: size[0], period: period[0], distSun: '', distLy: dist[0], extra: [{ k: 'Constelación', v: con }], notes: '', observed: false, seed: true });
    G.TEXTS[id] = { es, en };
    D[name] = nameEn; D[sub] = sub.replace('Exoplaneta', 'Exoplanet');
    [size, period, dist].forEach(p => { D[p[0]] = p[1]; });
  });

  // ---- constelación del Lagarto ----
  G.TEXTS.lagarto = {
    es: {
      desc: 'Pequeña constelación del norte, entre Cefeo, Cisne, Andrómeda y Casiopea, con forma de zigzag. Ninguna de sus estrellas supera la magnitud 3,7.',
      info: 'Lacerta (Lagarto) ocupa unos 201 grados cuadrados, la posición 68 por tamaño entre las 88 constelaciones. Su estrella más brillante es α Lacertae (magnitud 3,8, a unos 102 años luz), una estrella blanco-azulada. La segunda, β Lacertae, es una gigante amarilla a unos 170 años luz. Sus estrellas principales dibujan una «W» o zigzag, por lo que a veces se la llama «la pequeña Casiopea». Se ve mejor al anochecer en otoño; desde Cataluña no es circumpolar, pero queda alta en el cielo durante toda la tarde-noche en esa época. Cruza la Vía Láctea, así que es un buen campo para escanear con prismáticos. Contiene BL Lacertae, un blazar (núcleo galáctico activo) que da nombre a toda una clase de objetos; el cúmulo abierto NGC 7243, a unos 2 500 años luz; y EV Lacertae, una enana roja a solo 16 años luz con grandes llamaradas.',
      myth: 'Es una constelación moderna, sin mitología clásica: la creó Johannes Hevelius en 1687, que la llamó «Stellio», un lagarto de manchas en forma de estrellas. Más tarde Johann Bode propuso «Frederici Honores» (la Gloria de Federico) en honor a Federico el Grande, pero no prosperó y quedó solo el Lagarto. Los chumash de California ya veían un lagarto en esta zona del cielo.'
    },
    en: {
      desc: 'A small northern constellation between Cepheus, Cygnus, Andromeda and Cassiopeia, shaped like a zigzag. None of its stars is brighter than magnitude 3.7.',
      info: 'Lacerta (the Lizard) covers about 201 square degrees, ranking 68th in size among the 88 constellations. Its brightest star is α Lacertae (magnitude 3.8, about 102 light-years away), a blue-white star. The second, β Lacertae, is a yellow giant about 170 light-years away. Its main stars form a “W” or zigzag, so it is sometimes called “Little Cassiopeia”. It is best seen on autumn evenings; from Catalonia it is not circumpolar, but it stays high in the sky all evening at that time of year. It crosses the Milky Way, making it a good field to scan with binoculars. It contains BL Lacertae, a blazar (active galactic nucleus) that gives its name to a whole class of objects; the open cluster NGC 7243, about 2,500 light-years away; and EV Lacertae, a red dwarf only 16 light-years away with big flares.',
      myth: 'It is a modern constellation with no classical mythology: Johannes Hevelius created it in 1687 and called it “Stellio”, a lizard with star-shaped spots. Johann Bode later proposed “Frederici Honores” (Frederick’s Glory) in honour of Frederick the Great, but it did not catch on and only the Lizard remained. The Chumash of California already saw a lizard in this part of the sky.'
    }
  };
  D['Lagarto'] = 'Lizard'; D['Ver detalle'] = 'View details';
  D['Lluvias de estrellas, fases lunares, oposiciones, conjunciones y posiciones relativas.'] = 'Meteor showers, Moon phases, oppositions, conjunctions and relative positions.';
})(window.G);
