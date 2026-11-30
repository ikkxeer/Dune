import type { TechItem } from "./types";

export const technology: TechItem[] = [
  {
    id: "ornithopter",
    name: { es: "Ornitóptero", en: "Ornithopter" },
    category: { es: "Aeronave", en: "Aircraft" },
    summary: {
      es: "El caballo de batalla de los cielos de Arrakis: una aeronave que vuela batiendo las alas. Une las ciudades con el desierto, rastrea la especia y los gusanos y, a menudo, es la única forma de llegar hasta una tripulación en peligro.",
      en: "The workhorse of the skies of Arrakis: an aircraft that flies by beating its wings. It links the cities with the desert, scouts for spice and worms, and is often the only way to reach a crew in danger.",
    },
    details: [
      {
        text: {
          es: "Herbert define el ornitóptero como cualquier aeronave capaz de sostenerse en vuelo batiendo las alas a la manera de las aves. En Arrakis es indispensable: las distancias son enormes, ningún camino atraviesa las dunas y viajar a pie expone a cualquiera al calor y a los gusanos. Funcionarios, soldados, contrabandistas y cuadrillas de especia dependen de estos aparatos para moverse entre la roca y la arena.",
          en: "Herbert defines the ornithopter as any aircraft capable of sustained flight by beating its wings in the manner of birds. On Arrakis it is indispensable: distances are vast, no road crosses the dunes and travel on foot exposes anyone to heat and worms. Officials, soldiers, smugglers and spice crews all depend on these craft to move between rock and sand.",
        },
        spoiler: 0,
        canon: "novel",
      },
      {
        text: {
          es: "Para las películas de Villeneuve, el diseñador de producción Patrice Vermette se inspiró en la libélula: un cuerpo pesado y anguloso con alas que baten tan rápido que se vuelven borrosas. Se construyeron versiones a tamaño real para el rodaje, de modo que los actores pudieran sentarse en cabinas auténticas en exteriores. El resultado parece menos ciencia ficción que una máquina de trabajo, gastada por la arena.",
          en: "For Villeneuve's films, production designer Patrice Vermette drew on the dragonfly: a heavy, angular body carrying wings that beat so fast they blur. Full-size versions were built for the shoot, so the actors could sit in real cockpits on location. The result feels less like science fiction than like a working machine, worn by sand.",
        },
        spoiler: 0,
        canon: "film",
      },
      {
        text: {
          es: "Tanto en la novela como en la película de 2021, un ornitóptero se convierte en la vía de escape de Paul y Jessica hacia el desierto abierto, y una tormenta pasa a ser a la vez amenaza y refugio. El episodio muestra los límites de la máquina: dentro de una tormenta de Coriolis, volar depende menos de la pericia que de la suerte.",
          en: "In both the novel and the 2021 film, an ornithopter becomes the means of escape when Paul and Jessica flee into the open desert, and a storm turns into both threat and refuge. The episode shows the limits of the machine: inside a Coriolis storm, flying is less a matter of skill than of luck.",
        },
        spoiler: 1,
        canon: "both",
      },
    ],
    hotspots: [
      {
        id: "cockpit",
        label: { es: "Cabina", en: "Cockpit" },
        text: {
          es: "Una cabina acristalada con un amplio campo de visión. Sobre Arrakis, el piloto lee a simple vista las dunas, el polvo y la señal de los gusanos, así que ver el terreno importa tanto como cualquier instrumento.",
          en: "A glazed cabin with a wide field of view. Over Arrakis, a pilot reads dunes, dust and wormsign by eye, so seeing the ground matters as much as any instrument.",
        },
      },
      {
        id: "wings",
        label: { es: "Alas", en: "Wings" },
        text: {
          es: "El rasgo que lo define: alas que baten para mantenerlo en el aire. El nombre une las palabras griegas para «ave» y «ala»; las películas las reimaginan como alas de libélula que vibran a gran velocidad.",
          en: "The defining feature: wings that beat to keep the craft aloft. The name joins the Greek words for bird and wing; the films reimagine them as dragonfly wings vibrating at high speed.",
        },
      },
      {
        id: "engines",
        label: { es: "Propulsión", en: "Propulsion" },
        text: {
          es: "Empuje que complementa el batido de las alas en el despegue y el vuelo rápido. El canon no describe técnicamente estos sistemas; su ubicación en este modelo es una interpretación propia del sitio.",
          en: "Thrust that complements the beating wings during take-off and fast flight. Canon gives no technical description of these systems; their placement on this model is the site's own interpretation.",
        },
      },
      {
        id: "landing-gear",
        label: { es: "Tren de aterrizaje", en: "Landing gear" },
        text: {
          es: "Apoyos para posarse sobre roca o arena. En el desierto abierto cada minuto en tierra cuenta, porque el ruido y la vibración pueden atraer a un gusano.",
          en: "Supports for setting down on rock or sand. In the open desert every minute on the ground counts, because noise and vibration may draw a worm.",
        },
      },
      {
        id: "fuselage",
        label: { es: "Fuselaje", en: "Fuselage" },
        text: {
          es: "Un cuerpo cerrado que protege a tripulación y pasajeros del calor y de la arena en suspensión. Aun así, ningún casco está a salvo dentro de una tormenta de Coriolis, cuyos vientos pueden despedazar una aeronave.",
          en: "A closed body that shields crew and passengers from heat and blowing sand. Even so, no hull is safe inside a Coriolis storm, whose winds can tear an aircraft apart.",
        },
      },
    ],
    interpretationNote: {
      es: "El modelo 3D es una interpretación original inspirada en el diseño de las películas; no reproduce ningún plano oficial y sus proporciones no son canónicas.",
      en: "The 3D model is an original interpretation inspired by the films' design; it reproduces no official blueprint, and its proportions are not canonical.",
    },
  },
  {
    id: "harvester",
    name: { es: "Cosechadora de especia", en: "Spice harvester" },
    category: { es: "Extracción industrial", en: "Industrial extraction" },
    summary: {
      es: "Una fábrica móvil que avanza sobre la arena abierta, recogiendo y procesando la melange allí donde aparece. Su trabajo es ruidoso y rítmico, y por tanto peligroso: cada cosecha es una carrera contra el gusano que sus vibraciones atraerán tarde o temprano.",
      en: "A mobile factory that crawls across the open sand, gathering and processing melange where it lies. Its work is noisy and rhythmic, and therefore dangerous: every harvest is a race against the worm its vibrations will sooner or later attract.",
    },
    details: [
      {
        text: {
          es: "En la novela, la cosechadora es una enorme fábrica sobre orugas que se adentra en la arena de especia, la recoge y separa la melange a bordo. No tiene defensa contra lo que vive debajo. Sus vibraciones rítmicas recorren las dunas y atraen a gusanos capaces de tragarse la máquina entera, de modo que cada operación depende de vigías en el aire y de un carryall listo para izarla.",
          en: "In the novel the harvester is a huge tracked factory that moves onto spice sand, scoops it up and separates the melange on board. It has no defense against what lives below. Its rhythmic vibrations travel through the dunes and draw worms large enough to swallow the entire machine, so each operation depends on lookouts in the air and a carryall ready to lift it away.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "Poco después de llegar, el duque Leto ve cómo un gusano se acerca a una cosechadora. Sin ningún carryall a la vista, hace subir a la tripulación a los ornitópteros y deja que se pierdan la máquina y su especia. La novela y la película de 2021 comparten la escena, que le gana el respeto de Kynes, quien esperaba que un señor extranjero antepusiera el beneficio.",
          en: "Soon after arriving, Duke Leto watches a worm close in on a harvester. With no carryall in sight, he crowds the crew into the ornithopters and lets the machine and its spice be lost. The novel and the 2021 film share the scene, which earns him the respect of Kynes, who expected an off-world lord to put profit first.",
        },
        spoiler: 1,
        canon: "both",
      },
    ],
    hotspots: [
      {
        id: "intake",
        label: { es: "Toma", en: "Intake" },
        text: {
          es: "La sección que recoge de la superficie la arena rica en especia. Para trabajar, la cosechadora debe demorarse sobre el yacimiento, y esa permanencia en la arena abierta es justo lo que la hace vulnerable.",
          en: "The section that gathers spice-rich sand from the surface. To work, the harvester must linger on the deposit, and that stillness on open sand is exactly what makes it vulnerable.",
        },
      },
      {
        id: "tracks",
        label: { es: "Orugas", en: "Tracks" },
        text: {
          es: "Unas orugas pesadas llevan la máquina sobre las dunas. Su retumbar constante, sumado al trabajo de la planta interior, transmite a la arena un ritmo que los gusanos perciben desde muy lejos.",
          en: "Heavy tracks carry the machine across the dunes. Their steady rumble, added to the work of the plant inside, sends a rhythm through the sand that worms can sense from far away.",
        },
      },
      {
        id: "processing",
        label: { es: "Procesado", en: "Processing" },
        text: {
          es: "A bordo, la planta separa la melange de la arena y expulsa los residuos. Procesar sobre el terreno obliga a la tripulación a permanecer expuesta en pleno desierto durante toda la operación.",
          en: "On board, the plant separates melange from the sand and casts the waste back out. Processing on site means the crew stays exposed on the open desert for the whole operation.",
        },
      },
      {
        id: "spotter",
        label: { es: "Vigía", en: "Spotter" },
        text: {
          es: "Aeronaves observadoras sobrevuelan la cosecha escrutando las dunas en busca de la señal del gusano, la perturbación que delata su llegada. Su aviso da a la tripulación un estrecho margen para llamar al carryall y escapar.",
          en: "Spotter aircraft circle above the harvest, scanning the dunes for wormsign, the telltale disturbance of an approaching worm. Their warning gives the crew a narrow margin to call the carryall and get out.",
        },
      },
    ],
    interpretationNote: {
      es: "Interpretación 3D original inspirada en las colosales cosechadoras de las películas; forma, escala y mecanismos no son especificaciones canónicas.",
      en: "Original 3D interpretation inspired by the films' massive harvesters; shape, scale and mechanisms are not canonical specifications.",
    },
  },
  {
    id: "carryall",
    name: { es: "Carryall", en: "Carryall" },
    category: { es: "Transporte aéreo pesado", en: "Heavy airlift" },
    summary: {
      es: "Un ala volante concebida para elevar equipo pesado, sobre todo las cosechadoras de especia. Su verdadera función es el rescate: cuando un gusano se acerca a una cosecha, solo un carryall que llegue a tiempo puede salvar la máquina y a su tripulación.",
      en: "A flying wing built to lift heavy equipment, above all the spice harvesters. Its true role is rescue: when a worm closes in on a harvest, only a carryall arriving in time can save the machine and its crew from being swallowed.",
    },
    details: [
      {
        text: {
          es: "La novela llama al carryall un ala volante, el camión aéreo de Arrakis, empleado para mover la maquinaria pesada de la extracción y el refinado de la especia. Sobre una cosecha convierte el posible desastre en rutina: se engancha a la cosechadora y la eleva antes de que llegue el gusano, poniendo a salvo la inversión y a su tripulación.",
          en: "The novel calls the carryall a flying wing, the aerial truck of Arrakis, used to move the heavy machinery of spice mining and refining. Above a harvest it turns potential disaster into routine: it hooks onto the harvester and lifts it clear before the worm arrives, carrying both the investment and its crew out of reach.",
        },
        spoiler: 0,
        canon: "novel",
      },
      {
        text: {
          es: "Basta su ausencia para convertir la rutina en catástrofe. En la novela y en la película de 2021, el carryall que debería rescatar una cosechadora durante la primera inspección de los Atreides nunca llega. El fallo es una señal temprana de que los nuevos amos de Arrakis no pueden confiar del todo en la maquinaria ni en las personas que han heredado.",
          en: "Its absence is enough to turn routine into catastrophe. In the novel and in the 2021 film, the carryall that should rescue a harvester during the Atreides' first inspection never arrives. The failure is an early sign that the new masters of Arrakis cannot fully trust the machinery and the people they have inherited.",
        },
        spoiler: 1,
        canon: "both",
      },
    ],
    hotspots: [
      {
        id: "lift-engines",
        label: { es: "Motores de sustentación", en: "Lift engines" },
        text: {
          es: "Los motores que mantienen en el aire una carga pesada. El canon no describe ningún sistema concreto; lo que importa es contar con potencia suficiente para alejar a tiempo una cosechadora del alcance de un gusano.",
          en: "The engines that keep a heavy load airborne. Canon describes no specific system; what matters is enough power to raise a harvester out of a worm's reach in time.",
        },
      },
      {
        id: "clamps",
        label: { es: "Anclajes", en: "Clamps" },
        text: {
          es: "Los puntos de enganche que se fijan a la cosechadora. Aquí la rapidez lo es todo: los segundos entre la señal del gusano y el despegue deciden si la máquina y su tripulación sobreviven.",
          en: "The coupling points that lock onto the harvester. Speed is everything here: the seconds between wormsign and lift-off decide whether machine and crew survive.",
        },
      },
    ],
    interpretationNote: {
      es: "Interpretación 3D conceptual inspirada en las películas; la novela solo describe el carryall como un ala volante, sin más detalle técnico.",
      en: "Conceptual 3D interpretation inspired by the films; the novel describes the carryall only as a flying wing, without further technical detail.",
    },
  },
  {
    id: "stillsuit",
    name: { es: "Destiltraje", en: "Stillsuit" },
    category: { es: "Supervivencia", en: "Survival gear" },
    summary: {
      es: "Un traje ceñido al cuerpo que recupera el agua que se pierde con el sudor, la respiración y los desechos, y la vuelve potable. En el desierto abierto marca la diferencia entre resistir y secarse; en un buen traje fremen, casi nada se escapa.",
      en: "A body-sealing suit that reclaims the water the body loses through sweat, breath and waste, and makes it drinkable again. In the open desert it is the difference between enduring and drying out; in a good Fremen suit, almost nothing escapes.",
    },
    details: [
      {
        text: {
          es: "En la novela, Liet-Kynes describe el traje como un sistema de filtros por capas e intercambio de calor. El sudor atraviesa la capa interior, refrescando el cuerpo, antes de ser filtrado; las sales se separan y el agua recuperada se acumula en bolsas, de donde se bebe mediante un tubo junto al cuello. Un traje fremen en buen estado pierde apenas un dedal de agua al día.",
          en: "In the novel, Liet-Kynes describes the suit as a layered filter and heat-exchange system. Sweat passes through the inner layer, cooling the body, before being filtered; salts are separated out and the recovered water collects in pockets, to be drawn through a tube at the neck. A Fremen suit in good order loses only about a thimbleful of water a day.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "Nada se deja al azar. La orina y las heces se procesan en las almohadillas de los muslos, y en el desierto abierto también se cubre el rostro: se inspira por un filtro bucal y se espira por un tubo nasal, de modo que incluso la humedad de cada aliento queda atrapada. Un traje mal ajustado desperdicia agua; por eso Kynes revisa los de los visitantes antes de volar al desierto.",
          en: "Nothing is left to chance. Urine and feces are processed in the thigh pads, and in the open desert the face is covered as well: the wearer breathes in through a mouth filter and out through a nose tube, so that even the moisture of each breath is caught. A badly fitted suit wastes water, which is why Kynes inspects the visitors' suits before flying into the desert.",
        },
        spoiler: 0,
        canon: "novel",
      },
      {
        text: {
          es: "Al examinar el traje de Paul, Kynes advierte que está ajustado como si el joven lo hubiera llevado toda la vida. El detalle, que conserva la película de 2021, pesa para los Fremen: sus leyendas hablan de un forastero que conocería sus costumbres como si hubiera nacido entre ellos.",
          en: "Examining Paul's suit, Kynes notices that it is fitted as though the young man had worn one all his life. The detail, kept in the 2021 film, carries weight for the Fremen: their legends speak of an outsider who would know their ways as if born to them.",
        },
        spoiler: 1,
        canon: "both",
      },
    ],
    hotspots: [
      {
        id: "skin-layer",
        label: { es: "Capa interior", en: "Skin layer" },
        text: {
          es: "La capa porosa en contacto con la piel. El sudor la atraviesa después de refrescar el cuerpo, de modo que quien lo lleva sigue liberando calor mientras la humedad queda atrapada en lugar de perderse en el aire.",
          en: "The porous layer in contact with the skin. Sweat passes through it after cooling the body, so the wearer still sheds heat while the moisture is trapped instead of lost to the air.",
        },
      },
      {
        id: "exchange-layer",
        label: { es: "Capas de intercambio", en: "Exchange layers" },
        text: {
          es: "Las capas siguientes contienen filamentos de intercambio térmico y precipitadores de sal. Alejan el calor del cuerpo, separan las sales y conducen el agua limpia hacia su almacenamiento.",
          en: "The next layers hold heat-exchange filaments and salt precipitators. They carry heat away from the body, separate out the salts and pass clean water on for storage.",
        },
      },
      {
        id: "catchpockets",
        label: { es: "Bolsas colectoras", en: "Catchpockets" },
        text: {
          es: "El agua recuperada se acumula en bolsas colectoras. Quien lleva el traje bebe de ellas mediante un tubo sujeto junto al cuello, recuperando a sorbos la humedad que el cuerpo acaba de perder.",
          en: "Reclaimed water gathers in catchpockets. The wearer drinks from them through a tube clipped at the neck, sipping back the moisture the body has only just lost.",
        },
      },
      {
        id: "nose-plugs",
        label: { es: "Tapones nasales", en: "Nose plugs" },
        text: {
          es: "Unos tubos con tapones sellan las fosas nasales. En el desierto abierto se espira a través de ellos, de modo que la humedad de cada aliento vuelve al traje en lugar de perderse en el aire.",
          en: "Tubes fitted with plugs seal the nostrils. In the open desert the wearer exhales through them, so the moisture of every breath returns to the suit instead of the air.",
        },
      },
      {
        id: "mouth-filter",
        label: { es: "Filtro bucal", en: "Mouth filter" },
        text: {
          es: "Un filtro que cubre el rostro. Se inspira a través de él, haciendo pasar el aire del desierto por una barrera mientras la cara queda protegida del sol y de la arena.",
          en: "A filter worn across the face. The wearer breathes in through it, drawing desert air through a barrier while the face stays covered against sun and blowing sand.",
        },
      },
      {
        id: "pumping",
        label: { es: "Bombeo", en: "Pumping" },
        text: {
          es: "El traje no tiene motor propio. El movimiento del cuerpo, sobre todo la respiración, junto con cierta acción osmótica, aporta la fuerza que hace circular el agua por sus capas.",
          en: "The suit has no motor of its own. Body movement, above all breathing, together with some osmotic action, provides the force that circulates water through its layers.",
        },
      },
    ],
    interpretationNote: {
      es: "El diagrama en sección es una interpretación original basada en la descripción de la novela y el vestuario de las películas; sus capas están ilustradas, no diseñadas.",
      en: "The cutaway diagram is an original interpretation based on the novel's description and the films' costumes; its layers are illustrated, not engineered.",
    },
  },
  {
    id: "holtzman-shield",
    name: { es: "Escudo Holtzman", en: "Holtzman shield" },
    category: { es: "Defensa personal", en: "Personal defense" },
    summary: {
      es: "Un campo protector que detiene todo lo que se mueve deprisa. Los escudos volvieron casi inútiles los proyectiles y devolvieron la hoja al combate: en el Imperio, nobles y soldados luchan cuerpo a cuerpo con técnicas pensadas en torno a la debilidad del campo.",
      en: "A protective field that stops anything moving fast. Shields made projectiles nearly useless and brought the blade back to combat: in the Imperium, nobles and soldiers fight hand to hand with techniques built around the field's weakness.",
    },
    details: [
      {
        text: {
          es: "El escudo responde a la velocidad. Las balas y los golpes rápidos se desvían, mientras que una hoja empujada con lentitud lo atraviesa. Por eso los combatientes aprenden a defenderse deprisa y a atacar despacio, midiendo la estocada final para que no encuentre resistencia. Gurney Halleck adiestra a Paul justo en esa disciplina, tanto en la novela como en la película de 2021.",
          en: "The shield responds to speed. Bullets and fast strikes are turned aside, while a blade pushed slowly slips through. Fighters therefore learn to defend quickly and attack slowly, timing the final thrust so it meets no resistance. Gurney Halleck drills Paul in exactly this discipline, in both the novel and the 2021 film.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "Las armas láser existen, pero la novela explica por qué rara vez se apuntan contra objetivos protegidos: cuando un haz alcanza un escudo, el resultado es una explosión violenta que puede destruir por igual al tirador y al blanco. Esa amenaza mantiene ambas tecnologías en un equilibrio precario y ayuda a entender por qué los duelos a cuchillo siguen decidiendo tanto.",
          en: "Lasguns exist, but the novel explains why they are rarely aimed at shielded targets: when a beam meets a shield, the result is a violent explosion that can destroy shooter and target alike. That threat keeps both technologies in an uneasy balance and helps explain why duels with blades still decide so much.",
        },
        spoiler: 0,
        canon: "novel",
      },
      {
        text: {
          es: "La película de 2021 da al campo una forma visible: una envoltura translúcida que parpadea alrededor del cuerpo y destella en rojo cuando una hoja lenta consigue atravesarla. El diseño convierte una regla abstracta de la novela en algo que el espectador puede leer de un vistazo en plena pelea.",
          en: "The 2021 film gives the field a visible form: a translucent shell that flickers around the body and flashes red when a slow blade gets through. The design turns an abstract rule from the novel into something an audience can read at a glance in the middle of a fight.",
        },
        spoiler: 0,
        canon: "film",
      },
    ],
    hotspots: [
      {
        id: "generator",
        label: { es: "Generador", en: "Generator" },
        text: {
          es: "Un generador compacto, que en la versión personal se lleva como cinturón, proyecta el campo alrededor del cuerpo. Una vez activo, envuelve por completo a quien lo lleva, así que cada duelo se libra a través del campo.",
          en: "A compact generator, worn as a belt in the personal version, projects the field around the body. Once active, it encloses the wearer completely, so every duel is fought through the field.",
        },
      },
      {
        id: "slow-blade",
        label: { es: "Hoja lenta", en: "Slow blade" },
        text: {
          es: "El campo detiene los objetos rápidos pero cede ante los lentos. Solo una hoja empujada despacio lo atraviesa, de modo que el combatiente debe ser rápido al defenderse y paciente en la estocada decisiva.",
          en: "The field stops fast objects but yields to slow ones. Only a blade driven slowly penetrates, so a fighter must be quick in defense and patient in the decisive thrust.",
        },
      },
      {
        id: "lasgun",
        label: { es: "Arma láser", en: "Lasgun" },
        text: {
          es: "Cuando el haz de un arma láser alcanza un escudo, la interacción desata una explosión comparable a una detonación atómica, capaz de aniquilar por igual al tirador y al blanco.",
          en: "When a lasgun beam strikes a shield, the interaction unleashes an explosion comparable to an atomic blast, one that can wipe out shooter and target alike.",
        },
      },
    ],
    interpretationNote: {
      es: "La visualización del campo y el diagrama son una interpretación original inspirada en la película de 2021; la novela no describe en detalle el aspecto del escudo.",
      en: "The field visualization and diagram are an original interpretation inspired by the 2021 film; the novel does not describe the shield's appearance in detail.",
    },
  },
  {
    id: "crysknife",
    name: { es: "Cuchillo crys", en: "Crysknife" },
    category: { es: "Arma sagrada", en: "Sacred weapon" },
    summary: {
      es: "El cuchillo sagrado de los Fremen, hecho con el diente de un gusano de arena muerto. Más que un arma, une a quien lo porta con Shai-Hulud y con la tribu, y lo rodean normas que los forasteros quebrantan por su cuenta y riesgo.",
      en: "The sacred knife of the Fremen, made from the tooth of a dead sandworm. More than a weapon, it binds its bearer to Shai-Hulud and to the tribe, and it is surrounded by rules that outsiders break at their peril.",
    },
    details: [
      {
        text: {
          es: "La novela distingue dos tipos de cuchillo crys. La hoja no fijada debe permanecer cerca del campo eléctrico de un cuerpo vivo o empieza a desintegrarse; la fijada ha sido tratada para poder guardarse. Por eso un cuchillo no fijado no puede dejarse de lado mucho tiempo: en cierto modo, vive junto a su dueño.",
          en: "The novel distinguishes two kinds of crysknife. An unfixed blade must stay close to the electrical field of a living body or it begins to disintegrate; a fixed blade has been treated so it can be stored. An unfixed knife therefore cannot be set aside for long: in a sense, it lives alongside its owner.",
        },
        spoiler: 0,
        canon: "novel",
      },
      {
        text: {
          es: "Poco después de la llegada de los Atreides, el ama de llaves fremen Shadout Mapes muestra un cuchillo crys a lady Jessica, señal de cuánto espera de ella el pueblo del desierto. La novela y la película de 2021 aprovechan el momento para revelar que las leyendas de la Bene Gesserit se sembraron en Arrakis mucho antes.",
          en: "Soon after the Atreides arrive, the Fremen housekeeper Shadout Mapes shows Lady Jessica a crysknife, a sign of how much the desert people expect of her. The novel and the 2021 film both use the moment to reveal that Bene Gesserit legends were planted on Arrakis long before.",
        },
        spoiler: 1,
        canon: "both",
      },
    ],
    hotspots: [
      {
        id: "blade",
        label: { es: "Hoja", en: "Blade" },
        text: {
          es: "Una hoja blanca lechosa hecha con el diente de un gusano de arena. Para los Fremen es una reliquia de Shai-Hulud, nunca una simple herramienta, y no se muestra a la ligera.",
          en: "A milky-white blade made from a sandworm's tooth. For the Fremen it is a relic of Shai-Hulud, never a mere tool, and it is not shown lightly.",
        },
      },
      {
        id: "fixed-unfixed",
        label: { es: "Fijado/no fijado", en: "Fixed or unfixed" },
        text: {
          es: "Un cuchillo no fijado necesita el campo eléctrico de un cuerpo humano o se desintegra; uno fijado ha sido tratado para guardarse y puede permanecer lejos de su dueño.",
          en: "An unfixed knife needs the electrical field of a human body or it disintegrates; a fixed knife has been treated for storage and can be kept away from its owner.",
        },
      },
      {
        id: "rite",
        label: { es: "Rito", en: "Rite" },
        text: {
          es: "La tradición dice que un cuchillo crys desenvainado no debe volver a la vaina sin haber derramado sangre, y que los forasteros que lo ven deben ser purificados o morir.",
          en: "Tradition holds that a crysknife once drawn must not be sheathed again until it has drawn blood, and that outsiders who see one must be purified or killed.",
        },
      },
    ],
    interpretationNote: {
      es: "La hoja en 3D es una interpretación original inspirada en las películas; la novela describe una hoja blanca lechosa, pero no precisa su forma.",
      en: "The 3D blade is an original interpretation inspired by the films; the novel describes a milky-white blade but gives no exact shape for it.",
    },
  },
  {
    id: "thumper",
    name: { es: "Martilleador", en: "Thumper" },
    category: { es: "Herramienta fremen", en: "Fremen tool" },
    summary: {
      es: "Un artefacto sencillo de consecuencias enormes: una estaca clavada en la arena que marca un ritmo constante. En Arrakis, el ritmo es una llamada, y el martilleador es el modo en que los Fremen convocan a Shai-Hulud o lo desvían hacia otro lugar.",
      en: "A simple device with enormous consequences: a stake driven into the sand that beats out a steady rhythm. On Arrakis, rhythm is a summons, and the thumper is how the Fremen call Shai-Hulud or send it elsewhere.",
    },
    details: [
      {
        text: {
          es: "La novela describe el martilleador como una estaca corta con un percutor accionado por resorte en un extremo. Clavado en la arena y puesto en marcha, golpea con un ritmo regular que se propaga por las dunas. Su valor está en convertir la sensibilidad de los gusanos al ritmo en algo que el pueblo del desierto puede utilizar a voluntad.",
          en: "The novel describes the thumper as a short stake with a spring-driven clapper at one end. Planted in the sand and set going, it strikes a regular beat that carries through the dunes. Its value lies in turning the worms' sensitivity to rhythm into something the people of the desert can use deliberately.",
        },
        spoiler: 0,
        canon: "novel",
      },
      {
        text: {
          es: "Durante su huida por el desierto, Paul y Jessica usan un martilleador como señuelo: mientras el aparato golpea lejos de ellos, cruzan la arena abierta hacia las rocas sin convertirse en el objetivo del gusano. Los Fremen también lo emplean para convocar a un hacedor al que pretenden montar, una práctica que revela hasta qué punto conocen el desierto.",
          en: "During their flight into the desert, Paul and Jessica use a thumper as a decoy: while the device beats far behind them, they cross open sand toward the rocks without becoming the worm's target. The Fremen also use thumpers to summon a maker they intend to ride, a practice that reveals how deeply they know the desert.",
        },
        spoiler: 1,
        canon: "novel",
      },
    ],
    hotspots: [
      {
        id: "mechanism",
        label: { es: "Mecanismo", en: "Mechanism" },
        text: {
          es: "Un percutor accionado por resorte, montado en una estaca corta. Una vez clavado en la arena y liberado, sigue golpeando por sí solo y deja a quien lo usa libre para alejarse.",
          en: "A spring-driven clapper mounted on a short stake. Once driven into the sand and released, it keeps striking on its own, leaving its user free to move away.",
        },
      },
      {
        id: "call",
        label: { es: "Llamada", en: "Call" },
        text: {
          es: "Su golpeteo constante viaja por la arena e indica al gusano adónde dirigirse. Colocado lejos, aparta el peligro; colocado cerca, pone a un hacedor al alcance.",
          en: "Its steady beat travels through the sand and tells a worm where to go. Placed far away, it lures the danger off; placed close, it brings a maker within reach.",
        },
      },
    ],
    interpretationNote: {
      es: "El modelo 3D es una interpretación original inspirada en las películas; la novela solo describe una estaca corta con un percutor accionado por resorte.",
      en: "The 3D model is an original interpretation inspired by the films; the novel only describes a short stake with a spring-driven clapper.",
    },
  },
  {
    id: "navigation",
    name: { es: "Navegación de la Cofradía", en: "Guild navigation" },
    category: { es: "Viaje interestelar", en: "Interstellar travel" },
    summary: {
      es: "Los viajes entre las estrellas pertenecen a la Cofradía Espacial. Sus navegantes, impregnados de melange, intuyen un rumbo seguro para los inmensos cruceros, un servicio que ninguna máquina pensante puede prestar y que ningún otro poder puede sustituir.",
      en: "Travel between the stars belongs to the Spacing Guild. Its navigators, steeped in melange, sense a safe course for the immense heighliners, a service no thinking machine is permitted to provide and no other power can replace.",
    },
    details: [
      {
        text: {
          es: "Todo viaje entre sistemas estelares depende de los cruceros de la Cofradía, naves tan vastas que llevan en sus bodegas las fragatas de las Grandes Casas, con sus tropas y su carga. La Cofradía fija el precio y las condiciones. Ninguna Casa, ni siquiera la del Emperador, puede mover un ejército por el espacio sin ella, y eso convierte un monopolio del transporte en un pilar del Imperio.",
          en: "Every journey between star systems depends on Guild heighliners, ships vast enough to carry the frigates of the Great Houses, with their troops and cargo, inside their holds. The Guild sets the price and the terms. No House, not even the Emperor's, can move an army across space without it, which turns a transport monopoly into a pillar of the Imperium.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "En la novela, el talento del navegante es una presciencia limitada que la melange intensifica: basta para vislumbrar el rumbo más seguro de una nave, aunque no para verlo todo. Para la Cofradía, por tanto, la especia no es un lujo sino una condición de existencia, y cualquier alteración en Arrakis le concierne directamente, por neutral que se proclame.",
          en: "In the novel, a navigator's talent is a limited prescience heightened by melange: enough to glimpse the safest path for a ship, though not to see everything. For the Guild, then, spice is not a luxury but a condition of existence, and any disturbance on Arrakis concerns it directly, however neutral it claims to be.",
        },
        spoiler: 0,
        canon: "novel",
      },
    ],
    hotspots: [
      {
        id: "spice-trance",
        label: { es: "Trance de especia", en: "Spice trance" },
        text: {
          es: "Saturado de melange, el navegante entra en un trance de presciencia limitada. La visión no lo revela todo, solo lo suficiente para elegir un rumbo que evite el peligro.",
          en: "Saturated with melange, the navigator enters a trance of limited prescience. The vision does not reveal everything, only enough to choose a course that avoids danger.",
        },
      },
      {
        id: "fold-space",
        label: { es: "Plegar el espacio", en: "Folding space" },
        text: {
          es: "La travesía del crucero entre las estrellas suele describirse como plegar el espacio. El canon no detalla el mecanismo; lo esencial es que, sin una guía presciente, el viaje se convierte en una apuesta a ciegas.",
          en: "The heighliner's crossing between stars is commonly described as folding space. Canon does not detail the mechanism; what matters is that, without prescient guidance, the crossing becomes a blind gamble.",
        },
      },
      {
        id: "navigator",
        label: { es: "Navegante", en: "Navigator" },
        text: {
          es: "Un miembro de la Cofradía moldeado por una inmersión constante en la melange, valioso por la presciencia que guía la nave. Las películas imaginan a los navegantes como figuras alteradas encerradas en tanques de gas de especia.",
          en: "A Guild member shaped by constant immersion in melange, valued for the prescience that guides the ship. The films picture navigators as altered figures sealed in tanks of spice gas.",
        },
      },
    ],
    interpretationNote: {
      es: "El diagrama es una interpretación original; ni la novela ni las películas explican cómo funciona realmente la travesía de un crucero entre las estrellas.",
      en: "The diagram is an original interpretation; neither the novel nor the films explain how a heighliner's crossing between stars actually works.",
    },
  },
];
