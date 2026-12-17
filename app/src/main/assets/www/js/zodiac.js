/* Girounivers · Teoría: sección «Zodiaco» (los 12 signos y su constelación con estrellas numeradas) */
window.G = window.G || {};
(function (G) {
  if (!G.THEORY || !G.THEORY_SECS) return;
  const NS12 = '\uFE0E';
// datos: [nombre, bayer, AR(h), Dec(°), mag, notaES|null, notaEN|null, color?]
// extras: [nombreES, nombreEN, AR(h), Dec(°), tipo(c cúmulo, g galaxia, n nebulosa, x punto), notaES, notaEN]
const Z = [
{ id: 'aries', sym: '♈', n: ['Aries', 'Aries'], ab: 'Ari', sun: ['18 abr – 13 may', '18 Apr – 13 May'], best: ['de octubre a diciembre', 'October to December'],
  lead: ['El Carnero: una constelación pequeña y discreta, pero la que da nombre al primer signo.', 'The Ram: a small, modest constellation that nevertheless names the first sign.'],
  p: [
    ['Aries es una constelación pequeña y poco brillante, formada básicamente por una línea corta de cuatro estrellas. Se encuentra en el hemisferio norte celeste, entre Piscis y Tauro, y se ve bien en las noches de otoño y principios de invierno del hemisferio norte. Para encontrarla, busca el cuadrado de Pegaso y baja hacia las Pléyades: Aries queda a mitad de camino.', 'Aries is a small, faint constellation made up basically of a short line of four stars. It lies in the northern celestial hemisphere, between Pisces and Taurus, and is well placed on autumn and early-winter nights in the northern hemisphere. To find it, look for the Square of Pegasus and drop toward the Pleiades: Aries sits halfway.'],
    ['En la mitología griega es el carnero de vellocino de oro que salvó a Frixo y a Hele cuando iban a ser sacrificados. Frixo lo sacrificó a su vez y colgó el vellocino en un árbol: ese fue el objeto que más tarde buscaron Jasón y los argonautas. Zeus colocó al carnero en el cielo como recompensa.', 'In Greek mythology it is the golden-fleeced ram that rescued Phrixus and Helle when they were about to be sacrificed. Phrixus later sacrificed it and hung the fleece in a tree: the very object Jason and the Argonauts later set out to find. Zeus placed the ram in the sky as a reward.'],
    ['Su estrella más brillante es Hamal, del árabe «el cordero». Aries no tiene objetos famosos de cielo profundo, pero tuvo una enorme importancia histórica: hace unos 2 000 años el Sol estaba en Aries en el equinoccio de marzo, por eso este signo abre el zodiaco y el punto del equinoccio se sigue llamando «primer punto de Aries», aunque hoy está en Piscis.', 'Its brightest star is Hamal, from the Arabic for “the lamb”. Aries has no famous deep-sky objects but it had great historical importance: about 2,000 years ago the Sun was in Aries at the March equinox, which is why this sign opens the zodiac and the equinox point is still called the “first point of Aries”, even though it now lies in Pisces.']],
  key: ['El Sol atraviesa la constelación de Aries aproximadamente del 18 de abril al 13 de mayo.', 'The Sun passes through the constellation of Aries from about 18 April to 13 May.'],
  fun: ['Mesarthim (γ Arietis) fue una de las primeras estrellas dobles descubiertas con telescopio: Robert Hooke la desdobló en 1664.', 'Mesarthim (γ Arietis) was one of the first double stars discovered with a telescope: Robert Hooke split it in 1664.'],
  ex: ['hamal'],
  st: [
    ['41 Ari', '41', 2.835, 27.26, 3.6, 'Una estrella blanco-azulada a unos 165 años luz. No tiene nombre propio, pero cierra la línea de Aries por el norte.', 'A blue-white star about 165 light-years away. It has no proper name but closes the Aries line to the north.'],
    ['Hamal', 'α Ari', 2.120, 23.46, 2.0, 'La más brillante de Aries, una gigante naranja a unos 66 años luz. Su nombre viene del árabe «cordero».', 'The brightest in Aries, an orange giant about 66 light-years away. Its name comes from the Arabic for “lamb”.', '#ffc88a'],
    ['Sheratan', 'β Ari', 1.912, 20.81, 2.6, 'Una estrella blanca a unos 60 años luz. Su nombre significa «los dos signos», porque marcaba el equinoccio de primavera.', 'A white star about 60 light-years away. Its name means “the two signs”, because it marked the spring equinox.'],
    ['Mesarthim', 'γ Ari', 1.892, 19.29, 3.9, 'Una estrella doble de dos componentes casi iguales, a unos 160 años luz, fácil de separar con un telescopio pequeño.', 'A double star of two nearly equal components, about 160 light-years away, easy to split in a small telescope.']],
  ln: [['41 Ari', 'Hamal', 'Sheratan', 'Mesarthim']], ex2: [] },

{ id: 'tauro', sym: '♉', n: ['Tauro', 'Taurus'], ab: 'Tau', sun: ['13 may – 21 jun', '13 May – 21 Jun'], best: ['de diciembre a febrero', 'December to February'],
  lead: ['El Toro: una constelación llena de joyas, con las Pléyades, las Híades y el Cangrejo.', 'The Bull: a constellation full of jewels, with the Pleiades, the Hyades and the Crab.'],
  p: [
    ['Tauro es fácil de encontrar en invierno: sigue la línea del cinturón de Orión hacia arriba y a la derecha y llegarás a Aldebarán, el ojo rojizo del toro. Las estrellas de la cara forman una «V» (las Híades) y dos largos cuernos se extienden hacia Elnath y Tianguan. A un lado, las Pléyades parecen una pequeña cucharita de luz.', 'Taurus is easy to find in winter: follow the line of Orion’s belt up and to the right and you reach Aldebaran, the reddish eye of the bull. The stars of the face form a “V” (the Hyades) and two long horns reach toward Elnath and Tianguan. Off to one side, the Pleiades look like a tiny dipper of light.'],
    ['En la mitología griega es Zeus transformado en toro blanco para raptar a Europa. Mucho antes, en Mesopotamia, era el «Toro del Cielo» al que Gilgamesh y Enkidu dieron muerte. Es una de las constelaciones más antiguas conocidas: se han propuesto representaciones del toro en pinturas rupestres de hace más de 15 000 años.', 'In Greek mythology it is Zeus turned into a white bull to carry off Europa. Much earlier, in Mesopotamia, it was the “Bull of Heaven” slain by Gilgamesh and Enkidu. It is one of the oldest constellations known: bull images have been proposed in cave paintings more than 15,000 years old.'],
    ['Aldebarán es una gigante naranja de unos 65 años luz que no pertenece a las Híades: está mucho más cerca y solo coincide en la misma línea de visión. Las Híades (unos 150 años luz) son el cúmulo abierto más cercano a la Tierra y las Pléyades (unos 440 años luz) el más famoso. Cerca de Tianguan está la nebulosa del Cangrejo (M1), el resto de una supernova que se vio en el año 1054.', 'Aldebaran is an orange giant about 65 light-years away that does not belong to the Hyades: it is much closer and only happens to lie on the same line of sight. The Hyades (about 150 light-years) are the open cluster closest to Earth and the Pleiades (about 440 light-years) the most famous. Near Tianguan lies the Crab Nebula (M1), the remnant of a supernova seen in the year 1054.']],
  key: ['El Sol atraviesa la constelación de Tauro aproximadamente del 13 de mayo al 21 de junio. El solsticio de junio ocurre hoy en el borde entre Tauro y Géminis.', 'The Sun passes through the constellation of Taurus from about 13 May to 21 June. The June solstice now happens at the border between Taurus and Gemini.'],
  fun: ['La sonda Pioneer 10 viaja aproximadamente en dirección a Aldebarán, a la que llegaría dentro de unos dos millones de años, si nada la desvía.', 'The Pioneer 10 probe is heading roughly toward Aldebaran, which it would reach in about two million years if nothing deflects it.'],
  ex: ['aldebaran', 'tauro'],
  st: [
    ['Elnath', 'β Tau', 5.438, 28.61, 1.65, 'La punta del cuerno norte, a unos 130 años luz. Es una gigante azul-blanca; antiguamente se consideraba compartida con Auriga.', 'The tip of the northern horn, about 130 light-years away. A blue-white giant, formerly shared with Auriga.'],
    ['Tianguan', 'ζ Tau', 5.627, 21.14, 3.0, 'La punta del cuerno sur, a unos 440 años luz. Es una estrella binaria. El Cangrejo está a menos de un grado.', 'The tip of the southern horn, about 440 light-years away. It is a binary star. The Crab Nebula is less than a degree away.'],
    ['Aldebarán', 'α Tau', 4.598, 16.51, 0.85, 'El «ojo del toro»: una gigante naranja de unas 44 veces el radio del Sol, a 65 años luz. Su nombre árabe significa «el seguidor» (sigue a las Pléyades).', 'The “eye of the bull”: an orange giant about 44 times the Sun’s radius, 65 light-years away. Its Arabic name means “the follower” (it follows the Pleiades).', '#ffb070'],
    ['Ain', 'ε Tau', 4.477, 19.18, 3.5, 'Gigante naranja del cúmulo de las Híades (unos 150 años luz). Fue el primer planeta descubierto en un cúmulo abierto, en 2007.', 'An orange giant in the Hyades cluster (about 150 light-years). It hosted the first planet found in an open cluster, in 2007.'],
    ['δ1 Tau', 'δ1 Tau', 4.382, 17.54, 3.8, null, null],
    ['γ Tau', 'γ Tau', 4.330, 15.63, 3.65, 'La esquina de la «V» de las Híades, a unos 150 años luz.', 'The corner of the Hyades “V”, about 150 light-years away.'],
    ['θ2 Tau', 'θ2 Tau', 4.478, 15.87, 3.4, null, null],
    ['Alcíone', 'η Tau', 3.783, 24.10, 2.87, 'La más brillante de las Pléyades. El cúmulo tiene unos 100 millones de años y unas mil estrellas; a simple vista se ven de 6 a 9.', 'The brightest of the Pleiades. The cluster is about 100 million years old and has about a thousand stars; the naked eye sees 6 to 9.']],
  ln: [['Tianguan', 'Aldebarán', 'θ2 Tau', 'γ Tau', 'δ1 Tau', 'Ain', 'Elnath']],
  ex2: [['Nebulosa del Cangrejo (M1)', 'Crab Nebula (M1)', 5.575, 22.02, 'n', 'Restos de la supernova de 1054, a unos 6 500 años luz. En su centro hay un púlsar que gira unas 30 veces por segundo.', 'Remnant of the supernova of 1054, about 6,500 light-years away. At its center is a pulsar spinning about 30 times per second.']] },

{ id: 'geminis', sym: '♊', n: ['Géminis', 'Gemini'], ab: 'Gem', sun: ['21 jun – 20 jul', '21 Jun – 20 Jul'], best: ['de enero a marzo', 'January to March'],
  lead: ['Los Gemelos: Cástor y Pólux, dos estrellas hermanas que dominan el cielo de invierno.', 'The Twins: Castor and Pollux, two sister stars that rule the winter sky.'],
  p: [
    ['Géminis se encuentra al noreste de Orión y es fácil de reconocer por las dos estrellas brillantes de las «cabezas»: Cástor, arriba, y Pólux, algo más abajo y más amarilla. Desde ellas, dos líneas de estrellas paralelas dibujan los cuerpos de los gemelos. En el hemisferio norte alcanza su mayor altura en las noches de febrero.', 'Gemini lies northeast of Orion and is easy to recognise by the two bright stars of the “heads”: Castor, above, and Pollux, a bit lower and more yellow. From them two parallel lines of stars trace the bodies of the twins. In the northern hemisphere it reaches its highest point on February nights.'],
    ['En la mitología griega son los Dioscuros, hijos de Leda: Pólux, hijo inmortal de Zeus, y Cástor, mortal. Cuando Cástor murió, Pólux pidió compartir su inmortalidad y Zeus los colocó juntos en el cielo. Durante siglos los marinos los consideraron protectores en las tormentas.', 'In Greek mythology they are the Dioscuri, sons of Leda: Pollux, the immortal son of Zeus, and Castor, who was mortal. When Castor died, Pollux asked to share his immortality and Zeus set them together in the sky. For centuries sailors saw them as protectors in storms.'],
    ['Cástor, a 51 años luz, es en realidad un sistema de seis estrellas. Pólux, a 34 años luz, es una gigante naranja con un planeta confirmado. En Géminis se descubrió Urano (1781, por William Herschel) y Plutón (1930, por Clyde Tombaugh). Cada diciembre, las Gemínidas salen de aquí.', 'Castor, 51 light-years away, is actually a system of six stars. Pollux, 34 light-years away, is an orange giant with a confirmed planet. Uranus (1781, by William Herschel) and Pluto (1930, by Clyde Tombaugh) were both discovered in Gemini. Every December the Geminids radiate from here.']],
  key: ['El Sol atraviesa la constelación de Géminis aproximadamente del 21 de junio al 20 de julio.', 'The Sun passes through the constellation of Gemini from about 21 June to 20 July.'],
  fun: ['Las Gemínidas (mediados de diciembre, más de 100 meteoros por hora) no vienen de un cometa sino del asteroide 3200 Faetón, algo muy poco habitual.', 'The Geminids (mid-December, over 100 meteors per hour) do not come from a comet but from the asteroid 3200 Phaethon, which is very unusual.'],
  ex: ['castor', 'pollux', 'geminis'],
  st: [
    ['Propus', 'η Gem', 6.248, 22.51, 3.3, null, null],
    ['Tejat', 'μ Gem', 6.382, 22.51, 2.9, 'Una gigante roja a unos 230 años luz, en el «pie» de Cástor.', 'A red giant about 230 light-years away, at the “foot” of Castor.'],
    ['Alhena', 'γ Gem', 6.629, 16.40, 1.9, 'Una subgigante blanca a unos 110 años luz, el pie de Pólux.', 'A white subgiant about 110 light-years away, the foot of Pollux.'],
    ['Mebsuda', 'ε Gem', 6.732, 25.13, 3.0, null, null],
    ['Mekbuda', 'ζ Gem', 7.069, 20.57, 3.8, null, null],
    ['Wasat', 'δ Gem', 7.335, 21.98, 3.5, 'A unos 60 años luz. Cerca de aquí Clyde Tombaugh encontró Plutón en 1930.', 'About 60 light-years away. Clyde Tombaugh found Pluto near here in 1930.'],
    ['Cástor', 'α Gem', 7.577, 31.89, 1.6, 'Seis estrellas en un solo punto de luz, a 51 años luz: tres pares de binarias. Es la «cabeza» del gemelo mortal.', 'Six stars in a single point of light, 51 light-years away: three pairs of binaries. It is the “head” of the mortal twin.'],
    ['Pólux', 'β Gem', 7.755, 28.03, 1.15, 'Una gigante naranja a 34 años luz, más brillante que Cástor pese a llamarse β. Tiene un planeta de al menos 2 masas de Júpiter.', 'An orange giant 34 light-years away, brighter than Castor despite being β. It has a planet of at least 2 Jupiter masses.', '#ffc88a']],
  ln: [['Cástor', 'Mebsuda', 'Tejat', 'Propus'], ['Pólux', 'Wasat', 'Mekbuda', 'Alhena'], ['Cástor', 'Pólux']],
  ex2: [['Cúmulo M35', 'Cluster M35', 6.148, 24.33, 'c', 'Un cúmulo abierto de unos 2 500 estrellas a unos 3 900 años luz, visible con prismáticos.', 'An open cluster of about 2,500 stars roughly 3,900 light-years away, visible in binoculars.'],
        ['Radiante de las Gemínidas', 'Geminid radiant', 7.47, 32.2, 'x', 'El punto del que parecen salir las Gemínidas a mediados de diciembre. Es un efecto de perspectiva: los meteoros viajan en paralelo.', 'The point from which the Geminids seem to come in mid-December. It is a perspective effect: the meteors travel in parallel.']] },

{ id: 'cancer', sym: '♋', n: ['Cáncer', 'Cancer'], ab: 'Cnc', sun: ['20 jul – 10 ago', '20 Jul – 10 Aug'], best: ['de febrero a abril', 'February to April'],
  lead: ['El Cangrejo: la constelación zodiacal más débil, con un cúmulo que se ve a simple vista.', 'The Crab: the faintest zodiac constellation, with a cluster visible to the naked eye.'],
  p: [
    ['Cáncer es una constelación discreta: ninguna de sus estrellas supera la magnitud 3,5, así que en una ciudad apenas se distingue. Se localiza entre Géminis y Leo, formando una «Y» invertida. Es mejor buscarla en una noche oscura de febrero a abril.', 'Cancer is a discreet constellation: none of its stars is brighter than magnitude 3.5, so in a city it is barely visible. It lies between Gemini and Leo, forming an inverted “Y”. It is best looked for on a dark night from February to April.'],
    ['En la mitología griega, Hera envió un cangrejo gigante para que molestara a Heracles mientras luchaba contra la Hidra de Lerna. Heracles lo aplastó de un pisotón, pero Hera lo colocó en el cielo en agradecimiento por su lealtad. Por eso es la constelación más débil del zodiaco: apenas fue un héroe de segunda fila.', 'In Greek mythology, Hera sent a giant crab to pester Heracles while he fought the Lernaean Hydra. Heracles crushed it underfoot, but Hera set it in the sky in gratitude for its loyalty. That is why it is the faintest zodiac constellation: it was barely a supporting hero.'],
    ['Lo mejor de Cáncer es el Pesebre (M44, Praesepe), un cúmulo abierto de unos 1 000 estrellas a 600 años luz que se ve como una mancha brillante a simple vista. A su lado están Asellus Borealis y Australis, los «burros» que comen del pesebre. Hace unos 2 000 años el Sol estaba en Cáncer en el solsticio de junio: por eso el trópico del norte se llama «de Cáncer».', 'The best of Cancer is the Beehive (M44, Praesepe), an open cluster of about 1,000 stars 600 light-years away that appears as a bright smudge to the naked eye. Beside it are Asellus Borealis and Australis, the “donkeys” eating from the manger. About 2,000 years ago the Sun was in Cancer at the June solstice, which is why the northern tropic is called “of Cancer”.']],
  key: ['El Sol atraviesa la constelación de Cáncer aproximadamente del 20 de julio al 10 de agosto.', 'The Sun passes through the constellation of Cancer from about 20 July to 10 August.'],
  fun: ['Galileo, con su primer telescopio en 1609, descubrió que la «nebulosa» del Pesebre era en realidad un montón de estrellas.', 'Galileo, with his first telescope in 1609, discovered that the “nebula” of the Beehive was actually a crowd of stars.'],
  ex: [],
  st: [
    ['Al Tarf', 'β Cnc', 8.275, 9.19, 3.5, 'La más brillante de Cáncer, una gigante naranja a unos 290 años luz. Su nombre significa «el final» (de la pata).', 'The brightest in Cancer, an orange giant about 290 light-years away. Its name means “the end” (of the leg).', '#ffc88a'],
    ['Asellus Australis', 'δ Cnc', 8.745, 18.15, 3.9, 'Uno de los dos «burros», a unos 180 años luz. Está justo al sur del Pesebre.', 'One of the two “donkeys”, about 180 light-years away. It lies just south of the Beehive.'],
    ['Asellus Borealis', 'γ Cnc', 8.722, 21.47, 4.7, 'El «burro» del norte, a unos 180 años luz, al otro lado del Pesebre.', 'The northern “donkey”, about 180 light-years away, on the other side of the Beehive.'],
    ['Acubens', 'α Cnc', 8.975, 11.86, 4.25, 'La «garra», a unos 175 años luz. Es un sistema múltiple de al menos cuatro estrellas.', 'The “claw”, about 175 light-years away. A multiple system of at least four stars.'],
    ['ι Cnc', 'ι Cnc', 8.778, 28.76, 4.0, 'Una estrella doble a unos 330 años luz, la más septentrional de la figura.', 'A double star about 330 light-years away, the northernmost of the figure.']],
  ln: [['Al Tarf', 'Asellus Australis'], ['Asellus Australis', 'Asellus Borealis'], ['Asellus Australis', 'Acubens'], ['Asellus Borealis', 'ι Cnc']],
  ex2: [['El Pesebre (M44)', 'The Beehive (M44)', 8.673, 19.67, 'c', 'Un cúmulo abierto de unos 1 000 estrellas a unos 600 años luz, de unos 600 millones de años. A simple vista es una mancha neblinosa.', 'An open cluster of about 1,000 stars roughly 600 light-years away, about 600 million years old. To the naked eye it is a hazy patch.'],
        ['Cúmulo M67', 'Cluster M67', 8.85, 11.8, 'c', 'Uno de los cúmulos abiertos más viejos que se conocen: unos 4 000 millones de años, casi como el Sol. Está a unos 2 700 años luz.', 'One of the oldest known open clusters: about 4 billion years, almost as old as the Sun. It is about 2,700 light-years away.']] }
];
Z.push(
{ id: 'leo', sym: '♌', n: ['Leo', 'Leo'], ab: 'Leo', sun: ['10 ago – 16 sep', '10 Aug – 16 Sep'], best: ['de marzo a mayo', 'March to May'],
  lead: ['El León: una de las pocas constelaciones que de verdad se parecen a lo que representan.', 'The Lion: one of the few constellations that really look like what they represent.'],
  p: [
    ['Leo es una de las constelaciones más reconocibles de la primavera. Su cabeza es la «Hoz», una línea de estrellas con forma de signo de interrogación invertido cuyo punto es Régulo. Hacia el este, un triángulo marca los cuartos traseros y termina en Denébola, la cola. Se encuentra al este de Cáncer y es uno de los signos más antiguos del zodiaco.', 'Leo is one of the most recognisable constellations of spring. Its head is the “Sickle”, a line of stars shaped like a reversed question mark whose dot is Regulus. To the east a triangle marks the hindquarters and ends at Denebola, the tail. It lies east of Cancer and is one of the oldest signs of the zodiac.'],
    ['En la mitología griega es el león de Nemea, un monstruo de piel invulnerable que Heracles estranguló en su primer trabajo. Después usó su piel como armadura. Zeus puso al león en el cielo para conmemorar la hazaña. En Egipto y Mesopotamia ya se asociaba a esta zona del cielo con el león y con el calor del verano.', 'In Greek mythology it is the Nemean lion, a monster with invulnerable skin that Heracles strangled in his first labour. He then wore its pelt as armour. Zeus set the lion in the sky to commemorate the deed. In Egypt and Mesopotamia this part of the sky was already linked with a lion and with the summer heat.'],
    ['Régulo, «el reyezuelo», está a unos 79 años luz y gira sobre sí mismo en unas 16 horas, tan deprisa que está achatado. Se halla a solo medio grado de la eclíptica, por eso la Luna y los planetas pasan a veces muy cerca. En Leo hay muchas galaxias, como el Triplete de Leo (M65, M66 y NGC 3628, a unos 35 millones de años luz). Cada noviembre se ven las Leónidas.', 'Regulus, “the little king”, is about 79 light-years away and spins in about 16 hours, so fast that it is flattened. It lies only half a degree from the ecliptic, so the Moon and planets sometimes pass very close. Leo has many galaxies, such as the Leo Triplet (M65, M66 and NGC 3628, about 35 million light-years away). Every November the Leonids can be seen.']],
  key: ['El Sol atraviesa la constelación de Leo aproximadamente del 10 de agosto al 16 de septiembre.', 'The Sun passes through the constellation of Leo from about 10 August to 16 September.'],
  fun: ['En la noche del 12 al 13 de noviembre de 1833 las Leónidas fueron una auténtica tormenta de meteoros, con decenas de miles por hora. Su origen es el cometa 55P/Tempel–Tuttle, que vuelve cada 33 años.', 'On the night of 12–13 November 1833 the Leonids were a true meteor storm, with tens of thousands per hour. Their source is comet 55P/Tempel–Tuttle, which returns every 33 years.'],
  ex: ['regulus', 'leo'],
  st: [
    ['ε Leo', 'ε Leo', 9.765, 23.77, 3.0, null, null],
    ['Rasalas', 'μ Leo', 9.880, 26.01, 3.9, null, null],
    ['Régulo', 'α Leo', 10.139, 11.97, 1.35, 'El «corazón del León», a 79 años luz. Es un sistema de cuatro estrellas; la principal gira en unas 16 horas. Casi en la eclíptica.', 'The “heart of the Lion”, 79 light-years away. A four-star system; the main star spins in about 16 hours. Almost on the ecliptic.', '#cfe0ff'],
    ['η Leo', 'η Leo', 10.122, 16.76, 3.5, null, null],
    ['Adhafera', 'ζ Leo', 10.278, 23.42, 3.4, null, null],
    ['Algieba', 'γ Leo', 10.333, 19.84, 2.0, 'Una hermosa estrella doble dorada, a unos 130 años luz; con un telescopio pequeño se separan las dos componentes.', 'A beautiful golden double star about 130 light-years away; a small telescope splits the two components.', '#ffd9a0'],
    ['Zosma', 'δ Leo', 11.235, 20.52, 2.6, 'Una estrella blanca a unos 58 años luz, en el lomo del león.', 'A white star about 58 light-years away, on the lion’s back.'],
    ['Chertan', 'θ Leo', 11.237, 15.43, 3.3, null, null],
    ['Denébola', 'β Leo', 11.818, 14.57, 2.1, 'La cola del león, a unos 36 años luz. Su nombre viene del árabe «cola del león». Tiene un disco de polvo a su alrededor.', 'The lion’s tail, about 36 light-years away. Its name comes from the Arabic for “tail of the lion”. It has a dusty disk around it.']],
  ln: [['Régulo', 'η Leo', 'Algieba', 'Adhafera', 'Rasalas', 'ε Leo'], ['Algieba', 'Zosma', 'Denébola', 'Chertan', 'Zosma'], ['Chertan', 'Régulo']],
  ex2: [['Radiante de las Leónidas', 'Leonid radiant', 10.17, 22.0, 'x', 'El punto de donde parecen salir las Leónidas, a mediados de noviembre. Está dentro de la Hoz.', 'The point from which the Leonids seem to come, in mid-November. It lies inside the Sickle.'],
        ['Triplete de Leo (M65, M66)', 'Leo Triplet (M65, M66)', 11.32, 13.1, 'g', 'Tres galaxias espirales a unos 35 millones de años luz, visibles juntas en un telescopio pequeño.', 'Three spiral galaxies about 35 million light-years away, visible together in a small telescope.']] },

{ id: 'virgo', sym: '♍', n: ['Virgo', 'Virgo'], ab: 'Vir', sun: ['16 sep – 30 oct', '16 Sep – 30 Oct'], best: ['de abril a junio', 'April to June'],
  lead: ['La Doncella: la segunda constelación más grande del cielo y la que más tiempo retiene al Sol.', 'The Maiden: the second-largest constellation in the sky and the one that holds the Sun longest.'],
  p: [
    ['Virgo es enorme pero de trazo débil. Se encuentra entre Leo y Libra y su estrella más brillante, Spica, se localiza siguiendo el arco de la Osa Mayor: «sigue el arco hasta Arturo y baja en picado hasta Spica». La figura recuerda a una «Y» o a una doncella con una espiga de trigo en la mano.', 'Virgo is huge but faint. It lies between Leo and Libra and its brightest star, Spica, can be found by following the arc of the Big Dipper’s handle: “arc to Arcturus, then speed on to Spica”. The figure looks like a “Y” or a maiden holding an ear of wheat.'],
    ['Se asocia con Démeter, la diosa de las cosechas, o con Astrea, la diosa de la justicia, que fue la última inmortal en abandonar la Tierra al final de la Edad de Oro. La espiga de trigo es Spica, cuyo nombre en latín significa precisamente «espiga». Su nombre árabe, Vindemiatrix, «la vendimiadora», anunciaba la vendimia.', 'It is linked with Demeter, the goddess of harvests, or with Astraea, goddess of justice, the last immortal to leave Earth at the end of the Golden Age. The ear of wheat is Spica, whose Latin name means exactly “ear of grain”. Another star, Vindemiatrix, “the grape-gatherer”, announced the grape harvest.'],
    ['En Virgo está el centro del Cúmulo de Virgo, con unas 1 300 a 2 000 galaxias a unos 54 millones de años luz. Su gigante es M87, la galaxia donde el Telescopio del Horizonte de Sucesos obtuvo en 2019 la primera imagen de un agujero negro, de unos 6 500 millones de masas solares. Spica se halla muy cerca de la eclíptica, y la Luna la oculta con frecuencia.', 'Virgo holds the heart of the Virgo Cluster, with about 1,300 to 2,000 galaxies some 54 million light-years away. Its giant is M87, the galaxy where the Event Horizon Telescope took the first image of a black hole in 2019, of about 6.5 billion solar masses. Spica lies very near the ecliptic and the Moon often occults it.']],
  key: ['El Sol atraviesa la constelación de Virgo aproximadamente del 16 de septiembre al 30 de octubre, la estancia más larga de todo el zodiaco (unos 45 días).', 'The Sun passes through the constellation of Virgo from about 16 September to 30 October, the longest stay of the whole zodiac (about 45 days).'],
  fun: ['Hiparco descubrió la precesión de los equinoccios, hacia el 127 a. C., comparando la posición de Spica con la que habían medido astrónomos anteriores.', 'Hipparchus discovered the precession of the equinoxes, around 127 BC, by comparing Spica’s position with earlier measurements.'],
  ex: ['spica', 'virgo'],
  st: [
    ['Zavijava', 'β Vir', 11.845, 1.76, 3.6, 'Una estrella a unos 36 años luz, muy parecida al Sol pero algo mayor.', 'A star about 36 light-years away, quite like the Sun but a little larger.'],
    ['Zaniah', 'η Vir', 12.331, -0.67, 3.9, null, null],
    ['Porrima', 'γ Vir', 12.694, -1.45, 2.7, 'Un par de estrellas casi idénticas que se orbitan cada 169 años, a unos 39 años luz.', 'A pair of nearly identical stars orbiting each other every 169 years, about 39 light-years away.'],
    ['Minelauva', 'δ Vir', 12.927, 3.40, 3.4, null, null],
    ['Vindemiatrix', 'ε Vir', 13.036, 10.96, 2.8, 'La «vendimiadora», una gigante amarilla a unos 110 años luz, en el brazo de la doncella.', 'The “grape-gatherer”, a yellow giant about 110 light-years away, on the maiden’s arm.'],
    ['Heze', 'ζ Vir', 13.578, -0.60, 3.4, 'Una estrella blanca a unos 74 años luz, casi sobre el ecuador celeste.', 'A white star about 74 light-years away, almost on the celestial equator.'],
    ['Spica', 'α Vir', 13.420, -11.16, 0.97, 'La «espiga», a unos 250 años luz. Es una binaria de estrellas azules tan cercanas que se deforman por la marea. Casi sobre la eclíptica.', 'The “ear of grain”, about 250 light-years away. A binary of blue stars so close that they are tidally distorted. Almost on the ecliptic.', '#bcd2ff']],
  ln: [['Zavijava', 'Zaniah', 'Porrima', 'Heze', 'Spica'], ['Porrima', 'Minelauva', 'Vindemiatrix']],
  ex2: [['Cúmulo de Virgo y M87', 'Virgo Cluster and M87', 12.514, 12.39, 'g', 'M87 es la galaxia gigante del centro del cúmulo, a unos 54 millones de años luz. Su agujero negro fue el primero fotografiado, en 2019.', 'M87 is the giant galaxy at the cluster’s center, about 54 million light-years away. Its black hole was the first to be imaged, in 2019.']] },

{ id: 'libra', sym: '♎', n: ['Libra', 'Libra'], ab: 'Lib', sun: ['30 oct – 23 nov', '30 Oct – 23 Nov'], best: ['de mayo a julio', 'May to July'],
  lead: ['La Balanza: el único signo del zodiaco que es un objeto y no un ser vivo.', 'The Scales: the only zodiac sign that is an object rather than a living being.'],
  p: [
    ['Libra es una constelación mediana y débil entre Virgo y Escorpio. Cuatro estrellas forman un cuadrilátero que recuerda a los platillos de una balanza. Se ve mejor en las noches de verano, bajo en el sur para el observador del hemisferio norte.', 'Libra is a medium-sized, faint constellation between Virgo and Scorpius. Four stars form a quadrilateral that recalls the pans of a balance. It is best seen on summer nights, low in the south for northern observers.'],
    ['Para los griegos, estas estrellas fueron durante mucho tiempo las «pinzas» de Escorpio (Chelae). Los romanos, bajo Julio César, las convirtieron en una balanza, símbolo de la justicia y de la igualdad entre el día y la noche, porque el Sol cruzaba aquí el equinoccio de otoño. A veces se relaciona con Astrea, la diosa de la justicia.', 'For the Greeks these stars were for a long time the “claws” of Scorpius (Chelae). The Romans, around Julius Caesar’s time, turned them into a balance, a symbol of justice and of the equality of day and night, because the Sun crossed the autumn equinox here. It is sometimes linked to Astraea, goddess of justice.'],
    ['Los nombres árabes de sus dos estrellas principales recuerdan aquel origen: Zubenelgenubi, «la garra del sur», y Zubeneschamali, «la garra del norte». Cerca está Gliese 581, una enana roja a unos 20 años luz con varios exoplanetas, uno de los primeros sistemas donde se buscó un mundo habitable.', 'The Arabic names of its two main stars recall that origin: Zubenelgenubi, “the southern claw”, and Zubeneschamali, “the northern claw”. Nearby is Gliese 581, a red dwarf about 20 light-years away with several exoplanets, one of the first systems where a habitable world was sought.']],
  key: ['El Sol atraviesa la constelación de Libra aproximadamente del 30 de octubre al 23 de noviembre. Hoy el equinoccio de otoño ya ocurre en Virgo.', 'The Sun passes through the constellation of Libra from about 30 October to 23 November. The autumn equinox now takes place in Virgo.'],
  fun: ['Zubenelgenubi (α Lib) es una estrella doble lo bastante abierta como para separarse con prismáticos y, con vista muy entrenada y cielo muy oscuro, incluso a simple vista.', 'Zubenelgenubi (α Lib) is a double star wide enough to be split in binoculars and, with very sharp eyesight under very dark skies, even with the naked eye.'],
  ex: ['libra'],
  st: [
    ['Zubenelgenubi', 'α2 Lib', 14.848, -16.04, 2.75, 'La «garra del sur», a unos 77 años luz. Con prismáticos se separa de su compañera α1.', 'The “southern claw”, about 77 light-years away. In binoculars it splits from its companion α1.'],
    ['Zubeneschamali', 'β Lib', 15.283, -9.38, 2.6, 'La «garra del norte», una estrella blanco-azulada a unos 185 años luz. Algunos observadores la describen como ligeramente verdosa.', 'The “northern claw”, a blue-white star about 185 light-years away. Some observers describe it as slightly greenish.'],
    ['γ Lib', 'γ Lib', 15.592, -14.79, 3.9, 'Una gigante naranja a unos 150 años luz con un planeta gigante conocido.', 'An orange giant about 150 light-years away with a known giant planet.'],
    ['σ Lib', 'σ Lib', 15.069, -25.28, 3.3, 'Una gigante roja a unos 290 años luz, el vértice sur de la balanza.', 'A red giant about 290 light-years away, the southern vertex of the balance.']],
  ln: [['Zubenelgenubi', 'Zubeneschamali', 'γ Lib', 'σ Lib', 'Zubenelgenubi']],
  ex2: [['Gliese 581', 'Gliese 581', 15.32, -7.72, 'x', 'Una enana roja a unos 20 años luz con al menos tres planetas confirmados. Un exoplaneta del sistema, Gliese 581 d, fue en su día candidato a ser habitable.', 'A red dwarf about 20 light-years away with at least three confirmed planets. One of its planets, Gliese 581 d, was once a habitable-zone candidate.']] },

{ id: 'escorpio', sym: '♏', n: ['Escorpio', 'Scorpius'], ab: 'Sco', sun: ['23 – 29 nov', '23 – 29 Nov'], best: ['de junio a agosto', 'June to August'],
  lead: ['El Escorpión: una de las pocas constelaciones que parecen realmente un animal, con un corazón rojo llamado Antares.', 'The Scorpion: one of the few constellations that really looks like an animal, with a red heart called Antares.'],
  p: [
    ['Escorpio es espectacular en las noches de verano, muy cerca del horizonte sur para el hemisferio norte y casi sobre la cabeza en el hemisferio sur. Su estrella más brillante, la roja Antares, es el corazón; tres estrellas verticales forman la cabeza y una larga curva termina en dos estrellas juntas, Shaula y Lesath, el aguijón.', 'Scorpius is spectacular on summer nights, very close to the southern horizon for the northern hemisphere and almost overhead in the southern hemisphere. Its brightest star, red Antares, is the heart; three vertical stars form the head and a long curve ends in two close stars, Shaula and Lesath, the stinger.'],
    ['La leyenda más conocida cuenta que Artemisa (o Gea, según las versiones) envió un escorpión a matar al cazador Orión, que se jactaba de poder cazar cualquier animal. Después ambos fueron elevados al cielo, pero se colocaron en lados opuestos: cuando Escorpio sale por el este, Orión se pone por el oeste.', 'The best-known legend says that Artemis (or Gaia, depending on the version) sent a scorpion to kill the hunter Orion, who boasted he could hunt any animal. Both were later raised to the sky, but they were placed on opposite sides: when Scorpius rises in the east, Orion sets in the west.'],
    ['Antares, «rival de Ares» (Marte) por su color, es una supergigante roja de unos 550 años luz y cientos de veces el radio del Sol. Escorpio mira hacia el centro de la Vía Láctea y está llena de cúmulos, como M6 (la Mariposa) y M7 (Ptolomeo). Para los astrónomos, el Sol pasa por ella menos de una semana, la estancia más corta del zodiaco.', 'Antares, “rival of Ares” (Mars) because of its colour, is a red supergiant about 550 light-years away and hundreds of times the Sun’s radius. Scorpius looks toward the center of the Milky Way and is full of clusters, such as M6 (the Butterfly) and M7 (Ptolemy). For astronomers the Sun spends less than a week in it, the shortest stay of the zodiac.']],
  key: ['El Sol atraviesa la constelación de Escorpio aproximadamente del 23 al 29 de noviembre, solo unos 7 días. Por eso el «signo» astrológico dura casi un mes y la constelación real, una semana.', 'The Sun passes through the constellation of Scorpius from about 23 to 29 November, only about 7 days. That is why the astrological “sign” lasts almost a month while the real constellation lasts a week.'],
  fun: ['En el año 2000 Dschubba, la estrella de la «frente», pasó de magnitud 2,3 a 1,6 y se volvió casi tan brillante como Antares; su aumento sigue siendo estudiado.', 'In 2000 Dschubba, the star of the “forehead”, went from magnitude 2.3 to 1.6 and became almost as bright as Antares; the outburst is still being studied.'],
  ex: ['antares', 'escorpio'],
  st: [
    ['Graffias', 'β Sco', 16.090, -19.81, 2.6, 'La «garra» norte, un sistema triple a unos 530 años luz que se separa con un telescopio pequeño.', 'The northern “claw”, a triple system about 530 light-years away that splits in a small telescope.'],
    ['Dschubba', 'δ Sco', 16.005, -22.62, 2.3, 'La «frente» del escorpión, a unos 440 años luz. En 2000 aumentó de brillo de forma repentina.', 'The scorpion’s “forehead”, about 440 light-years away. It brightened suddenly in 2000.'],
    ['π Sco', 'π Sco', 15.982, -26.11, 2.9, null, null],
    ['σ Sco', 'σ Sco', 16.353, -25.59, 2.9, null, null],
    ['Antares', 'α Sco', 16.490, -26.43, 1.0, 'El «corazón del escorpión», una supergigante roja de unos 550 años luz y cientos de veces el radio del Sol. Si estuviera en nuestro sistema, llegaría más allá de Marte.', 'The “heart of the scorpion”, a red supergiant about 550 light-years away and hundreds of times the Sun’s radius. If it were in our system it would reach beyond Mars.', '#ff8a5c'],
    ['τ Sco', 'τ Sco', 16.598, -28.22, 2.8, null, null],
    ['Larawag', 'ε Sco', 16.836, -34.29, 2.3, 'Una gigante naranja a unos 65 años luz, en la curva del cuerpo.', 'An orange giant about 65 light-years away, at the bend of the body.', '#ffc88a'],
    ['μ1 Sco', 'μ1 Sco', 16.865, -38.05, 3.0, null, null],
    ['ζ2 Sco', 'ζ2 Sco', 16.910, -42.36, 3.6, null, null],
    ['η Sco', 'η Sco', 17.203, -43.24, 3.3, null, null],
    ['Sargas', 'θ Sco', 17.622, -43.0, 1.9, 'Una gigante blanco-amarillenta a unos 300 años luz, en el fondo de la curva de la cola.', 'A yellow-white giant about 300 light-years away, at the bottom of the tail curve.'],
    ['Girtab', 'κ Sco', 17.708, -39.03, 2.4, null, null],
    ['ι1 Sco', 'ι1 Sco', 17.793, -40.13, 3.0, null, null],
    ['Shaula', 'λ Sco', 17.560, -37.10, 1.6, 'El «aguijón», la segunda estrella más brillante de Escorpio, a unos 570 años luz. Es un sistema triple.', 'The “stinger”, the second brightest star in Scorpius, about 570 light-years away. A triple system.'],
    ['Lesath', 'υ Sco', 17.513, -37.30, 2.7, 'Junto a Shaula forman los «ojos de gato», a unos 580 años luz.', 'Together with Shaula they form the “cat’s eyes”, about 580 light-years away.']],
  ln: [['Graffias', 'Dschubba', 'π Sco'], ['Dschubba', 'σ Sco', 'Antares', 'τ Sco', 'Larawag', 'μ1 Sco', 'ζ2 Sco', 'η Sco', 'Sargas', 'ι1 Sco', 'Girtab', 'Shaula', 'Lesath']],
  ex2: [['Cúmulo de Ptolomeo (M7)', 'Ptolemy Cluster (M7)', 17.898, -34.79, 'c', 'Un cúmulo abierto brillante a unos 980 años luz, visible a simple vista. Lo describió Ptolomeo en el año 130.', 'A bright open cluster about 980 light-years away, visible to the naked eye. Ptolemy described it in the year 130.'],
        ['Cúmulo de la Mariposa (M6)', 'Butterfly Cluster (M6)', 17.668, -32.25, 'c', 'Un cúmulo abierto a unos 1 600 años luz; su forma recuerda a una mariposa.', 'An open cluster about 1,600 light-years away; its shape resembles a butterfly.']] }
);
Z.push(
{ id: 'sagitario', sym: '♐', n: ['Sagitario', 'Sagittarius'], ab: 'Sgr', sun: ['17 dic – 20 ene', '17 Dec – 20 Jan'], best: ['de julio a septiembre', 'July to September'],
  lead: ['El Arquero: una «tetera» de estrellas que apunta al centro de nuestra galaxia.', 'The Archer: a “teapot” of stars pointing at the center of our galaxy.'],
  p: [
    ['Sagitario es una constelación del verano austral, baja en el sur para el hemisferio norte. Sus estrellas más brillantes forman una figura muy reconocible: la Tetera, con su asa, su pico y su tapa. Con un cielo oscuro, el vapor de la tetera es la propia Vía Láctea, que aquí es más densa y brillante que en cualquier otro punto.', 'Sagittarius is a constellation of the austral summer, low in the south for the northern hemisphere. Its brightest stars form a very recognisable figure: the Teapot, with its handle, spout and lid. Under a dark sky the steam of the teapot is the Milky Way itself, which is denser and brighter here than anywhere else.'],
    ['Representa a un arquero con cuerpo de caballo. Se suele asociar con el centauro Quirón, el sabio maestro de héroes, aunque otras tradiciones lo identifican con Croto, un sátiro inventor del arco. Su flecha apunta, curiosamente, hacia el corazón de Escorpio, el rival de Orión.', 'It shows an archer with the body of a horse. It is usually linked to the centaur Chiron, the wise teacher of heroes, although other traditions identify it with Crotus, a satyr who invented archery. Its arrow points, curiously, at the heart of Scorpius, Orion’s rival.'],
    ['En dirección a Sagitario, a unos 26 000 años luz, está el centro de la Vía Láctea, donde Sagitario A* es un agujero negro de unos 4 millones de masas solares (Nobel de Física 2020 para Reinhard Genzel y Andrea Ghez). La constelación contiene algunos de los objetos más bellos del cielo: las nebulosas de la Laguna (M8) y Trífida (M20) y el cúmulo globular M22.', 'In the direction of Sagittarius, about 26,000 light-years away, lies the center of the Milky Way, where Sagittarius A* is a black hole of about 4 million solar masses (2020 Nobel Prize in Physics for Reinhard Genzel and Andrea Ghez). The constellation holds some of the finest objects in the sky: the Lagoon (M8) and Trifid (M20) nebulae and the globular cluster M22.']],
  key: ['El Sol atraviesa la constelación de Sagitario aproximadamente del 17 de diciembre al 20 de enero. El solsticio de diciembre ocurre hoy con el Sol en Sagitario.', 'The Sun passes through the constellation of Sagittarius from about 17 December to 20 January. The December solstice now occurs with the Sun in Sagittarius.'],
  fun: ['La señal «Wow!» de 1977, una de las candidatas a mensaje extraterrestre más famosas, vino de una zona de Sagitario y nunca se ha repetido.', 'The 1977 “Wow!” signal, one of the most famous candidates for an extraterrestrial message, came from a region in Sagittarius and has never been repeated.'],
  ex: ['kaus-australis', 'nunki', 'sagitario'],
  st: [
    ['Alnasl', 'γ Sgr', 18.097, -30.42, 3.0, 'La «punta de la flecha» o pico de la tetera, a unos 96 años luz. Su nombre árabe significa «la punta».', 'The “arrowhead” or spout of the teapot, about 96 light-years away. Its Arabic name means “the point”.'],
    ['Kaus Australis', 'ε Sgr', 18.403, -34.38, 1.85, 'La más brillante de Sagitario, a unos 143 años luz. Su nombre significa «el arco del sur».', 'The brightest in Sagittarius, about 143 light-years away. Its name means “the southern bow”.'],
    ['Kaus Media', 'δ Sgr', 18.350, -29.83, 2.7, null, null],
    ['Kaus Borealis', 'λ Sgr', 18.466, -25.42, 2.8, 'La «tapa» de la tetera, a unos 77 años luz.', 'The “lid” of the teapot, about 77 light-years away.'],
    ['φ Sgr', 'φ Sgr', 18.761, -26.99, 3.2, null, null],
    ['Nunki', 'σ Sgr', 18.921, -26.30, 2.0, 'Una estrella azul-blanca a unos 230 años luz, una de las más brillantes de la figura. Sus raíces son babilonias.', 'A blue-white star about 230 light-years away, one of the brightest of the figure. Its roots are Babylonian.'],
    ['Ascella', 'ζ Sgr', 19.044, -29.88, 2.6, 'Una estrella doble a unos 88 años luz: el asa de la tetera.', 'A double star about 88 light-years away: the handle of the teapot.'],
    ['τ Sgr', 'τ Sgr', 19.115, -27.67, 3.3, null, null]],
  ln: [['Alnasl', 'Kaus Australis', 'Ascella', 'τ Sgr', 'Nunki', 'φ Sgr', 'Kaus Borealis', 'Kaus Media', 'Alnasl']],
  ex2: [['Centro de la Vía Láctea (Sgr A*)', 'Milky Way center (Sgr A*)', 17.761, -29.0, 'x', 'A unos 26 000 años luz, un agujero negro de unos 4 millones de masas solares, rodeado de estrellas que lo orbitan en pocos años.', 'About 26,000 light-years away, a black hole of about 4 million solar masses, surrounded by stars orbiting it in a few years.'],
        ['Nebulosa de la Laguna (M8)', 'Lagoon Nebula (M8)', 18.063, -24.38, 'n', 'Una nebulosa de emisión a unos 4 000 años luz, donde nacen estrellas. Se ve a simple vista como una mancha, con un cúmulo dentro.', 'An emission nebula about 4,000 light-years away where stars are being born. It shows to the naked eye as a patch, with a cluster inside.']] },

{ id: 'capricornio', sym: '♑', n: ['Capricornio', 'Capricornus'], ab: 'Cap', sun: ['20 ene – 16 feb', '20 Jan – 16 Feb'], best: ['de agosto a octubre', 'August to October'],
  lead: ['La Cabra Marina: una constelación antiquísima, con forma de sonrisa o de triángulo.', 'The Sea-Goat: a very ancient constellation shaped like a smile or a triangle.'],
  p: [
    ['Capricornio es débil pero fácil de reconocer en un cielo oscuro por su forma de triángulo achatado o de gran sonrisa. Se encuentra al este de Sagitario y al oeste de Acuario, en una zona del cielo pobre en estrellas brillantes que los antiguos llamaban «el mar» por la cantidad de constelaciones acuáticas.', 'Capricornus is faint but easy to recognise under a dark sky for its shape, a flattened triangle or a big smile. It lies east of Sagittarius and west of Aquarius, in a part of the sky poor in bright stars that the ancients called “the sea” for its many watery constellations.'],
    ['Es una de las figuras más antiguas: los babilonios ya veían aquí a Suhurmashu, la «cabra-pez», hacia 2000 a. C. Los griegos la identificaron con el dios Pan, que se lanzó al Nilo huyendo del monstruo Tifón y cambió a medias de forma: cabra por arriba y pez por debajo. Zeus la colocó en el cielo.', 'It is one of the oldest figures: the Babylonians already saw Suhurmashu, the “goat-fish”, here around 2000 BC. The Greeks identified it with the god Pan, who jumped into the Nile fleeing the monster Typhon and half-transformed: goat above, fish below. Zeus placed it in the sky.'],
    ['Su estrella más brillante es Deneb Algedi, «la cola de la cabra». Algedi (α Cap) es en realidad una pareja que se ve a simple vista como dos puntos muy juntos, aunque no están realmente ligados. Hace unos 2 000 años el Sol estaba en Capricornio en el solsticio de diciembre, de ahí el nombre del trópico de Capricornio.', 'Its brightest star is Deneb Algedi, “the tail of the goat”. Algedi (α Cap) is actually a pair that shows to the naked eye as two close points, although they are not truly bound. About 2,000 years ago the Sun was in Capricornus at the December solstice, hence the name of the Tropic of Capricorn.']],
  key: ['El Sol atraviesa la constelación de Capricornio aproximadamente del 20 de enero al 16 de febrero.', 'The Sun passes through the constellation of Capricornus from about 20 January to 16 February.'],
  fun: ['Capricornio contiene el cúmulo globular M30, a unos 27 000 años luz, con unos 100 000 estrellas y una forma muy compacta.', 'Capricornus contains the globular cluster M30, about 27,000 light-years away, with many tens of thousands of stars in a very compact shape.'],
  ex: ['capricornio'],
  st: [
    ['Algedi', 'α2 Cap', 20.301, -12.54, 3.6, 'Una pareja óptica con α1: se ve doble a simple vista. α2 está a unos 109 años luz.', 'An optical pair with α1: it looks double to the naked eye. α2 is about 109 light-years away.'],
    ['Dabih', 'β Cap', 20.350, -14.78, 3.05, 'Un sistema múltiple a unos 330 años luz; con prismáticos se ven dos estrellas.', 'A multiple system about 330 light-years away; binoculars show two stars.'],
    ['ψ Cap', 'ψ Cap', 20.769, -25.27, 4.1, null, null],
    ['ω Cap', 'ω Cap', 20.863, -26.92, 4.1, null, null],
    ['θ Cap', 'θ Cap', 21.099, -17.23, 4.1, null, null],
    ['ι Cap', 'ι Cap', 21.371, -16.83, 4.3, null, null],
    ['ζ Cap', 'ζ Cap', 21.445, -22.41, 3.7, null, null],
    ['Nashira', 'γ Cap', 21.668, -16.66, 3.7, 'La «portadora de buenas nuevas», a unos 140 años luz.', 'The “bearer of good tidings”, about 140 light-years away.'],
    ['Deneb Algedi', 'δ Cap', 21.784, -16.13, 2.85, 'La más brillante de la constelación, a unos 39 años luz. Es una binaria eclipsante: su brillo baja un poco cada algo más de un día.', 'The brightest in the constellation, about 39 light-years away. An eclipsing binary: its brightness dips slightly about every day.']],
  ln: [['Algedi', 'Dabih', 'ψ Cap', 'ω Cap', 'ζ Cap', 'Nashira', 'Deneb Algedi', 'ι Cap', 'θ Cap', 'Algedi']],
  ex2: [['Cúmulo globular M30', 'Globular cluster M30', 21.673, -23.18, 'c', 'Un cúmulo globular a unos 27 000 años luz con decenas de miles de estrellas, visible con telescopio pequeño.', 'A globular cluster about 27,000 light-years away with tens of thousands of stars, visible in a small telescope.']] },

{ id: 'acuario', sym: '♒', n: ['Acuario', 'Aquarius'], ab: 'Aqr', sun: ['16 feb – 11 mar', '16 Feb – 11 Mar'], best: ['de septiembre a noviembre', 'September to November'],
  lead: ['El Aguador: una constelación grande y débil, con una nebulosa en forma de ojo y un sistema con siete planetas.', 'The Water-bearer: a large, faint constellation with an eye-shaped nebula and a system of seven planets.'],
  p: [
    ['Acuario es grande pero débil; sus estrellas más brillantes (de magnitud 3) apenas destacan. Un pequeño «Y» de cuatro estrellas, la vasija, vierte un chorro de agua en zigzag hacia el sur. Está al este de Capricornio, en otoño en el hemisferio norte, y es una constelación acuática junto con Piscis, Capricornio, Cetus y Eridano.', 'Aquarius is large but faint; its brightest stars (magnitude 3) hardly stand out. A small “Y” of four stars, the water jar, pours a zigzag stream of water to the south. It lies east of Capricornus, in autumn in the northern hemisphere, and is a watery constellation along with Pisces, Capricornus, Cetus and Eridanus.'],
    ['Se asocia con Ganimedes, el joven troyano de gran belleza que Zeus raptó, transformado en águila, para que fuera su copero en el Olimpo; la vecina constelación del Águila lo recuerda. En Mesopotamia se asociaba con la temporada de lluvias, porque el Sol cruzaba esta zona en esa época del año.', 'It is linked to Ganymede, the very beautiful young Trojan whom Zeus, turned into an eagle, carried off to be his cup-bearer on Olympus; the neighbouring constellation of the Eagle recalls it. In Mesopotamia it was associated with the rainy season, because the Sun crossed this area at that time of year.'],
    ['En Acuario está la Nebulosa de la Hélice (NGC 7293), una nebulosa planetaria a unos 650 años luz, y TRAPPIST-1, una enana roja a 40 años luz con siete planetas rocosos, tres en la zona habitable. En 1846 Neptuno se descubrió cerca de aquí, a partir de los cálculos de Le Verrier. Cada año, las Eta Acuáridas (mayo) y las Delta Acuáridas (julio) cruzan esta región.', 'Aquarius holds the Helix Nebula (NGC 7293), a planetary nebula about 650 light-years away, and TRAPPIST-1, a red dwarf 40 light-years away with seven rocky planets, three in the habitable zone. In 1846 Neptune was discovered near here, from Le Verrier’s calculations. Every year the Eta Aquarids (May) and the Delta Aquarids (July) cross this region.']],
  key: ['El Sol atraviesa la constelación de Acuario aproximadamente del 16 de febrero al 11 de marzo. Según los límites oficiales, el equinoccio de marzo entrará en Acuario hacia el año 2600.', 'The Sun passes through the constellation of Aquarius from about 16 February to 11 March. According to the official boundaries the March equinox will enter Aquarius around the year 2600.'],
  fun: ['Las Eta Acuáridas son restos del cometa Halley: cuando las ves, observas polvo que dejó el Halley en su órbita.', 'The Eta Aquarids are debris from Halley’s Comet: when you see them, you are watching dust Halley left along its orbit.'],
  ex: ['acuario'],
  st: [
    ['Albali', 'ε Aqr', 20.795, -9.50, 3.8, null, null],
    ['Sadalsuud', 'β Aqr', 21.526, -5.57, 2.9, 'La «más afortunada de las afortunadas», una supergigante amarilla a unos 540 años luz: la más brillante de Acuario.', 'The “luckiest of the lucky”, a yellow supergiant about 540 light-years away: the brightest in Aquarius.', '#ffe6a8'],
    ['Sadalmelik', 'α Aqr', 22.096, -0.32, 3.0, 'La «suerte del rey», a unos 520 años luz. Una supergigante amarilla casi tan brillante como Sadalsuud.', 'The “luck of the king”, about 520 light-years away. A yellow supergiant almost as bright as Sadalsuud.', '#ffe6a8'],
    ['Sadachbia', 'γ Aqr', 22.361, -1.39, 3.8, 'La «suerte de las tiendas», a unos 160 años luz. Forma parte de la vasija.', 'The “luck of the tents”, about 160 light-years away. Part of the water jar.'],
    ['π Aqr', 'π Aqr', 22.421, 1.38, 4.7, null, null],
    ['ζ Aqr', 'ζ Aqr', 22.480, -0.02, 3.65, 'El centro de la «Y» de la vasija: una estrella doble a unos 100 años luz.', 'The center of the water-jar “Y”: a double star about 100 light-years away.'],
    ['η Aqr', 'η Aqr', 22.596, -0.12, 4.0, null, null],
    ['Hudoor', 'λ Aqr', 22.877, -7.58, 3.7, null, null],
    ['Skat', 'δ Aqr', 22.911, -15.82, 3.3, 'El extremo de la corriente de agua, a unos 160 años luz.', 'The end of the water stream, about 160 light-years away.']],
  ln: [['Albali', 'Sadalsuud', 'Sadalmelik', 'Sadachbia', 'ζ Aqr'], ['ζ Aqr', 'π Aqr'], ['ζ Aqr', 'η Aqr', 'Hudoor', 'Skat']],
  ex2: [['TRAPPIST-1', 'TRAPPIST-1', 23.108, -5.04, 'x', 'Una enana roja a unos 40 años luz con siete planetas rocosos, tres de ellos en la zona habitable. Es invisible a simple vista.', 'A red dwarf about 40 light-years away with seven rocky planets, three of them in the habitable zone. It is invisible to the naked eye.'],
        ['Nebulosa de la Hélice', 'Helix Nebula', 22.493, -20.84, 'n', 'Una nebulosa planetaria a unos 650 años luz, los restos de una estrella como el Sol. Se la llama «el ojo de Dios».', 'A planetary nebula about 650 light-years away, the remains of a Sun-like star. It is nicknamed “the Eye of God”.'],
        ['Cúmulo globular M2', 'Globular cluster M2', 21.558, -0.82, 'c', 'Un cúmulo globular de unas 150 000 estrellas a unos 37 500 años luz, visible con prismáticos.', 'A globular cluster of about 150,000 stars about 37,500 light-years away, visible in binoculars.']] },

{ id: 'piscis', sym: '♓', n: ['Piscis', 'Pisces'], ab: 'Psc', sun: ['11 mar – 18 abr', '11 Mar – 18 Apr'], best: ['de octubre a diciembre', 'October to December'],
  lead: ['Los Peces: dos peces atados por una cuerda, y la casa del equinoccio de primavera.', 'The Fish: two fish tied by a cord, and the home of the spring equinox.'],
  p: [
    ['Piscis es una constelación grande y muy tenue: ninguna de sus estrellas supera la magnitud 3,5. Se identifica bajo el Cuadrado de Pegaso: una «V» enorme, con un pez al oeste, un pez al norte y una cuerda que los une en Alrescha. El pez occidental forma un círculo de estrellas llamado «la Corona».', 'Pisces is a large, very faint constellation: none of its stars is brighter than magnitude 3.5. It is found below the Square of Pegasus: an enormous “V” with one fish to the west, one to the north and a cord joining them at Alrescha. The western fish forms a ring of stars called “the Circlet”.'],
    ['Según la mitología griega, Afrodita y su hijo Eros huyeron del monstruo Tifón lanzándose a un río y transformándose en peces; se ataron con una cuerda para no perderse en la corriente. Después fueron colocados en el cielo. En Mesopotamia ya se veían en esta zona una golondrina y una cuerda, antecedentes de los Peces.', 'In Greek mythology, Aphrodite and her son Eros fled the monster Typhon by diving into a river and turning into fish; they tied themselves together with a cord so as not to be lost in the current. They were later set in the sky. In Mesopotamia people already saw a swallow and a cord in this area, forerunners of the Fish.'],
    ['Su mayor importancia astronómica es que en esta constelación, desde hace unos 2 000 años, está el punto vernal: el lugar donde el Sol cruza el ecuador celeste en marzo, al empezar la primavera. Se sigue llamando «primer punto de Aries» por herencia histórica. Debido a la precesión, el punto se desplaza y entrará en Acuario hacia el año 2600. Piscis contiene también la galaxia fantasma, M74, una espiral vista de frente a unos 32 millones de años luz.', 'Its greatest astronomical importance is that for about 2,000 years the vernal point has been in this constellation: the place where the Sun crosses the celestial equator in March, as spring begins. It is still called the “first point of Aries” for historical reasons. Because of precession the point drifts and will enter Aquarius around the year 2600. Pisces also holds the Phantom Galaxy, M74, a face-on spiral about 32 million light-years away.']],
  key: ['El Sol atraviesa la constelación de Piscis aproximadamente del 11 de marzo al 18 de abril. El equinoccio de marzo ocurre hoy con el Sol en Piscis.', 'The Sun passes through the constellation of Pisces from about 11 March to 18 April. The March equinox now takes place with the Sun in Pisces.'],
  fun: ['El «signo» astrológico de Aries empieza en el equinoccio de marzo, pero el Sol está entonces en Piscis: la astrología se fijó hace unos 2 000 años y el cielo ha seguido moviéndose.', 'The astrological “sign” of Aries begins at the March equinox, but the Sun is then in Pisces: astrology was fixed about 2,000 years ago and the sky has kept moving.'],
  ex: ['piscis'],
  st: [
    ['β Psc', 'β Psc', 23.063, 3.82, 4.5, 'Fumalsamakah, «la boca del pez», a unos 410 años luz.', 'Fumalsamakah, “the mouth of the fish”, about 410 light-years away.'],
    ['γ Psc', 'γ Psc', 23.286, 3.28, 3.7, 'Una gigante amarilla a unos 130 años luz, parte de la Corona.', 'A yellow giant about 130 light-years away, part of the Circlet.'],
    ['θ Psc', 'θ Psc', 23.466, 6.38, 4.3, null, null],
    ['ι Psc', 'ι Psc', 23.674, 5.63, 4.1, null, null],
    ['ω Psc', 'ω Psc', 23.988, 6.86, 4.0, null, null],
    ['δ Psc', 'δ Psc', 0.812, 7.59, 4.4, null, null],
    ['ε Psc', 'ε Psc', 1.049, 7.89, 4.3, null, null],
    ['μ Psc', 'μ Psc', 1.504, 6.14, 4.8, null, null],
    ['ν Psc', 'ν Psc', 1.688, 5.49, 4.4, null, null],
    ['Alrescha', 'α Psc', 2.034, 2.76, 3.8, 'El «nudo» de la cuerda, donde se juntan los dos peces. Es una estrella doble a unos 150 años luz.', 'The “knot” of the cord, where the two fish meet. A double star about 150 light-years away.'],
    ['ο Psc', 'ο Psc', 1.758, 9.16, 4.3, null, null],
    ['η Psc', 'η Psc', 1.525, 15.35, 3.6, 'Alpherg, una gigante amarilla a unos 295 años luz, la más brillante de Piscis y cabeza del pez del norte.', 'Alpherg, a yellow giant about 295 light-years away, the brightest in Pisces and head of the northern fish.', '#ffe6a8']],
  ln: [['β Psc', 'γ Psc', 'θ Psc', 'ι Psc', 'ω Psc', 'δ Psc', 'ε Psc', 'μ Psc', 'ν Psc', 'Alrescha'], ['ν Psc', 'ο Psc', 'η Psc']],
  ex2: [['Punto vernal (equinoccio de marzo)', 'Vernal point (March equinox)', 0.0, 0.0, 'x', 'El punto donde la eclíptica cruza el ecuador celeste hacia el norte. Desde hace unos 2 000 años está en Piscis.', 'The point where the ecliptic crosses the celestial equator going north. For about 2,000 years it has been in Pisces.'],
        ['Galaxia fantasma (M74)', 'Phantom Galaxy (M74)', 1.612, 15.78, 'g', 'Una espiral vista de frente a unos 32 millones de años luz; muy tenue, de ahí su apodo.', 'A face-on spiral about 32 million light-years away; very faint, hence its nickname.']] }
);

  // ---------- figuras generadas con coordenadas reales (AR/Dec) ----------
  const f1 = (n, d) => (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toString();
  const enN = n => ({ 'Régulo': 'Regulus', 'Alcíone': 'Alcyone' }[n] || n.normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
  const fmtMag = (m, en) => { const s = String(m); return en ? s : s.replace('.', ','); };
  const EPS = 23.44 * Math.PI / 180;
  const unwrap = z => { const all = z.st.map(s => s[2]).concat(z.ex2.map(e => e[2])); const w = Math.max(...all) - Math.min(...all) > 12; return r => (w && r > 12 ? r - 24 : r); };
  function build(z) {
    const uw = unwrap(z);
    const pts = z.st.map(s => ({ k: 'st', n: s[0], b: s[1], ra: uw(s[2]), dec: s[3], mag: s[4], es: s[5], en: s[6], col: s[7] }))
      .concat(z.ex2.map(e => ({ k: e[4], n: e[0], ne: e[1], ra: uw(e[2]), dec: e[3], es: e[5], en: e[6] })));
    const ras = pts.map(p => p.ra), decs = pts.map(p => p.dec);
    const rMin = Math.min(...ras), rMax = Math.max(...ras), dMin = Math.min(...decs), dMax = Math.max(...decs);
    const cra = (rMin + rMax) / 2, cdec = (dMin + dMax) / 2, cs = Math.cos(cdec * Math.PI / 180);
    const wDeg = Math.max(4, (rMax - rMin) * 15 * cs), hDeg = Math.max(4, dMax - dMin);
    const k = Math.min((320 - 76) / wDeg, (200 - 62) / hDeg, 13);
    const X = ra => 160 - (ra - cra) * 15 * cs * k, Y = dec => 100 - (dec - cdec) * k;
    let svg = '';
    // eclíptica: dec = atan(tan ε · sen AR)
    let e = '';
    for (let r = cra - 9; r <= cra + 9; r += 0.1) { const a = r * 15 * Math.PI / 180; const d = Math.atan(Math.tan(EPS) * Math.sin(a)) * 180 / Math.PI; e += (e ? 'L' : 'M') + f1(X(r), 1) + ' ' + f1(Y(d), 1); }
    svg += `<path d="${e}" fill="none" stroke="#ffd28a" stroke-opacity=".55" stroke-width="1" stroke-dasharray="5 4"/>`;
    const byName = {}; pts.forEach(p => { if (p.k === 'st') byName[p.n] = p; });
    z.ln.forEach(l => { svg += `<polyline points="${l.map(n => f1(X(byName[n].ra), 1) + ',' + f1(Y(byName[n].dec), 1)).join(' ')}" fill="none" stroke="#6f86c9" stroke-opacity=".7" stroke-width="1.1" stroke-linejoin="round"/>`; });
    pts.forEach(p => {
      const x = f1(X(p.ra), 1), y = f1(Y(p.dec), 1);
      if (p.k === 'st') { const r = Math.max(1.4, 4.4 - 0.78 * p.mag); svg += `<circle cx="${x}" cy="${y}" r="${f1(r * 2.1, 1)}" fill="${p.col || '#dfe8ff'}" fill-opacity=".13"/><circle cx="${x}" cy="${y}" r="${f1(r, 1)}" fill="${p.col || '#fff'}"/>`; }
      else if (p.k === 'c') svg += `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#86c9ff" stroke-width="1" stroke-dasharray="2 2"/>`;
      else if (p.k === 'g') svg += `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.2" fill="#a893ff" fill-opacity=".35" stroke="#a893ff" transform="rotate(-25 ${x} ${y})"/>`;
      else if (p.k === 'n') svg += `<circle cx="${x}" cy="${y}" r="7" fill="#ff8fb8" fill-opacity=".3" stroke="#ff8fb8" stroke-opacity=".6"/>`;
      else svg += `<path d="M${f1(X(p.ra) - 5, 1)} ${y}H${f1(X(p.ra) + 5, 1)}M${x} ${f1(Y(p.dec) - 5, 1)}V${f1(Y(p.dec) + 5, 1)}" stroke="#ffd28a" stroke-width="1.3"/>`;
    });
    svg += `<text x="10" y="192" font-size="21" fill="#fff" fill-opacity=".1" font-weight="700" letter-spacing="2">${z.n[0].toUpperCase()}</text>`;
    svg += `<text x="310" y="14" font-size="8" fill="#ffd28a" fill-opacity=".8" text-anchor="end">${G.lang === 'en' ? 'dashed = ecliptic' : 'discontinua = eclíptica'}</text>`;
    // estrellas con ficha numerada: más brillantes primero
    const withNote = pts.filter(p => (p.k === 'st' ? p.es : true));
    withNote.sort((a, b) => (a.k === 'st' ? a.mag : 5) - (b.k === 'st' ? b.mag : 5));
    // separa los números que quedarían solapados y los une con una línea fina a su estrella
    const pos = withNote.map(p => ({ x: X(p.ra), y: Y(p.dec) })), home = pos.map(q => ({ x: q.x, y: q.y }));
    for (let it = 0; it < 120; it++) {
      for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) {
        let dx = pos[j].x - pos[i].x, dy = pos[j].y - pos[i].y, d = Math.hypot(dx, dy);
        if (d < 19) { if (d < 0.01) { dx = 1; dy = 0.3; d = 1.04; } const m = (19 - d) / 2 / d; pos[i].x -= dx * m; pos[i].y -= dy * m; pos[j].x += dx * m; pos[j].y += dy * m; }
      }
      pos.forEach(q => { q.x = Math.max(11, Math.min(309, q.x)); q.y = Math.max(11, Math.min(189, q.y)); });
    }
    pos.forEach((q, i) => { if (Math.hypot(q.x - home[i].x, q.y - home[i].y) > 3) svg += `<line x1="${f1(home[i].x, 1)}" y1="${f1(home[i].y, 1)}" x2="${f1(q.x, 1)}" y2="${f1(q.y, 1)}" stroke="#86c9ff" stroke-opacity=".6" stroke-width=".8"/>`; });
    return { svg, spots: withNote.map((p, i) => {
      const x = +f1(pos[i].x, 1), y = +f1(pos[i].y, 1);
      if (p.k === 'st') return [x, y, p.n + (p.b !== p.n ? ' (' + p.b + ')' : ''), 'Mag. ' + fmtMag(p.mag, false) + ' · ' + p.es, enN(p.n) + (p.b !== p.n ? ' (' + p.b + ')' : ''), 'Mag. ' + fmtMag(p.mag, true) + ' · ' + p.en];
      return [x, y, p.n, p.es, p.ne, p.en];
    }) };
  }

  // ---------- el cinturón zodiacal (figura general) ----------
  const WHEEL = ['Piscis', 'Aries', 'Tauro', 'Géminis', 'Cáncer', 'Leo', 'Virgo', 'Libra', 'Escorpio', 'Ofiuco', 'Sagitario', 'Capricornio', 'Acuario'];
  const WHEEL_EN = ['Pisces', 'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpius', 'Ophiuchus', 'Sagittarius', 'Capricornus', 'Aquarius'];
  function wheel() {
    const en = G.lang === 'en', cx = 160, cy = 100, R = 66;
    let svg = `<circle cx="${cx}" cy="${cy}" r="${R + 15}" fill="#ffd28a" fill-opacity=".05"/><circle cx="${cx}" cy="${cy}" r="${R - 15}" fill="#02030a"/>`;
    svg += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ffd28a" stroke-opacity=".7" stroke-dasharray="5 4"/>`;
    // Ofiuco es más ancho que los demás: los 13 tramos reales (días que dura el Sol en cada uno)
    const days = [38, 25, 39, 29, 21, 37, 44, 24, 7, 18, 34, 27, 24]; const tot = days.reduce((a, b) => a + b, 0);
    let ang = -90 + 20, labels = '';
    days.forEach((d, i) => {
      const a0 = ang, a1 = ang + d / tot * 360, am = (a0 + a1) / 2 * Math.PI / 180;
      const p = (a, r) => `${f1(cx + r * Math.cos(a * Math.PI / 180), 1)},${f1(cy + r * Math.sin(a * Math.PI / 180), 1)}`;
      svg += `<line x1="${p(a0, R - 15).split(',')[0]}" y1="${p(a0, R - 15).split(',')[1]}" x2="${p(a0, R + 15).split(',')[0]}" y2="${p(a0, R + 15).split(',')[1]}" stroke="#fff" stroke-opacity=".25"/>`;
      const lr = R + 25, lx = cx + lr * Math.cos(am) * 1.25, ly = cy + lr * Math.sin(am) * 0.9;
      labels += `<text x="${f1(lx, 1)}" y="${f1(ly + 3, 1)}" font-size="8.5" fill="${i === 9 ? '#9ee6c0' : '#c9d4ff'}" text-anchor="middle">${en ? WHEEL_EN[i] : WHEEL[i]}</text>`;
      ang = a1;
    });
    svg += labels;
    svg += `<circle cx="${cx}" cy="${cy}" r="11" fill="#2f6bd8"/><circle cx="${cx - 3}" cy="${cy - 3}" r="3.5" fill="#79c36a"/>`;
    svg += `<circle cx="${cx + R * Math.cos(-0.15)}" cy="${cy + R * Math.sin(-0.15)}" r="7" fill="#ffd27a"/>`;
    return { svg, spots: [
      [cx, cy, 'La Tierra', 'Desde aquí vemos al Sol proyectarse, a lo largo del año, sobre las constelaciones del fondo: no es el Sol el que se mueve por ellas, sino la Tierra la que cambia de lado en su órbita.', 'The Earth', 'From here we see the Sun projected, through the year, on the constellations behind it: it is not the Sun moving through them but the Earth changing sides in its orbit.'],
      [cx + R * Math.cos(-0.15), cy + R * Math.sin(-0.15), 'El Sol', 'Visto desde la Tierra, el Sol se proyecta cada día sobre una constelación distinta. Eso es lo que significa «el Sol está en Tauro»: hay que mirar al lado opuesto del cielo para ver esa constelación de noche.', 'The Sun', 'Seen from Earth, the Sun is projected each day on a different constellation. That is what “the Sun is in Taurus” means: you have to look at the opposite side of the sky to see that constellation at night.'],
      [cx, cy - R, 'La eclíptica', 'La línea por donde pasa el Sol en el cielo a lo largo del año. Los planetas y la Luna se mueven siempre muy cerca de ella, porque el Sistema Solar es casi plano.', 'The ecliptic', 'The line along which the Sun travels in the sky through the year. The planets and the Moon always move very close to it, because the Solar System is nearly flat.'],
      [cx + R + 15, cy, 'La banda zodiacal', 'Una franja de unos 18° de ancho centrada en la eclíptica. Los antiguos eligieron las constelaciones que la atraviesan, para seguir el recorrido del Sol y la Luna.', 'The zodiacal band', 'A strip about 18° wide centered on the ecliptic. The ancients picked the constellations crossing it, to track the paths of the Sun and Moon.'],
      [cx - R * Math.cos(0.6) , cy + R * Math.sin(0.6) + 2, 'Ofiuco, el decimotercero', 'El Sol cruza también Ofiuco (el Serpentario), del 29 de noviembre al 17 de diciembre. No es un signo astrológico, pero astronómicamente es una constelación del zodiaco.', 'Ophiuchus, the thirteenth', 'The Sun also crosses Ophiuchus (the Serpent-bearer), from 29 November to 17 December. It is not an astrological sign, but astronomically it is a zodiac constellation.'],
      [cx + 4, cy + R - 4, 'Constelaciones desiguales', 'Cada constelación abarca un tramo distinto de la eclíptica: el Sol tarda unos 45 días en cruzar Virgo y menos de una semana en cruzar Escorpio. La astrología reparte el año en 12 partes iguales de 30°, y por eso no coincide con el cielo real.', 'Unequal constellations', 'Each constellation spans a different stretch of the ecliptic: the Sun takes about 45 days to cross Virgo and less than a week to cross Scorpius. Astrology splits the year into 12 equal parts of 30°, which is why it does not match the real sky.']
    ] };
  }

  // ---------- registro: figuras, sección y temas ----------
  G.THEORY_FIGS = G.THEORY_FIGS || {};
  G.THEORY_FIGS['zod-rueda'] = wheel;
  Z.forEach(z => { G.THEORY_FIGS['zod-' + z.id] = () => build(z); });

  const sec = ['zodiaco', 'Zodiaco', 'Zodiac', '♈' + NS12];
  if (!G.THEORY_SECS.some(s => s[0] === 'zodiaco')) { const i = G.THEORY_SECS.findIndex(s => s[0] === 'curiosidades'); G.THEORY_SECS.splice(i < 0 ? G.THEORY_SECS.length : i, 0, sec); }
  if (!G.THEORY.some(t => t.id === 'zodiaco')) {
    G.THEORY.push({ id: 'zodiaco', sec: 'zodiaco', fig: 'zod-rueda', ex: [],
      es: ['El zodiaco', 'La franja de cielo por la que pasan el Sol, la Luna y los planetas, dividida en constelaciones.',
        ['Vista desde la Tierra, la trayectoria anual del Sol entre las estrellas es una línea llamada eclíptica. Como los planetas giran casi en el mismo plano, todos se mueven cerca de esa línea. La franja de unos 18° de ancho centrada en ella es el zodiaco, nombre que viene del griego «círculo de animales».', 'Los babilonios dividieron esa franja en 12 partes iguales de 30° hacia el siglo V a. C., una por mes. Pero las constelaciones reales no son iguales: unas son anchas y otras estrechas. Además, entre Escorpio y Sagitario el Sol cruza una decimotercera constelación, Ofiuco, del 29 de noviembre al 17 de diciembre.', 'Y hay otro desajuste: el eje de la Tierra se bambolea muy despacio (precesión, un ciclo de unos 25 800 años), así que las fechas de los signos astrológicos, fijadas hace unos 2 000 años, se han desplazado cerca de un signo respecto a las constelaciones. Por eso tu «signo» y la constelación en la que estaba el Sol el día que naciste suelen ser distintos. La astrología no tiene base científica: lo que sigue es la astronomía de esas doce constelaciones.'],
        'Hoy el Sol pasa por 13 constelaciones: Piscis (11 mar–18 abr), Aries (18 abr–13 may), Tauro (13 may–21 jun), Géminis (21 jun–20 jul), Cáncer (20 jul–10 ago), Leo (10 ago–16 sep), Virgo (16 sep–30 oct), Libra (30 oct–23 nov), Escorpio (23–29 nov), Ofiuco (29 nov–17 dic), Sagitario (17 dic–20 ene), Capricornio (20 ene–16 feb) y Acuario (16 feb–11 mar).',
        'Las fechas astrológicas «oficiales» (por ejemplo, Aries del 21 de marzo al 19 de abril) cuentan desde el equinoccio, no desde la constelación real.'],
      en: ['The zodiac', 'The strip of sky through which the Sun, Moon and planets travel, divided into constellations.',
        ['Seen from Earth, the Sun’s yearly path among the stars is a line called the ecliptic. Because the planets orbit in almost the same plane, they all move near that line. The strip about 18° wide centered on it is the zodiac, a name from the Greek for “circle of animals”.', 'The Babylonians divided that strip into 12 equal parts of 30° around the 5th century BC, one per month. But the real constellations are not equal: some are wide and others narrow. And between Scorpius and Sagittarius the Sun crosses a thirteenth constellation, Ophiuchus, from 29 November to 17 December.', 'There is another mismatch: the Earth’s axis wobbles very slowly (precession, a cycle of about 25,800 years), so the dates of the astrological signs, fixed about 2,000 years ago, have drifted by almost a sign relative to the constellations. That is why your “sign” and the constellation the Sun was in the day you were born are usually different. Astrology has no scientific basis: what follows is the astronomy of those twelve constellations.'],
        'Today the Sun passes through 13 constellations: Pisces (11 Mar–18 Apr), Aries (18 Apr–13 May), Taurus (13 May–21 Jun), Gemini (21 Jun–20 Jul), Cancer (20 Jul–10 Aug), Leo (10 Aug–16 Sep), Virgo (16 Sep–30 Oct), Libra (30 Oct–23 Nov), Scorpius (23–29 Nov), Ophiuchus (29 Nov–17 Dec), Sagittarius (17 Dec–20 Jan), Capricornus (20 Jan–16 Feb) and Aquarius (16 Feb–11 Mar).',
        'The “official” astrological dates (for example, Aries from 21 March to 19 April) count from the equinox, not from the real constellation.'] });
  }
  Z.forEach(z => {
    if (G.THEORY.some(t => t.id === 'zod-' + z.id)) return;
    G.THEORY.push({ id: 'zod-' + z.id, sec: 'zodiaco', fig: 'zod-' + z.id, ex: z.ex,
      es: [z.n[0] + ' ' + z.sym + NS12, z.lead[0], z.p.map(x => x[0]).concat(['Se ve mejor ' + z.best[0] + ' (por la noche, desde el hemisferio norte). Las estrellas del dibujo están en su posición real; la línea discontinua dorada es la eclíptica, por donde pasa el Sol.']), z.key[0], z.fun[0]],
      en: [z.n[1] + ' ' + z.sym + NS12, z.lead[1], z.p.map(x => x[1]).concat(['Best seen ' + z.best[1] + ' (at night, from the northern hemisphere). The stars in the drawing are at their real positions; the dashed golden line is the ecliptic, where the Sun travels.']), z.key[1], z.fun[1]] });
  });
})(window.G);
