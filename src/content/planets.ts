import type { ArrakisDossierEntry, ArrakisLocation, Planet } from "./types";

export const planets: Planet[] = [
  {
    id: "arrakis",
    name: "Arrakis",
    designation: "Canopus III",
    tagline: {
      es: "Arena, calor y la sustancia más codiciada del universo.",
      en: "Sand, heat and the most coveted substance in the universe.",
    },
    description: {
      es: "Visto desde lo alto, Arrakis no ofrece mares, ni lagos, ni nubes de lluvia: solo macizos rocosos e inmensos océanos de dunas bajo un sol implacable. A mediodía, el calor empuja a todo ser vivo hacia la sombra o bajo tierra, y el horizonte tiembla con él. El agua escasea tanto que se convierte en moneda, y las costumbres traídas de mundos húmedos se vuelven un despilfarro peligroso. Aun así, es el planeta más valioso del Imperio, porque solo aquí aparece la melange. Arrakis impone su propio ritmo a quienes se instalan en él y castiga a quien lo olvida.",
      en: "Seen from above, Arrakis offers no seas, no lakes and no rain clouds: only rock massifs and immense oceans of dunes beneath a merciless sun. At midday the heat drives every living thing into shade or underground, and the horizon trembles with it. Water is so scarce that it becomes currency, and habits brought from wet worlds turn into dangerous waste. Yet this is the most valuable planet in the Imperium, because only here does melange appear. Arrakis imposes its own rhythm on all who settle it and punishes anyone who forgets it.",
    },
    facts: [
      {
        label: { es: "Estrella", en: "Star" },
        value: { es: "Canopus; Arrakis es su tercer planeta", en: "Canopus; Arrakis is its third planet" },
        canon: "novel",
      },
      {
        label: { es: "Apodo", en: "Nickname" },
        value: { es: "Dune", en: "Dune" },
        canon: "both",
      },
      {
        label: { es: "Lunas", en: "Moons" },
        value: { es: "Dos, visibles en el cielo nocturno del desierto", en: "Two, visible in the desert night sky" },
        canon: "both",
      },
      {
        label: { es: "Recurso único", en: "Unique resource" },
        value: { es: "La melange, que no existe en ningún otro mundo", en: "Melange, found on no other world" },
        canon: "both",
      },
    ],
    rulers: {
      es: "La Casa Atreides por decreto imperial, tras los Harkonnen; el desierto profundo sigue siendo fremen.",
      en: "House Atreides by imperial decree, succeeding the Harkonnens; the deep desert remains Fremen.",
    },
    palette: { bg: "#1f150d", accent: "#ce7138", ink: "#e8d9be", secondary: "#c2a477" },
  },
  {
    id: "caladan",
    name: "Caladan",
    designation: "Delta Pavonis III",
    tagline: {
      es: "Océano, lluvia y el hogar ancestral de los Atreides.",
      en: "Ocean, rain and the ancestral home of House Atreides.",
    },
    description: {
      es: "Caladan es un mundo de agua: mares grises, acantilados batidos por el oleaje, lluvia y niebla que se deslizan sobre el castillo desde el que gobiernan los Atreides. Sus gentes viven del mar y de la tierra, y la Casa se ha ganado su lealtad con un gobierno que muchos consideran justo. Aquí la abundancia, empezando por el agua, se da por supuesta. Para Paul es el único hogar que ha conocido, y abandonarlo tiene el peso de un final. La película de 2021 traduce esa melancolía en luz fría y en una costa noruega azotada por el viento.",
      en: "Caladan is a world of water: grey seas, cliffs pounded by the swell, rain and mist drifting over the castle from which the Atreides govern. Its people live from the sea and the land, and the House has earned their loyalty through a rule many consider just. Everything here speaks of an abundance taken for granted, starting with water itself. For Paul it is the only home he has known, and leaving it carries the weight of an ending. The 2021 film renders that melancholy in cold light and a windswept Norwegian coastline.",
    },
    facts: [
      {
        label: { es: "Estrella", en: "Star" },
        value: { es: "Delta Pavonis; Caladan es su tercer planeta", en: "Delta Pavonis; Caladan is its third planet" },
        canon: "novel",
      },
      {
        label: { es: "Sede", en: "Seat" },
        value: { es: "Castillo Caladan", en: "Castle Caladan" },
        canon: "both",
      },
      {
        label: { es: "Clima", en: "Climate" },
        value: { es: "Oceánico, húmedo y lluvioso", en: "Oceanic, humid and rainy" },
        canon: "both",
      },
      {
        label: { es: "Rodaje", en: "Filming" },
        value: { es: "Península de Stad, Noruega (película de 2021)", en: "Stad peninsula, Norway (2021 film)" },
        canon: "film",
      },
    ],
    rulers: {
      es: "La Casa Atreides del duque Leto, hasta su traslado a Arrakis.",
      en: "House Atreides under Duke Leto, until its move to Arrakis.",
    },
    palette: { bg: "#0e1719", accent: "#7a9a98", ink: "#dde6e3", secondary: "#3f5b5f" },
  },
  {
    id: "giedi-prime",
    name: "Giedi Prime",
    designation: "Ophiuchi B (36)",
    tagline: {
      es: "Industria, crueldad y una luz que apaga el color.",
      en: "Industry, cruelty and a light that drains all color.",
    },
    description: {
      es: "Giedi Prime es el mundo natal de la Casa Harkonnen, un planeta doblegado a la lógica de la industria y el beneficio. La novela lo describe como un mundo habitable corriente, con un espectro fotosintético débil, un detalle acorde con su carácter opresivo. Allí el poder se ejerce mediante el miedo, la vigilancia y el espectáculo, incluidos los combates de gladiadores con esclavos. Las películas de Villeneuve llevan esa idea al extremo: arquitectura brutalista, nobles pálidos y sin pelo y, en Dune: Parte Dos, una arena reducida al monocromo bajo un sol negro.",
      en: "Giedi Prime is the homeworld of House Harkonnen, a planet bent to the logic of industry and profit. The novel describes it as an average habitable world with a weak photosynthetic spectrum, a detail in keeping with its oppressive character. Power there is exercised through fear, surveillance and spectacle, including gladiatorial combat with slaves. Villeneuve's films push that idea to the extreme: brutalist architecture, pale and hairless nobles and, in Dune: Part Two, an arena drained to monochrome under a black sun.",
    },
    facts: [
      {
        label: { es: "Estrella", en: "Star" },
        value: { es: "Ophiuchi B (36)", en: "Ophiuchi B (36)" },
        canon: "novel",
      },
      {
        label: { es: "Casa", en: "House" },
        value: { es: "Harkonnen", en: "Harkonnen" },
        canon: "both",
      },
      {
        label: { es: "Luz", en: "Light" },
        value: { es: "Espectro de fotosíntesis activa bajo", en: "Low active photosynthesis spectrum" },
        canon: "novel",
      },
      {
        label: { es: "En pantalla", en: "On screen" },
        value: {
          es: "Sol negro e imagen infrarroja monocroma (Dune: Parte Dos)",
          en: "Black sun, monochrome infrared imagery (Dune: Part Two)",
        },
        canon: "film",
      },
    ],
    rulers: {
      es: "La Casa Harkonnen, encabezada por el barón Vladimir Harkonnen.",
      en: "House Harkonnen, headed by Baron Vladimir Harkonnen.",
    },
    palette: { bg: "#0b0b0b", accent: "#a6a6a6", ink: "#eeeeee", secondary: "#4d4d4d" },
  },
  {
    id: "kaitain",
    name: "Kaitain",
    designation: null,
    tagline: {
      es: "El corazón dorado del poder imperial.",
      en: "The gilded heart of imperial power.",
    },
    description: {
      es: "Kaitain es la sede del Emperador Padishah y de su corte, el mundo desde el que gobierna la Casa Corrino tras dejar atrás Salusa Secundus. Todo en la capital imperial está concebido para impresionar: arquitectura monumental, ceremonial rígido y una riqueza exhibida como prueba de legitimidad. La novela apenas ofrece vislumbres del planeta, pero las decisiones tomadas en sus salones deciden el destino de mundos enteros. Dune: Parte Dos lo imagina mediante agua quieta y piedra geométrica, una calma medida que contrasta con el desierto.",
      en: "Kaitain is the seat of the Padishah Emperor and his court, the world from which House Corrino governs after leaving Salusa Secundus behind. Everything about the imperial capital is meant to impress: monumental architecture, rigid ceremony and wealth displayed as proof of legitimacy. The novel offers only glimpses of the planet, yet decisions taken in its halls shape the fate of entire worlds. Dune: Part Two pictures it through still water and geometric stone, a measured calm in stark contrast with the desert.",
    },
    facts: [
      {
        label: { es: "Función", en: "Role" },
        value: { es: "Sede de la corte imperial", en: "Seat of the imperial court" },
        canon: "both",
      },
      {
        label: { es: "Casa", en: "House" },
        value: { es: "Corrino", en: "Corrino" },
        canon: "both",
      },
      {
        label: { es: "Trono", en: "Throne" },
        value: { es: "El Trono del León Dorado", en: "The Golden Lion Throne" },
        canon: "novel",
      },
      {
        label: { es: "Rodaje", en: "Filming" },
        value: { es: "Tumba Brion, Altivole, Italia (Dune: Parte Dos)", en: "Brion tomb, Altivole, Italy (Dune: Part Two)" },
        canon: "film",
      },
    ],
    rulers: {
      es: "El Emperador Padishah Shaddam IV, de la Casa Corrino.",
      en: "Padishah Emperor Shaddam IV of House Corrino.",
    },
    palette: { bg: "#1c110d", accent: "#a98b55", ink: "#f2ece0", secondary: "#6e2b22" },
  },
  {
    id: "salusa-secundus",
    name: "Salusa Secundus",
    designation: "Gamma Waiping III",
    tagline: {
      es: "Un mundo prisión donde el Emperador forja a sus soldados.",
      en: "A prison world where the Emperor forges his soldiers.",
    },
    description: {
      es: "Salusa Secundus fue en otro tiempo el mundo natal de la Casa Corrino y la sede de su corte. Cuando la corte se trasladó a Kaitain, se convirtió en el planeta prisión del Imperio: un mundo duro y hostil donde sobrevivir ya es una forma de selección. De esa brutalidad extrae el Emperador a sus Sardaukar, endurecidos por unas condiciones que acaban con los débiles. La tradición fremen sostiene que sus antepasados fueron esclavos allí durante sus largas migraciones. La película de 2021 lo muestra brevemente como un lugar sombrío y ritual, donde los Sardaukar se preparan para la guerra.",
      en: "Salusa Secundus was once the homeworld of House Corrino and the seat of its court. After the court moved to Kaitain, it became the Imperial prison planet: a harsh, hostile world where survival itself is a form of selection. From that brutality the Emperor draws his Sardaukar, hardened by conditions that kill the weak. Fremen tradition holds that their ancestors were slaves there during their long migrations. The 2021 film shows it briefly as a somber place of ritual, where the Sardaukar prepare for war.",
    },
    facts: [
      {
        label: { es: "Estrella", en: "Star" },
        value: {
          es: "Gamma Waiping; Salusa Secundus es su tercer planeta",
          en: "Gamma Waiping; Salusa Secundus is its third planet",
        },
        canon: "novel",
      },
      {
        label: { es: "Estatus", en: "Status" },
        value: { es: "Planeta prisión imperial", en: "Imperial prison planet" },
        canon: "novel",
      },
      {
        label: { es: "Sardaukar", en: "Sardaukar" },
        value: {
          es: "Su dureza forja a las tropas de élite del Emperador",
          en: "Its harshness forges the Emperor's elite troops",
        },
        canon: "both",
      },
      {
        label: { es: "Memoria fremen", en: "Fremen memory" },
        value: {
          es: "Sus antepasados fueron esclavos allí durante generaciones",
          en: "Their ancestors were enslaved there for generations",
        },
        canon: "novel",
      },
    ],
    rulers: {
      es: "La Casa Corrino, que lo mantiene como planeta prisión y bastión Sardaukar.",
      en: "House Corrino, which keeps it as a prison planet and Sardaukar stronghold.",
    },
    palette: { bg: "#1a110e", accent: "#a4532f", ink: "#e6ddd3", secondary: "#77706a" },
  },
];

