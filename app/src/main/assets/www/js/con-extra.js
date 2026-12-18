/* Girounivers · datos propios de constelaciones (estrellas con AR/Dec reales y líneas) para las ilustraciones del catálogo */
window.G = window.G || {};
(function (G) {
  const C = G.CON_EXTRA = G.CON_EXTRA || {};
  // formato de estrella: [nombre, bayer, AR(h), Dec(°), mag, nota ES|null, nota EN|null, color?]
  C.hercules = { n: ['Hércules', 'Hercules'], ecl: false,
    st: [
      ['ζ Her', 'ζ Her', 16.688, 31.60, 2.81, 'La esquina noroeste del Cuadrilátero («la clave de bóveda»). Es una estrella doble a unos 35 años luz, de las más cercanas de la constelación.', 'The northwest corner of the Keystone. A double star about 35 light-years away, one of the closest in the constellation.'],
      ['η Her', 'η Her', 16.715, 38.92, 3.53, 'Una gigante amarilla a unos 110 años luz, esquina norte del Cuadrilátero.', 'A yellow giant about 110 light-years away, the north corner of the Keystone.'],
      ['π Her', 'π Her', 17.250, 36.81, 3.16, 'Una gigante roja a unos 370 años luz, esquina noreste del Cuadrilátero.', 'A red giant about 370 light-years away, the northeast corner of the Keystone.', '#ffb08a'],
      ['ε Her', 'ε Her', 17.005, 30.93, 3.92, 'La esquina sur del Cuadrilátero, a unos 160 años luz.', 'The south corner of the Keystone, about 160 light-years away.'],
      ['σ Her', 'σ Her', 16.572, 42.44, 4.2, null, null],
      ['τ Her', 'τ Her', 16.329, 46.31, 3.9, 'La mano del brazo noroeste, a unos 330 años luz.', 'The hand of the northwest arm, about 330 light-years away.'],
      ['φ Her', 'φ Her', 16.133, 44.93, 4.2, null, null],
      ['ρ Her', 'ρ Her', 17.395, 37.15, 4.2, null, null],
      ['θ Her', 'θ Her', 17.943, 37.25, 3.9, null, null],
      ['ι Her', 'ι Her', 17.658, 46.0, 3.8, 'Una estrella azulada a unos 500 años luz, en la mano del brazo noreste.', 'A blue-ish star about 500 light-years away, in the hand of the northeast arm.'],
      ['Kornephoros', 'β Her', 16.503, 21.49, 2.77, 'La más brillante de Hércules, una gigante amarilla a unos 140 años luz. Su nombre significa «el portador de la maza».', 'The brightest in Hercules, a yellow giant about 140 light-years away. Its name means “the club-bearer”.', '#ffe6a8'],
      ['γ Her', 'γ Her', 16.365, 19.15, 3.75, null, null],
      ['Rasalgethi', 'α Her', 17.244, 14.39, 3.31, 'La «cabeza del arrodillado». Una supergigante roja enorme (cientos de veces el Sol) que es además una estrella doble, a unos 360 años luz.', 'The “head of the kneeling one”. A huge red supergiant (hundreds of times the Sun) that is also a double star, about 360 light-years away.', '#ff9d7a'],
      ['Sarin', 'δ Her', 17.251, 24.84, 3.14, 'Una estrella blanca a unos 75 años luz, la cadera de la pierna sur.', 'A white star about 75 light-years away, the hip of the southern leg.'],
      ['μ Her', 'μ Her', 17.774, 27.72, 3.4, null, null],
      ['ξ Her', 'ξ Her', 17.964, 29.25, 3.7, null, null],
      ['ο Her', 'ο Her', 18.125, 28.76, 3.8, null, null]],
    ln: [['ζ Her', 'η Her', 'π Her', 'ε Her', 'ζ Her'],
         ['η Her', 'σ Her', 'τ Her', 'φ Her'],
         ['π Her', 'ρ Her', 'θ Her', 'ι Her'],
         ['ζ Her', 'Kornephoros', 'γ Her'],
         ['Kornephoros', 'Rasalgethi'],
         ['ε Her', 'Sarin', 'μ Her', 'ξ Her', 'ο Her']],
    ex2: [
      ['Gran Cúmulo de Hércules (M13)', 'Great Hercules Cluster (M13)', 16.695, 36.46, 'c', 'El cúmulo globular más brillante del cielo norte: unas 300 000 estrellas a unos 22 000 años luz. En 1974 se envió hacia él el mensaje de Arecibo.', 'The brightest globular cluster of the northern sky: about 300,000 stars roughly 22,000 light-years away. The 1974 Arecibo message was sent toward it.'],
      ['Cúmulo globular M92', 'Globular cluster M92', 17.285, 43.14, 'c', 'Otro cúmulo globular, a unos 26 000 años luz y de unos 13 000 millones de años: de los más antiguos que se conocen.', 'Another globular cluster, about 26,000 light-years away and some 13 billion years old: among the oldest known.']] };
})(window.G);
