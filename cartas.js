/* CARTAS — aquí viven los textos y fotos de cada carta (se unen por su palabra secreta). */
const CARTAS = {

  /* 13 · Correos */
  "camo": {
    nombre: "Oficina archivos y recuerdos dpto. correspondencia, CAMO tu mili linda",
    texto: `Diciembre 14, 2026
Mi Fabio bonito
Primeramente, quiero desearte un muy bonito viaje. Espero que disfrutes el día de hoy, rodeado de maletas y pasillos. Disfruta la sensación que tanto te gusta de estar en aeropuertos, ¡Qué gusto tan singular y lindo que es el tuyo! Cuidate mucho y piensa en mi tanto como yo pensaré en ti.
Al estar lejos sé que nos buscaremos de una u otra manera, quiero que me sientas cerca aunque estemos a aprocimadamente 3,400 km de distancia. Por eso, preparé una bonita colección edición limitada de cartas. Cada una dedicada a hitos o momentos de nuestra relación, son 12, todas se entregaran en su debido tiempo y en forma, detalle que debes tener muy en cuenta. Es de suma importancia que cada una la leas en un ambiente lindo, sereno, sin estrés, para que puedas disfrutar cada palabra que busca llegar a tu corazón, quiero que lo hagas así para que puedas comprender un poquito de lo tanto que te amo.
Sin más que decir, te amo mi Fabio bonito, disfruta este viaje, tomate muchas fotos para que me cuentes que pasó en cada una de ellas. Quizá, cuando regreses, podamos imprimirlas y escribir detrás de ellas esos detalles que me contarás. Mientras tanto quedo atenta a cualquier notificación que envíes a la oficina de correspondencia CAMO.
                                                                                         Con todo mi amor
                                                                                         MILITZA M. JACINTO,
                                                                                         Sra, de Campuzano
                                                                                         Tu Mili Linda.

Sr. Fabio Andrés C. Herrera, 
Medellín, Colombia.`,
    fotos: []
  },

  /* 14 · Kermés */
  "acepto": {
    nombre: "Nuestra boda de kermés",
    texto: "Febrero. Nuestro matrimonio de mentira, el juego de imaginarnos casados y esa complicidad tan nuestra."
  },

  /* 15 · Parque */
  "novios": {
    nombre: "El primer sí",
    texto: "Marzo. El día en que decidimos ser novios.",
    fotos: []
  },

  /* 16 · Universidad */
  "facu": {
    nombre: "Mi compañerito de facu",
    texto: "Abril. Las escapadas entre clases y nuestros ratitos en la universidad.",
    horario: [["Lunes","Entre clases","Escaparnos un ratito"],["Miércoles","Receso","Encontrarnos"],["Viernes","Salida","Quedarnos un rato más"]]
  },

  /* 17 · Viajes */
  "colombia": {
    nombre: "Pasaporte a tu mundo",
    texto: "Mayo. Mi viaje a Colombia: conocer tu país y una parte de tu mundo.",
    lugares: [["Sello 1","Ese lugar que nos encantó…"],["Sello 2","Y ese otro que no se nos olvida…"]]
  },

  /* 18 · Cancha */
  "golazo": {
    nombre: "Nuestro propio Mundial",
    texto: "Junio. Los partidos que vimos juntos.",
    partidos: [["Equipo A 0 - 0 Equipo B","Dónde y cómo lo vimos"]]
  },

  /* 19 · Pastelería */
  "cumple": {
    nombre: "El día que llegaste al mundo",
    texto: "Julio. Tu cumpleaños, tus cualidades y todas las razones por las que celebro que existas."
  },

  /* 20 · Banquitas */
  "abrazo": {
    nombre: "Incluso en los días difíciles",
    texto: "Agosto. Las responsabilidades, los momentos complicados y cómo nos hemos acompañado.",
    mensajes: ["Estoy contigo, aunque sea de lejos.","Has podido con días difíciles antes. Descansa un poquito.","Te quiero en tus días buenos y en los otros."]
  },

  /* 21 · Taquería */
  "album": {
    nombre: "Una noche muy mexicana",
    texto: "Septiembre. El 15 de septiembre que pasamos juntos y los recuerdos de esa celebración.",
    fotos: []
  },

  /* 22 · Casa de té */
  "te": {
    nombre: "Una historia entre tazas",
    texto: "Octubre. Los primeros acercamientos, el coqueteo y nuestra tradición de compartir tés.",
    lugares: [["Primer té","Sabor, lugar y qué platicamos"],["Segundo té","..."]]
  },

  /* 23 · Juegos */
  "regalo": {
    nombre: "Él es mi regalo",
    texto: "Noviembre. La invitación a la feria en 2025 y la salida que por fin vivimos en 2026. Encuentra los pares.",
    iconos: ["🎡","🎠","🎟️","🍿","🧸","🎁"],
    final: "Valió la pena esperar esa salida."
  },

  /* 28 · Casita */
  "nueve": {
    nombre: "Nueve meses, un universo",
    texto: "Diciembre. Navidad, nueve meses juntos, conocer a tu familia, agradecer y soñar con lo que viene.",
    preguntas: [["¿Cuántos meses celebramos?",["Siete","Nueve","Doce"],1],["¿Qué solemos compartir?",["Tés","Refrescos","Nada"],0]],
    final: "Feliz Navidad, mi amor. Gracias por estos nueve meses. Quiero soñar lo que viene contigo."
  },
};

const FOTOS_POSTALES = {};
