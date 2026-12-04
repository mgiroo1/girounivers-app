/* Girounivers · Teoría: 30 temas (es/en). Formato: T(id, sección, figura, [fichas del catálogo], es, en) con es/en = [título, resumen, [párrafos], dato clave, curiosidad] */
window.G = window.G || {};
(function (G) {
  G.THEORY_SECS = [
    ['estrellas', 'Estrellas', 'Stars', '★'],
    ['agujeros', 'Agujeros negros', 'Black holes', '●'],
    ['galaxias', 'Galaxias', 'Galaxies', '🌀'],
    ['nebulosas', 'Nebulosas y cúmulos', 'Nebulae and clusters', '✺'],
    ['planetas', 'Planetas y exoplanetas', 'Planets and exoplanets', '◍'],
    ['cosmologia', 'Cosmología', 'Cosmology', '∞'],
    ['fenomenos', 'Fenómenos extremos', 'Extreme phenomena', '⚡'],
    ['entender', 'Para entender el cielo', 'Understanding the sky', '◎'],
    ['curiosidades', 'Curiosidades y gigantes', 'Curiosities and giants', '✦']
  ];
  const L = G.THEORY = [];
  const T = (id, sec, fig, ex, es, en) => L.push({ id, sec, fig, ex, es, en });

  // ---------- ESTRELLAS ----------
  T('estrella', 'estrellas', 'sol', ['sol', 'sirius', 'betelgeuse'],
    ['Estrella', 'Una bola de plasma que brilla fusionando hidrógeno en su núcleo.',
      ['Una estrella se mantiene estable porque la gravedad intenta aplastarla y la presión de la fusión nuclear la empuja hacia fuera. Mientras el hidrógeno del núcleo se convierte en helio, la estrella está en su «secuencia principal», la etapa más larga de su vida.', 'La masa lo decide todo: las estrellas pequeñas viven cientos de miles de millones de años y las muy masivas solo unos pocos millones, y terminan de formas distintas (enana blanca, estrella de neutrones o agujero negro). El Sol tiene unos 4 600 millones de años y le queda casi otro tanto en la secuencia principal.'],
      'Se estima que en el universo observable hay más estrellas que granos de arena en todas las playas de la Tierra.', 'Casi toda la luz que vemos de noche, incluso la de las galaxias, viene de la fusión nuclear: el Sol convierte unos 600 millones de toneladas de hidrógeno en helio cada segundo.'],
    ['Star', 'A ball of plasma that shines by fusing hydrogen in its core.',
      ['A star stays stable because gravity tries to crush it while the pressure from nuclear fusion pushes outward. While hydrogen in the core turns into helium, the star is on the “main sequence”, the longest stage of its life.', 'Mass decides everything: small stars live hundreds of billions of years while very massive ones last only a few million, and they end differently (white dwarf, neutron star or black hole). The Sun is about 4.6 billion years old and has roughly as long again on the main sequence.'],
      'There are estimated to be more stars in the observable universe than grains of sand on all of Earth’s beaches.', 'Almost all the light we see at night, even from galaxies, comes from nuclear fusion: the Sun converts about 600 million tonnes of hydrogen into helium every second.']);

  T('enana-roja', 'estrellas', 'tamanos', ['proxima-b', 'trappist-1'],
    ['Enana roja', 'La estrella más común: pequeña, fría y de vida casi eterna.',
      ['Son estrellas de tipo M, con entre el 8 % y el 50 % de la masa del Sol y menos de unos 3 500 °C en la superficie. Brillan tan poco que ninguna es visible a simple vista, ni siquiera la más cercana, Próxima Centauri (a 4,2 años luz).', 'Queman el hidrógeno tan despacio que pueden vivir billones de años, mucho más que la edad actual del universo. Muchas lanzan fuertes llamaradas, lo que complica que sus planetas conserven atmósfera, aunque tienen muchos planetas rocosos (TRAPPIST-1).'],
      'Aproximadamente 3 de cada 4 estrellas de la Vía Láctea son enanas rojas.', 'Ninguna enana roja ha muerto todavía: el universo es demasiado joven para eso.'],
    ['Red dwarf', 'The most common star: small, cool and almost immortal.',
      ['They are M-type stars with 8% to 50% of the Sun’s mass and surface temperatures below about 3,500 °C. They shine so faintly that none is visible to the naked eye, not even the nearest one, Proxima Centauri (4.2 light-years away).', 'They burn hydrogen so slowly that they can live for trillions of years, far longer than the current age of the universe. Many have strong flares, which makes it hard for their planets to keep an atmosphere, although they host many rocky planets (TRAPPIST-1).'],
      'Roughly 3 out of 4 stars in the Milky Way are red dwarfs.', 'No red dwarf has died yet: the universe is too young for that.']);

  T('enana-marron', 'estrellas', 'tamanos', [],
    ['Enana marrón', 'Una «estrella fallida»: demasiado grande para ser planeta, demasiado pequeña para ser estrella.',
      ['Tiene entre unas 13 y 80 veces la masa de Júpiter. Puede fusionar un poco de deuterio al nacer, pero no mantiene la fusión del hidrógeno ordinario, así que se va enfriando con los años. Su tamaño es muy parecido al de Júpiter, aunque pese muchas veces más.', 'Se clasifican por temperatura en las clases L, T e Y; las más frías (Y) están casi a temperatura ambiente y brillan solo en infrarrojo. Por eso las detectan telescopios como WISE o el James Webb.'],
      'Luhman 16, un par de enanas marrones a 6,5 años luz, es uno de los sistemas más cercanos al Sol.', 'Al aumentar la masa de una enana marrón no crece su tamaño, sino que puede incluso encoger: la materia se comprime.'],
    ['Brown dwarf', 'A “failed star”: too big to be a planet, too small to be a star.',
      ['It has roughly 13 to 80 times Jupiter’s mass. It can fuse a little deuterium when it forms but cannot sustain ordinary hydrogen fusion, so it slowly cools over time. Its size is very similar to Jupiter’s even though it weighs many times more.', 'They are classified by temperature as L, T and Y; the coldest (Y) are close to room temperature and shine only in infrared. That is why telescopes like WISE and James Webb detect them.'],
      'Luhman 16, a pair of brown dwarfs 6.5 light-years away, is one of the closest systems to the Sun.', 'Adding mass to a brown dwarf does not make it larger; it can even shrink, as the matter is compressed.']);

  T('enana-blanca', 'estrellas', null, ['sirius'],
    ['Enana blanca', 'El núcleo ardiente y comprimido de una estrella como el Sol que ya ha muerto.',
      ['Cuando una estrella de menos de unas 8 masas solares agota su combustible, expulsa sus capas exteriores y deja un núcleo de carbono y oxígeno del tamaño de la Tierra pero con la masa del Sol. No hay fusión: brilla por el calor acumulado y se enfría durante miles de millones de años.', 'Su densidad es enorme: una cucharadita pesaría varias toneladas. No pueden superar 1,4 masas solares (límite de Chandrasekhar); si una enana blanca lo alcanza robando materia a una compañera, explota como supernova de tipo Ia.'],
      'El Sol terminará como una enana blanca dentro de unos 7 000 u 8 000 millones de años.', 'Sirio tiene una compañera enana blanca (Sirio B), la primera conocida, descubierta en 1862.'],
    ['White dwarf', 'The hot, compressed core left by a Sun-like star that has died.',
      ['When a star of less than about 8 solar masses runs out of fuel, it sheds its outer layers and leaves a carbon-oxygen core the size of Earth but with the mass of the Sun. There is no fusion: it shines from stored heat and cools over billions of years.', 'Its density is enormous: a teaspoon would weigh several tonnes. They cannot exceed 1.4 solar masses (the Chandrasekhar limit); if one reaches it by stealing matter from a companion, it explodes as a Type Ia supernova.'],
      'The Sun will end as a white dwarf in about 7 to 8 billion years.', 'Sirius has a white dwarf companion (Sirius B), the first one known, discovered in 1862.']);

  T('gigante-roja', 'estrellas', null, ['betelgeuse', 'antares', 'aldebaran'],
    ['Gigante y supergigante roja', 'Una estrella que se hincha enormemente cuando se le acaba el hidrógeno del núcleo.',
      ['Al agotarse el hidrógeno central, el núcleo se contrae y se calienta, y las capas externas se expanden y se enfrían: la estrella se vuelve más grande y rojiza. Las estrellas como el Sol pasan por la fase de gigante roja; las muy masivas se convierten en supergigantes.', 'Betelgeuse y Antares son supergigantes rojas: si Betelgeuse estuviera en el lugar del Sol, su superficie llegaría más allá de la órbita de Marte. Estas estrellas acabarán explotando como supernova.'],
      'Dentro de unos 5 000 millones de años el Sol se hinchará y engullirá Mercurio y Venus, y quizá la Tierra.', 'Entre 2019 y 2020 Betelgeuse se oscureció mucho (la «Gran Atenuación») por una nube de polvo que expulsó, y muchos creyeron que iba a explotar.'],
    ['Red giant and supergiant', 'A star that swells enormously when the hydrogen in its core runs out.',
      ['When central hydrogen is used up, the core contracts and heats up, while the outer layers expand and cool: the star becomes larger and redder. Stars like the Sun pass through a red giant phase; very massive ones become supergiants.', 'Betelgeuse and Antares are red supergiants: if Betelgeuse were where the Sun is, its surface would extend beyond Mars’s orbit. Such stars will end by exploding as supernovae.'],
      'In about 5 billion years the Sun will swell up and swallow Mercury and Venus, and perhaps Earth.', 'In 2019–2020 Betelgeuse dimmed strongly (the “Great Dimming”) because of a dust cloud it ejected, and many thought it was about to explode.']);

  T('nova', 'estrellas', null, [],
    ['Nova', 'Una enana blanca que se enciende de golpe al robar hidrógeno a su compañera.',
      ['En un sistema binario cercano, una enana blanca roba gas de su compañera. Cuando el hidrógeno acumulado en su superficie alcanza la temperatura y presión suficientes, se produce una explosión termonuclear que multiplica el brillo de la estrella por miles o millones.', 'A diferencia de la supernova, la estrella no se destruye y puede repetir. Una nova se ve como una estrella «nueva» que aparece de repente y se apaga en semanas o meses.'],
      'Una nova puede alcanzar en pocos días un brillo cien mil veces el del Sol.', 'T Coronae Borealis, la «Estrella Llameante» de la Corona Boreal, es una nova recurrente que estalló en 1866 y 1946.'],
    ['Nova', 'A white dwarf that suddenly flares up after stealing hydrogen from its companion.',
      ['In a close binary system, a white dwarf pulls gas from its companion. When the hydrogen accumulated on its surface reaches enough temperature and pressure, a thermonuclear explosion multiplies the star’s brightness by thousands or millions.', 'Unlike a supernova, the star is not destroyed and can repeat. A nova looks like a “new” star appearing suddenly and fading over weeks or months.'],
      'A nova can reach a brightness a hundred thousand times that of the Sun within days.', 'T Coronae Borealis, the “Blaze Star” in Corona Borealis, is a recurrent nova that erupted in 1866 and 1946.']);

  T('supernova', 'estrellas', null, ['nebulosa-del-cangrejo-m1', 'betelgeuse'],
    ['Supernova', 'La explosión final de una estrella: durante semanas puede brillar más que toda su galaxia.',
      ['Hay dos grandes tipos. En las de colapso del núcleo, una estrella de más de unas 8 masas solares agota su combustible, su núcleo se hunde y rebota en una explosión, dejando una estrella de neutrones o un agujero negro. En las de tipo Ia, una enana blanca supera el límite de 1,4 masas solares y estalla por completo.', 'Las supernovas dispersan elementos pesados por la galaxia: el calcio de los huesos o el hierro de la sangre se formaron en estrellas y se esparcieron así. Las de tipo Ia tienen un brillo muy parecido, por lo que sirven como «candelas estándar» para medir distancias.'],
      'La última supernova vista a simple vista en la Vía Láctea fue la de Kepler, en 1604.', 'La Nebulosa del Cangrejo (M1) es el resto de la supernova de 1054, registrada por astrónomos chinos, que fue visible de día durante semanas.'],
    ['Supernova', 'A star’s final explosion: for weeks it can outshine its entire galaxy.',
      ['There are two main kinds. In core-collapse supernovae, a star of more than about 8 solar masses runs out of fuel, its core collapses and rebounds in an explosion, leaving a neutron star or a black hole. In Type Ia, a white dwarf passes the 1.4 solar-mass limit and is blown apart completely.', 'Supernovae scatter heavy elements through the galaxy: the calcium in your bones or the iron in your blood were made in stars and spread this way. Type Ia ones have very similar brightness, so they serve as “standard candles” for measuring distances.'],
      'The last supernova seen with the naked eye in the Milky Way was Kepler’s, in 1604.', 'The Crab Nebula (M1) is the remnant of the supernova of 1054, recorded by Chinese astronomers, which was visible by day for weeks.']);

  T('estrella-neutrones', 'estrellas', null, ['nebulosa-del-cangrejo-m1'],
    ['Estrella de neutrones', 'Lo que queda del núcleo de una estrella masiva: más masa que el Sol en una bola de unos 20 km.',
      ['Cuando el núcleo de una estrella masiva colapsa, protones y electrones se funden en neutrones. Resulta una bola de entre 1,1 y 2,3 masas solares y unos 20 km de diámetro: tan densa que una cucharadita de su material pesaría unos mil millones de toneladas.', 'Giran muy deprisa (la conservación del giro, como una patinadora que encoge los brazos) y tienen campos magnéticos enormes. Si siguen colapsando se convierten en agujeros negros.'],
      'La estrella de neutrones más rápida conocida gira unas 716 veces por segundo.', 'Cuando dos estrellas de neutrones chocan (kilonova) crean oro y platino; la primera detectada con ondas gravitacionales fue en 2017.'],
    ['Neutron star', 'What remains of a massive star’s core: more mass than the Sun in a ball about 20 km wide.',
      ['When the core of a massive star collapses, protons and electrons merge into neutrons. The result is a ball of 1.1 to 2.3 solar masses and about 20 km across: so dense that a teaspoon of its material would weigh about a billion tonnes.', 'They spin very fast (conservation of spin, like a skater pulling in her arms) and have enormous magnetic fields. If they keep collapsing they become black holes.'],
      'The fastest known neutron star spins about 716 times per second.', 'When two neutron stars collide (a kilonova) they create gold and platinum; the first one detected through gravitational waves was in 2017.']);

  T('pulsar', 'estrellas', 'pulsar', ['nebulosa-del-cangrejo-m1', 'psr-b1257-12'],
    ['Púlsar', 'Una estrella de neutrones que gira y nos «ilumina» como un faro cósmico.',
      ['Los polos magnéticos de la estrella de neutrones emiten haces de radio. Como el eje magnético no coincide con el de giro, los haces barren el espacio, y si uno cruza la Tierra lo recibimos como un pulso muy regular, de milisegundos a segundos.', 'Su regularidad rivaliza con los relojes atómicos. Se usan para comprobar la relatividad, detectar ondas gravitacionales y hasta para descubrir planetas: los primeros exoplanetas confirmados orbitan el púlsar PSR B1257+12.'],
      'El púlsar del Cangrejo gira unas 30 veces por segundo.', 'El primer púlsar lo descubrió Jocelyn Bell Burnell en 1967; la señal era tan regular que se bautizó medio en broma «LGM-1» (hombrecillos verdes).'],
    ['Pulsar', 'A spinning neutron star that “flashes” us like a cosmic lighthouse.',
      ['The neutron star’s magnetic poles emit radio beams. Because the magnetic axis does not line up with the spin axis, the beams sweep through space, and if one crosses Earth we receive it as a very regular pulse, from milliseconds to seconds.', 'Their regularity rivals atomic clocks. They are used to test relativity, detect gravitational waves and even to find planets: the first confirmed exoplanets orbit the pulsar PSR B1257+12.'],
      'The Crab pulsar spins about 30 times per second.', 'The first pulsar was discovered by Jocelyn Bell Burnell in 1967; the signal was so regular that it was half-jokingly named “LGM-1” (little green men).']);

  T('magnetar', 'estrellas', 'magnetar', [],
    ['Magnetar', 'Una estrella de neutrones con el campo magnético más intenso que se conoce.',
      ['Su campo magnético es unas mil veces más fuerte que el de una estrella de neutrones normal, de unos 10¹⁴ a 10¹⁵ gauss. Ese campo tensa y fractura la corteza, causando «terremotos estelares» y erupciones de rayos X y gamma.', 'Se conocen unas pocas decenas en la Vía Láctea. Se piensa que pueden causar algunas ráfagas rápidas de radio (FRB): en 2020 el magnetar SGR 1935+2154 emitió una ráfaga de radio parecida a una FRB.'],
      'Se suele decir que, a la distancia de la Luna, el campo de un magnetar borraría todas las tarjetas de crédito de la Tierra.', 'El 27 de diciembre de 2004, una erupción del magnetar SGR 1806-20, a unos 50 000 años luz, alteró la ionosfera terrestre.'],
    ['Magnetar', 'A neutron star with the strongest magnetic field known.',
      ['Its magnetic field is about a thousand times stronger than that of an ordinary neutron star, around 10¹⁴ to 10¹⁵ gauss. That field strains and cracks the crust, causing “starquakes” and bursts of X-rays and gamma rays.', 'A few dozen are known in the Milky Way. They may cause some fast radio bursts (FRBs): in 2020 the magnetar SGR 1935+2154 emitted a radio burst resembling an FRB.'],
      'It is often said that, at the distance of the Moon, a magnetar’s field would wipe every credit card on Earth.', 'On 27 December 2004, a flare from the magnetar SGR 1806-20, about 50,000 light-years away, disturbed Earth’s ionosphere.']);

  // ---------- AGUJEROS NEGROS ----------
  T('agujero-negro', 'agujeros', 'bh', ['cygnus-x-1', 'sagitario-a', 'm87-estrella'],
    ['Agujero negro', 'Una región donde la gravedad es tan intensa que ni la luz puede escapar.',
      ['Se forma cuando una masa enorme se concentra en muy poco espacio. Su frontera es el horizonte de sucesos: lo que lo cruza no puede salir. Su radio es unos 3 km por cada masa solar. En el centro, la teoría predice una singularidad.', 'No se ven directamente, sino por lo que hacen: la materia que cae forma un disco de acreción muy caliente que brilla en rayos X, y algunos lanzan chorros de partículas casi a la velocidad de la luz. En 2019 se fotografió la sombra de M87* y en 2022 la de Sagitario A*.'],
      'Un agujero negro con la masa del Sol tendría solo unos 6 km de diámetro.', 'Un agujero negro no «aspira»: si el Sol se sustituyera por uno de su misma masa, la Tierra seguiría orbitando igual (aunque a oscuras).'],
    ['Black hole', 'A region where gravity is so strong that not even light can escape.',
      ['It forms when an enormous mass is packed into very little space. Its boundary is the event horizon: whatever crosses it cannot come out. Its radius is about 3 km per solar mass. At the centre, theory predicts a singularity.', 'They are not seen directly but by what they do: infalling matter forms a very hot accretion disc that glows in X-rays, and some launch jets of particles at nearly the speed of light. In 2019 the shadow of M87* was imaged, and in 2022 that of Sagittarius A*.'],
      'A black hole with the Sun’s mass would be only about 6 km across.', 'A black hole does not “suck”: if the Sun were replaced by one of the same mass, Earth would keep orbiting just the same (though in the dark).']);

  T('tipos-agujero', 'agujeros', null, ['gaia-bh1', 'gaia-bh3', 'sagitario-a', 'ton-618'],
    ['Tipos de agujeros negros', 'Estelares, intermedios y supermasivos: se distinguen por su masa.',
      ['Los estelares (de unas 3 a 100 masas solares) nacen del colapso de estrellas muy masivas. Gaia BH1 (unas 10 masas solares) y Gaia BH3 (unas 33) son dos de los más cercanos y se descubrieron por el «bamboleo» que causan a sus estrellas compañeras. Los supermasivos (de millones a decenas de miles de millones de masas solares) están en el centro de las galaxias.', 'Los intermedios (cientos a decenas de miles de masas solares) son escurridizos y hay pocos candidatos. Los primordiales, nacidos tras el Big Bang, son una hipótesis. Sagitario A* tiene unos 4,3 millones de masas solares; TON 618, unos 40 000 millones.'],
      'Gaia BH3 (2024) es el agujero negro estelar más masivo hallado en la Vía Láctea.', 'Los agujeros negros supermasivos parecen crecer junto con sus galaxias, pero no se sabe bien cómo se formaron tan pronto.'],
    ['Types of black holes', 'Stellar, intermediate and supermassive: they differ by mass.',
      ['Stellar ones (about 3 to 100 solar masses) are born from the collapse of very massive stars. Gaia BH1 (about 10 solar masses) and Gaia BH3 (about 33) are two of the closest and were found through the “wobble” they cause in their companion stars. Supermassive ones (millions to tens of billions of solar masses) sit at the centres of galaxies.', 'Intermediate ones (hundreds to tens of thousands of solar masses) are elusive and few candidates exist. Primordial ones, born after the Big Bang, are a hypothesis. Sagittarius A* has about 4.3 million solar masses; TON 618 about 40 billion.'],
      'Gaia BH3 (2024) is the most massive stellar black hole found in the Milky Way.', 'Supermassive black holes seem to grow together with their galaxies, but it is not well understood how they formed so early.']);

  // ---------- GALAXIAS ----------
  T('galaxia', 'galaxias', 'galaxia', ['galaxia-de-andromeda-m31', 'galaxia-del-remolino-m51', 'gran-nube-de-magallanes'],
    ['Galaxia', 'Una isla de miles de millones de estrellas, gas, polvo y materia oscura unida por la gravedad.',
      ['Las espirales (como la Vía Láctea o Andrómeda) tienen un disco con brazos, un bulbo central y un halo. Las elípticas son más redondeadas y viejas, con poco gas. Las irregulares, como las Nubes de Magallanes, no tienen forma definida.', 'La Vía Láctea es una espiral barrada de unos 100 000 años luz de diámetro con cientos de miles de millones de estrellas. Su materia visible es solo una parte pequeña de su masa: el resto es materia oscura.'],
      'En el universo observable puede haber de cientos de miles de millones a un billón de galaxias.', 'Andrómeda se acerca a la Vía Láctea a unos 110 km/s; una fusión es probable dentro de varios miles de millones de años, pero no está asegurada.'],
    ['Galaxy', 'An island of billions of stars, gas, dust and dark matter held together by gravity.',
      ['Spirals (like the Milky Way or Andromeda) have a disc with arms, a central bulge and a halo. Ellipticals are rounder and older, with little gas. Irregulars, like the Magellanic Clouds, have no defined shape.', 'The Milky Way is a barred spiral about 100,000 light-years across with hundreds of billions of stars. Its visible matter is only a small part of its mass: the rest is dark matter.'],
      'The observable universe may hold from hundreds of billions to a trillion galaxies.', 'Andromeda is approaching the Milky Way at about 110 km/s; a merger is likely within several billion years, but not certain.']);

  T('cuasar', 'galaxias', 'cuasar', ['ton-618'],
    ['Cuásar', 'El núcleo de una galaxia lejana cuyo agujero negro supermasivo devora materia a toda velocidad.',
      ['La materia que cae al agujero negro forma un disco de acreción increíblemente caliente que puede brillar más que cientos de galaxias juntas. Rodeándolo hay un toro de gas y polvo, y algunos cuásares lanzan chorros que se extienden miles de años luz.', 'Su nombre viene de «quasi-stellar radio source»: en el telescopio parecían puntos como estrellas. Como están muy lejos, su luz salió cuando el universo era joven, y nos ayudan a estudiar su historia.'],
      'El primer cuásar identificado (3C 273, en 1963) está a unos 2 400 millones de años luz y brilla como una estrella de 13.ª magnitud.', 'TON 618 es un cuásar hiperluminoso: se ve de magnitud 15,9, pero su luz salió hace unos 10 000 millones de años.'],
    ['Quasar', 'The core of a distant galaxy whose supermassive black hole devours matter at full speed.',
      ['Matter falling into the black hole forms an incredibly hot accretion disc that can outshine hundreds of galaxies combined. Around it is a torus of gas and dust, and some quasars launch jets that extend thousands of light-years.', 'The name comes from “quasi-stellar radio source”: in a telescope they looked like star-like points. Since they are very far away, their light left when the universe was young, and they help us study its history.'],
      'The first quasar identified (3C 273, in 1963) is about 2.4 billion light-years away and shines like a 13th-magnitude star.', 'TON 618 is a hyperluminous quasar: it appears at magnitude 15.9, but its light left about 10 billion years ago.']);

  T('cumulo-galaxias', 'galaxias', null, ['galaxia-de-andromeda-m31'],
    ['Cúmulo de galaxias', 'Cientos o miles de galaxias unidas por la gravedad y bañadas en gas muy caliente.',
      ['Son las estructuras más grandes ligadas por la gravedad. La mayor parte de su masa (alrededor del 80-85 %) es materia oscura; las galaxias son una parte pequeña. Entre ellas hay gas a decenas de millones de grados que brilla en rayos X.', 'Nuestro Grupo Local (con la Vía Láctea y Andrómeda) es pequeño. El cúmulo de Virgo, a unos 55 millones de años luz, tiene más de mil galaxias, incluida la gigante M87. Los cúmulos se agrupan en supercúmulos como Laniakea.'],
      'El cúmulo de Coma, a unos 320 millones de años luz, fue donde Fritz Zwicky sospechó en 1933 que faltaba masa: la «materia oscura».', 'Los cúmulos curvan la luz de lo que hay detrás: son lentes gravitacionales gigantes.'],
    ['Galaxy cluster', 'Hundreds or thousands of galaxies bound by gravity and bathed in very hot gas.',
      ['They are the largest gravitationally bound structures. Most of their mass (about 80–85%) is dark matter; the galaxies are a small part. Between them is gas at tens of millions of degrees that glows in X-rays.', 'Our Local Group (with the Milky Way and Andromeda) is small. The Virgo cluster, about 55 million light-years away, has over a thousand galaxies, including the giant M87. Clusters group into superclusters like Laniakea.'],
      'The Coma cluster, about 320 million light-years away, is where Fritz Zwicky suspected in 1933 that mass was missing: “dark matter”.', 'Clusters bend the light of whatever lies behind them: they are giant gravitational lenses.']);

  T('lente-gravitacional', 'galaxias', 'lente', [],
    ['Lente gravitacional', 'La gravedad de una masa grande curva la luz y funciona como una lupa cósmica.',
      ['Einstein predijo que la masa deforma el espacio y desvía la luz. Si un cúmulo de galaxias se interpone entre nosotros y una galaxia lejana, su luz se curva a su alrededor y vemos imágenes deformadas, arcos, copias múltiples o incluso un anillo (anillo de Einstein).', 'Se usa para «pesar» cúmulos (incluida la materia oscura) y para ver galaxias muy lejanas que, sin la lente, serían demasiado débiles. El telescopio James Webb la usa continuamente.'],
      'La primera confirmación de la desviación de la luz fue en el eclipse de Sol de 1919 (Eddington).', 'La Cruz de Einstein (Q2237+030), en Pegaso, muestra cuatro imágenes del mismo cuásar.'],
    ['Gravitational lens', 'The gravity of a large mass bends light and works like a cosmic magnifying glass.',
      ['Einstein predicted that mass warps space and deflects light. If a galaxy cluster lies between us and a distant galaxy, its light bends around it and we see distorted images, arcs, multiple copies or even a ring (an Einstein ring).', 'It is used to “weigh” clusters (including dark matter) and to see very distant galaxies that would otherwise be too faint. The James Webb telescope uses it constantly.'],
      'The first confirmation of light bending was during the 1919 solar eclipse (Eddington).', 'The Einstein Cross (Q2237+030), in Pegasus, shows four images of the same quasar.']);

  // ---------- NEBULOSAS Y CÚMULOS ----------
  T('nebulosa', 'nebulosas', null, ['nebulosa-de-orion-m42', 'pleyades-m45', 'nebulosa-de-la-laguna-m8'],
    ['Nebulosa', 'Nubes de gas y polvo donde nacen (o mueren) las estrellas.',
      ['Las de emisión brillan porque estrellas jóvenes calientes ionizan su hidrógeno, que emite luz rojiza (Orión M42, Laguna M8). Las de reflexión reflejan la luz de estrellas cercanas, con tono azulado (alrededor de las Pléyades). Las oscuras bloquean la luz que hay detrás, como el Saco de Carbón o la Cabeza de Caballo.', 'Son las guarderías estelares: al comprimirse por la gravedad, el gas forma estrellas. Otras nebulosas son restos de estrellas moribundas (planetarias y restos de supernova).'],
      'La Nebulosa de Orión está a unos 1 340 años luz y se ve a simple vista como una «estrella» borrosa en la Espada de Orión.', 'Los célebres «Pilares de la Creación» están en la nebulosa del Águila (M16), a unos 7 000 años luz.'],
    ['Nebula', 'Clouds of gas and dust where stars are born (or die).',
      ['Emission nebulae glow because hot young stars ionise their hydrogen, which emits reddish light (Orion M42, Lagoon M8). Reflection nebulae reflect the light of nearby stars with a bluish tint (around the Pleiades). Dark nebulae block the light behind them, like the Coalsack or the Horsehead.', 'They are stellar nurseries: when compressed by gravity, the gas forms stars. Other nebulae are the remains of dying stars (planetary nebulae and supernova remnants).'],
      'The Orion Nebula is about 1,340 light-years away and is visible to the naked eye as a fuzzy “star” in Orion’s Sword.', 'The famous “Pillars of Creation” are in the Eagle Nebula (M16), about 7,000 light-years away.']);

  T('planetaria', 'nebulosas', 'planetaria', ['nebulosa-del-anillo-m57', 'nebulosa-dumbbell-m27'],
    ['Nebulosa planetaria', 'La envoltura de gas que expulsa una estrella como el Sol al final de su vida.',
      ['No tiene nada que ver con planetas: el nombre viene de que, en los telescopios pequeños, parecían discos redondos como Urano o Neptuno. Una gigante roja expulsa sus capas exteriores y el núcleo caliente que queda (futura enana blanca) las ioniza con su ultravioleta y las hace brillar.', 'Duran solo unas decenas de miles de años, un instante en términos astronómicos. El Sol producirá una dentro de unos 5 000 millones de años.'],
      'Las nebulosas del Anillo (M57) y Dumbbell (M27) se ven con telescopios pequeños.', 'Muchas tienen formas sorprendentes (mariposas, anillos, reloj de arena) y se sospecha que las estrellas compañeras influyen.'],
    ['Planetary nebula', 'The shell of gas that a Sun-like star expels at the end of its life.',
      ['It has nothing to do with planets: the name comes from the fact that in small telescopes they looked like round discs, like Uranus or Neptune. A red giant sheds its outer layers and the hot core left behind (a future white dwarf) ionises them with its ultraviolet light and makes them glow.', 'They last only tens of thousands of years, an instant in astronomical terms. The Sun will make one in about 5 billion years.'],
      'The Ring (M57) and Dumbbell (M27) nebulae can be seen with small telescopes.', 'Many have surprising shapes (butterflies, rings, hourglasses) and companion stars are suspected to play a role.']);

  T('cumulo-abierto', 'nebulosas', null, ['pleyades-m45', 'pesebre-m44', 'doble-cumulo-de-perseo'],
    ['Cúmulo abierto', 'Un grupo de cientos de estrellas jóvenes nacidas de la misma nube.',
      ['Tienen entre decenas y miles de estrellas unidas débilmente por la gravedad y nacidas a la vez, así que comparten edad y composición. Están en el disco de la galaxia y, con el tiempo, se dispersan.', 'Los más famosos son las Pléyades (M45), a unos 440 años luz y con unos 100 millones de años, el Pesebre (M44) y las Híades, el cúmulo más cercano a nosotros (unos 150 años luz).'],
      'Las Pléyades se ven a simple vista: la mayoría ve unas 6-7 estrellas; en un cielo oscuro, más de una docena.', 'Estudiar un cúmulo permite calcular la edad de sus estrellas con precisión, porque todas nacieron a la vez.'],
    ['Open cluster', 'A group of hundreds of young stars born from the same cloud.',
      ['They hold from dozens to thousands of stars loosely bound by gravity and born together, so they share age and composition. They lie in the galactic disc and disperse over time.', 'The best known are the Pleiades (M45), about 440 light-years away and about 100 million years old, the Beehive (M44) and the Hyades, the cluster closest to us (about 150 light-years).'],
      'The Pleiades are visible to the naked eye: most people see about 6–7 stars; under a dark sky, more than a dozen.', 'Studying a cluster allows precise dating of its stars, since they were all born together.']);

  T('cumulo-globular', 'nebulosas', null, ['cumulo-de-hercules-m13', 'omega-centauri', '47-tucanae', 'cumulo-globular-m22'],
    ['Cúmulo globular', 'Una bola de cientos de miles de estrellas muy viejas apretadas en poco espacio.',
      ['Contiene entre decenas de miles y millones de estrellas en un enjambre esférico y denso. Orbitan en el halo de la galaxia y están entre los objetos más antiguos, con más de 10 000 millones de años.', 'La Vía Láctea tiene unos 150 cúmulos globulares. Omega Centauri es el mayor, y M13, en Hércules, es el más famoso en el hemisferio norte; en 1974 se envió hacia él el mensaje de Arecibo.'],
      'M13 se encuentra a unos 22 000 años luz y tiene alrededor de 300 000 estrellas.', 'En el centro de un cúmulo globular las estrellas están tan juntas que chocan o se fusionan con relativa frecuencia.'],
    ['Globular cluster', 'A ball of hundreds of thousands of very old stars packed into little space.',
      ['It holds from tens of thousands to millions of stars in a dense, spherical swarm. They orbit in the halo of the galaxy and are among the oldest objects, over 10 billion years old.', 'The Milky Way has about 150 globular clusters. Omega Centauri is the largest, and M13 in Hercules is the most famous in the northern hemisphere; the Arecibo message was sent toward it in 1974.'],
      'M13 lies about 22,000 light-years away and has around 300,000 stars.', 'At the centre of a globular cluster the stars are so close together that they collide or merge relatively often.']);

  // ---------- PARA ENTENDER EL CIELO ----------
  T('anio-luz', 'entender', null, [],
    ['Año luz y parsec', 'Las unidades con las que se miden las distancias en el espacio.',
      ['Un año luz es lo que recorre la luz en un año: unos 9,46 billones de km. No mide tiempo, sino distancia. Un parsec equivale a 3,26 años luz y es la unidad habitual de los astrónomos (viene de la paralaje de un segundo de arco).', 'Como la luz tarda en llegar, mirar lejos es mirar al pasado: la Luna está a 1,3 segundos luz, el Sol a 8,3 minutos luz, Próxima Centauri a 4,2 años luz y Andrómeda a unos 2,5 millones de años luz.'],
      'La Vía Láctea mide unos 100 000 años luz de lado a lado.', 'La luz que ves hoy de Andrómeda salió hace 2,5 millones de años, cuando aparecían los primeros Homo.'],
    ['Light-year and parsec', 'The units used to measure distances in space.',
      ['A light-year is the distance light travels in a year: about 9.46 trillion km. It measures distance, not time. A parsec equals 3.26 light-years and is the usual unit among astronomers (from the parallax of one arcsecond).', 'Since light takes time to arrive, looking far is looking into the past: the Moon is 1.3 light-seconds away, the Sun 8.3 light-minutes, Proxima Centauri 4.2 light-years and Andromeda about 2.5 million light-years.'],
      'The Milky Way is about 100,000 light-years across.', 'The light you see from Andromeda today left 2.5 million years ago, when the first Homo were appearing.']);

  T('magnitud', 'entender', null, ['sirius', 'vega', 'sol'],
    ['Magnitud', 'La escala del brillo de los astros: cuanto más bajo el número, más brillante.',
      ['Viene de Hiparco, que clasificó las estrellas de 1 (las más brillantes) a 6 (las más débiles). Hoy la escala es exacta: una diferencia de 5 magnitudes equivale a un brillo 100 veces mayor, y de 1 magnitud, unas 2,5 veces. Los objetos más brillantes tienen magnitudes negativas.', 'La magnitud aparente es la que vemos desde la Tierra; la absoluta es la que tendría un objeto a 10 parsecs, y sirve para comparar su luminosidad real.'],
      'Sol −26,7 · Luna llena −12,7 · Venus hasta −4,6 · Sirio −1,46 · límite a simple vista ≈ 6 · telescopio espacial Hubble ≈ 31.', 'Con un cielo oscuro se ven unas 4 500 estrellas a simple vista, pero en una ciudad, unas pocas decenas.'],
    ['Magnitude', 'The scale of the brightness of celestial objects: the lower the number, the brighter.',
      ['It comes from Hipparchus, who ranked stars from 1 (brightest) to 6 (faintest). Today the scale is exact: a difference of 5 magnitudes equals a brightness 100 times greater, and 1 magnitude about 2.5 times. The brightest objects have negative magnitudes.', 'Apparent magnitude is what we see from Earth; absolute magnitude is what an object would have at 10 parsecs, and is used to compare real luminosity.'],
      'Sun −26.7 · full Moon −12.7 · Venus up to −4.6 · Sirius −1.46 · naked-eye limit ≈ 6 · Hubble Space Telescope ≈ 31.', 'Under a dark sky about 4,500 stars are visible to the naked eye, but in a city only a few dozen.']);

  T('bortle', 'entender', null, [],
    ['Escala de Bortle', 'Un número del 1 al 9 que dice lo oscuro que es un cielo.',
      ['La propuso John E. Bortle en 2001. La clase 1 es un cielo excelente, donde se ven estrellas de magnitud 7,6 a 8 y la Vía Láctea proyecta sombras; la 9 es el cielo de una gran ciudad, con menos de unas 4,5 de magnitud límite.', 'En la práctica: hasta la clase 3-4 la Vía Láctea se ve bien; en la 5-6 solo se intuye; desde la 7 apenas se ve. El mapa de contaminación lumínica de Girounivers (pestaña «Mapa») te ayuda a elegir dónde observar.'],
      'Desde un cielo clase 1 se pueden ver a simple vista la galaxia de Andrómeda y el Triángulo (M33).', 'Un satélite o un avión tiene más brillo que muchas de las estrellas que ves en una ciudad.'],
    ['Bortle scale', 'A number from 1 to 9 telling how dark a sky is.',
      ['It was proposed by John E. Bortle in 2001. Class 1 is an excellent sky, where stars of magnitude 7.6 to 8 are visible and the Milky Way casts shadows; 9 is a big-city sky, with a limiting magnitude below about 4.5.', 'In practice: up to class 3–4 the Milky Way is clearly visible; at 5–6 it is only hinted at; from 7 on it is barely seen. Girounivers’s light pollution map (the “Map” tab) helps you choose where to observe.'],
      'From a class 1 sky, the Andromeda galaxy and the Triangulum galaxy (M33) can be seen with the naked eye.', 'A satellite or an airplane can outshine many of the stars you see in a city.']);

  // ---------- CURIOSIDADES ----------
  T('quipu', 'curiosidades', null, [],
    ['Quipu', 'Una gigantesca estructura de cúmulos de galaxias, la mayor conocida según sus descubridores.',
      ['Fue descrita en 2025 por Hans Böhringer y su equipo con datos de rayos X del satélite ROSAT. Mide unos 1 300 millones de años luz de longitud y tiene una masa de unos 2×10¹⁷ masas solares, unas 200 000 veces la de la Vía Láctea.', 'El nombre viene de los quipus, las cuerdas con nudos que usaban los incas: la estructura parece un hilo largo con ramificaciones y nudos (los cúmulos de galaxias).'],
      'Es la estructura de mayor masa conocida, aunque no toda ella está ligada por la gravedad como un solo objeto.', 'Böhringer eligió el nombre tras ver un quipu en un museo cerca de Santiago de Chile, cuando trabajaba en el Observatorio Europeo Austral.'],
    ['Quipu', 'A gigantic structure of galaxy clusters, the largest known according to its discoverers.',
      ['It was described in 2025 by Hans Böhringer and his team using X-ray data from the ROSAT satellite. It is about 1.3 billion light-years long and has a mass of about 2×10¹⁷ solar masses, roughly 200,000 times that of the Milky Way.', 'The name comes from the quipus, the knotted cords used by the Incas: the structure looks like a long string with branches and knots (the galaxy clusters).'],
      'It is the most massive structure known, although not all of it is bound by gravity as a single object.', 'Böhringer chose the name after seeing a quipu in a museum near Santiago, Chile, while working at the European Southern Observatory.']);

  T('muralla-hercules', 'curiosidades', null, ['hercules', 'corona-boreal'],
    ['Gran Muralla Hércules–Corona Boreal', 'Una posible estructura de miles de millones de años luz, detectada con estallidos de rayos gamma.',
      ['La descubrió en 2014 un equipo liderado por István Horváth, Jon Hakkila y Zsolt Bagoly al notar que los estallidos de rayos gamma (GRB) se agrupaban en una zona del cielo. Sus estimaciones son de unos 10 000 millones de años luz de ancho, y se extiende desde Boyero hasta Géminis, mucho más allá de las dos constelaciones que le dan nombre.', 'Es controvertida: si fuera real, desafiaría el principio cosmológico, según el cual el universo es homogéneo a gran escala (se suelen considerar demasiado grandes las estructuras de más de unos 1 200 millones de años luz). Un estudio de 2025 con 542 GRB sostiene que es aún mayor, pero otros dudan de que sea una estructura real.'],
      'Si existe, mediría aproximadamente 10 000 millones de años luz y estaría a una distancia similar de nosotros.', 'El nombre lo propuso un adolescente filipino, Johndric Valdez, en la Wikipedia.'],
    ['Hercules–Corona Borealis Great Wall', 'A possible structure billions of light-years across, detected with gamma-ray bursts.',
      ['It was discovered in 2014 by a team led by István Horváth, Jon Hakkila and Zsolt Bagoly when they noticed gamma-ray bursts (GRBs) clustering in one region of the sky. Their estimates give about 10 billion light-years across, stretching from Boötes to Gemini, far beyond the two constellations that give it its name.', 'It is controversial: if real, it would challenge the cosmological principle, according to which the universe is homogeneous on large scales (structures above about 1.2 billion light-years are usually considered too big). A 2025 study with 542 GRBs argues it is even larger, but others doubt it is a real structure.'],
      'If it exists, it would measure about 10 billion light-years and lie at a similar distance from us.', 'The name was proposed by a Filipino teenager, Johndric Valdez, on Wikipedia.']);

  T('gran-atractor', 'curiosidades', null, ['centauro'],
    ['Gran Atractor', 'Una zona de enorme masa hacia la que se mueve la Vía Láctea, escondida tras nuestra propia galaxia.',
      ['En los años 80 se observó que la Vía Láctea y muchas galaxias vecinas se mueven en una misma dirección, hacia la región de Centauro y Norma, a unos 150-250 millones de años luz. Algo muy masivo tira de ellas.', 'No lo vemos bien porque el plano de nuestra galaxia (la «zona de evitación») tapa la luz de esa región. Se sabe que contiene el cúmulo de Norma, y más allá hay un supercúmulo aún mayor, el de Shapley.'],
      'El Grupo Local se mueve respecto a la radiación de fondo a unos 600 km/s.', 'Hoy se considera que forma parte de un flujo mayor: el supercúmulo Laniakea.'],
    ['Great Attractor', 'A region of enormous mass toward which the Milky Way is moving, hidden behind our own galaxy.',
      ['In the 1980s it was observed that the Milky Way and many neighbouring galaxies move in the same direction, toward the region of Centaurus and Norma, about 150–250 million light-years away. Something very massive is pulling them.', 'We cannot see it well because the plane of our galaxy (the “zone of avoidance”) blocks the light from that region. It is known to contain the Norma cluster, and beyond it lies an even larger supercluster, Shapley.'],
      'The Local Group moves relative to the background radiation at about 600 km/s.', 'It is now seen as part of a larger flow: the Laniakea supercluster.']);

  T('laniakea', 'curiosidades', null, ['galaxia-de-andromeda-m31'],
    ['Laniakea', 'El supercúmulo de galaxias donde vive la Vía Láctea.',
      ['En 2014 un equipo liderado por Brent Tully definió sus límites estudiando hacia dónde se mueven las galaxias: las de Laniakea fluyen hacia un mismo punto central (el Gran Atractor). Mide unos 500 millones de años luz y contiene unas 100 000 galaxias, con una masa de unos 10¹⁷ soles.', 'Incluye el antiguo supercúmulo de Virgo, del que forma parte nuestro Grupo Local. Su nombre, en hawaiano, significa «cielo inmenso».'],
      'Nuestra «dirección postal» cósmica: Tierra, Sistema Solar, Vía Láctea, Grupo Local, Supercúmulo de Virgo, Laniakea.', 'Laniakea está rodeado de otros grandes flujos y vacíos, y se acabará dispersando por la expansión del universo.'],
    ['Laniakea', 'The galaxy supercluster where the Milky Way lives.',
      ['In 2014 a team led by Brent Tully defined its boundaries by studying where galaxies move: those in Laniakea flow toward a common centre (the Great Attractor). It spans about 500 million light-years and contains about 100,000 galaxies, with a mass of some 10¹⁷ Suns.', 'It includes the former Virgo Supercluster, of which our Local Group is part. Its name, in Hawaiian, means “immense heaven”.'],
      'Our cosmic “postal address”: Earth, Solar System, Milky Way, Local Group, Virgo Supercluster, Laniakea.', 'Laniakea is surrounded by other great flows and voids, and it will eventually disperse as the universe expands.']);

  T('vacio-boyero', 'curiosidades', null, ['boyero'],
    ['Vacío de Boyero', 'Un enorme hueco casi vacío de galaxias en la constelación de Boyero.',
      ['Fue descubierto en 1981 por Robert Kirshner y su equipo. Tiene unos 330 millones de años luz de diámetro y está a unos 700 millones de años luz. Lo normal sería que contuviera miles de galaxias, pero se han encontrado muy pocas, unas decenas.', 'Los vacíos son una parte natural de la «red cósmica»: en el universo a gran escala las galaxias se organizan en filamentos y muros que rodean enormes burbujas casi vacías.'],
      'Se estima que el vacío ocupa en torno al 0,27 % del volumen del universo observable.', 'Si la Vía Láctea estuviera en el centro del Vacío de Boyero, no habríamos sabido de otras galaxias hasta los años 60.'],
    ['Boötes Void', 'A huge region almost empty of galaxies in the constellation Boötes.',
      ['It was discovered in 1981 by Robert Kirshner and his team. It is about 330 million light-years across and about 700 million light-years away. It should contain thousands of galaxies, but very few have been found, just a few dozen.', 'Voids are a natural part of the “cosmic web”: on the largest scales galaxies are arranged in filaments and walls surrounding huge, almost empty bubbles.'],
      'The void is estimated to fill about 0.27% of the volume of the observable universe.', 'If the Milky Way were at the centre of the Boötes Void, we would not have known of other galaxies until the 1960s.']);

  T('senal-wow', 'curiosidades', null, ['sagitario'],
    ['Señal Wow!', 'Un misterioso pulso de radio de 1977 que nunca se ha vuelto a captar.',
      ['El 15 de agosto de 1977, el radiotelescopio Big Ear (Ohio), dedicado a buscar señales extraterrestres, recibió durante 72 segundos una señal fuerte en 1420 MHz, la frecuencia del hidrógeno. El astrónomo Jerry Ehman rodeó los datos en el papel y escribió «Wow!».', 'Venía de la dirección de la constelación de Sagitario. No se ha repetido y nadie ha confirmado su origen. Se han propuesto explicaciones naturales (por ejemplo, una nube de hidrógeno alrededor de un cometa), pero siguen discutidas.'],
      'La señal duró 72 segundos, el tiempo que el telescopio tardaba en barrer esa zona del cielo.', 'Los cometas 266P/Christensen y 335P/Gibbs estaban en la zona, y su hidrógeno se propuso en 2017 como causa.'],
    ['Wow! signal', 'A mysterious 1977 radio pulse that has never been detected again.',
      ['On 15 August 1977, the Big Ear radio telescope (Ohio), devoted to searching for extraterrestrial signals, received for 72 seconds a strong signal at 1420 MHz, the hydrogen frequency. The astronomer Jerry Ehman circled the data on the printout and wrote “Wow!”.', 'It came from the direction of the constellation Sagittarius. It has not repeated and nobody has confirmed its origin. Natural explanations have been proposed (for instance a hydrogen cloud around a comet), but they remain debated.'],
      'The signal lasted 72 seconds, the time the telescope took to sweep that part of the sky.', 'Comets 266P/Christensen and 335P/Gibbs were in the area, and their hydrogen was proposed in 2017 as the cause.']);

  T('oumuamua', 'curiosidades', null, [],
    ['ʻOumuamua', 'El primer objeto interestelar detectado en nuestro Sistema Solar.',
      ['Lo descubrió en octubre de 2017 el telescopio Pan-STARRS (Hawái). Su órbita demostraba que venía de fuera del Sistema Solar. Era alargado o aplastado, de unos cientos de metros, y se aceleró ligeramente sin que se viera cola de gas, lo que llevó a debates sobre su naturaleza.', 'La mayoría de los astrónomos piensa que es un fragmento natural de otro sistema, quizá con desgasificación de hidrógeno. La idea de que fuera una nave artificial se considera muy improbable. Después se han detectado otros dos visitantes interestelares: 2I/Borisov (2019) y 3I/ATLAS (2025).'],
      'Su nombre hawaiano significa «mensajero de lejos llegado primero».', 'Cuando se detectó ya se alejaba: se descubrió tras pasar cerca del Sol, y solo hubo unas semanas para observarlo.'],
    ['ʻOumuamua', 'The first interstellar object detected in our Solar System.',
      ['It was discovered in October 2017 by the Pan-STARRS telescope (Hawaii). Its orbit showed it came from outside the Solar System. It was elongated or flattened, a few hundred metres across, and accelerated slightly without any visible gas tail, which led to debates about its nature.', 'Most astronomers think it is a natural fragment from another system, perhaps with hydrogen outgassing. The idea that it was an artificial craft is considered very unlikely. Two more interstellar visitors have been detected since: 2I/Borisov (2019) and 3I/ATLAS (2025).'],
      'Its Hawaiian name means “a messenger from afar arriving first”.', 'It was already leaving when detected: it was discovered after passing close to the Sun, and there were only a few weeks to observe it.']);
})(window.G);
