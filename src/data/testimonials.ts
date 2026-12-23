export type Testimonial = {
  name: string;
  from: { es: string; en: string; pt: string };
  tour: { es: string; en: string; pt: string };
  quote: { es: string; en: string; pt: string };
};

/** Comentarios de viajeros — texto claro, sin capturas falsas de TripAdvisor */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Lucía M.',
    from: { es: 'Buenos Aires, Argentina', en: 'Buenos Aires, Argentina', pt: 'Buenos Aires, Argentina' },
    tour: { es: 'Laguna Humantay', en: 'Humantay Lagoon', pt: 'Lagoa Humantay' },
    quote: {
      es: 'La laguna es otro mundo. El guía nos cuidó en la subida, el desayuno en Mollepata estuvo rico y llegamos a tiempo a todo. Vale cada paso.',
      en: 'The lagoon is another world. The guide looked after us on the climb, breakfast in Mollepata was great and everything ran on time. Worth every step.',
      pt: 'A lagoa é outro mundo. O guia nos cuidou na subida, o café da manhã em Mollepata estava ótimo e chegamos a tempo em tudo. Vale cada passo.',
    },
  },
  {
    name: 'Diego S.',
    from: { es: 'Ciudad de México', en: 'Mexico City', pt: 'Cidade do México' },
    tour: { es: 'Machu Picchu 2 días', en: 'Machu Picchu 2 days', pt: 'Machu Picchu 2 dias' },
    quote: {
      es: 'Todo puntual: tren, bus y la visita. Dormir en Aguas Calientes y entrar a Machu Picchu al día siguiente fue lo mejor del viaje.',
      en: 'Everything on time: train, bus and the visit. Sleeping in Aguas Calientes and going into Machu Picchu the next day was the best part of the trip.',
      pt: 'Tudo pontual: trem, ônibus e a visita. Dormir em Aguas Calientes e entrar em Machu Picchu no dia seguinte foi o melhor da viagem.',
    },
  },
  {
    name: 'Carla V.',
    from: { es: 'Madrid, España', en: 'Madrid, Spain', pt: 'Madri, Espanha' },
    tour: { es: 'Montaña Palcoyo', en: 'Palcoyo Mountain', pt: 'Montanha Palcoyo' },
    quote: {
      es: 'Queríamos colores sin una caminata tan dura. Palcoyo nos encantó: tres montañas, buenas fotos y el grupo pequeño se sintió familiar.',
      en: 'We wanted the colors without a hard hike. Palcoyo was perfect: three mountains, great photos and a small group that felt friendly.',
      pt: 'Queríamos as cores sem uma caminhada tão dura. Palcoyo nos encantou: três montanhas, boas fotos e o grupo pequeno foi familiar.',
    },
  },
  {
    name: 'Mateo L.',
    from: { es: 'Santiago, Chile', en: 'Santiago, Chile', pt: 'Santiago, Chile' },
    tour: { es: 'Valle Sagrado', en: 'Sacred Valley', pt: 'Vale Sagrado' },
    quote: {
      es: 'Pisac, Ollantaytambo y el almuerzo en Urubamba. El guía explicaba claro, sin apurarnos. Se nota que conocen el valle de verdad.',
      en: 'Pisac, Ollantaytambo and lunch in Urubamba. The guide explained clearly, without rushing us. You can tell they really know the valley.',
      pt: 'Pisac, Ollantaytambo e o almoço em Urubamba. O guia explicava com clareza, sem nos apressar. Dá para ver que conhecem o vale de verdade.',
    },
  },
  {
    name: 'Sofía P.',
    from: { es: 'Bogotá, Colombia', en: 'Bogotá, Colombia', pt: 'Bogotá, Colômbia' },
    tour: { es: 'City Tour Cusco', en: 'Cusco City Tour', pt: 'City Tour Cusco' },
    quote: {
      es: 'En una tarde entendimos Cusco: Qorikancha, Sacsayhuamán y el resto. Recojo en el hotel y todo organizado. Así da gusto viajar.',
      en: 'In one afternoon we understood Cusco: Qorikancha, Sacsayhuamán and the rest. Hotel pick-up and everything organized. That’s how travel should feel.',
      pt: 'Em uma tarde entendemos Cusco: Qorikancha, Sacsayhuamán e o resto. Busca no hotel e tudo organizado. Assim dá gosto viajar.',
    },
  },
  {
    name: 'Andrés G.',
    from: { es: 'Lima, Perú', en: 'Lima, Peru', pt: 'Lima, Peru' },
    tour: { es: 'Montaña de Colores', en: 'Rainbow Mountain', pt: 'Montanha Colorida' },
    quote: {
      es: 'Salimos de madrugada, desayunamos en Cusipata y la vista en el mirador compensó el frío. Bastones y oxígeno incluidos, eso ayuda mucho.',
      en: 'We left before dawn, had breakfast in Cusipata and the viewpoint made up for the cold. Poles and oxygen included — that helps a lot.',
      pt: 'Saímos de madrugada, tomamos café em Cusipata e a vista no mirante compensou o frio. Bastões e oxigênio inclusos — isso ajuda muito.',
    },
  },
];