export const arrakisLocations: ArrakisLocation[] = [
  {
    id: "arrakeen",
    name: { es: "Arrakeen", en: "Arrakeen" },
    lat: 62,
    lon: -24,
    summary: {
      es: "El primer asentamiento de Arrakis y la ciudad donde la Casa Atreides instala su gobierno. Su Residencia se alza en una cuenca protegida de las peores tormentas, y la ciudad vive de su campo de aterrizaje, de sus aguadores y de un tráfico constante de funcionarios, soldados y mercaderes. Los Harkonnen preferían gobernar desde Carthag; los Atreides eligen la ciudad más antigua.",
      en: "The first settlement on Arrakis and the city where House Atreides establishes its government. Its Residency stands in a basin sheltered from the worst storms, and the city lives off its landing field, its water-sellers and a constant traffic of officials, soldiers and merchants. The Harkonnens preferred to rule from Carthag; the Atreides choose the older city.",
    },
    details: [
      {
        label: { es: "Función", en: "Role" },
        value: { es: "Sede del gobierno Atreides", en: "Seat of the Atreides government" },
        canon: "both",
      },
      {
        label: { es: "Residencia", en: "Residence" },
        value: { es: "La Residencia, hogar de la familia ducal", en: "The Residency, home of the ducal family" },
        canon: "both",
      },
      {
        label: { es: "Ciudad rival", en: "Rival city" },
        value: { es: "Carthag, antigua capital Harkonnen", en: "Carthag, the former Harkonnen capital" },
        canon: "novel",
      },
    ],
  },
  {
    id: "shield-wall",
    name: { es: "Muralla Escudo", en: "Shield Wall" },
    lat: 57,
    lon: -10,
    summary: {
      es: "Una gran barrera montañosa en el norte de Arrakis. Protege Arrakeen y la cuenca que la rodea de toda la furia de las tormentas de Coriolis y marca la frontera entre los asentamientos gobernados y la arena abierta. Para quien domina la ciudad es una fortaleza natural; más allá, la autoridad imperial se desvanece pronto.",
      en: "A great mountain barrier in the northern reaches of Arrakis. It shields Arrakeen and the surrounding basin from the full force of the Coriolis storms and marks the border between the governed settlements and the open sands. For whoever holds the city it is a natural fortress; beyond it, imperial authority fades quickly.",
    },
    details: [
      {
        label: { es: "Tipo", en: "Type" },
        value: { es: "Macizo montañoso de roca", en: "Rocky mountain massif" },
        canon: "both",
      },
      {
        label: { es: "Función", en: "Function" },
        value: { es: "Refugio frente a las grandes tormentas de Coriolis", en: "Shelter from the great Coriolis storms" },
        canon: "novel",
      },
      {
        label: { es: "Más allá", en: "Beyond" },
        value: { es: "El desierto abierto y sus gusanos", en: "The open desert and its worms" },
        canon: "both",
      },
    ],
  },
  {
    id: "sietch-tabr",
    name: { es: "Sietch Tabr", en: "Sietch Tabr" },
    lat: 44,
    lon: 14,
    summary: {
      es: "La comunidad de Stilgar, Naib de un grupo de Fremen que vive oculto en la roca. Como todo sietch, no puede verse desde el aire ni desde la arena: una entrada en los acantilados da paso a toda una sociedad organizada en torno al agua, la disciplina y la lealtad mutua. Pocos forasteros llegan a verlo.",
      en: "The community of Stilgar, Naib of a band of Fremen who live hidden in the rock. Like every sietch, it cannot be seen from the air or the sand: an entrance in the cliffs gives way to an entire society organized around water, discipline and mutual loyalty. Few outsiders ever set eyes on it.",
    },
    details: [
      {
        label: { es: "Naib", en: "Naib" },
        value: { es: "Stilgar", en: "Stilgar" },
        canon: "both",
      },
      {
        label: { es: "Tipo", en: "Type" },
        value: { es: "Comunidad en cuevas, oculta en los acantilados", en: "Cave community hidden in the cliffs" },
        canon: "both",
      },
      {
        label: { es: "Posición", en: "Map position" },
        value: { es: "Esquemática: la novela no da coordenadas", en: "Schematic: the novel gives no coordinates" },
        canon: "interpretation",
      },
    ],
  },
  {
    id: "polar",
    name: { es: "Región polar", en: "Polar region" },
    lat: 80,
    lon: 70,
    summary: {
      es: "Arrakis no tiene mares, pero su región polar norte alberga un pequeño casquete de hielo, una de las pocas formas visibles de agua del planeta. En un mundo donde el agua es riqueza, incluso esta escasa reserva se convierte en una cuestión de poder. El marcador la sitúa de forma esquemática cerca del polo, porque la novela solo da indicaciones generales.",
      en: "Arrakis has no seas, but its northern polar region holds a small cap of ice, one of the few visible forms of water on the planet. On a world where water is wealth, even this meager reserve becomes a question of power. The marker places it schematically near the pole, as the novel offers only broad indications.",
    },
    details: [
      {
        label: { es: "Recurso", en: "Resource" },
        value: { es: "Hielo, en cantidades escasas", en: "Ice, in small quantities" },
        canon: "novel",
      },
      {
        label: { es: "Valor", en: "Value" },
        value: { es: "En Arrakis, el agua es riqueza", en: "On Arrakis, water is wealth" },
        canon: "both",
      },
      {
        label: { es: "Posición", en: "Map position" },
        value: { es: "Esquemática, cerca del polo norte", en: "Schematic, near the north pole" },
        canon: "interpretation",
      },
    ],
  },
  {
    id: "deep-desert",
    name: { es: "Desierto profundo", en: "Deep desert" },
    lat: 5,
    lon: -60,
    summary: {
      es: "Lejos de los asentamientos del norte se extiende el erg abierto: mares de dunas que cada tormenta remodela, sin refugio ni referencias para el ojo inexperto. Aquí mandan los gusanos y el poder imperial apenas llega. Los Fremen lo cruzan de noche, caminando sin ritmo para que sus pasos se confundan con el susurro natural de la arena.",
      en: "Far from the northern settlements stretches the open erg: seas of dunes reshaped by every storm, without shelter or landmarks for the untrained eye. Here the worms rule and imperial power barely reaches. The Fremen cross it by night, walking without rhythm so that their steps blend into the natural whisper of the sand.",
    },
    details: [
      {
        label: { es: "Terreno", en: "Terrain" },
        value: { es: "Erg: un océano de dunas", en: "Erg: an ocean of dunes" },
        canon: "novel",
      },
      {
        label: { es: "Señores", en: "Masters" },
        value: { es: "Shai-Hulud, los gusanos de arena gigantes", en: "Shai-Hulud, the giant sandworms" },
        canon: "both",
      },
      {
        label: { es: "Cómo cruzarlo", en: "How to cross" },
        value: { es: "Caminar sin ritmo, mejor de noche", en: "Walk without rhythm, ideally at night" },
        canon: "both",
      },
    ],
  },
  {
    id: "spice-fields",
    name: { es: "Campos de especia", en: "Spice fields" },
    lat: -20,
    lon: 40,
    summary: {
      es: "La melange aflora en el desierto abierto, lejos de la protección de la roca. Allí trabajan las cosechadoras bajo la vigilancia de aeronaves observadoras, listas para huir en cuanto aparece la señal de un gusano. Los nuevos yacimientos suelen seguir a una explosión de especia, una erupción que la hace subir desde debajo de la arena. Cada turno aquí es una apuesta entre el beneficio y la pérdida.",
      en: "Melange surfaces in the open desert, far from the protection of rock. There the harvesters work under the watch of spotter aircraft, ready to flee the moment wormsign appears. Fresh deposits often follow a spice blow, an eruption that brings spice up from beneath the sand. Every shift out here is a wager between profit and loss.",
    },
    details: [
      {
        label: { es: "Equipo", en: "Equipment" },
        value: { es: "Cosechadoras, carryalls y aeronaves observadoras", en: "Harvesters, carryalls and spotter aircraft" },
        canon: "both",
      },
      {
        label: { es: "Amenaza", en: "Threat" },
        value: { es: "Gusanos atraídos por la vibración rítmica", en: "Worms drawn by rhythmic vibration" },
        canon: "both",
      },
      {
        label: { es: "Señal", en: "Sign" },
        value: { es: "La explosión de especia, una erupción desde el subsuelo", en: "The spice blow, an eruption from below" },
        canon: "novel",
      },
    ],
  },
];

