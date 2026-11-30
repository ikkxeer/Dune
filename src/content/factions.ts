import type { Faction } from "./types";

export const factions: Faction[] = [
  {
    id: "atreides",
    name: { es: "Casa Atreides", en: "House Atreides" },
    kind: { es: "Gran Casa del Landsraad", en: "Great House of the Landsraad" },
    homeworld: "caladan",
    heraldry: {
      label: { es: "Emblema y colores", en: "Emblem and colours" },
      value: { es: "Halcón; verde y negro", en: "Hawk; green and black" },
      canon: "novel",
    },
    palette: { bg: "#0d1413", accent: "#6f8f84", ink: "#e6ebe6", secondary: "#2c3f3a" },
    tagline: {
      es: "Honor heredado frente al mar, puesto a prueba en la arena.",
      en: "Honour inherited by the sea, put to the test in the sand.",
    },
    history: {
      text: {
        es: "La Casa Atreides gobierna desde hace generaciones el planeta oceánico de Caladan, y su nombre goza de prestigio en el Landsraad. Bajo el duque Leto, esa reputación crece hasta inquietar al Emperador. Un decreto imperial le concede entonces el feudo de Arrakis, única fuente de la especia, en sustitución de sus enemigos jurados, los Harkonnen. Aceptar supone abandonar el hogar y adentrarse en un territorio moldeado por décadas de dominio Harkonnen.",
        en: "House Atreides has ruled the ocean world of Caladan for generations, and its name carries prestige in the Landsraad. Under Duke Leto that reputation grows until it unsettles the Emperor. An imperial decree then grants the House the fief of Arrakis, the only source of the spice, in place of its sworn enemies, the Harkonnens. Accepting means leaving home and entering a territory shaped by decades of Harkonnen rule.",
      },
      spoiler: 0,
      canon: "both",
    },
    goals: {
      text: {
        es: "En Arrakis, los Atreides aspiran a convertir el feudo en una fuente de poder propio. Leto quiere restablecer la producción de especia, desenmascarar a los espías que los Harkonnen han dejado atrás y, sobre todo, ganarse a los fremen: lo que el duque llama el poder del desierto, una fuerza capaz de inclinar la balanza a favor de su Casa en un Imperio que la mira con desconfianza.",
        en: "On Arrakis, the Atreides aim to turn the fief into a source of power of their own. Leto wants to restore spice production, unmask the spies the Harkonnens have left behind and, above all, win over the Fremen: what the Duke calls desert power, a force able to tip the balance in his House's favour within an Imperium that regards it with suspicion.",
      },
      spoiler: 0,
      canon: "both",
    },
    philosophy: {
      text: {
        es: "Los Atreides creen que la autoridad se sostiene en la lealtad, y que la lealtad se gana con el ejemplo y la justicia. Sus duques combaten junto a sus hombres, cuidan de quienes les sirven y anteponen el honor al beneficio inmediato. Esa ética los hace admirados y, a la vez, vulnerables en un Imperio donde la traición suele resultar más rentable que la palabra dada.",
        en: "The Atreides believe that authority rests on loyalty, and that loyalty is earned through example and justice. Their dukes fight beside their men, look after those who serve them and place honour above immediate profit. That ethic makes them admired and, at the same time, vulnerable in an Imperium where betrayal usually pays better than one's word.",
      },
      spoiler: 0,
      canon: "both",
    },
    influence: {
      text: {
        es: "Sin la fortuna que la especia ha dado a los Harkonnen, los Atreides pesan en el Landsraad gracias al respeto que inspira el duque y a unas tropas escasas pero excepcionalmente adiestradas. Ese prestigio entre sus iguales es justo lo que teme el Emperador: un líder carismático capaz de reunir a otras Casas en torno a su causa. Su influencia es más moral que económica, y por eso resulta tan difícil de comprar.",
        en: "Without the fortune the spice has given the Harkonnens, the Atreides carry weight in the Landsraad thanks to the respect the Duke inspires and to troops that are few in number but exceptionally trained. That standing among their peers is precisely what the Emperor fears: a charismatic leader able to rally other Houses to his cause. Their influence is moral rather than economic, which makes it so hard to buy.",
      },
      spoiler: 0,
      canon: "both",
    },
    keyFigures: ["paul", "jessica", "leto", "duncan", "gurney"],
    otherFigures: ["Thufir Hawat", "Wellington Yueh"],
    relations: [
      {
        target: "harkonnen",
        kind: "rivalry",
        label: { es: "Kanly ancestral", en: "Ancestral kanly" },
        spoiler: 0,
      },
      {
        target: "corrino",
        kind: "rivalry",
        label: { es: "Traición imperial", en: "Imperial betrayal" },
        spoiler: 1,
      },
      {
        target: "fremen",
        kind: "alliance",
        label: { es: "Alianza del desierto", en: "Desert alliance" },
        spoiler: 1,
      },
      {
        target: "bene-gesserit",
        kind: "manipulation",
        label: { es: "Programa genético", en: "Breeding program" },
        spoiler: 0,
      },
    ],
  },
  {
    id: "harkonnen",
    name: { es: "Casa Harkonnen", en: "House Harkonnen" },
    kind: { es: "Gran Casa del Landsraad", en: "Great House of the Landsraad" },
    homeworld: "giedi-prime",
    heraldry: {
      label: { es: "Emblema", en: "Emblem" },
      value: { es: "Grifo azul", en: "Blue griffin" },
      canon: "novel",
    },
    palette: { bg: "#0b0c0d", accent: "#6f7d88", ink: "#e2e4e5", secondary: "#4a3328" },
    tagline: {
      es: "Poder medido en especia y sostenido a fuerza de miedo.",
      en: "Power measured in spice and held together by fear.",
    },
    history: {
      text: {
        es: "Desde su mundo industrial, Giedi Prime, la Casa Harkonnen ha gobernado Arrakis durante décadas como un cuasifeudo bajo contrato con la CHOAM, y ha amasado una fortuna inmensa gracias a la especia. Su enemistad con los Atreides es antigua y ha adoptado la forma del kanly, la vendetta formal sometida a las reglas de la Gran Convención. Cuando el decreto imperial le arrebata el feudo, el barón no lo interpreta como un final, sino como una oportunidad.",
        en: "From its industrial world of Giedi Prime, House Harkonnen has governed Arrakis for decades as a quasi-fief under contract to CHOAM, amassing an immense fortune from the spice. Its enmity with the Atreides is old and has taken the form of kanly, the formal vendetta bound by the rules of the Great Convention. When the imperial decree strips the House of the fief, the Baron sees not an ending but an opportunity.",
      },
      spoiler: 0,
      canon: "novel",
    },
    goals: {
      text: {
        es: "Los Harkonnen quieren recuperar Arrakis y, con él, el control de la riqueza que más pesa en el Imperio. Para lograrlo necesitan algo más que una victoria: la destrucción completa de la Casa Atreides, sin herederos que puedan reclamar venganza. A más largo plazo, el barón aspira a consolidar el poder de su linaje y a que Feyd-Rautha herede una Casa más fuerte que nunca.",
        en: "The Harkonnens want to regain Arrakis and, with it, control of the wealth that matters most in the Imperium. To do so they need more than a victory: the complete destruction of House Atreides, with no heirs left to claim vengeance. In the longer term the Baron aims to consolidate his line's power and to see Feyd-Rautha inherit a House stronger than ever.",
      },
      spoiler: 0,
      canon: "both",
    },
    philosophy: {
      text: {
        es: "Para los Harkonnen, todo y todos tienen un precio. Gobiernan mediante el miedo, el soborno y una red de espías, y entienden la crueldad como una herramienta de administración. La lealtad que exigen se basa en la amenaza, no en el afecto, y la intriga vale más que el valor. Su mentat, Piter de Vries, encarna esa mentalidad: una inteligencia brillante al servicio del daño calculado.",
        en: "For the Harkonnens, everything and everyone has a price. They rule through fear, bribery and a web of spies, and treat cruelty as a tool of administration. The loyalty they demand rests on threat rather than affection, and intrigue is prized above courage. Their Mentat, Piter de Vries, embodies that mindset: a brilliant intelligence placed at the service of calculated harm.",
      },
      spoiler: 0,
      canon: "both",
    },
    influence: {
      text: {
        es: "Su fortuna les da peso en el Landsraad y acceso a cualquier voluntad que pueda comprarse, desde funcionarios hasta traidores en las Casas rivales. Pero su mayor baza es secreta: el respaldo del Emperador, que pone a los Sardaukar a su disposición para aplastar a los Atreides. Durante un tiempo, esa alianza los convierte en la Casa más temible del Imperio.",
        en: "Their fortune gives them weight in the Landsraad and access to any will that can be bought, from officials to traitors inside rival Houses. Yet their greatest asset is secret: the backing of the Emperor, who places the Sardaukar at their disposal to crush the Atreides. For a time, that alliance makes them the most feared House in the Imperium.",
      },
      spoiler: 1,
      canon: "both",
    },
    keyFigures: ["baron", "feyd", "rabban"],
    otherFigures: ["Piter de Vries", "Iakin Nefud"],
    relations: [
      {
        target: "corrino",
        kind: "alliance",
        label: { es: "Pacto secreto", en: "Secret pact" },
        spoiler: 1,
      },
      {
        target: "fremen",
        kind: "subjugation",
        label: { es: "Opresión de Arrakis", en: "Oppression of Arrakis" },
        spoiler: 0,
      },
      {
        target: "bene-gesserit",
        kind: "manipulation",
        label: { es: "Linaje vigilado", en: "Watched bloodline" },
        spoiler: 1,
      },
    ],
  },
  {
    id: "corrino",
    name: { es: "Casa Corrino", en: "House Corrino" },
    kind: { es: "Casa imperial", en: "Imperial House" },
    homeworld: "kaitain",
    heraldry: {
      label: { es: "Emblema", en: "Emblem" },
      value: { es: "León dorado", en: "Golden lion" },
      canon: "novel",
    },
    palette: { bg: "#14110b", accent: "#b39660", ink: "#efe6d2", secondary: "#5a4a2e" },
    tagline: {
      es: "Un trono dorado sostenido por legiones que nadie ve.",
      en: "A golden throne upheld by legions no one sees.",
    },
    history: {
      text: {
        es: "La Casa Corrino toma su nombre de la batalla de Corrin y ocupa el trono imperial desde hace generaciones. Sus emperadores trasladaron la corte de Salusa Secundus a Kaitain, y el viejo mundo se convirtió en planeta prisión. Allí, lejos de la mirada del Landsraad, se forjan los Sardaukar, la fuerza militar que convierte al Emperador Padishah en algo más que un árbitro entre las Grandes Casas.",
        en: "House Corrino takes its name from the Battle of Corrin and has held the imperial throne for generations. Its emperors moved the court from Salusa Secundus to Kaitain, and the old world became a prison planet. There, far from the Landsraad's gaze, the Sardaukar are forged: the military force that makes the Padishah Emperor more than an arbiter between the Great Houses.",
      },
      spoiler: 0,
      canon: "novel",
    },
    goals: {
      text: {
        es: "El objetivo de los Corrino es perpetuar su dinastía y mantener el equilibrio que la sostiene: el Landsraad, la CHOAM y la Cofradía deben seguir divididos y pendientes del trono. Cuando una Casa como la de los Atreides gana demasiado prestigio, la respuesta imperial no es el enfrentamiento abierto, sino la conspiración, que permite eliminar a un rival sin dejar huellas.",
        en: "The Corrinos aim to perpetuate their dynasty and preserve the balance that sustains it: the Landsraad, CHOAM and the Guild must remain divided and attentive to the throne. When a House such as the Atreides gains too much prestige, the imperial response is not open confrontation but conspiracy, which removes a rival without leaving fingerprints.",
      },
      spoiler: 1,
      canon: "both",
    },
    philosophy: {
      text: {
        es: "El poder imperial descansa en la ceremonia y en la amenaza. La pompa de Kaitain, las normas de la Gran Convención y la mera existencia de los Sardaukar recuerdan a todos quién manda. Los Corrino gobiernan dividiendo, premian la obediencia y castigan con discreción, convencidos de que la apariencia de inevitabilidad es su mejor defensa frente a cualquier ambición ajena.",
        en: "Imperial power rests on ceremony and threat. The pomp of Kaitain, the rules of the Great Convention and the mere existence of the Sardaukar remind everyone who truly rules. The Corrinos govern by dividing their rivals, rewarding obedience and punishing discreetly, convinced that the appearance of inevitability is their best defence against anyone else's ambition.",
      },
      spoiler: 0,
      canon: "both",
    },
    influence: {
      text: {
        es: "El Emperador domina el Universo Conocido, pero no lo controla en solitario. Necesita a la Cofradía para mover sus ejércitos, a la CHOAM para sus finanzas y al Landsraad para conservar la legitimidad, mientras la Bene Gesserit coloca Decidoras de Verdad en su corte y educa a sus hijas. Su verdadera ventaja militar son los Sardaukar, y el lugar donde se adiestran es uno de sus secretos mejor guardados.",
        en: "The Emperor dominates the Known Universe but does not control it alone. He needs the Guild to move his armies, CHOAM for his finances and the Landsraad to preserve his legitimacy, while the Bene Gesserit places Truthsayers at his court and educates his daughters. His true military advantage is the Sardaukar, and the place where they are trained is one of his best-kept secrets.",
      },
      spoiler: 0,
      canon: "novel",
    },
    keyFigures: ["shaddam", "irulan"],
    otherFigures: ["Hasimir Fenring"],
    relations: [
      {
        target: "bene-gesserit",
        kind: "manipulation",
        label: { es: "Influencia en la corte", en: "Influence at court" },
        spoiler: 0,
      },
      {
        target: "guild",
        kind: "dependence",
        label: { es: "Equilibrio de poder", en: "Balance of power" },
        spoiler: 0,
      },
      {
        target: "fremen",
        kind: "rivalry",
        label: { es: "Guerra por Arrakis", en: "War for Arrakis" },
        spoiler: 2,
      },
    ],
  },
  {
    id: "fremen",
    name: { es: "Fremen", en: "Fremen" },
    kind: { es: "Pueblo del desierto profundo", en: "People of the deep desert" },
    homeworld: "arrakis",
    heraldry: {
      label: { es: "Emblema", en: "Emblem" },
      value: {
        es: "Sin emblema establecido; se los reconoce por el destiltraje y los ojos azules de la especia",
        en: "No established emblem; they are recognised by their stillsuits and spice-blue eyes",
      },
      canon: "both",
    },
    palette: { bg: "#17120c", accent: "#c2a477", ink: "#ede1c8", secondary: "#638eb5" },
    tagline: {
      es: "Agua medida, memoria larga y un desierto convertido en fortaleza.",
      en: "Measured water, long memory and a desert turned into a fortress.",
    },
    history: {
      text: {
        es: "Los fremen descienden de los peregrinos zensunni que, tras generaciones de éxodo, se asentaron en Arrakis. Allí aprendieron a vivir donde nadie más podía: en sietch ocultos en la roca, bajo una estricta disciplina del agua y con recursos como el destiltraje. El Imperio los considera poco más que nómadas dispersos y subestima de forma sistemática su número, su organización y su capacidad de combate.",
        en: "The Fremen descend from Zensunni wanderers who, after generations of exodus, settled on Arrakis. There they learned to live where no one else could: in sietches hidden in the rock, under a strict discipline of water and with tools such as the stillsuit. The Imperium regards them as little more than scattered nomads and systematically underestimates their numbers, their organisation and their fighting ability.",
      },
      spoiler: 0,
      canon: "novel",
    },
    goals: {
      text: {
        es: "Los fremen quieren un Arrakis libre de señores extranjeros, pero su ambición va más lejos. En secreto, los sietch acumulan agua con un propósito que abarca generaciones: transformar el planeta y devolverle la lluvia, el agua abierta y la vegetación. Ese sueño, alimentado por el planetólogo Liet-Kynes y antes por su padre, da sentido a cada gota que ahorran.",
        en: "The Fremen want an Arrakis free of offworld lords, but their ambition reaches further. In secret, the sietches hoard water for a purpose that spans generations: to transform the planet and give it back rain, open water and vegetation. That dream, nurtured by the planetologist Liet-Kynes and by his father before him, gives meaning to every drop they save.",
      },
      spoiler: 1,
      canon: "novel",
    },
    philosophy: {
      text: {
        es: "En Arrakis, el agua es vida, riqueza y ley. Los fremen recuperan el agua de sus muertos para la tribu, juzgan a los forasteros por su utilidad en el desierto y veneran a los gusanos de arena como Shai-Hulud. Su sociedad combina un igualitarismo duro con tradiciones de mando muy precisas, y conserva profecías mesiánicas que hablan de un Lisan al-Gaib llegado de otro mundo.",
        en: "On Arrakis, water is life, wealth and law. The Fremen reclaim the water of their dead for the tribe, judge outsiders by their usefulness in the desert and revere the sandworms as Shai-Hulud. Their society combines a hard egalitarianism with very precise traditions of command, and preserves messianic prophecies that speak of a Lisan al-Gaib come from another world.",
      },
      spoiler: 0,
      canon: "both",
    },
    influence: {
      text: {
        es: "Durante generaciones, los fremen han sido invisibles para el poder imperial, y esa invisibilidad es su mayor fuerza. Dominan el desierto profundo, conocen los ritmos de los gusanos de arena y hostigan a los Harkonnen sin que estos lleguen a calcular cuántos son. Quien consiga su alianza tendrá en sus manos el planeta del que depende todo el Imperio.",
        en: "For generations the Fremen have been invisible to imperial power, and that invisibility is their greatest strength. They command the deep desert, know the rhythms of the sandworms and harry the Harkonnens without the latter ever working out how many they are. Whoever wins their alliance will hold the planet on which the entire Imperium depends.",
      },
      spoiler: 1,
      canon: "both",
    },
    keyFigures: ["chani", "stilgar"],
    otherFigures: ["Liet-Kynes", "Jamis", "Shadout Mapes", "Harah", "Shishakli"],
    relations: [
      {
        target: "bene-gesserit",
        kind: "manipulation",
        label: { es: "Profecías sembradas", en: "Seeded prophecies" },
        spoiler: 1,
      },
      {
        target: "guild",
        kind: "dependence",
        label: { es: "Poder sobre la especia", en: "Power over the spice" },
        spoiler: 2,
      },
    ],
  },
  {
    id: "bene-gesserit",
    name: { es: "Bene Gesserit", en: "Bene Gesserit" },
    kind: { es: "Escuela y hermandad femenina", en: "Sisterhood and school" },
    homeworld: null,
    heraldry: {
      label: { es: "Emblema", en: "Emblem" },
      value: {
        es: "No establecido; las películas las visten con hábitos oscuros y velos",
        en: "None established; the films dress them in dark robes and veils",
      },
      canon: "film",
    },
    palette: { bg: "#0a0a0b", accent: "#a8a9ab", ink: "#eeedea", secondary: "#3a3a3f" },
    tagline: {
      es: "Siglos de paciencia, linajes cruzados en silencio y voces que obligan.",
      en: "Centuries of patience, bloodlines crossed in silence, voices that compel.",
    },
    history: {
      text: {
        es: "La Bene Gesserit nació tras la Yihad Butleriana, cuando la humanidad, privada de las máquinas pensantes, tuvo que llevar al límite sus propias capacidades. Esta antigua escuela de adiestramiento físico y mental forma sobre todo a mujeres, y su escuela madre se encuentra en Wallach IX. A lo largo de generaciones ha tejido una red de influencia que alcanza a todas las Grandes Casas.",
        en: "The Bene Gesserit arose after the Butlerian Jihad, when humanity, deprived of thinking machines, had to push its own capacities to the limit. This ancient school of physical and mental training teaches mainly women, and its Mother School stands on Wallach IX. Over generations it has woven a web of influence that reaches every Great House.",
      },
      spoiler: 0,
      canon: "novel",
    },
    goals: {
      text: {
        es: "El gran proyecto de la orden es un programa genético secreto que se prolonga durante generaciones: cruzar linajes cuidadosamente elegidos hasta obtener al Kwisatz Haderach, un varón capaz de asomarse a regiones de la conciencia que a ellas les están vedadas. Por eso Jessica tenía orden de dar al duque solo hijas, y por eso su desobediencia altera unos cálculos de siglos.",
        en: "The order's great project is a secret breeding program stretching across generations: crossing carefully chosen bloodlines until it produces the Kwisatz Haderach, a man able to look into regions of consciousness closed to the sisters. That is why Jessica was ordered to bear the Duke only daughters, and why her disobedience upsets calculations centuries in the making.",
      },
      spoiler: 0,
      canon: "both",
    },
    philosophy: {
      text: {
        es: "Para la Bene Gesserit, ser humano significa dominar los propios impulsos. Su adiestramiento enseña a controlar cada músculo y cada emoción, a leer la mentira en un gesto y a doblegar voluntades con la Voz. La letanía contra el miedo resume esa disciplina, y la prueba del gom jabbar sirve para separar a los humanos de quienes solo reaccionan como animales.",
        en: "For the Bene Gesserit, being human means mastering one's own impulses. Their training teaches control of every muscle and every emotion, how to read a lie in a gesture and how to bend wills with the Voice. The litany against fear sums up that discipline, and the gom jabbar test serves to separate humans from those who merely react like animals.",
      },
      spoiler: 0,
      canon: "both",
    },
    influence: {
      text: {
        es: "La hermandad no gobierna planetas, pero está en todas partes: sus Reverendas Madres sirven como Decidoras de Verdad en la corte imperial, sus adeptas se convierten en esposas y concubinas de los nobles y su Missionaria Protectiva siembra mitos y profecías en mundos remotos para proteger a sus miembros. Es un poder hecho de paciencia, información y linajes.",
        en: "The sisterhood rules no planets, yet it is present everywhere: its Reverend Mothers serve as Truthsayers at the imperial court, its adepts become wives and concubines of the nobility, and its Missionaria Protectiva seeds myths and prophecies on distant worlds to protect its members. It is a power made of patience, information and carefully tended bloodlines.",
      },
      spoiler: 0,
      canon: "both",
    },
    keyFigures: ["mohiam", "jessica", "irulan"],
    otherFigures: ["Margot Fenring"],
    relations: [],
  },
  {
    id: "guild",
    name: { es: "Cofradía Espacial", en: "Spacing Guild" },
    kind: { es: "Monopolio del viaje espacial", en: "Monopoly on space travel" },
    homeworld: null,
    heraldry: {
      label: { es: "Emblema", en: "Emblem" },
      value: {
        es: "No establecido; las películas muestran a sus navegantes envueltos en gas de especia",
        en: "None established; the films show its Navigators shrouded in spice gas",
      },
      canon: "film",
    },
    palette: { bg: "#100d0b", accent: "#ce7138", ink: "#f2ece0", secondary: "#5e5866" },
    tagline: {
      es: "Ven rutas allí donde los demás solo ven el vacío.",
      en: "They see routes where everyone else sees only the void.",
    },
    history: {
      text: {
        es: "La Cofradía Espacial surgió tras la Yihad Butleriana, cuando la prohibición de las máquinas pensantes obligó a confiar en la mente humana para guiar las naves. Su monopolio del transporte espacial y de la banca interestelar es tan determinante que el calendario imperial se cuenta desde su fundación: las fechas se expresan en años AG, es decir, después de la Cofradía.",
        en: "The Spacing Guild arose after the Butlerian Jihad, when the ban on thinking machines forced humanity to rely on the trained human mind to guide its ships. Its monopoly on space transport and interstellar banking is so decisive that the imperial calendar is counted from its founding: dates are given in years AG, meaning After Guild.",
      },
      spoiler: 0,
      canon: "novel",
    },
    goals: {
      text: {
        es: "La Cofradía busca ante todo estabilidad: un Imperio en paz relativa, rutas abiertas y un suministro de especia que nunca se interrumpa. Sus navegantes dependen de la melange para ver el camino seguro a través del espacio, de modo que cualquier amenaza sobre Arrakis es una amenaza contra su propia existencia. Prefiere influir en silencio y cobrar sus servicios antes que gobernar.",
        en: "Above all the Guild seeks stability: an Imperium at relative peace, open routes and a supply of spice that is never interrupted. Its Navigators depend on melange to see a safe path through space, so any threat to Arrakis is a threat to the Guild's very existence. It prefers to influence quietly and charge for its services rather than govern.",
      },
      spoiler: 0,
      canon: "novel",
    },
    philosophy: {
      text: {
        es: "La Cofradía actúa con la cautela de quien ve el futuro solo de forma limitada. La presciencia de sus navegantes les permite elegir la ruta más segura, y esa misma lógica guía su política: evitar riesgos, eludir los cambios bruscos y no intervenir abiertamente. Su neutralidad es interesada, porque sus tarifas y su monopolio prosperan con el orden establecido.",
        en: "The Guild acts with the caution of those who see the future only in a limited way. Its Navigators' prescience lets them choose the safest route, and the same logic guides its politics: avoid risk, shun abrupt change and never intervene openly. Its neutrality is self-interested, because its fees and its monopoly thrive on the established order.",
      },
      spoiler: 0,
      canon: "novel",
    },
    influence: {
      text: {
        es: "Ningún ejército cruza el espacio sin naves de la Cofradía, y ninguna Casa puede permitirse enemistarse con ella. Junto al Emperador y al Landsraad, es uno de los tres pilares que sostienen la Gran Convención, y sus tarifas pueden encarecer una guerra o hacerla imposible. Su poder es tan absoluto como discreto: rara vez se deja ver, pero nunca deja de estar presente.",
        en: "No army crosses space without Guild ships, and no House can afford to make an enemy of it. Alongside the Emperor and the Landsraad, it is one of the three pillars that uphold the Great Convention, and its fees can make a war costly or impossible. Its power is as absolute as it is discreet: rarely seen, yet never absent.",
      },
      spoiler: 0,
      canon: "novel",
    },
    keyFigures: [],
    otherFigures: [],
    relations: [],
  },
];
