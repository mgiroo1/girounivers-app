/* Girounivers · pantalla «Teoría» (botón en el Catálogo) con figuras interactivas */
window.G = window.G || {};
(function (G) {
  const h = G.h;
  const NS = 'http://www.w3.org/2000/svg';
  const lg = o => G.lang === 'en' ? o.en : o.es;
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const O = '#ffb36b', C = '#86c9ff', V = '#a893ff', P = '#ff9fdc', W = '#e9ecfa';

  // ---------- figuras: cada una devuelve { svg, spots:[[x, y, tituloES, textoES, tituloEN, textoEN]] } ----------
  const FIGS = {
    sol: () => ({
      svg: `<defs><radialGradient id="gs"><stop offset="0" stop-color="#fff6c8"/><stop offset=".4" stop-color="#ffd27a"/><stop offset="1" stop-color="#ff9a3c"/></radialGradient>
        <radialGradient id="gc"><stop offset=".6" stop-color="#ffd28a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd28a" stop-opacity="0"/></radialGradient></defs>
        <circle cx="160" cy="100" r="98" fill="url(#gc)"/><circle cx="160" cy="100" r="72" fill="#ff9a3c"/><circle cx="160" cy="100" r="60" fill="#ffb255"/><circle cx="160" cy="100" r="42" fill="#ffd27a"/><circle cx="160" cy="100" r="17" fill="#fff6c8"/>`,
      spots: [[160, 100, 'Núcleo', 'Aquí se produce la fusión: unos 15 millones de grados. Convierte hidrógeno en helio y es el motor de la estrella.', 'Core', 'Fusion happens here: about 15 million degrees. It turns hydrogen into helium and is the star’s engine.'],
        [186, 85, 'Zona radiativa', 'La energía avanza en forma de luz, chocando una y otra vez con la materia. Un fotón puede tardar decenas de miles de años en cruzarla.', 'Radiative zone', 'Energy travels as light, colliding again and again with matter. A photon can take tens of thousands of years to cross it.'],
        [204, 74, 'Zona convectiva', 'El gas caliente sube y el frío baja, como el agua que hierve, y lleva la energía hacia la superficie.', 'Convective zone', 'Hot gas rises and cool gas sinks, like boiling water, carrying energy to the surface.'],
        [219, 66, 'Fotosfera', 'La «superficie» visible: unos 5 500 °C en el Sol. Aquí aparecen las manchas solares.', 'Photosphere', 'The visible “surface”: about 5,500 °C in the Sun. Sunspots appear here.'],
        [238, 55, 'Corona', 'La atmósfera exterior, de más de un millón de grados. Solo se ve a simple vista durante un eclipse total.', 'Corona', 'The outer atmosphere, over a million degrees. It is only visible to the naked eye during a total eclipse.']]
    }),
    tamanos: () => ({
      svg: `<circle cx="62" cy="86" r="56" fill="#ffd27a"/><circle cx="154" cy="86" r="19" fill="#ff7a5c"/><circle cx="218" cy="86" r="8.5" fill="#9a5a48"/><circle cx="268" cy="86" r="8" fill="#d9a77a"/>`,
      spots: [[62, 86, 'Sol (enana amarilla)', 'Radio de unos 696 000 km. Es la referencia: aquí todo se compara con el Sol.', 'Sun (yellow dwarf)', 'Radius about 696,000 km. It is the reference: everything is compared with the Sun.'],
        [154, 86, 'Enana roja', 'Una enana roja grande tiene un tercio del radio del Sol (y las más pequeñas, algo más que Júpiter), pero mucha menos luz.', 'Red dwarf', 'A large red dwarf has a third of the Sun’s radius (the smallest are a bit larger than Jupiter), but far less light.'],
        [218, 86, 'Enana marrón', 'Casi del tamaño de Júpiter aunque tenga entre 13 y 80 veces su masa. Brilla poco y se enfría.', 'Brown dwarf', 'Almost Jupiter’s size even though it has 13 to 80 times its mass. It glows faintly and cools.'],
        [268, 86, 'Júpiter', 'Un planeta gigante, de un décimo del radio del Sol. Prácticamente tan grande como una enana marrón.', 'Jupiter', 'A giant planet, a tenth of the Sun’s radius. Practically as large as a brown dwarf.']]
    }),
    pulsar: () => ({
      svg: `<defs><linearGradient id="gb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C}" stop-opacity=".75"/><stop offset="1" stop-color="${C}" stop-opacity="0"/></linearGradient></defs>
        <line x1="160" y1="6" x2="160" y2="194" stroke="${W}" stroke-opacity=".5" stroke-dasharray="4 4"/>
        <g transform="rotate(28 160 100)"><polygon points="160,100 138,8 182,8" fill="url(#gb)"/><polygon points="160,100 138,192 182,192" fill="url(#gb)" transform="rotate(180 160 100) scale(1,1)" opacity="0"/><polygon points="160,100 138,192 182,192" fill="${C}" opacity=".35"/><line x1="160" y1="8" x2="160" y2="192" stroke="${P}" stroke-width="1.5"/></g>
        <circle cx="160" cy="100" r="13" fill="#fff"/><circle cx="160" cy="100" r="19" fill="none" stroke="#fff" stroke-opacity=".3"/>
        <path d="M118 128 A46 46 0 0 0 202 128" fill="none" stroke="${O}" stroke-width="2"/><polygon points="202,128 194,121 197,132" fill="${O}"/>`,
      spots: [[186, 112, 'Estrella de neutrones', 'Una bola de unos 20 km con más masa que el Sol que gira a gran velocidad.', 'Neutron star', 'A ball of about 20 km with more mass than the Sun, spinning at high speed.'],
        [160, 14, 'Eje de giro', 'La estrella gira alrededor de este eje, de unas decenas de veces por segundo a cientos.', 'Spin axis', 'The star rotates around this axis, from a few tens of times per second to hundreds.'],
        [190, 40, 'Haz de radio', 'Los polos magnéticos emiten un haz estrecho de ondas de radio. Cuando el haz pasa por la Tierra, recibimos un «pulso».', 'Radio beam', 'The magnetic poles emit a narrow beam of radio waves. When the beam sweeps past Earth, we receive a “pulse”.'],
        [125, 168, 'Eje magnético', 'No coincide con el eje de giro, por eso los haces barren el cielo como un faro.', 'Magnetic axis', 'It does not line up with the spin axis, which is why the beams sweep the sky like a lighthouse.'],
        [204, 150, 'Giro', 'El giro es lo que convierte un haz continuo en pulsos periódicos, regulares como un reloj.', 'Rotation', 'The spin is what turns a continuous beam into periodic pulses, as regular as a clock.']]
    }),
    magnetar: () => {
      let l = '';[40, 78, 118].forEach(k => { l += `<path d="M160 88 C${160 + k} ${88 - k * .9} ${160 + k} ${112 + k * .9} 160 112" fill="none" stroke="${V}" stroke-width="1.6"/><path d="M160 88 C${160 - k} ${88 - k * .9} ${160 - k} ${112 + k * .9} 160 112" fill="none" stroke="${V}" stroke-width="1.6"/>`; });
      return {
        svg: `${l}<circle cx="160" cy="100" r="20" fill="#fff"/><polygon points="226,22 232,36 247,32 237,44 250,54 235,56 236,72 225,60 214,70 217,55 202,52 214,43 206,30 221,35" fill="${O}"/>`,
        spots: [[160, 100, 'Estrella de neutrones', 'Un cuerpo de unos 20 km con una masa mayor que la del Sol.', 'Neutron star', 'A body of about 20 km with more mass than the Sun.'],
          [64, 100, 'Campo magnético', 'Líneas de un campo de 10¹⁴ a 10¹⁵ gauss, miles de millones de veces más intenso que el de un imán de nevera.', 'Magnetic field', 'Field lines of 10¹⁴ to 10¹⁵ gauss, billions of times stronger than a fridge magnet’s.'],
          [160, 70, 'Corteza', 'La corteza sólida se tensa y se fractura por el campo, produciendo «terremotos estelares».', 'Crust', 'The solid crust is strained and fractures under the field, producing “starquakes”.'],
          [226, 46, 'Erupción', 'Estallido de rayos X y gamma. Las erupciones gigantes liberan en una fracción de segundo más energía que el Sol en cientos de miles de años.', 'Flare', 'A burst of X-rays and gamma rays. Giant flares release in a fraction of a second more energy than the Sun in hundreds of thousands of years.']]
      };
    },
    bh: () => ({
      svg: `<defs><radialGradient id="gd"><stop offset=".2" stop-color="#fff2c9"/><stop offset=".55" stop-color="${O}"/><stop offset="1" stop-color="#7a2b00" stop-opacity="0"/></radialGradient>
        <linearGradient id="gj" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C}"/><stop offset="1" stop-color="${C}" stop-opacity="0"/></linearGradient></defs>
        <polygon points="157,86 163,86 176,8 144,8" fill="url(#gj)" opacity=".8"/><polygon points="157,114 163,114 176,192 144,192" fill="url(#gj)" opacity=".8"/>
        <ellipse cx="160" cy="100" rx="118" ry="24" fill="url(#gd)" transform="rotate(-8 160 100)"/>
        <circle cx="160" cy="100" r="29" fill="none" stroke="#fff3cf" stroke-width="3"/><circle cx="160" cy="100" r="24" fill="#000" stroke="#000"/>
        <circle cx="160" cy="100" r="2" fill="#fff"/>`,
      spots: [[160, 100, 'Singularidad', 'En el centro, según la relatividad general, toda la masa estaría concentrada en un punto de densidad infinita. Probablemente la teoría falla ahí.', 'Singularity', 'At the centre, according to general relativity, all the mass would be concentrated in a point of infinite density. The theory probably breaks down there.'],
        [137, 82, 'Horizonte de sucesos', 'La frontera sin retorno: nada que la cruce, ni la luz, puede salir. Su radio es unos 3 km por masa solar. Es la «sombra» que se fotografió.', 'Event horizon', 'The point of no return: nothing that crosses it, not even light, can escape. Its radius is about 3 km per solar mass. It is the “shadow” that was imaged.'],
        [160, 66, 'Anillo de fotones', 'La luz de detrás se curva alrededor del agujero y forma un anillo brillante. Es lo que se vio en las imágenes de M87* y Sagitario A*.', 'Photon ring', 'Light from behind bends around the hole and forms a bright ring. It is what was seen in the images of M87* and Sagittarius A*.'],
        [245, 92, 'Disco de acreción', 'Gas que cae girando y se calienta a millones de grados por la fricción: brilla en rayos X y es lo que permite detectar muchos agujeros negros.', 'Accretion disc', 'Gas falling in while spinning, heated to millions of degrees by friction: it glows in X-rays and lets us detect many black holes.'],
        [160, 26, 'Chorro', 'Dos haces de partículas lanzados casi a la velocidad de la luz a lo largo del eje de giro, que pueden extenderse miles de años luz.', 'Jet', 'Two beams of particles launched at nearly the speed of light along the spin axis, which can extend thousands of light-years.']]
    }),
    galaxia: () => {
      let arms = '';
      for (let a = 0; a < 2; a++) {
        const pts = []; for (let t = 0.3; t < 5.2; t += 0.12) { const r = 9 * Math.exp(0.33 * t), ang = t + a * Math.PI; pts.push((160 + r * Math.cos(ang) * 1.0).toFixed(1) + ',' + (100 + r * Math.sin(ang) * 0.62).toFixed(1)); }
        arms += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C}" stroke-width="9" stroke-opacity=".28" stroke-linecap="round"/><polyline points="${pts.join(' ')}" fill="none" stroke="#dfeaff" stroke-width="2.5" stroke-opacity=".7" stroke-linecap="round"/>`;
      }
      let gl = ''; [[60, 40], [270, 38], [250, 168], [75, 160], [292, 110], [30, 105]].forEach(p => gl += `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${O}"/>`);
      return {
        svg: `<defs><radialGradient id="gh"><stop offset=".3" stop-color="${V}" stop-opacity=".25"/><stop offset="1" stop-color="${V}" stop-opacity="0"/></radialGradient><radialGradient id="gbu"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="${O}" stop-opacity="0"/></radialGradient></defs>
          <ellipse cx="160" cy="100" rx="156" ry="96" fill="url(#gh)"/>${arms}${gl}<ellipse cx="160" cy="100" rx="30" ry="19" fill="url(#gbu)"/><circle cx="160" cy="100" r="3" fill="#000"/>
          <circle cx="212" cy="127" r="2.6" fill="#fff"/>`,
        spots: [[160, 100, 'Bulbo y centro', 'Una concentración de estrellas viejas y, en el centro, un agujero negro supermasivo (Sagitario A* en la Vía Láctea).', 'Bulge and centre', 'A concentration of old stars and, at the centre, a supermassive black hole (Sagittarius A* in the Milky Way).'],
          [200, 70, 'Brazos espirales', 'Zonas donde el gas se comprime y nacen estrellas jóvenes y brillantes, de ahí el color azulado.', 'Spiral arms', 'Regions where gas is compressed and young, bright stars are born, hence the bluish colour.'],
          [236, 140, 'Disco', 'Un disco delgado y aplanado con gas, polvo y la mayoría de las estrellas, girando alrededor del centro.', 'Disc', 'A thin, flat disc with gas, dust and most of the stars, rotating around the centre.'],
          [60, 40, 'Halo y cúmulos globulares', 'Una esfera difusa alrededor, con cúmulos globulares viejos y, sobre todo, materia oscura, que aporta la mayor parte de la masa.', 'Halo and globular clusters', 'A diffuse sphere around it, with old globular clusters and, above all, dark matter, which provides most of the mass.'],
          [212, 127, 'Aquí estamos', 'El Sistema Solar está en un brazo menor, a unos 26 000 años luz del centro. (Posición orientativa.)', 'We are here', 'The Solar System is in a minor arm, about 26,000 light-years from the centre. (Approximate position.)']]
      };
    },
    cuasar: () => ({
      svg: `<defs><linearGradient id="qj" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C}"/><stop offset="1" stop-color="${C}" stop-opacity="0"/></linearGradient>
        <radialGradient id="qd"><stop offset=".2" stop-color="#fff"/><stop offset=".6" stop-color="${O}"/><stop offset="1" stop-color="${O}" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="160" cy="100" rx="152" ry="46" fill="${V}" opacity=".13"/>
        <polygon points="158,92 162,92 174,6 146,6" fill="url(#qj)"/><polygon points="158,108 162,108 174,194 146,194" fill="url(#qj)"/>
        <ellipse cx="160" cy="100" rx="78" ry="26" fill="none" stroke="#a66a45" stroke-width="12" stroke-opacity=".75"/>
        <ellipse cx="160" cy="100" rx="46" ry="8" fill="url(#qd)"/><circle cx="160" cy="100" r="5" fill="#000"/>`,
      spots: [[160, 100, 'Agujero negro supermasivo', 'Millones o miles de millones de masas solares. El motor de todo el conjunto.', 'Supermassive black hole', 'Millions or billions of solar masses. The engine of the whole system.'],
        [196, 96, 'Disco de acreción', 'Gas que cae y se calienta tanto que brilla más que cientos de galaxias juntas.', 'Accretion disc', 'Gas falling in and heating up so much that it outshines hundreds of galaxies combined.'],
        [236, 108, 'Toro de polvo', 'Un anillo grueso de gas y polvo que rodea el disco. Según el ángulo desde el que lo veamos, oculta el centro o no.', 'Dust torus', 'A thick ring of gas and dust around the disc. Depending on our viewing angle, it hides the centre or not.'],
        [160, 28, 'Chorros', 'Haces de partículas casi a la velocidad de la luz que se extienden miles de años luz, a veces más allá de la galaxia.', 'Jets', 'Beams of particles at nearly the speed of light that extend thousands of light-years, sometimes beyond the galaxy.'],
        [34, 100, 'Galaxia anfitriona', 'El cuásar está en el centro de una galaxia; su luz suele eclipsar la del resto de la galaxia.', 'Host galaxy', 'The quasar sits at the centre of a galaxy; its light usually outshines the rest of the galaxy.']]
    }),
    lente: () => ({
      svg: `<defs><radialGradient id="lm"><stop offset="0" stop-color="${V}" stop-opacity=".6"/><stop offset="1" stop-color="${V}" stop-opacity="0"/></radialGradient></defs>
        <circle cx="160" cy="100" r="46" fill="url(#lm)"/><circle cx="148" cy="96" r="4" fill="#ffd28a"/><circle cx="172" cy="108" r="3.5" fill="#ffd28a"/><circle cx="160" cy="88" r="3" fill="#ffd28a"/><circle cx="162" cy="114" r="3" fill="#ffd28a"/>
        <path d="M286 100 C230 30 90 30 40 98" fill="none" stroke="${C}" stroke-width="1.8"/><path d="M286 100 C230 170 90 170 40 102" fill="none" stroke="${C}" stroke-width="1.8"/>
        <line x1="40" y1="98" x2="286" y2="44" stroke="${C}" stroke-dasharray="3 4" stroke-opacity=".4"/><line x1="40" y1="102" x2="286" y2="156" stroke="${C}" stroke-dasharray="3 4" stroke-opacity=".4"/>
        <path d="M130 52 Q160 40 190 52" fill="none" stroke="${P}" stroke-width="4" stroke-linecap="round"/><path d="M130 148 Q160 160 190 148" fill="none" stroke="${P}" stroke-width="4" stroke-linecap="round"/>
        <circle cx="30" cy="100" r="7" fill="#fff"/><path d="M280 100 l5 -9 l5 9 l-9 -5 h8z" fill="${O}" transform="translate(4 0)"/><circle cx="289" cy="100" r="6" fill="${O}"/>`,
      spots: [[30, 80, 'Observador', 'Nosotros, en la Tierra, mirando hacia la galaxia lejana.', 'Observer', 'Us, on Earth, looking toward the distant galaxy.'],
        [160, 100, 'Lente (cúmulo)', 'Un cúmulo de galaxias (con mucha materia oscura) cuya gravedad curva el espacio y la luz que pasa cerca.', 'Lens (cluster)', 'A galaxy cluster (with lots of dark matter) whose gravity bends space and the light passing nearby.'],
        [289, 80, 'Fuente lejana', 'Una galaxia muy lejana, situada detrás de la lente, cuya luz queremos observar.', 'Distant source', 'A very distant galaxy behind the lens, whose light we want to observe.'],
        [226, 54, 'Rayos de luz', 'La luz se desvía al pasar junto al cúmulo y llega a la Tierra por caminos distintos, a veces más de uno.', 'Light rays', 'Light is deflected as it passes the cluster and reaches Earth by different paths, sometimes more than one.'],
        [160, 38, 'Arcos e imágenes', 'Lo que vemos: la galaxia estirada en arcos o duplicada. Si todo está alineado, forma un anillo de Einstein.', 'Arcs and images', 'What we see: the galaxy stretched into arcs or duplicated. If everything is aligned, it forms an Einstein ring.']]
    }),
    zonahab: () => ({
      svg: `<circle cx="30" cy="100" r="330" fill="${C}" fill-opacity=".12"/><circle cx="30" cy="100" r="135" fill="#4fd27a" fill-opacity=".28"/><circle cx="30" cy="100" r="85" fill="#ff5a4a" fill-opacity=".25"/>
        <circle cx="30" cy="100" r="70" fill="none" stroke="#fff" stroke-opacity=".25" stroke-dasharray="3 4"/><circle cx="30" cy="100" r="110" fill="none" stroke="#fff" stroke-opacity=".25" stroke-dasharray="3 4"/><circle cx="30" cy="100" r="150" fill="none" stroke="#fff" stroke-opacity=".25" stroke-dasharray="3 4"/>
        <circle cx="30" cy="100" r="24" fill="#ffd27a"/><circle cx="100" cy="100" r="3.5" fill="#e8c27a"/><circle cx="140" cy="100" r="4.5" fill="#5aa8ff"/><circle cx="180" cy="100" r="3" fill="#c8654a"/>`,
      spots: [[30, 100, 'Estrella', 'La estrella determina la zona: cuanto más luminosa, más lejos queda la zona habitable.', 'Star', 'The star determines the zone: the more luminous it is, the farther out the habitable zone lies.'],
        [66, 58, 'Demasiado caliente', 'Aquí el agua se evaporaría y el planeta acabaría como Venus.', 'Too hot', 'Here water would evaporate and the planet would end up like Venus.'],
        [102, 36, 'Zona habitable', 'Franja donde el agua líquida podría existir en la superficie, si hay una atmósfera adecuada.', 'Habitable zone', 'The band where liquid water could exist on the surface, given a suitable atmosphere.'],
        [140, 100, 'Tierra', 'La Tierra está dentro de la zona habitable del Sol. (Esquema orientativo, no a escala.)', 'Earth', 'Earth lies inside the Sun’s habitable zone. (Schematic, not to scale.)'],
        [240, 62, 'Demasiado frío', 'Más lejos el agua se congelaría, aunque los océanos bajo el hielo (como en Europa) son otra posibilidad.', 'Too cold', 'Farther out water would freeze, although oceans beneath ice (as on Europa) are another possibility.']]
    }),
    transito: () => ({
      svg: `<circle cx="160" cy="60" r="44" fill="#ffd27a"/><circle cx="178" cy="66" r="12" fill="#06070f"/><path d="M60 66 h84 m-6 -5 l6 5 l-6 5" stroke="${W}" stroke-opacity=".5" fill="none"/>
        <line x1="24" y1="190" x2="300" y2="190" stroke="${W}" stroke-opacity=".3"/><line x1="24" y1="120" x2="24" y2="190" stroke="${W}" stroke-opacity=".3"/>
        <path d="M24 140 H140 L152 164 H236 L248 140 H300" fill="none" stroke="${C}" stroke-width="2.4" stroke-linejoin="round"/>`,
      spots: [[130, 36, 'Estrella', 'Su luz llega a nosotros casi constante, hasta que algo pasa por delante.', 'Star', 'Its light reaches us almost constant, until something passes in front.'],
        [178, 66, 'Planeta', 'Al pasar por delante tapa una pequeña parte del disco de la estrella: es un «tránsito».', 'Planet', 'Passing in front it covers a small part of the star’s disc: this is a “transit”.'],
        [194, 154, 'Caída de brillo', 'La luz baja un poco mientras dura el tránsito. De cuánto baja se deduce el tamaño del planeta; si se repite, el periodo.', 'Brightness drop', 'The light dims slightly during the transit. How much it drops gives the planet’s size; if it repeats, its period.'],
        [64, 130, 'Brillo normal', 'La luz de la estrella cuando el planeta no está delante.', 'Normal brightness', 'The star’s light when the planet is not in front.']]
    }),
    bigbang: () => ({
      svg: `<defs><linearGradient id="bb" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset=".12" stop-color="#ffe29a"/><stop offset=".3" stop-color="#ff8a4a"/><stop offset=".5" stop-color="#7a2b3a"/><stop offset=".62" stop-color="#1a1230"/><stop offset=".78" stop-color="#3a3a8a"/><stop offset="1" stop-color="#6aa0ff"/></linearGradient></defs>
        <rect x="10" y="84" width="300" height="32" rx="6" fill="url(#bb)"/><path d="M14 150 H300 m-6 -4 l6 4 l-6 4" stroke="${W}" stroke-opacity=".5" fill="none"/><text x="160" y="172" fill="${W}" fill-opacity=".6" font-size="10" text-anchor="middle">t →</text>`,
      spots: [[24, 100, 'Big Bang', 'Hace unos 13 800 millones de años: el universo está caliente y denso, y empieza a expandirse.', 'Big Bang', 'About 13.8 billion years ago: the universe is hot and dense, and starts to expand.'],
        [74, 100, 'Primeros núcleos', 'A los pocos minutos se forman los primeros núcleos: hidrógeno, helio y algo de litio.', 'First nuclei', 'After a few minutes the first nuclei form: hydrogen, helium and a little lithium.'],
        [124, 100, 'Luz liberada (380 000 años)', 'Se forman los átomos y la luz queda libre: es el fondo cósmico de microondas que aún recibimos.', 'Light freed (380,000 years)', 'Atoms form and light becomes free: it is the cosmic microwave background we still receive.'],
        [174, 100, 'Primeras estrellas', 'Tras unas «edades oscuras», unos cientos de millones de años después se encienden las primeras estrellas.', 'First stars', 'After the “dark ages”, a few hundred million years later the first stars light up.'],
        [230, 100, 'Galaxias', 'Las estrellas se agrupan en galaxias; el telescopio Webb ya ve galaxias de apenas unos cientos de millones de años.', 'Galaxies', 'Stars gather into galaxies; the Webb telescope already sees galaxies only a few hundred million years old.'],
        [296, 100, 'Hoy', 'El Sol nació hace unos 4 600 millones de años. La escala del dibujo no es proporcional al tiempo.', 'Today', 'The Sun was born about 4.6 billion years ago. The drawing’s scale is not proportional to time.']]
    }),
    ondas: () => {
      let r = '';[40, 72, 108, 146].forEach((k, i) => r += `<circle cx="160" cy="100" r="${k}" fill="none" stroke="${C}" stroke-opacity="${(0.7 - i * 0.14).toFixed(2)}" stroke-width="2"/>`);
      const pts = []; for (let t = 0; t < 9; t += 0.2) { const rr = 30 - t * 2.4; pts.push((160 + rr * Math.cos(t * 1.6)).toFixed(1) + ',' + (100 + rr * Math.sin(t * 1.6) * 0.8).toFixed(1)); }
      return {
        svg: `${r}<polyline points="${pts.join(' ')}" fill="none" stroke="${P}" stroke-opacity=".6" stroke-width="1.5"/><circle cx="136" cy="102" r="12" fill="#000" stroke="#fff" stroke-width="2"/><circle cx="184" cy="98" r="9" fill="#000" stroke="#fff" stroke-width="2"/>`,
        spots: [[136, 102, 'Agujero negro A', 'Uno de los dos agujeros negros, de decenas de masas solares, que giran uno alrededor del otro.', 'Black hole A', 'One of the two black holes, of tens of solar masses, orbiting each other.'],
          [184, 98, 'Agujero negro B', 'Su compañero. Al girar, deforman el espacio-tiempo a su alrededor.', 'Black hole B', 'Its companion. As they orbit, they warp spacetime around them.'],
          [160, 126, 'Espiral', 'Pierden energía en forma de ondas, se acercan cada vez más deprisa y acaban fusionándose en uno solo.', 'Inspiral', 'They lose energy as waves, approach each other ever faster and end up merging into one.'],
          [268, 100, 'Ondas gravitacionales', 'Ondulaciones del espacio-tiempo que viajan a la velocidad de la luz. Al llegar a la Tierra estiran y comprimen el espacio una fracción minúscula.', 'Gravitational waves', 'Ripples of spacetime travelling at the speed of light. Reaching Earth, they stretch and squeeze space by a tiny fraction.']]
      };
    },
    planetaria: () => ({
      svg: `<defs><radialGradient id="pn"><stop offset=".5" stop-color="${P}" stop-opacity=".05"/><stop offset=".78" stop-color="${C}" stop-opacity=".5"/><stop offset=".86" stop-color="${P}" stop-opacity=".85"/><stop offset="1" stop-color="${P}" stop-opacity="0"/></radialGradient>
        <radialGradient id="ph"><stop offset=".6" stop-color="${V}" stop-opacity=".18"/><stop offset="1" stop-color="${V}" stop-opacity="0"/></radialGradient></defs>
        <circle cx="160" cy="100" r="94" fill="url(#ph)"/><circle cx="160" cy="100" r="60" fill="url(#pn)"/><circle cx="160" cy="100" r="9" fill="#fff" opacity=".3"/><circle cx="160" cy="100" r="4" fill="#fff"/>
        <path d="M232 100 h22 m-5 -5 l5 5 l-5 5" stroke="${W}" stroke-width="1.5" fill="none"/>`,
      spots: [[160, 100, 'Estrella central', 'El núcleo caliente (más de 100 000 °C) de la antigua gigante roja. Con el tiempo se convertirá en una enana blanca.', 'Central star', 'The hot core (over 100,000 °C) of the former red giant. In time it will become a white dwarf.'],
        [160, 50, 'Envoltura brillante', 'Gas que la estrella expulsó y que su luz ultravioleta ioniza, haciéndolo brillar en verde-azulado y rojo.', 'Bright shell', 'Gas the star shed, ionised by its ultraviolet light, making it glow teal and red.'],
        [160, 14, 'Halo tenue', 'Capas más antiguas y débiles, expulsadas antes por la estrella cuando todavía era una gigante roja.', 'Faint halo', 'Older, fainter layers expelled earlier by the star when it was still a red giant.'],
        [248, 118, 'Expansión', 'La nube se expande unos 20-30 km/s y se disipa en unas decenas de miles de años.', 'Expansion', 'The cloud expands at about 20–30 km/s and fades away in some tens of thousands of years.']]
    })
  };

  // zoom (veces) al tocar un número, según la figura
  const ZOOM = { bigbang: 1.7, tamanos: 1.9, zonahab: 1.9, lente: 1.9, transito: 2, ondas: 2.3, default: 2.3 };
  const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  // estilos de las animaciones (en este archivo para que el parche sea autocontenido)
  if (!document.getElementById('theory-fx')) {
    const st = document.createElement('style'); st.id = 'theory-fx';
    st.textContent = `.tfig { position: relative; overflow: hidden; }
      .tfig-svg { cursor: default; }
      .tspot { transition: opacity .35s; } .tspot.dim { opacity: .4; }
      .tspot .dot { transition: fill .25s; }
      .tcap-wrap { overflow: hidden; height: 0; transition: height .4s cubic-bezier(.2,.7,.2,1); }
      .tfig .tfig-cap { min-height: 0; margin: 10px 6px 0; }
      .tfig-reset { position: absolute; top: 10px; right: 10px; z-index: 2; border: 1px solid var(--line); background: rgba(5, 8, 20, .72); color: var(--text); border-radius: 999px; padding: 5px 11px; font-size: 12px; opacity: 0; pointer-events: none; transition: opacity .3s; cursor: pointer; }
      .tfig-reset.show { opacity: 1; pointer-events: auto; }
      @media (prefers-reduced-motion: reduce) { .tcap-wrap, .tspot, .tspot .dot, .tfig-reset { transition: none; } }`;
    document.head.appendChild(st);
  }

  function figure(id) {
    if (G.THEORY_MAPS && G.THEORY_MAPS[id]) return G.THEORY_MAPS[id]();
    const f = (FIGS[id] || G.THEORY_FIGS[id])(), zoom = ZOOM[id] || ZOOM.default; let sel = -1;
    // visor interactivo (zoom, arrastrar, nombres al acercar, puntos tocables sin números); el código de abajo queda de reserva
    if (G.starMap) { try { return G.starMap({ title: id, raw: { svg: f.svg }, pts: f.spots.map(s => ({ k: 'sp', n: s[2], ne: s[4], es: s[3], en: s[5], x: s[0], y: s[1] })), lines: [] }); } catch (err) { try { console.warn('figura', err); } catch (_) { } } }
    const W0 = 320, H0 = 200, view = { x: 0, y: 0, w: W0, h: H0 }; let raf = 0;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 320 200'); svg.setAttribute('class', 'tfig-svg'); svg.setAttribute('role', 'img');
    svg.innerHTML = f.svg;
    const cap = h('div', { class: 'tfig-cap' }), wrap = h('div', { class: 'tcap-wrap' }, cap);
    const reset = h('button', { class: 'tfig-reset', type: 'button' }, '⤢ ' + G.x('Ver todo', 'Show all'));
    const nodes = [];
    // los números se mantienen del mismo tamaño en pantalla aunque se acerque la imagen
    const setView = v => {
      Object.assign(view, v); svg.setAttribute('viewBox', `${v.x.toFixed(2)} ${v.y.toFixed(2)} ${v.w.toFixed(2)} ${v.h.toFixed(2)}`);
      const k = v.w / W0;
      nodes.forEach((g, i) => { const s = f.spots[i]; const [hit, dot, txt] = g.children; hit.setAttribute('r', 15 * k); dot.setAttribute('r', 8.5 * k); dot.style.strokeWidth = 1.5 * k; txt.setAttribute('y', s[1] + 3.6 * k); txt.style.fontSize = 10 * k + 'px'; });
    };
    const target = i => { if (i < 0) return { x: 0, y: 0, w: W0, h: H0 }; const w = W0 / zoom, hh = H0 / zoom, s = f.spots[i]; return { x: Math.max(0, Math.min(W0 - w, s[0] - w / 2)), y: Math.max(0, Math.min(H0 - hh, s[1] - hh / 2)), w, h: hh }; };
    const fly = to => {
      cancelAnimationFrame(raf);
      if (reduced()) { setView(to); return; }
      const from = Object.assign({}, view), t0 = performance.now(), dur = 650;
      const step = now => { const t = Math.min(1, (now - t0) / dur), e = ease(t); setView({ x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w: from.w + (to.w - from.w) * e, h: from.h + (to.h - from.h) * e }); if (t < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    // el texto entra con un fundido suave y la caja se abre o cierra con altura animada
    let swapTimer = 0;
    const setCaption = i => {
      clearTimeout(swapTimer);
      const fill = () => { cap.getAnimations().forEach(a => a.cancel()); const s = f.spots[i], en = G.lang === 'en'; cap.replaceChildren(h('b', null, (i + 1) + '. ' + (en ? s[4] : s[2])), h('span', null, en ? s[5] : s[3])); wrap.style.height = cap.offsetHeight + 12 + 'px'; if (!reduced() && cap.animate) cap.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' }); };
      if (i < 0) { wrap.style.height = '0px'; return; }
      const opened = parseFloat(wrap.style.height) > 0;
      if (opened && cap.animate && !reduced()) { cap.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 130, fill: 'forwards' }); swapTimer = setTimeout(fill, 130); } else fill();
    };
    let lastPick = 0;
    const choose = i => {
      sel = i; lastPick = performance.now();
      nodes.forEach((n, j) => { n.classList.toggle('on', j === sel); n.classList.toggle('dim', sel >= 0 && j !== sel); });
      reset.classList.toggle('show', sel >= 0);
      fly(target(sel)); setCaption(sel);
    };
    f.spots.forEach((s, i) => {
      const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'tspot'); g.style.cursor = 'pointer';
      g.innerHTML = `<circle class="hit" cx="${s[0]}" cy="${s[1]}" r="15" fill="transparent"/><circle class="dot" cx="${s[0]}" cy="${s[1]}" r="8.5"/><text x="${s[0]}" y="${s[1] + 3.6}" text-anchor="middle">${i + 1}</text>`;
      g.addEventListener('click', ev => { ev.stopPropagation(); choose(sel === i ? -1 : i); });
      svg.append(g); nodes.push(g);
    });
    svg.addEventListener('click', () => { if (sel >= 0 && performance.now() - lastPick > 900) choose(-1); });
    reset.addEventListener('click', () => choose(-1));
    return h('div', { class: 'tfig' }, svg, reset, wrap);
  }

  G.theoryFigure = figure;

  // ---------- pantalla ----------
  function detail(t, redraw) {
    const d = lg(t), body = h('div', { class: 'theory-detail' });
    body.append(h('p', { class: 'lead' }, d[1]));
    if (t.fig) body.append(figure(t.fig));
    d[2].forEach(p => body.append(h('p', { class: 'prose' }, p)));
    body.append(h('div', { class: 'tbox key' }, h('small', null, G.x('DATO CLAVE', 'KEY FACT')), h('p', null, d[3])));
    body.append(h('div', { class: 'tbox fun' }, h('small', null, G.x('CURIOSIDAD', 'DID YOU KNOW')), h('p', null, d[4])));
    const ex = t.ex.map(id => G.entries.find(e => e.id === id)).filter(Boolean);
    if (ex.length) body.append(h('div', { class: 'tex' }, h('h4', null, G.x('Ejemplos en el catálogo', 'Examples in the catalogue')),
      h('div', { class: 'chips wrap' }, ex.map(e => h('button', { class: 'chip', onclick: () => G.openEntry(e.id) }, e.name)))));
    const m = G.modal({ title: d[0], full: true, body, onClose: redraw }); coverBtn(m, { key: t.id, title: d[0] });
  }

  // portadas opcionales (foto elegida en G.kv 'theoryCovers' o, si no, la primera subida) para secciones y temas
  let covers = null;
  const loadCovers = async () => { if (!covers) { try { covers = (await G.kv.get('theoryCovers')) || {}; } catch (e) { covers = {}; } } return covers; };
  const SEC_COLOR = { estrellas: '#ffd28a', agujeros: '#c9ccd8', galaxias: '#a893ff', nebulosas: '#ff8fb8', planetas: '#ffb86b', cosmologia: '#7aa2ff', fenomenos: '#ff7b8b', entender: '#bfe6ff', curiosidades: '#7fe3a0', zodiaco: '#7de3d0' };
  const secOf = id => G.THEORY_SECS.find(x => x[0] === id);

  // tarjeta con símbolo, título y, junto al título, el botón de portada
  function tcard(o, all, redraw) {
    const mine = all.filter(p => p.owner === 't:' + o.key).sort((a, b) => new Date(a.date) - new Date(b.date));
    const cov = (covers[o.key] != null && mine.find(p => p.id === covers[o.key])) || mine[0] || null;
    const black = o.sec === 'agujeros';
    const el = h('div', { class: 'card tsec' + (cov ? ' has-cover' : '') + (black ? ' black' : ''), role: 'button', tabindex: '0', onclick: o.open,
      style: cov ? '' : `background-image:radial-gradient(circle at 70% 25%, ${SEC_COLOR[o.sec]}${black ? '22' : '33'}, transparent 55%)` },
    h('span', { class: 'glyph', style: 'color:' + SEC_COLOR[o.sec] }, o.glyph),
    h('div', { class: 'card-txt' },
      h('b', null, o.title),
      o.sub ? h('small', null, o.sub) : null));
    if (cov) G.photos.dataURL(cov, 'thumb').then(u => { if (u) el.style.backgroundImage = `linear-gradient(180deg,rgba(4,5,12,0) 35%,rgba(4,5,12,.88)), url("${u}")`; }).catch(() => { });
    return el;
  }
  const topicCards = async (items, redraw) => {
    await loadCovers(); let all = []; try { all = await G.photos.all(); } catch (e) { }
    return items.map(t => tcard({ key: t.id, sec: t.sec, title: lg(t)[0], glyph: t.fig ? '◈' : secOf(t.sec)[3], open: () => detail(t, redraw) }, all, redraw));
  };
  function sectionView(s, redraw) {
    const grid = h('div', { class: 'grid' });
    const draw = async () => grid.replaceChildren(...await topicCards(G.THEORY.filter(t => t.sec === s[0]), draw));
    const m = G.modal({ title: s[3] + ' ' + G.x(s[1], s[2]), full: true, body: grid, onClose: redraw }); coverBtn(m, { key: s[0], title: G.x(s[1], s[2]) }); draw();
  }
  // botón de portada en la cabecera, entre el título y la ✕
  function coverBtn(m, o) {
    const head = G.$('.modal-head', m.el); if (!head) return;
    head.insertBefore(h('button', { class: 'icon-btn cover-hd', 'aria-label': G.x('Portada', 'Cover'), title: G.x('Portada de esta tarjeta', 'Cover of this card'), onclick: () => coverEditor(o) }, '🖼'), head.lastElementChild);
  }
  function coverEditor(o) {
    G.modal({
      title: G.x('Portada: ', 'Cover: ') + o.title, full: true,
      body: h('div', null, h('p', { class: 'muted small' }, G.x('Sube una foto y ábrela para marcarla como portada (★). Si no la quieres, elimínala.', 'Upload a photo and open it to set it as the cover (★). If you do not want it, delete it.')),
        G.gallery('t:' + o.key, { emptyText: G.x('Sin portada. Sube una foto.', 'No cover. Upload a photo.'), coverId: () => covers[o.key] != null ? covers[o.key] : null, onCover: id => { if (id == null) delete covers[o.key]; else covers[o.key] = id; G.kv.set('theoryCovers', covers); } }))
    });
  }

  G.openTheory = function () {
    const st = { q: '' }, grid = h('div', { class: 'grid theory-grid' });
    const search = h('input', { type: 'search', placeholder: G.x('Buscar en la teoría…', 'Search theory…'), oninput: e => { st.q = norm(e.target.value); draw(); } });
    async function draw() {
      await loadCovers();
      if (st.q) {
        const items = G.THEORY.filter(t => norm(lg(t)[0] + ' ' + lg(t)[1] + ' ' + lg(t)[2].join(' ')).includes(st.q));
        grid.replaceChildren(...(items.length ? await topicCards(items, draw) : [h('div', { class: 'empty' }, G.x('Sin resultados.', 'No results.'))]));
        return;
      }
      let all = []; try { all = await G.photos.all(); } catch (e) { }
      grid.replaceChildren(...G.THEORY_SECS.map(s => tcard({ key: s[0], sec: s[0], title: G.x(s[1], s[2]), glyph: s[3], sub: G.THEORY.filter(t => t.sec === s[0]).length + ' ' + G.x('temas', 'topics'), open: () => sectionView(s, draw) }, all, draw)));
    }
    G.modal({ title: G.x('Teoría', 'Theory'), full: true, body: h('div', null, search, grid) });
    draw();
  };
})(window.G);

// carga del pulido visual v5.0
["js/skymap.js", "js/zodiac.js", "js/con-extra.js", "js/con-nuevas.js", "js/cons-sky.js", "js/polish.js"].forEach(f => { const s = document.createElement("script"); s.async = false; s.src = f; document.head.appendChild(s); });