export const arrakisDossier: ArrakisDossierEntry[] = [
  {
    id: "ecology",
    title: { es: "Ecología", en: "Ecology" },
    body: {
      es: "Arrakis parece muerto y, sin embargo, sostiene una ecología completa adaptada a una sequía casi absoluta. Cada especie sobrevive ahorrando agua, escondiéndose del sol o moviéndose de noche, y los gusanos gigantes ocupan la cima de una cadena que los estudiosos de otros mundos apenas comprenden. El Imperio mantiene en el planeta a un planetólogo para estudiarlo. Herbert construyó la novela sobre ese pensamiento ecológico: en Arrakis, clima, fauna, economía y política forman un único sistema.",
      en: "Arrakis looks dead, yet it sustains a complete ecology adapted to near-total drought. Each species survives by saving water, hiding from the sun or moving by night, and the giant worms sit at the top of a chain that off-world scholars barely understand. The Imperium keeps a planetologist on the planet to study it. Herbert built the novel on that ecological thinking: on Arrakis, climate, wildlife, economy and politics are parts of a single system.",
    },
    canon: "novel",
  },
  {
    id: "climate",
    title: { es: "Clima", en: "Climate" },
    body: {
      es: "En Arrakis nunca llueve. Los días son abrasadores y el desierto abierto no ofrece sombra, de modo que los Fremen viajan y trabajan sobre todo de noche. Las grandes tormentas de Coriolis barren las llanuras con vientos cargados de arena capaces de arrancar la carne y desgastar el metal; las aeronaves atrapadas en ellas rara vez salen enteras. Al amanecer, los Fremen recogen el tenue rocío con colectores dispuestos entre las dunas. Quien interpreta mal el viento rara vez tiene una segunda oportunidad.",
      en: "It never rains on Arrakis. Days are scorching and the open desert offers no shade, so the Fremen travel and work mostly by night. The great Coriolis storms sweep across the plains with sand-laden winds strong enough to strip flesh and scour metal; aircraft caught inside them rarely come out whole. At dawn, the Fremen gather the faint dew with collectors set among the dunes. Whoever misreads the wind seldom gets a second chance.",
    },
    canon: "novel",
  },
  {
    id: "water",
    title: { es: "Agua", en: "Water" },
    body: {
      es: "En Arrakis, el agua es la medida de todo. Malgastarla es un insulto; compartirla, un compromiso. Entre los Fremen, escupir ante un anfitrión puede ser una muestra de respeto, un gesto que los forasteros malinterpretan con facilidad, y el agua de sus muertos se recupera para la tribu. Trampas de viento y destiltrajes capturan cada rastro de humedad. En Arrakeen, en cambio, un invernadero de plantas de mundos húmedos dentro de la Residencia es una exhibición deliberada de riqueza.",
      en: "Water is the measure of everything on Arrakis. Wasting it is an insult; sharing it is a pledge. Among the Fremen, spitting before a host can be a mark of respect, a gesture outsiders easily misread, and the water of their dead is reclaimed for the tribe. Windtraps and stillsuits capture every trace of moisture. In Arrakeen, by contrast, a conservatory of wet-world plants inside the Residency stands as a deliberate display of wealth.",
    },
    canon: "both",
  },
  {
    id: "inhabitants",
    title: { es: "Habitantes", en: "Inhabitants" },
    body: {
      es: "Los Fremen son solo una parte de la población. En Arrakeen, en Carthag y en los poblados de las depresiones y hondonadas vive gente de ciudad que depende del agua comprada y de la economía de la especia. En la base de las faufreluches están los pyons, jornaleros y campesinos del planeta. Contrabandistas, aguadores, funcionarios imperiales y tropas de guarnición completan el cuadro. Entre ciudadanos y Fremen reina la desconfianza mutua: dos maneras de vivir en el mismo planeta que rara vez se comprenden.",
      en: "The Fremen are only part of the population. In Arrakeen, Carthag and the villages of the sinks and pans live townsfolk who depend on bought water and on the spice economy. At the base of the faufreluches stand the pyons, the planet's laborers and peasants. Smugglers, water-sellers, imperial officials and garrison troops complete the picture. Between townsfolk and Fremen there is mutual distrust: two ways of living on the same planet that rarely understand each other.",
    },
    canon: "novel",
  },
  {
    id: "fauna",
    title: { es: "Fauna", en: "Fauna" },
    body: {
      es: "El gusano, Shai-Hulud, domina el desierto: una criatura capaz de tragarse entera una cosechadora, atraída por las vibraciones rítmicas sobre la arena. La novela menciona también la trucha de arena, un pequeño ser estrechamente ligado a los gusanos; el ratón canguro que los Fremen llaman muad'dib, admirado por prosperar donde casi nada lo consigue; y el cielago, un murciélago adaptado para llevar mensajes. Cada uno muestra cómo la vida de Arrakis se pliega a las condiciones del planeta.",
      en: "The worm, Shai-Hulud, dominates the desert: a creature large enough to swallow a harvester whole, drawn by rhythmic vibrations on the sand. The novel also mentions the sandtrout, a small creature closely tied to the worms; the kangaroo mouse the Fremen call muad'dib, admired for thriving where little else can; and the cielago, a bat adapted to carry messages. Each shows how life on Arrakis bends itself to the planet's conditions.",
    },
    canon: "both",
  },
  {
    id: "strategy",
    title: { es: "Estrategia", en: "Strategy" },
    body: {
      es: "Arrakis importa porque todas las potencias dependen de lo que produce. La Cofradía necesita la especia para navegar; la nobleza, para prolongar su vida; la Bene Gesserit, para sus disciplinas; y la CHOAM se lucra con cada cargamento. Pero el planeta se resiste a la guerra convencional: las tormentas inmovilizan las aeronaves, los gusanos devoran el equipo pesado y el desierto oculta una población que nadie ha contado. El duque Leto comprende que no basta con las ciudades: quien gane el desierto tendrá Arrakis.",
      en: "Arrakis matters because every major power depends on what it yields. The Guild needs spice to navigate, the nobility to extend their lives, the Bene Gesserit for their disciplines, and CHOAM profits from every shipment. Yet the planet resists conventional warfare: storms ground aircraft, worms swallow heavy equipment and the desert hides a population nobody has truly counted. Duke Leto understands that holding the cities is not enough. Whoever wins the desert and its people will hold Arrakis.",
    },
    canon: "both",
  },
  {
    id: "spice",
    title: { es: "Producción de especia", en: "Spice production" },
    body: {
      es: "Cosechar especia es una apuesta industrial. Las aeronaves localizan la melange en la arena abierta; llegan las cosechadoras, que recogen la superficie y separan la especia a bordo, mientras los observadores vigilan desde el aire la señal del gusano. Si uno se acerca, un carryall debe izar la máquina y a su tripulación antes de que sea engullida. Los yacimientos nuevos suelen aparecer tras una explosión de especia, una erupción subterránea. Cada carga que sale de Arrakis lleva el riesgo de sus tripulaciones.",
      en: "Spice harvesting is an industrial gamble. Aircraft locate melange on the open sand; then harvesters roll in to scoop up the surface and separate the spice on board, while spotters circle overhead scanning for wormsign. When a worm approaches, a carryall must lift the machine and its crew before it is swallowed. New deposits often appear after a spice blow, a violent eruption from beneath the sand. Every load that leaves Arrakis carries the risk its crews took.",
    },
    canon: "both",
  },
];
