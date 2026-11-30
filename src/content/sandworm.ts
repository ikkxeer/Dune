import type { SandwormContent } from "./types";

export const sandworm: SandwormContent = {
  names: {
    es: "Los fremen lo llaman Shai-Hulud, el Viejo del Desierto, el Viejo Padre Eternidad y el Abuelo del Desierto. En la arena, sin embargo, basta una palabra: Hacedor.",
    en: "The Fremen call it Shai-Hulud, Old Man of the Desert, Old Father Eternity and Grandfather of the Desert. Out on the sand, though, a single word suffices: maker.",
  },
  phases: [
    {
      id: "stillness",
      kicker: { es: "Fase I", en: "Phase I" },
      title: { es: "Un mar sin agua", en: "A sea without water" },
      body: {
        es: "La arena se extiende hasta el horizonte, quieta como un océano detenido. Aquí el silencio no es ausencia, sino prudencia. Quien sabe caminar sin ritmo cruza el desierto sin despertar nada.",
        en: "Sand runs to the horizon, still as a halted ocean. Silence here is not absence but caution. Those who know how to walk without rhythm cross the desert and wake nothing.",
      },
    },
    {
      id: "tremor",
      kicker: { es: "Fase II", en: "Phase II" },
      title: { es: "Un latido bajo la arena", en: "A pulse beneath the sand" },
      body: {
        es: "Un golpe regular, una pisada torpe, el martilleo de una máquina: en Arrakis cualquier ritmo viaja lejos bajo la arena. Los granos empiezan a vibrar y a deslizarse desde las crestas.",
        en: "A steady beat, a careless step, the hammering of a machine: on Arrakis any rhythm carries far beneath the sand. The grains begin to tremble and slide down from the crests.",
      },
    },
    {
      id: "approach",
      kicker: { es: "Fase III", en: "Phase III" },
      title: { es: "Señal de gusano", en: "Wormsign" },
      body: {
        es: "Una ondulación avanza bajo las dunas y las levanta como una ola lenta. En Arrakis ese surco tiene nombre: señal de gusano. Cuando aparece, ya no queda tiempo para dudar.",
        en: "A ripple advances beneath the dunes, lifting them like a slow wave. On Arrakis that furrow has a name: wormsign. Once it appears, there is no time left for doubt.",
      },
    },
    {
      id: "emergence",
      kicker: { es: "Fase IV", en: "Phase IV" },
      title: { es: "Shai-Hulud", en: "Shai-Hulud" },
      body: {
        es: "La duna se abre. Una boca circular, orlada de dientes cristalinos, se alza hacia el cielo, y la arena cae en cascada por los anillos de un cuerpo que parece no terminar nunca.",
        en: "The dune splits open. A round mouth fringed with crystal teeth rises toward the sky, and sand pours in cascades down the rings of a body that never seems to end.",
      },
    },
    {
      id: "scale",
      kicker: { es: "Fase V", en: "Phase V" },
      title: { es: "La medida de un dios", en: "The measure of a god" },
      body: {
        es: "Desde lo alto, la escena cobra su verdadera escala: el gusano empequeñece dunas, cosechadoras y hombres. Para los fremen no es una bestia, sino Shai-Hulud, señor del desierto profundo, temido y venerado a la vez.",
        en: "From above, the scene reveals its true scale: the worm dwarfs dunes, harvesters and men. To the Fremen it is no beast but Shai-Hulud, lord of the deep desert, feared and revered alike.",
      },
    },
  ],
  topics: [
    {
      id: "biology",
      title: { es: "Biología", en: "Biology" },
      body: {
        es: "Shai-Hulud es un animal colosal de cuerpo anillado, con una boca cavernosa armada de dientes cristalinos; de esos dientes, tomados de gusanos muertos, los fremen fabrican sus cuchillos crys. El glosario de la novela menciona ejemplares de más de cuatrocientos metros avistados en el desierto profundo. Pueden vivir muchísimo tiempo, salvo que los mate otro gusano o que se ahoguen en agua, que para ellos es veneno. A su incesante actividad se atribuye incluso la mayor parte de la arena del planeta.",
        en: "Shai-Hulud is a colossal ringed creature with a cavernous mouth lined with crystal teeth; taken from dead worms, those teeth become the Fremen's crysknives. The novel's glossary mentions specimens exceeding four hundred meters sighted in the deep desert. Worms can live to a great age unless killed by another worm or drowned in water, which is poison to them. Most of the sand on the planet is even credited to their ceaseless activity.",
      },
      canon: "novel",
      spoiler: 0,
    },
    {
      id: "habitat",
      title: { es: "Hábitat", en: "Habitat" },
      body: {
        es: "Su dominio es la arena abierta: los ergs de dunas en movimiento y las llanuras del desierto profundo, donde aflora la especia y casi nadie se adentra sin motivo. La roca marca su frontera. Ningún gusano la atraviesa, de modo que una cresta de piedra es un refugio y un tramo de arena descubierta, una apuesta. Los fremen lo saben desde hace generaciones: excavan sus sietch en riscos y cañones, y planifican cada travesía como una sucesión de islas rocosas en un mar hostil.",
        en: "Its domain is the open sand: the ergs of shifting dunes and the flats of the deep desert, where spice surfaces and few venture without reason. Rock marks its border. No worm crosses it, so a stone ridge means shelter and a stretch of open sand means a wager. The Fremen have known this for generations: they carve their sietches into cliffs and canyons, and plan every crossing as a chain of rocky islands in a hostile sea.",
      },
      canon: "both",
      spoiler: 0,
    },
    {
      id: "lifecycle",
      title: { es: "Ciclo vital", en: "Life cycle" },
      body: {
        es: "Según el apéndice ecológico de la novela, todo empieza con la trucha de arena, o pequeño hacedor, un ser a medio camino entre planta y animal que encierra el agua en bolsas profundas y mantiene seco el planeta. Cuando el agua inunda sus excreciones se forma la masa de preespecia, que acaba brotando a la superficie en una explosión de especia; de ese ciclo surgen los gusanos. El agua, en cambio, los mata: los fremen ahogan un gusano pequeño para obtener el agua de vida, un veneno que una Reverenda Madre puede transmutar.",
        en: "According to the novel's ecology appendix, it all begins with the sandtrout, or little maker, a half-plant, half-animal creature that walls water off in deep pockets and keeps the planet dry. When water floods its excretions, the pre-spice mass forms and eventually bursts to the surface in a spice blow; from that cycle the worms arise. Water, by contrast, kills them: the Fremen drown a small worm to obtain the Water of Life, a poison that a Reverend Mother can transmute.",
      },
      canon: "novel",
      spoiler: 2,
    },
    {
      id: "spice",
      title: { es: "Gusano y especia", en: "Worm and spice" },
      body: {
        es: "Gusano y especia pertenecen al mismo ciclo, aunque casi ningún forastero lo sospeche. La melange se recoge en el desierto profundo, en pleno territorio del gusano, y cosecharla exige trabajar justo donde el estruendo de las máquinas lo atrae. Para el Imperio, Shai-Hulud es un coste que se mide en cosechadoras perdidas. Para quien comprende la ecología de Arrakis, la conclusión es más inquietante: sin gusanos no hay especia, y nadie puede eliminar a los unos sin arruinar la otra.",
        en: "Worm and spice belong to the same cycle, though almost no offworlder suspects it. Melange is gathered in the deep desert, squarely in worm territory, and harvesting it means working exactly where the roar of machinery draws them in. To the Imperium, Shai-Hulud is a cost measured in lost harvesters. To anyone who understands the ecology of Arrakis, the conclusion is more unsettling: without worms there is no spice, and no one can wipe out the one without ruining the other.",
      },
      canon: "novel",
      spoiler: 1,
    },
    {
      id: "religion",
      title: { es: "El dios del desierto", en: "The desert god" },
      body: {
        es: "Escrito con mayúscula o pronunciado en cierto tono, Shai-Hulud deja de nombrar a un animal y designa a la deidad de la tierra en la que creen los fremen. Esa fe impregna los gestos cotidianos: se bendice al Hacedor y a su agua, se pide que su paso purifique el mundo, y el cuchillo crys, tallado a partir de uno de sus dientes, se trata como un objeto sagrado. Para la gente del desierto, el gusano no es una plaga que vencer, sino una presencia ante la que se inclina la cabeza.",
        en: "Written with capitals or spoken in a certain tone, Shai-Hulud stops naming an animal and designates the earth deity of Fremen belief. That faith runs through everyday gestures: the Maker and His water are blessed, His passage is asked to cleanse the world, and the crysknife, carved from one of His teeth, is treated as a sacred object. To the people of the desert, the worm is not a pest to be defeated but a presence before which one bows.",
      },
      canon: "both",
      spoiler: 0,
    },
    {
      id: "danger",
      title: { es: "El peligro", en: "The danger" },
      body: {
        es: "Cualquier ritmo regular puede llamar a un gusano: pasos acompasados, motores, el martilleo de una máquina sobre la arena. Por eso las cosechadoras de especia trabajan bajo vigilancia aérea, con observadores atentos a la señal de gusano y una nave de carga lista para izarlas antes del ataque; aun así, se pierden equipos enteros. Los fremen, en cambio, caminan sin ritmo, rompiendo la cadencia de sus pasos para confundirse con el rumor natural de la arena. En el desierto profundo, la prisa mal medida es una forma de suicidio.",
        en: "Any regular rhythm can summon a worm: measured footsteps, engines, the hammering of a machine on the sand. That is why spice harvesters work under aerial watch, with spotters scanning for wormsign and a carryall ready to lift them clear before the attack; even so, whole crews are lost. The Fremen, by contrast, walk without rhythm, breaking the cadence of their steps to blend into the natural murmur of the sand. In the deep desert, ill-judged haste is a form of suicide.",
      },
      canon: "both",
      spoiler: 0,
    },
    {
      id: "riding",
      title: { es: "Jinetes de arena", en: "Sandriders" },
      body: {
        es: "Montar un gusano es el oficio del jinete de arena. Se clava un martilleador para llamarlo y se aguarda cerca. Cuando la criatura pasa, el jinete corre a su costado, hinca los garfios de hacedor bajo el borde delantero de uno de sus segmentos anillados y tira hasta abrirlo. Con la carne blanda expuesta, el gusano gira para protegerla de la arena y ya no puede sumergirse: permanece en la superficie, y otros garfios permiten guiarlo. Para un fremen, convertirse en jinete de arena es un rito de paso.",
        en: "Riding a worm is the craft of the sandrider. A thumper is planted to call it, and the rider waits nearby. As the creature passes, the rider runs alongside, sets maker hooks beneath the leading edge of one of its ring segments and pulls it open. With soft flesh exposed, the worm rolls to shield it from the sand and cannot dive: it stays on the surface, and further hooks let it be steered. For a Fremen, becoming a sandrider is a rite of passage.",
      },
      canon: "both",
      spoiler: 1,
    },
  ],
};
