import type { Character } from "./types";

export const characters: Character[] = [
  {
    id: "paul",
    name: "Paul Atreides",
    epithet: { es: "Heredero de la Casa Atreides", en: "Heir of House Atreides" },
    actor: "Timothée Chalamet",
    faction: "atreides",
    homeworld: "caladan",
    films: ["dune-2021", "dune-part-two"],
    mood: "desert",
    palette: { bg: "#1a120b", accent: "#ce7138", ink: "#ecdfc6" },
    summary: {
      es: "Único hijo del duque Leto y de lady Jessica, Paul ha crecido entre maestros de armas, un mentat y una madre adiestrada por la Bene Gesserit. Cuando su familia recibe Arrakis, el planeta desierto se convierte en la prueba de todo lo aprendido.",
      en: "The only son of Duke Leto and Lady Jessica, Paul has grown up among weapons masters, a Mentat and a mother trained by the Bene Gesserit. When his family is granted Arrakis, the desert planet becomes the test of everything he has learned.",
    },
    history: [
      {
        text: {
          es: "En el castillo de Caladan, Paul se forma para ser duque. Duncan Idaho y Gurney Halleck le enseñan a combatir, Thufir Hawat le adiestra en el pensamiento de los mentats y Jessica le transmite las disciplinas Bene Gesserit, una formación que la orden rara vez concede a un varón. Antes del traslado a Arrakis, la Reverenda Madre Mohiam le somete al gom jabbar: una mano en la caja del dolor y una aguja envenenada junto al cuello.",
          en: "At Castle Caladan, Paul is raised to be a duke. Duncan Idaho and Gurney Halleck teach him to fight, Thufir Hawat trains him in Mentat thinking and Jessica passes on the Bene Gesserit disciplines, a training the order rarely grants a man. Before the move to Arrakis, Reverend Mother Mohiam puts him through the gom jabbar: one hand inside the box of pain, a poisoned needle at his neck.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "La traición del doctor Yueh abre Arrakeen al ataque de los Harkonnen y de los Sardaukar del Emperador. El duque muere y Paul huye al desierto con su madre, mientras la especia despierta en él una presciencia que le muestra futuros posibles. Acogido por la tropa de Stilgar, se gana su lugar matando a Jamis en un duelo ritual y recibe dos nombres fremen: Usul y Muad'Dib.",
          en: "Dr. Yueh's betrayal opens Arrakeen to the Harkonnens and the Emperor's Sardaukar. The Duke dies and Paul flees into the desert with his mother, while the spice awakens in him a prescience that shows him possible futures. Taken in by Stilgar's troop, he earns his place by killing Jamis in a ritual duel and receives two Fremen names: Usul and Muad'Dib.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "Entre los fremen aprende a cabalgar gusanos, combate junto a Chani y bebe el agua de vida, un veneno que ha matado a cuantos hombres lo probaron. La visión le abre el pasado y el futuro. Al frente de un ejército fremen toma Arrakeen, mata a Feyd-Rautha en duelo, obliga a Shaddam IV a someterse y reclama la mano de Irulan para asegurarse el trono. La guerra santa que temía se pone en marcha.",
          en: "Among the Fremen he learns to ride the worms, fights beside Chani and drinks the Water of Life, a poison that has killed every man who tried it. The vision opens past and future to him. At the head of a Fremen army he takes Arrakeen, kills Feyd-Rautha in a duel, forces Shaddam IV to submit and claims Irulan's hand to secure the throne. The holy war he feared is set in motion.",
        },
        spoiler: 2,
        canon: "both",
      },
      {
        text: {
          es: "En El mesías de Dune, Paul gobierna como emperador mientras la yihad librada en su nombre se extiende por el universo. Atrapado por su propia presciencia, sobrevive a una conspiración que reúne a la Bene Gesserit, la Cofradía y los Bene Tleilax, pero pierde a Chani en el parto de sus gemelos. Ciego, se adentra solo en el desierto, como dicta la costumbre fremen.",
          en: "In Dune Messiah, Paul rules as Emperor while the jihad waged in his name spreads across the universe. Trapped by his own prescience, he survives a conspiracy that unites the Bene Gesserit, the Guild and the Bene Tleilax, but loses Chani when she gives birth to their twins. Blind, he walks alone into the desert, as Fremen custom demands.",
        },
        spoiler: 3,
        canon: "novel",
      },
    ],
    motivations: {
      text: {
        es: "Al principio, Paul solo quiere estar a la altura de su padre y proteger a su madre. Tras la caída de su Casa le mueven la supervivencia y la venganza, pero también un miedo más hondo: sus visiones le muestran una guerra santa librada en su nombre, y casi cada decisión suya es un intento de esquivarla.",
        en: "At first Paul only wants to live up to his father and protect his mother. After the fall of his House he is driven by survival and revenge, but also by a deeper fear: his visions show him a holy war fought in his name, and almost every choice he makes is an attempt to avoid it.",
      },
      spoiler: 1,
      canon: "both",
    },
    relations: [
      { id: "jessica", label: { es: "Madre", en: "Mother" }, spoiler: 0 },
      { id: "leto", label: { es: "Padre", en: "Father" }, spoiler: 0 },
      { id: "chani", label: { es: "Compañera", en: "Beloved" }, spoiler: 1 },
      { id: "feyd", label: { es: "Primo y rival", en: "Cousin and rival" }, spoiler: 2 },
      { id: "baron", label: { es: "Abuelo", en: "Grandfather" }, spoiler: 2 },
    ],
    significance: {
      text: {
        es: "Paul es el fruto, imprevisto y prematuro, del programa genético de la Bene Gesserit, y el eje sobre el que gira toda la saga. Herbert lo concibió como una advertencia sobre el poder carismático: un héroe cuyo talento y buenas intenciones no bastan para detener lo que su propia leyenda pone en marcha.",
        en: "Paul is the unexpected, premature fruit of the Bene Gesserit breeding program and the axis on which the whole saga turns. Herbert conceived him as a warning about charismatic power: a hero whose gifts and good intentions are not enough to stop what his own legend sets in motion.",
      },
      spoiler: 1,
      canon: "both",
    },
    filmVsBook: {
      text: {
        es: "En la novela Paul tiene quince años al comienzo; las películas lo presentan como un joven a las puertas de la edad adulta. Dune: Parte Dos comprime en meses los cerca de dos años que el libro pasa en el desierto, omite al hijo que Paul tiene con Chani y lo muestra mucho más reacio a viajar al sur y a asumir la profecía.",
        en: "In the novel Paul is fifteen when the story begins; the films present him as a young man on the verge of adulthood. Dune: Part Two compresses into months the roughly two years the book spends in the desert, leaves out the son Paul has with Chani and makes him far more reluctant to go south and embrace the prophecy.",
      },
      spoiler: 2,
      canon: "both",
    },
  },
  {
    id: "chani",
    name: "Chani",
    epithet: { es: "Guerrera fremen del sietch Tabr", en: "Fremen warrior of Sietch Tabr" },
    actor: "Zendaya",
    faction: "fremen",
    homeworld: "arrakis",
    films: ["dune-2021", "dune-part-two"],
    mood: "fremen",
    palette: { bg: "#15110c", accent: "#638eb5", ink: "#ebe0ca" },
    summary: {
      es: "Joven guerrera fremen de la tropa de Stilgar, Chani se ha criado bajo la disciplina del desierto profundo y lucha contra quienes saquean su mundo. Paul ve su rostro en sueños mucho antes de pisar Arrakis.",
      en: "A young Fremen warrior of Stilgar's troop, Chani was raised in the discipline of the deep desert and fights those who plunder her world. Paul sees her face in his dreams long before he ever sets foot on Arrakis.",
    },
    history: [
      {
        text: {
          es: "Dune (2021) se abre con su voz: Chani describe Arrakis desde la mirada de su pueblo, una tierra rica en especia y ocupada por extranjeros que se suceden sin que nada cambie para los fremen. La película la muestra como una combatiente curtida, que conoce las leyes del desierto y el precio de cada emboscada mucho antes de que lleguen los Atreides.",
          en: "Dune (2021) opens with her voice: Chani describes Arrakis through her people's eyes, a land rich in spice and occupied by outsiders who come and go without anything changing for the Fremen. The film shows her as a seasoned fighter who knows the laws of the desert and the price of every ambush long before the Atreides arrive.",
        },
        spoiler: 0,
        canon: "film",
      },
      {
        text: {
          es: "Cuando Paul y Jessica llegan hasta la tropa de Stilgar tras la caída de Arrakeen, Chani está entre los fremen que los encuentran. Después del duelo con Jamis se convierte en guía del recién llegado: le enseña a moverse por el sietch, a respetar las leyes del agua y a entender a un pueblo que no regala su confianza.",
          en: "When Paul and Jessica reach Stilgar's troop after the fall of Arrakeen, Chani is among the Fremen who find them. After the duel with Jamis she becomes the newcomer's guide: she teaches him how to move through the sietch, how to respect the laws of water and how to understand a people who do not give their trust away.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "Chani enseña a Paul a sobrevivir en el desierto, se convierte en su compañera y en una combatiente decisiva en la guerra contra los Harkonnen. Cuando la victoria exige que Paul se case con Irulan por razones de Estado, el amor que los une queda subordinado a la política del trono. Cómo responde ella a ese giro es justo donde novela y película se separan.",
          en: "Chani teaches Paul to survive in the desert and becomes both his companion and a decisive fighter in the war against the Harkonnens. When victory requires Paul to marry Irulan for reasons of state, the love between them is subordinated to the politics of the throne. How she responds to that turn is precisely where novel and film part ways.",
        },
        spoiler: 2,
        canon: "both",
      },
      {
        text: {
          es: "En El mesías de Dune sigue siendo la mujer a la que Paul ama, aunque Irulan ostente el título de esposa. Durante años no logra concebir, porque Irulan le administra anticonceptivos en secreto. Cuando por fin queda embarazada, muere al dar a luz a los gemelos Leto y Ghanima, y su muerte deja a Paul sin su último ancla.",
          en: "In Dune Messiah she remains the woman Paul loves, even though Irulan holds the title of wife. For years she cannot conceive, because Irulan secretly feeds her contraceptives. When she finally becomes pregnant, she dies giving birth to the twins Leto and Ghanima, and her death leaves Paul without his last anchor.",
        },
        spoiler: 3,
        canon: "novel",
      },
    ],
    motivations: {
      text: {
        es: "La primera lealtad de Chani es para su pueblo y su tierra. Quiere un Arrakis libre de amos llegados de fuera y protege con ferocidad las costumbres que permiten sobrevivir a los fremen. Combate con la serenidad de quien siempre ha sabido que el desierto no perdona los errores.",
        en: "Chani's first loyalty is to her people and her land. She wants an Arrakis free of masters from elsewhere and fiercely protects the customs that allow the Fremen to survive. She fights with the calm of someone who has always known that the desert forgives no mistakes.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "paul", label: { es: "Compañero", en: "Beloved" }, spoiler: 1 },
      { id: "stilgar", label: { es: "Su Naib", en: "Her Naib" }, spoiler: 0 },
      { id: "irulan", label: { es: "Rival", en: "Rival" }, spoiler: 2 },
    ],
    significance: {
      text: {
        es: "A través de Chani, la adopción de Paul por los fremen deja de ser una alianza táctica y se vuelve un vínculo personal. Ella encarna el Arrakis que existe al margen de los planes imperiales: un mundo con memoria, leyes y deseos propios, que mira a los recién llegados con una desconfianza bien ganada.",
        en: "Through Chani, Paul's adoption by the Fremen stops being a tactical alliance and becomes a personal bond. She embodies the Arrakis that exists beyond imperial schemes: a world with its own memory, laws and desires, which looks at newcomers with well-earned suspicion.",
      },
      spoiler: 1,
      canon: "both",
    },
    filmVsBook: {
      text: {
        es: "En la novela, Chani es hija del planetólogo Liet-Kynes, da a Paul un hijo, Leto, que muere en un ataque Sardaukar, y decide seguir a su lado aunque él se case con Irulan. Dune: Parte Dos no desarrolla ese parentesco, omite al niño y la convierte en una voz escéptica ante la profecía que acaba alejándose de Paul.",
        en: "In the novel Chani is the daughter of the planetologist Liet-Kynes, gives Paul a son, Leto, who dies in a Sardaukar raid, and chooses to stay at his side even when he marries Irulan. Dune: Part Two does not develop that parentage, omits the child and makes her a sceptical voice against the prophecy who ends up walking away from Paul.",
      },
      spoiler: 2,
      canon: "both",
    },
  },
  {
    id: "jessica",
    name: "Lady Jessica",
    epithet: { es: "Concubina del duque y Bene Gesserit", en: "The Duke's Bene Gesserit concubine" },
    actor: "Rebecca Ferguson",
    faction: "atreides",
    homeworld: "caladan",
    films: ["dune-2021", "dune-part-two"],
    mood: "sisterhood",
    palette: { bg: "#0c0b0d", accent: "#a9a6a1", ink: "#efece6" },
    summary: {
      es: "Concubina del duque Leto y madre de Paul, lady Jessica sirve a dos lealtades a la vez: al hombre al que ama y a la Bene Gesserit, la hermandad que la formó y que nunca deja de vigilarla.",
      en: "Duke Leto's concubine and Paul's mother, Lady Jessica serves two loyalties at once: the man she loves and the Bene Gesserit, the sisterhood that trained her and never stops watching her.",
    },
    history: [
      {
        text: {
          es: "Formada por la Bene Gesserit, Jessica fue entregada al duque Leto como concubina. La hermandad le había ordenado darle solo hijas, pero ella, por amor al duque, le dio un varón. Ha educado a Paul en las disciplinas de la orden: el control del cuerpo, la observación minuciosa y la Voz, el arte de doblegar la voluntad ajena con el simple tono.",
          en: "Trained by the Bene Gesserit, Jessica was given to Duke Leto as his concubine. The sisterhood had ordered her to bear him only daughters, but out of love for the Duke she gave him a son. She has raised Paul in the disciplines of the order: control of the body, minute observation and the Voice, the art of bending another's will through tone alone.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "En Arrakis, Jessica intuye la trampa sin poder evitarla. Tras la traición de Yueh y el ataque Harkonnen, huye al desierto con Paul, embarazada de una hija del duque. Su dominio de la Voz y del combate Bene Gesserit los mantiene con vida, y su destreza en la lucha convence a la tropa de Stilgar de acogerlos en lugar de tomar su agua.",
          en: "On Arrakis, Jessica senses the trap without being able to prevent it. After Yueh's betrayal and the Harkonnen attack, she flees into the desert with Paul, pregnant with the Duke's daughter. Her mastery of the Voice and of Bene Gesserit combat keeps them alive, and her fighting skill persuades Stilgar's troop to take them in rather than take their water.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "En el sietch, Jessica bebe el agua de vida y transforma el veneno sin perder a la niña que lleva dentro: se convierte en Reverenda Madre de los fremen, y su hija, Alia, despierta antes de nacer. Además, ha de asumir la verdad más incómoda de su linaje: es hija del barón Vladimir Harkonnen, enemigo jurado de la Casa a la que ha entregado su vida.",
          en: "In the sietch, Jessica drinks the Water of Life and transmutes the poison without losing the child she carries: she becomes the Fremen's Reverend Mother, and her daughter, Alia, awakens before birth. She must also face the most uncomfortable truth about her lineage: she is the daughter of Baron Vladimir Harkonnen, sworn enemy of the House to which she has given her life.",
        },
        spoiler: 2,
        canon: "both",
      },
    ],
    motivations: {
      text: {
        es: "Jessica vive entre dos fidelidades: la hermandad que la creó y la familia que eligió. Protege a Paul con una ferocidad que contradice su adiestramiento y calcula cada gesto en una corte donde su posición, sin rango de esposa, nunca está del todo asegurada.",
        en: "Jessica lives between two allegiances: the sisterhood that made her and the family she chose. She protects Paul with a ferocity that contradicts her training, and weighs every gesture at a court where her position, without the rank of wife, is never entirely secure.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "paul", label: { es: "Hijo", en: "Son" }, spoiler: 0 },
      { id: "leto", label: { es: "Duque y compañero", en: "Duke and partner" }, spoiler: 0 },
      { id: "mohiam", label: { es: "Maestra", en: "Teacher" }, spoiler: 0 },
      { id: "baron", label: { es: "Padre", en: "Father" }, spoiler: 2 },
    ],
    significance: {
      text: {
        es: "La desobediencia de Jessica descompone el plan de la Bene Gesserit: la orden esperaba una hija Atreides que, unida a un heredero Harkonnen, abriera el camino al Kwisatz Haderach. Al dar a luz a Paul, Jessica adelanta una generación ese destino y lo arranca del control de la hermandad.",
        en: "Jessica's disobedience upsets the Bene Gesserit plan: the order expected an Atreides daughter who, joined to a Harkonnen heir, would open the way to the Kwisatz Haderach. By giving birth to Paul, Jessica brings that destiny a generation forward and wrests it from the sisterhood's control.",
      },
      spoiler: 1,
      canon: "novel",
    },
    filmVsBook: {
      text: {
        es: "En la novela, Paul revela a su madre que es hija del barón poco después de la huida, en pleno desierto; Dune: Parte Dos aplaza esa revelación. La película acentúa además su papel como impulsora de la profecía entre los fremen del sur y la hace hablar con la hija que aún no ha nacido, mientras que en el libro Alia nace antes del desenlace.",
        en: "In the novel Paul tells his mother that she is the Baron's daughter soon after their escape, out in the desert; Dune: Part Two holds that revelation back. The film also stresses her role in spreading the prophecy among the southern Fremen and has her speak to her unborn daughter, whereas in the book Alia is born before the climax.",
      },
      spoiler: 2,
      canon: "both",
    },
  },
  {
    id: "leto",
    name: "Leto Atreides",
    epithet: { es: "Duque de la Casa Atreides", en: "Duke of House Atreides" },
    actor: "Oscar Isaac",
    faction: "atreides",
    homeworld: "caladan",
    films: ["dune-2021"],
    mood: "ocean",
    palette: { bg: "#0e1514", accent: "#7d9a8f", ink: "#e4eae6" },
    summary: {
      es: "Duque de la Casa Atreides y señor de Caladan, Leto se ha ganado el respeto del Landsraad por su sentido del honor y la lealtad de sus hombres. Un decreto imperial le entrega el feudo de Arrakis, el más codiciado del Imperio.",
      en: "Duke of House Atreides and lord of Caladan, Leto has earned the Landsraad's respect through his sense of honour and the loyalty of his men. An imperial decree grants him the fief of Arrakis, the most coveted in the Imperium.",
    },
    history: [
      {
        text: {
          es: "Leto heredó el ducado tras la muerte de su padre, el viejo duque, abatido por un toro en una corrida. En Caladan gobierna con un estilo cercano y exigente, y sus tropas, escasas pero magníficamente adiestradas, son admiradas en todo el Landsraad. Esa popularidad, sumada a su talento militar, despierta el recelo del Emperador.",
          en: "Leto inherited the dukedom after the death of his father, the Old Duke, killed by a bull in the ring. On Caladan he rules in a close yet demanding style, and his troops, few in number but superbly trained, are admired throughout the Landsraad. That popularity, together with his military talent, awakens the Emperor's suspicion.",
        },
        spoiler: 0,
        canon: "novel",
      },
      {
        text: {
          es: "Leto acepta Arrakis sabiendo que es una trampa y busca en los fremen lo que llama el poder del desierto. No le da tiempo: el doctor Yueh desactiva los escudos de la residencia, los Harkonnen atacan con apoyo Sardaukar y el duque cae prisionero. Yueh le ha implantado un diente de gas venenoso destinado al barón; Leto muere en el intento, que acaba con Piter de Vries pero no con su enemigo.",
          en: "Leto accepts Arrakis knowing it is a trap and seeks among the Fremen what he calls desert power. He runs out of time: Dr. Yueh brings down the residence's shields, the Harkonnens attack with Sardaukar support and the Duke is taken prisoner. Yueh has fitted him with a tooth of poison gas meant for the Baron; Leto dies in the attempt, which kills Piter de Vries but not his enemy.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "Su muerte sostiene todo lo que viene después. La venganza por el duque guía a Paul y a Gurney en la guerra contra los Harkonnen, y el barón acaba pagando la deuda de sangre. En la novela, Paul honra además su memoria llamando Leto a su primer hijo con Chani, un niño que no sobrevivirá a la guerra.",
          en: "His death underpins everything that follows. Vengeance for the Duke drives Paul and Gurney through the war against the Harkonnens, and the Baron ends up paying the blood debt. In the novel Paul also honours his memory by naming his first son with Chani Leto, a child who will not survive the war.",
        },
        spoiler: 2,
        canon: "novel",
      },
    ],
    motivations: {
      text: {
        es: "Leto cree que un gobernante se debe a su gente y que la lealtad se gana, no se compra. Acepta Arrakis porque rechazar el decreto imperial sería otra forma de caer, y confía en convertir la trampa en una oportunidad: una alianza con los fremen que dé a su Casa un poder que el Emperador no pueda ignorar.",
        en: "Leto believes a ruler owes himself to his people and that loyalty is earned, not bought. He accepts Arrakis because refusing an imperial decree would be another way of falling, and hopes to turn the trap into an opportunity: an alliance with the Fremen that would give his House a power the Emperor could not ignore.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "paul", label: { es: "Hijo", en: "Son" }, spoiler: 0 },
      { id: "jessica", label: { es: "Compañera", en: "Partner" }, spoiler: 0 },
      { id: "duncan", label: { es: "Vasallo leal", en: "Loyal vassal" }, spoiler: 0 },
      { id: "baron", label: { es: "Enemigo", en: "Enemy" }, spoiler: 0 },
      { id: "shaddam", label: { es: "Emperador traidor", en: "Treacherous Emperor" }, spoiler: 1 },
    ],
    significance: {
      text: {
        es: "Leto encarna un ideal de gobierno basado en el honor que el Imperio no está dispuesto a tolerar. Su caída pone en marcha la historia y es la herida de la que nace Muad'Dib: todo lo que Paul llega a ser se mide, de un modo u otro, contra el ejemplo de su padre.",
        en: "Leto embodies an ideal of honourable rule that the Imperium is not prepared to tolerate. His fall sets the story in motion and is the wound from which Muad'Dib is born: everything Paul becomes is measured, one way or another, against his father's example.",
      },
      spoiler: 1,
      canon: "both",
    },
    filmVsBook: {
      text: {
        es: "En la novela, Thufir Hawat sospecha que Jessica es la traidora, y Leto finge desconfiar de ella para engañar al verdadero espía, con la intención de explicárselo todo más tarde; muere sin poder hacerlo. La película de 2021 suprime esa subtrama y concentra su relación con Jessica y con Paul en unas pocas escenas de gran intimidad.",
        en: "In the novel Thufir Hawat suspects Jessica of being the traitor, and Leto pretends to distrust her in order to deceive the real spy, intending to explain everything to her later; he dies before he can. The 2021 film drops that subplot and condenses his bond with Jessica and Paul into a few deeply intimate scenes.",
      },
      spoiler: 1,
      canon: "both",
    },
  },
  {
    id: "duncan",
    name: "Duncan Idaho",
    epithet: { es: "Maestro espadachín de los Atreides", en: "Swordmaster of House Atreides" },
    actor: "Jason Momoa",
    faction: "atreides",
    homeworld: "caladan",
    films: ["dune-2021"],
    mood: "ocean",
    palette: { bg: "#10161a", accent: "#8aa0a6", ink: "#e6ecee" },
    summary: {
      es: "Maestro espadachín de la Casa Atreides, Duncan Idaho es el más impetuoso de los hombres del duque y uno de los maestros de Paul. Leto confía en él para las misiones que exigen coraje y una lealtad sin fisuras.",
      en: "Swordmaster of House Atreides, Duncan Idaho is the most impetuous of the Duke's men and one of Paul's teachers. Leto relies on him for the missions that demand courage and unwavering loyalty.",
    },
    history: [
      {
        text: {
          es: "Antes de que la Casa Atreides se instale en Arrakis, el duque envía a Duncan por delante para tomar contacto con los fremen. Vive entre ellos, aprende a respetar sus costumbres y regresa convencido de que su número y su fuerza superan con creces lo que el Imperio imagina. Sus informes dan al duque la primera medida real del desierto.",
          en: "Before House Atreides settles on Arrakis, the Duke sends Duncan ahead to make contact with the Fremen. He lives among them, learns to respect their customs and returns convinced that their numbers and strength far exceed anything the Imperium imagines. His reports give the Duke his first real measure of the desert.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "Durante el ataque Harkonnen, Duncan logra reunirse con Paul y Jessica y los conduce hasta una estación ecológica oculta en el desierto. Cuando los Sardaukar los alcanzan, se queda atrás y combate para cubrir su huida. Muere defendiendo al heredero, fiel hasta el final a la Casa a la que juró servir.",
          en: "During the Harkonnen attack, Duncan manages to reach Paul and Jessica and leads them to a hidden ecological station in the desert. When the Sardaukar catch up with them, he stays behind and fights to cover their escape. He dies defending the heir, faithful to the end to the House he swore to serve.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "La historia de Duncan no termina con su muerte. En El mesías de Dune, los Bene Tleilax lo devuelven a la vida como un ghola llamado Hayt, regalado a Paul y condicionado para matarlo. El viejo Duncan consigue imponerse a ese condicionamiento y recupera sus recuerdos, y a partir de entonces sus gholas reaparecen a lo largo del resto de la saga.",
          en: "Duncan's story does not end with his death. In Dune Messiah the Bene Tleilax bring him back as a ghola named Hayt, given to Paul as a gift and conditioned to kill him. The old Duncan manages to overcome that conditioning and recovers his memories, and from then on his gholas return throughout the rest of the saga.",
        },
        spoiler: 3,
        canon: "novel",
      },
    ],
    motivations: {
      text: {
        es: "Duncan sirve a los Atreides por convicción, no por obligación. Su lealtad es personal: hacia el duque, al que admira, y hacia Paul, al que ha visto crecer. Le atraen la acción y el riesgo, y respeta a los fremen porque reconoce en ellos a guerreros de su misma estirpe.",
        en: "Duncan serves the Atreides out of conviction, not obligation. His loyalty is personal: to the Duke, whom he admires, and to Paul, whom he has watched grow up. He is drawn to action and risk, and respects the Fremen because he recognises in them warriors of his own kind.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "paul", label: { es: "Discípulo", en: "Pupil" }, spoiler: 0 },
      { id: "leto", label: { es: "Su duque", en: "His Duke" }, spoiler: 0 },
      { id: "gurney", label: { es: "Compañero de armas", en: "Brother-in-arms" }, spoiler: 0 },
      { id: "stilgar", label: { es: "Aliado", en: "Ally" }, spoiler: 0 },
    ],
    significance: {
      text: {
        es: "Duncan es el rostro más humano de la lealtad Atreides. Su muerte marca el final de la infancia de Paul y demuestra que la caída de la Casa no admite rescates heroicos. Es, además, uno de los primeros hombres del duque que comprenden de verdad el valor de los fremen.",
        en: "Duncan is the most human face of Atreides loyalty. His death marks the end of Paul's childhood and proves that the fall of the House allows for no heroic rescues. He is also one of the first of the Duke's men to truly grasp the worth of the Fremen.",
      },
      spoiler: 1,
      canon: "both",
    },
    filmVsBook: null,
  },
  {
    id: "gurney",
    name: "Gurney Halleck",
    epithet: { es: "Guerrero y trovador de los Atreides", en: "Atreides warrior and troubadour" },
    actor: "Josh Brolin",
    faction: "atreides",
    homeworld: "caladan",
    films: ["dune-2021", "dune-part-two"],
    mood: "ocean",
    palette: { bg: "#141614", accent: "#8c9479", ink: "#e8e9e1" },
    summary: {
      es: "Guerrero, músico y maestro de armas de Paul, Gurney Halleck sirve a los Atreides con una lealtad feroz. Bajo su rudeza hay un hombre culto, y bajo su cicatriz, un odio a los Harkonnen que nunca se apaga.",
      en: "Warrior, musician and Paul's weapons master, Gurney Halleck serves the Atreides with fierce loyalty. Beneath his roughness lies a cultured man, and beneath his scar, a hatred of the Harkonnens that never fades.",
    },
    history: [
      {
        text: {
          es: "Gurney sobrevivió a los pozos de esclavos de los Harkonnen, y de aquellos años conserva la cicatriz que le cruza la mandíbula. Al servicio del duque Leto se convierte en uno de sus capitanes más capaces y en maestro de armas del joven Paul, al que entrena con dureza mientras alterna el cuchillo con el baliset y sus canciones.",
          en: "Gurney survived the Harkonnen slave pits, and from those years he keeps the scar that crosses his jaw. In Duke Leto's service he becomes one of his ablest captains and weapons master to the young Paul, whom he trains hard while alternating the knife with the baliset and its songs.",
        },
        spoiler: 0,
        canon: "novel",
      },
      {
        text: {
          es: "La noche del ataque, Gurney combate en Arrakeen mientras la defensa Atreides se desmorona. Logra escapar con un puñado de hombres y encuentra refugio entre los contrabandistas de especia, sin saber si Paul sigue con vida. Durante ese exilio solo le sostiene una idea: cobrarse algún día la deuda de sangre con los Harkonnen.",
          en: "On the night of the attack, Gurney fights in Arrakeen as the Atreides defence crumbles. He escapes with a handful of men and finds refuge among the spice smugglers, not knowing whether Paul is still alive. Throughout that exile a single thought sustains him: one day settling the blood debt with the Harkonnens.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "Gurney reaparece en el desierto junto a los contrabandistas y se reencuentra con Paul, que lo recibe de nuevo a su lado. Desde entonces es uno de sus capitanes en la guerra por Arrakis. En la novela, convencido de que Jessica traicionó al duque, está a punto de matarla; en Dune: Parte Dos, en cambio, consuma su venganza dando muerte a Rabban.",
          en: "Gurney resurfaces in the desert alongside the smugglers and is reunited with Paul, who welcomes him back to his side. From then on he is one of his captains in the war for Arrakis. In the novel, convinced that Jessica betrayed the Duke, he comes close to killing her; in Dune: Part Two he instead takes his revenge by killing Rabban.",
        },
        spoiler: 2,
        canon: "both",
      },
    ],
    motivations: {
      text: {
        es: "A Gurney le mueven la lealtad a los Atreides y un odio a los Harkonnen que no admite matices. Desconfía de la debilidad, del sentimentalismo y de cualquiera que no esté preparado para luchar, porque sabe lo caro que se paga un descuido en un universo como el suyo.",
        en: "Gurney is driven by loyalty to the Atreides and by a hatred of the Harkonnens that admits no nuance. He distrusts weakness, sentimentality and anyone unprepared to fight, because he knows how dearly a moment of carelessness is paid for in a universe like his.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "paul", label: { es: "Discípulo", en: "Pupil" }, spoiler: 0 },
      { id: "leto", label: { es: "Su duque", en: "His Duke" }, spoiler: 0 },
      { id: "duncan", label: { es: "Compañero de armas", en: "Brother-in-arms" }, spoiler: 0 },
      { id: "rabban", label: { es: "Némesis", en: "Nemesis" }, spoiler: 1 },
    ],
    significance: {
      text: {
        es: "Gurney representa la continuidad del viejo mundo Atreides: los valores de Caladan sobreviven en él cuando todo lo demás ha caído. Su mezcla de brutalidad y sensibilidad desmiente la idea del soldado como simple instrumento y da a la historia una voz terrenal entre profetas y conspiradores.",
        en: "Gurney represents the continuity of the old Atreides world: the values of Caladan survive in him when everything else has fallen. His blend of brutality and sensitivity refutes the idea of the soldier as a mere instrument and gives the story an earthy voice among prophets and conspirators.",
      },
      spoiler: 1,
      canon: "both",
    },
    filmVsBook: {
      text: {
        es: "En la novela, Gurney es también un trovador que toca el baliset y cita las escrituras en casi cada escena; las películas apenas conservan ese rasgo. El libro incluye su intento de matar a Jessica, a la que cree traidora, y hace morir a Rabban durante la ofensiva fremen; Dune: Parte Dos suprime lo primero y le concede a Gurney la muerte de Rabban.",
        en: "In the novel Gurney is also a troubadour who plays the baliset and quotes scripture in almost every scene; the films keep little of that trait. The book includes his attempt to kill Jessica, whom he believes a traitor, and has Rabban die during the Fremen offensive; Dune: Part Two removes the former and gives Gurney the killing of Rabban.",
      },
      spoiler: 2,
      canon: "both",
    },
  },
  {
    id: "stilgar",
    name: "Stilgar",
    epithet: { es: "Naib del sietch Tabr", en: "Naib of Sietch Tabr" },
    actor: "Javier Bardem",
    faction: "fremen",
    homeworld: "arrakis",
    films: ["dune-2021", "dune-part-two"],
    mood: "fremen",
    palette: { bg: "#1a140d", accent: "#b08a57", ink: "#efe3cb" },
    summary: {
      es: "Naib del sietch Tabr, Stilgar guía a su gente con pragmatismo y una autoridad ganada en el desierto profundo. Mide a los forasteros por lo que valen allí, no por sus títulos, y no concede su confianza a la ligera.",
      en: "Naib of Sietch Tabr, Stilgar leads his people with pragmatism and an authority earned in the deep desert. He measures outsiders by what they are worth out there, not by their titles, and does not give his trust lightly.",
    },
    history: [
      {
        text: {
          es: "Stilgar acude a Arrakeen para tratar con el duque Leto en nombre de su pueblo. En la reunión escupe sobre la mesa: entre los fremen, ofrecer el agua del propio cuerpo es una muestra de respeto, y el gesto pone a prueba la comprensión de los recién llegados. Escucha con cautela la oferta de alianza del duque, sin comprometer todavía a su gente.",
          en: "Stilgar comes to Arrakeen to treat with Duke Leto on behalf of his people. At the meeting he spits on the table: among the Fremen, offering the water of one's own body is a mark of respect, and the gesture tests how well the newcomers understand them. He listens warily to the Duke's offer of alliance, without yet committing his people.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "Tras la caída de los Atreides, la tropa de Stilgar encuentra a Paul y a Jessica en el desierto. Duda entre acogerlos o tomar su agua, hasta que la destreza de Jessica en el combate le hace cambiar de idea. Cuando Jamis desafía a Paul, Stilgar deja que la ley fremen decida y, tras el duelo, acepta al muchacho en su sietch.",
          en: "After the fall of the Atreides, Stilgar's troop finds Paul and Jessica in the desert. He hesitates between taking them in and taking their water, until Jessica's skill in combat changes his mind. When Jamis challenges Paul, Stilgar lets Fremen law decide and, after the duel, accepts the boy into his sietch.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "A medida que Paul crece entre los fremen, Stilgar pasa de la cautela a la fe y se convierte en uno de los más firmes creyentes en el Lisan al-Gaib. En la novela, la costumbre exige que Paul lo desafíe y lo mate para tomar el mando; Paul se niega y encuentra otra forma de dirigir a las tribus sin perder a su mejor aliado.",
          en: "As Paul grows among the Fremen, Stilgar moves from caution to faith and becomes one of the staunchest believers in the Lisan al-Gaib. In the novel, custom demands that Paul challenge and kill him to take command; Paul refuses and finds another way to lead the tribes without losing his finest ally.",
        },
        spoiler: 2,
        canon: "both",
      },
    ],
    motivations: {
      text: {
        es: "Stilgar piensa ante todo en la supervivencia de su sietch: el agua, los niños, los guerreros que no puede permitirse perder. Desconfía de los extranjeros, pero sabe reconocer el valor allí donde aparece y espera, como tantos fremen, la llegada de alguien capaz de cambiar el destino de Arrakis.",
        en: "Stilgar thinks first of the survival of his sietch: the water, the children, the fighters he cannot afford to lose. He distrusts outsiders but knows how to recognise courage wherever it appears and, like so many Fremen, awaits someone able to change the fate of Arrakis.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "paul", label: { es: "Protegido", en: "Protégé" }, spoiler: 1 },
      { id: "chani", label: { es: "Guerrera de Tabr", en: "Tabr warrior" }, spoiler: 0 },
      { id: "jessica", label: { es: "Reverenda Madre", en: "Reverend Mother" }, spoiler: 2 },
      { id: "duncan", label: { es: "Aliado", en: "Ally" }, spoiler: 0 },
    ],
    significance: {
      text: {
        es: "Stilgar es la puerta de entrada a la cultura fremen y, a la vez, el termómetro de su fe. Su evolución, de líder escéptico a devoto del Mahdi, muestra cómo una profecía sembrada desde fuera puede convertirse en una fuerza política que nadie es capaz de controlar.",
        en: "Stilgar is the gateway to Fremen culture and, at the same time, the measure of its faith. His evolution from sceptical leader to devotee of the Mahdi shows how a prophecy planted from outside can become a political force that no one is able to control.",
      },
      spoiler: 2,
      canon: "both",
    },
    filmVsBook: {
      text: {
        es: "La novela presenta a Stilgar como un jefe sobrio y calculador, cuya lealtad a Paul crece de forma gradual y nace del respeto. Dune: Parte Dos acentúa su fervor religioso hasta darle un matiz casi humorístico: es el creyente que ve una señal del Lisan al-Gaib en cada gesto de Paul.",
        en: "The novel presents Stilgar as a sober, calculating chief whose loyalty to Paul grows gradually and is rooted in respect. Dune: Part Two heightens his religious fervour to the point of giving it an almost comic edge: he is the believer who sees a sign of the Lisan al-Gaib in every gesture Paul makes.",
      },
      spoiler: 2,
      canon: "both",
    },
  },
  {
    id: "feyd",
    name: "Feyd-Rautha Harkonnen",
    epithet: { es: "Sobrino y heredero del barón", en: "The Baron's nephew and heir" },
    actor: "Austin Butler",
    faction: "harkonnen",
    homeworld: "giedi-prime",
    films: ["dune-part-two"],
    mood: "industrial",
    palette: { bg: "#070707", accent: "#bdbdb8", ink: "#f5f5f3" },
    summary: {
      es: "Sobrino del barón Vladimir Harkonnen y hermano menor de Rabban, Feyd-Rautha es el heredero que su tío ha moldeado con esmero: joven, refinado, imprevisible y letal. Su crueldad tiene un componente de cálculo frío que a la de su hermano le falta.",
      en: "Nephew of Baron Vladimir Harkonnen and younger brother of Rabban, Feyd-Rautha is the heir his uncle has shaped with care: young, refined, unpredictable and lethal. His cruelty has an element of cold calculation that his brother's lacks.",
    },
    history: [
      {
        text: {
          es: "Criado en Giedi Prime bajo la tutela del barón, Feyd-Rautha ha sido educado para gobernar y para matar. Su tío lo considera la culminación de la Casa Harkonnen y cuida su imagen tanto como su adiestramiento. El joven heredero forja su fama en los combates de gladiadores, donde los esclavos mueren para entretener a la corte.",
          en: "Raised on Giedi Prime under the Baron's tutelage, Feyd-Rautha has been educated both to rule and to kill. His uncle regards him as the culmination of House Harkonnen and tends his image as carefully as his training. The young heir builds his reputation in gladiatorial combat, where slaves die to entertain the court.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "Tras la caída de los Atreides, el barón entrega Arrakis a Rabban con orden de exprimirlo sin piedad. En la novela el propósito es deliberado: cuando el pueblo odie a Rabban, Feyd-Rautha llegará como un libertador y heredará un planeta dispuesto a aclamarlo. Mientras tanto, el joven observa a su tío con una ambición que no siempre sabe ocultar.",
          en: "After the fall of the Atreides, the Baron hands Arrakis to Rabban with orders to squeeze it without mercy. In the novel the purpose is deliberate: once the people hate Rabban, Feyd-Rautha will arrive as a liberator and inherit a planet ready to acclaim him. Meanwhile, the young man watches his uncle with an ambition he cannot always hide.",
        },
        spoiler: 1,
        canon: "novel",
      },
      {
        text: {
          es: "El día de su cumpleaños, Feyd-Rautha combate en la arena ante la corte Harkonnen, y la Bene Gesserit lo observa. Margot Fenring, por encargo de la hermandad, lo seduce para preservar su linaje. Más tarde, en Arrakis, se enfrenta a Paul, su primo, en un duelo a cuchillo ante el Emperador, y muere en él.",
          en: "On his birthday, Feyd-Rautha fights in the arena before the Harkonnen court while the Bene Gesserit watches. Margot Fenring, acting for the sisterhood, seduces him to preserve his bloodline. Later, on Arrakis, he faces Paul, his cousin, in a knife duel before the Emperor, and dies in it.",
        },
        spoiler: 2,
        canon: "both",
      },
    ],
    motivations: {
      text: {
        es: "Feyd-Rautha quiere el poder entero, no a plazos. Acepta la tutela del barón mientras le conviene, pero su paciencia tiene un límite, y concibe la violencia como espectáculo y como forma de afirmarse ante una corte que solo respeta a quien inspira miedo.",
        en: "Feyd-Rautha wants power whole, not in instalments. He accepts the Baron's tutelage while it suits him, but his patience has limits, and he sees violence both as spectacle and as a way of asserting himself before a court that respects only those who inspire fear.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "baron", label: { es: "Tío", en: "Uncle" }, spoiler: 0 },
      { id: "rabban", label: { es: "Hermano mayor", en: "Elder brother" }, spoiler: 0 },
      { id: "paul", label: { es: "Primo y rival", en: "Cousin and rival" }, spoiler: 2 },
    ],
    significance: {
      text: {
        es: "Feyd-Rautha es el reverso oscuro de Paul: otro heredero brillante, criado para el poder, en quien la Bene Gesserit también había puesto los ojos como posible línea alternativa de su programa genético. Su duelo final enfrenta dos ramas del mismo linaje y dos maneras de entender el mando.",
        en: "Feyd-Rautha is Paul's dark reverse: another brilliant heir bred for power, on whom the Bene Gesserit had also set its sights as a possible alternative line for its breeding program. Their final duel pits two branches of the same lineage, and two ways of understanding command, against each other.",
      },
      spoiler: 2,
      canon: "both",
    },
    filmVsBook: {
      text: {
        es: "Dune: Parte Dos presenta a Feyd-Rautha calvo y pálido bajo el sol negro de Giedi Prime, filmado en un blanco y negro infrarrojo. En la novela es un joven de aire cortesano que llega a conspirar para asesinar al barón, y en el duelo final esconde una aguja envenenada en la cadera, un detalle que la película no recoge.",
        en: "Dune: Part Two presents Feyd-Rautha hairless and pale under the black sun of Giedi Prime, filmed in infrared black and white. In the novel he is a courtly young man who even plots to assassinate the Baron, and in the final duel he hides a poisoned needle in his hip, a detail the film does not keep.",
      },
      spoiler: 2,
      canon: "both",
    },
  },
  {
    id: "baron",
    name: "Vladimir Harkonnen",
    epithet: { es: "Barón de la Casa Harkonnen", en: "Baron of House Harkonnen" },
    actor: "Stellan Skarsgård",
    faction: "harkonnen",
    homeworld: "giedi-prime",
    films: ["dune-2021", "dune-part-two"],
    mood: "industrial",
    palette: { bg: "#0b0a09", accent: "#7a6450", ink: "#e6e1da" },
    summary: {
      es: "Cabeza de la Casa Harkonnen, el barón Vladimir es un estratega paciente y despiadado, tan obeso que se desplaza sostenido por suspensores. Durante décadas se ha enriquecido con la especia de Arrakis y no piensa entregar el planeta a sus enemigos.",
      en: "Head of House Harkonnen, Baron Vladimir is a patient and ruthless strategist, so obese that he moves about held up by suspensors. For decades he has grown rich on the spice of Arrakis, and he has no intention of handing the planet to his enemies.",
    },
    history: [
      {
        text: {
          es: "Desde Giedi Prime, el barón ha gobernado Arrakis como un feudo que exprimir hasta la última gota, con Rabban como brazo ejecutor. Cuando el Emperador transfiere el planeta a los Atreides, finge acatar la orden mientras prepara su respuesta junto a su mentat, Piter de Vries. El odio entre ambas Casas viene de antiguo, y al barón le sobra paciencia para cobrárselo.",
          en: "From Giedi Prime the Baron has governed Arrakis as a fief to be squeezed to the last drop, with Rabban as his enforcer. When the Emperor transfers the planet to the Atreides, he pretends to comply while preparing his response with his Mentat, Piter de Vries. The hatred between the two Houses is old, and the Baron has patience to spare in settling it.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "El plan se cumple: con la traición de Yueh y la ayuda encubierta de los Sardaukar del Emperador, los Harkonnen arrasan Arrakeen. El barón sobrevive por poco al gas del diente envenenado de Leto, que mata a Piter, y entrega Arrakis a Rabban con la orden de recuperar a cualquier precio lo que le ha costado la guerra.",
          en: "The plan unfolds: with Yueh's betrayal and the covert help of the Emperor's Sardaukar, the Harkonnens lay waste to Arrakeen. The Baron narrowly survives the gas from Leto's poisoned tooth, which kills Piter, and hands Arrakis to Rabban with orders to recover, at any cost, what the war has cost him.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "La guerra fremen hunde la producción de especia y obliga al barón a volver la mirada hacia Feyd-Rautha. Sale a la luz el secreto que la Bene Gesserit había guardado: Jessica es hija del barón, y Paul, su nieto. El barón muere durante la ofensiva final; quién lo mata es una de las diferencias más notables entre la novela y la película.",
          en: "The Fremen war cripples spice production and forces the Baron to turn to Feyd-Rautha. The secret the Bene Gesserit had kept comes to light: Jessica is the Baron's daughter, and Paul is his grandson. The Baron dies during the final offensive; who kills him is one of the most notable differences between the novel and the film.",
        },
        spoiler: 2,
        canon: "both",
      },
    ],
    motivations: {
      text: {
        es: "El barón quiere la ruina completa de la Casa Atreides y la grandeza de la suya. Le mueven la codicia, el rencor y un placer genuino por la manipulación, y prefiere la paciencia, el soborno y la traición a cualquier enfrentamiento abierto.",
        en: "The Baron wants the complete ruin of House Atreides and the greatness of his own. He is driven by greed, rancour and a genuine pleasure in manipulation, and prefers patience, bribery and betrayal to any open confrontation.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "feyd", label: { es: "Sobrino y heredero", en: "Nephew and heir" }, spoiler: 0 },
      { id: "rabban", label: { es: "Sobrino", en: "Nephew" }, spoiler: 0 },
      { id: "leto", label: { es: "Enemigo", en: "Enemy" }, spoiler: 0 },
      { id: "shaddam", label: { es: "Aliado secreto", en: "Secret ally" }, spoiler: 1 },
      { id: "jessica", label: { es: "Hija", en: "Daughter" }, spoiler: 2 },
    ],
    significance: {
      text: {
        es: "El barón es la cara visible de un poder que se alimenta de la explotación y la intriga. La ironía que Herbert construye a su alrededor es cruel: su sangre corre por las venas de Paul, heredero de la Casa que dedicó su vida a destruir y responsable último de la caída de la suya.",
        en: "The Baron is the visible face of a power that feeds on exploitation and intrigue. The irony Herbert builds around him is cruel: his blood runs in the veins of Paul, heir to the House he devoted his life to destroying and the man ultimately responsible for the fall of his own.",
      },
      spoiler: 2,
      canon: "both",
    },
    filmVsBook: {
      text: {
        es: "En la novela, el barón es locuaz, sarcástico y aficionado a explicar sus planes; Villeneuve lo convierte en una presencia lenta, sombría y casi silenciosa. El final también cambia: en el libro lo mata Alia, la hermana de Paul, con el gom jabbar; en Dune: Parte Dos, Alia aún no ha nacido y es Paul quien le da muerte.",
        en: "In the novel the Baron is talkative, sardonic and fond of explaining his schemes; Villeneuve turns him into a slow, brooding, almost silent presence. The ending changes too: in the book he is killed by Alia, Paul's sister, with the gom jabbar; in Dune: Part Two Alia is still unborn and it is Paul who kills him.",
      },
      spoiler: 2,
      canon: "both",
    },
  },
  {
    id: "rabban",
    name: "Glossu Rabban",
    epithet: { es: "La Bestia de los Harkonnen", en: "The Harkonnen Beast" },
    actor: "Dave Bautista",
    faction: "harkonnen",
    homeworld: "giedi-prime",
    films: ["dune-2021", "dune-part-two"],
    mood: "industrial",
    palette: { bg: "#120c0a", accent: "#8a4b36", ink: "#eadcd3" },
    summary: {
      es: "Sobrino mayor del barón, Glossu Rabban es la fuerza bruta de la Casa Harkonnen. Le llaman la Bestia, y gobierna mediante el miedo, la represión y una brutalidad que su tío sabe aprovechar.",
      en: "The Baron's elder nephew, Glossu Rabban is the brute force of House Harkonnen. Known as the Beast, he rules through fear, repression and a brutality his uncle knows how to exploit.",
    },
    history: [
      {
        text: {
          es: "Mientras los Harkonnen gobiernan Arrakis, Rabban dirige sobre el terreno la explotación del planeta y la represión de los fremen. Cuando llega la orden imperial que entrega el feudo a los Atreides, debe retirarse, aunque el barón ya planea su regreso. Deja atrás una población que ha aprendido a temer su nombre.",
          en: "While the Harkonnens hold Arrakis, Rabban runs the exploitation of the planet on the ground and the repression of the Fremen. When the imperial order handing the fief to the Atreides arrives, he must withdraw, although the Baron is already planning their return. He leaves behind a population that has learned to fear his name.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "Tras la caída de los Atreides, el barón le devuelve el gobierno de Arrakis con instrucciones de exprimirlo sin contemplaciones. En la novela, esa brutalidad forma parte de un cálculo: cuanto más odie el pueblo a Rabban, mejor acogerá a Feyd-Rautha cuando llegue a sustituirlo. Rabban cumple su papel sin advertir del todo que es una pieza sacrificable.",
          en: "After the fall of the Atreides, the Baron returns the government of Arrakis to him with instructions to squeeze it without restraint. In the novel that brutality is part of a calculation: the more the people hate Rabban, the more warmly they will welcome Feyd-Rautha when he comes to replace him. Rabban plays his part without fully realising he is expendable.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "Los ataques fremen, cada vez más audaces, destrozan cosechadoras y desangran la producción de especia. Incapaz de contenerlos, Rabban pierde el favor de su tío, que empieza a volver la mirada hacia Feyd-Rautha. Muere durante la ofensiva fremen final: en Dune: Parte Dos, a manos de Gurney Halleck, que llevaba años esperando ese momento.",
          en: "Ever bolder Fremen raids wreck harvesters and bleed spice production dry. Unable to contain them, Rabban loses the favour of his uncle, who begins to look towards Feyd-Rautha. He dies during the final Fremen offensive: in Dune: Part Two, at the hands of Gurney Halleck, who has waited years for that moment.",
        },
        spoiler: 2,
        canon: "both",
      },
    ],
    motivations: {
      text: {
        es: "Rabban quiere conservar el favor del barón y el poder que este le concede. Entiende el gobierno como una sucesión de castigos y cree que el miedo basta para sostener cualquier dominio. Vive, además, a la sombra de su hermano menor, el elegido de su tío.",
        en: "Rabban wants to keep the Baron's favour and the power it grants him. He sees government as a succession of punishments and believes fear is enough to sustain any rule. He also lives in the shadow of his younger brother, his uncle's chosen one.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "baron", label: { es: "Tío", en: "Uncle" }, spoiler: 0 },
      { id: "feyd", label: { es: "Hermano menor", en: "Younger brother" }, spoiler: 0 },
      { id: "gurney", label: { es: "Némesis", en: "Nemesis" }, spoiler: 1 },
    ],
    significance: {
      text: {
        es: "Rabban es el método Harkonnen en estado puro: la violencia sin matices aplicada a un pueblo al que desprecia. Su brutalidad es también un error de cálculo, porque cada represalia alimenta la resistencia fremen y empuja a las tribus hacia el líder que acabará uniéndolas.",
        en: "Rabban is the Harkonnen method in its purest form: violence without nuance applied to a people he despises. His brutality is also a miscalculation, because every reprisal feeds the Fremen resistance and pushes the tribes towards the leader who will unite them.",
      },
      spoiler: 1,
      canon: "both",
    },
    filmVsBook: {
      text: {
        es: "La diferencia principal está en su muerte. En la novela, Rabban cae durante la ofensiva fremen y su final ocupa muy poco espacio en el relato; Dune: Parte Dos lo convierte en un ajuste de cuentas personal con Gurney Halleck, que cierra así una deuda pendiente con los Harkonnen.",
        en: "The main difference lies in his death. In the novel Rabban falls during the Fremen offensive and his end takes up very little space in the narrative; Dune: Part Two turns it into a personal reckoning with Gurney Halleck, who thus settles an old debt with the Harkonnens.",
      },
      spoiler: 2,
      canon: "both",
    },
  },
  {
    id: "irulan",
    name: "Irulan Corrino",
    epithet: { es: "Princesa imperial y cronista", en: "Imperial princess and chronicler" },
    actor: "Florence Pugh",
    faction: "corrino",
    homeworld: "kaitain",
    films: ["dune-part-two"],
    mood: "imperial",
    palette: { bg: "#15120c", accent: "#bfa778", ink: "#f2ead8" },
    summary: {
      es: "Hija mayor del emperador Shaddam IV y formada por la Bene Gesserit, la princesa Irulan observa el poder desde el corazón de la corte. En la novela, sus escritos encabezan la mayoría de los capítulos y enmarcan toda la historia.",
      en: "Eldest daughter of Emperor Shaddam IV and trained by the Bene Gesserit, Princess Irulan watches power from the heart of the court. In the novel her writings head most of the chapters and frame the whole story.",
    },
    history: [
      {
        text: {
          es: "Irulan crece en Kaitain como primogénita de un emperador sin hijos varones, una circunstancia que convierte su futuro matrimonio en una cuestión de Estado. Su educación Bene Gesserit le da una mirada analítica poco común en la corte: aprende a leer intenciones, a callar a tiempo y a medir el peso político de cada gesto.",
          en: "Irulan grows up on Kaitain as the eldest child of an emperor with no sons, a circumstance that turns her future marriage into a matter of state. Her Bene Gesserit education gives her an analytical eye rare at court: she learns to read intentions, to keep silent at the right moment and to weigh the political cost of every gesture.",
        },
        spoiler: 0,
        canon: "novel",
      },
      {
        text: {
          es: "Dune: Parte Dos la presenta en Kaitain, dejando constancia en su diario de lo que sabe sobre la caída de los Atreides. Comprende que el asunto puede volverse contra su propia dinastía y observa las decisiones de su padre con una lucidez que pocos en la corte poseen, consciente de que su destino está ligado al del trono.",
          en: "Dune: Part Two introduces her on Kaitain, recording in her journal what she knows of the fall of the Atreides. She understands that the affair could turn against her own dynasty and watches her father's decisions with a lucidity few at court possess, aware that her fate is bound to that of the throne.",
        },
        spoiler: 1,
        canon: "film",
      },
      {
        text: {
          es: "Tras la victoria fremen, Paul exige su mano como vía para reclamar el trono, e Irulan acepta. Ella entiende ese matrimonio como lo que es: un pacto de Estado que da al nuevo soberano la legitimidad de la Casa Corrino. Su lugar en la historia, sin embargo, aún está por escribir, y piensa escribirlo ella misma.",
          en: "After the Fremen victory, Paul demands her hand as the means to claim the throne, and Irulan accepts. She understands the marriage for what it is: a pact of state that gives the new sovereign the legitimacy of House Corrino. Her own place in history, however, is still to be written, and she intends to write it herself.",
        },
        spoiler: 2,
        canon: "both",
      },
      {
        text: {
          es: "En El mesías de Dune, Irulan es emperatriz solo de nombre: Paul nunca la acepta como verdadera compañera. Se une a la conspiración contra él y, para impedir que Chani le dé un heredero, le administra anticonceptivos en secreto. Tras la muerte de Chani, termina consagrándose a la crianza de los gemelos de Paul.",
          en: "In Dune Messiah Irulan is empress in name only: Paul never accepts her as a true companion. She joins the conspiracy against him and, to prevent Chani from giving him an heir, secretly feeds her contraceptives. After Chani's death she ends up devoting herself to raising Paul's twins.",
        },
        spoiler: 3,
        canon: "novel",
      },
    ],
    motivations: {
      text: {
        es: "Irulan quiere preservar la continuidad de su linaje y ocupar en la historia un lugar a la altura de su sangre. Educada para servir a dos amos, su dinastía y la Bene Gesserit, sopesa cada lealtad con frialdad y está dispuesta a aceptar un destino que no ha elegido si con ello asegura el futuro.",
        en: "Irulan wants to preserve the continuity of her line and to hold a place in history worthy of her blood. Trained to serve two masters, her dynasty and the Bene Gesserit, she weighs each loyalty coolly and is willing to accept a fate she did not choose if it secures the future.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "shaddam", label: { es: "Padre", en: "Father" }, spoiler: 0 },
      { id: "paul", label: { es: "Esposo", en: "Husband" }, spoiler: 2 },
      { id: "chani", label: { es: "Rival", en: "Rival" }, spoiler: 2 },
      { id: "mohiam", label: { es: "Cómplice", en: "Co-conspirator" }, spoiler: 3 },
    ],
    significance: {
      text: {
        es: "En la novela, Irulan es la voz que enmarca el relato: los epígrafes que abren los capítulos proceden de los libros que escribirá sobre Muad'Dib. Así, el lector recibe la historia a través de una cronista con intereses propios, un recordatorio constante de que toda leyenda tiene autor.",
        en: "In the novel Irulan is the voice that frames the narrative: the epigraphs that open the chapters come from the books she will write about Muad'Dib. The reader thus receives the story through a chronicler with interests of her own, a constant reminder that every legend has an author.",
      },
      spoiler: 0,
      canon: "novel",
    },
    filmVsBook: {
      text: {
        es: "En la novela, Irulan apenas actúa en escena hasta el desenlace: su presencia se percibe sobre todo a través de los epígrafes. Dune: Parte Dos le da cuerpo y voz propios desde el principio, con escenas en Kaitain junto a su padre y la Bene Gesserit, y sustituye los epígrafes por las anotaciones de su diario.",
        en: "In the novel Irulan barely appears on stage until the ending: her presence is felt above all through the epigraphs. Dune: Part Two gives her a body and a voice of her own from early on, with scenes on Kaitain beside her father and the Bene Gesserit, and replaces the epigraphs with entries from her journal.",
      },
      spoiler: 1,
      canon: "both",
    },
  },
  {
    id: "shaddam",
    name: "Shaddam IV",
    epithet: { es: "Emperador Padishah del Universo Conocido", en: "Padishah Emperor of the Known Universe" },
    actor: "Christopher Walken",
    faction: "corrino",
    homeworld: "kaitain",
    films: ["dune-part-two"],
    mood: "imperial",
    palette: { bg: "#120f09", accent: "#a98b55", ink: "#eee4cc" },
    summary: {
      es: "Emperador Padishah y cabeza de la Casa Corrino, Shaddam IV gobierna el Universo Conocido desde Kaitain, respaldado por sus temidos Sardaukar. Bajo la pompa del trono vive un soberano inquieto, que vigila con recelo a cualquier Casa del Landsraad capaz de hacerle sombra.",
      en: "Padishah Emperor and head of House Corrino, Shaddam IV rules the Known Universe from Kaitain, backed by his feared Sardaukar. Beneath the pomp of the throne lives an uneasy sovereign who warily watches any House of the Landsraad able to overshadow him.",
    },
    history: [
      {
        text: {
          es: "Shaddam IV hereda un trono que su Casa ocupa desde hace generaciones y una corte trasladada tiempo atrás de Salusa Secundus a Kaitain. Su verdadero poder reside en los Sardaukar, adiestrados en secreto en Salusa Secundus, convertido en planeta prisión. No tiene hijos varones, y su sucesión depende del matrimonio de sus hijas.",
          en: "Shaddam IV inherits a throne his House has held for generations and a court long since moved from Salusa Secundus to Kaitain. His real power lies in the Sardaukar, trained in secret on Salusa Secundus, now a prison planet. He has no sons, and his succession depends on the marriages of his daughters.",
        },
        spoiler: 0,
        canon: "novel",
      },
      {
        text: {
          es: "Inquieto por la creciente popularidad del duque Leto y por la calidad de sus tropas, Shaddam pacta en secreto con el barón Harkonnen. Entrega Arrakis a los Atreides y, al mismo tiempo, presta sus Sardaukar para destruirlos, procurando que el Landsraad no pueda probar su implicación.",
          en: "Unsettled by Duke Leto's growing popularity and the quality of his troops, Shaddam makes a secret pact with Baron Harkonnen. He grants Arrakis to the Atreides and, at the same time, lends his Sardaukar to destroy them, taking care that the Landsraad cannot prove his involvement.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "Cuando la producción de especia se hunde, el Emperador viaja a Arrakis para poner orden en persona. La ofensiva fremen arrasa su campamento y lo deja frente a Paul Atreides, que reclama el trono y la mano de Irulan. Derrotado por un pueblo al que nunca tomó en serio, Shaddam tiene que someterse.",
          en: "When spice production collapses, the Emperor travels to Arrakis to restore order in person. The Fremen offensive overruns his camp and leaves him facing Paul Atreides, who claims the throne and the hand of Irulan. Defeated by a people he never took seriously, Shaddam has to submit.",
        },
        spoiler: 2,
        canon: "both",
      },
    ],
    motivations: {
      text: {
        es: "Shaddam quiere conservar el trono y el delicado equilibrio que lo sostiene frente al Landsraad, la CHOAM y la Cofradía. Para él, cualquier Casa demasiado popular es una amenaza, y prefiere eliminarla en la sombra antes que arriesgarse a un desafío abierto.",
        en: "Shaddam wants to keep the throne and the delicate balance that sustains it against the Landsraad, CHOAM and the Guild. To him, any House that grows too popular is a threat, and he would rather eliminate it in the shadows than risk an open challenge.",
      },
      spoiler: 1,
      canon: "both",
    },
    relations: [
      { id: "irulan", label: { es: "Hija", en: "Daughter" }, spoiler: 0 },
      { id: "mohiam", label: { es: "Decidora de Verdad", en: "Truthsayer" }, spoiler: 0 },
      { id: "leto", label: { es: "Rival temido", en: "Feared rival" }, spoiler: 0 },
      { id: "baron", label: { es: "Aliado secreto", en: "Secret ally" }, spoiler: 1 },
      { id: "paul", label: { es: "Su vencedor", en: "His conqueror" }, spoiler: 2 },
    ],
    significance: {
      text: {
        es: "Shaddam encarna un orden imperial que parece eterno y resulta frágil. Su caída revela que el trono depende de cosas que no controla: la especia, los navegantes de la Cofradía y un pueblo del desierto al que el Imperio ni siquiera se molestó en contar.",
        en: "Shaddam embodies an imperial order that seems eternal and proves fragile. His fall reveals that the throne depends on things he does not control: the spice, the Guild's Navigators and a desert people the Imperium never even bothered to count.",
      },
      spoiler: 2,
      canon: "both",
    },
    filmVsBook: {
      text: {
        es: "En la novela, el conde Hasimir Fenring, amigo íntimo del Emperador, tiene un papel destacado en la corte y en el desenlace; Dune: Parte Dos prescinde de él y conserva solo a su esposa, Margot. El libro da además a la Cofradía Espacial un lugar más visible en la escena final, donde su dependencia de la especia resulta decisiva.",
        en: "In the novel Count Hasimir Fenring, the Emperor's closest friend, plays a prominent role at court and in the climax; Dune: Part Two does without him and keeps only his wife, Margot. The book also gives the Spacing Guild a more visible place in the final scene, where its dependence on the spice proves decisive.",
      },
      spoiler: 2,
      canon: "both",
    },
  },
  {
    id: "mohiam",
    name: "Gaius Helen Mohiam",
    epithet: { es: "Reverenda Madre y Decidora de Verdad", en: "Reverend Mother and Truthsayer" },
    actor: "Charlotte Rampling",
    faction: "bene-gesserit",
    homeworld: null,
    films: ["dune-2021", "dune-part-two"],
    mood: "sisterhood",
    palette: { bg: "#080809", accent: "#8d8f94", ink: "#e9e8e4" },
    summary: {
      es: "Reverenda Madre de la Bene Gesserit y Decidora de Verdad del Emperador, Gaius Helen Mohiam viaja a Caladan para examinar al heredero Atreides. Tras su severidad hay generaciones de planificación y un programa genético que la orden protege con celo.",
      en: "Reverend Mother of the Bene Gesserit and the Emperor's Truthsayer, Gaius Helen Mohiam travels to Caladan to examine the Atreides heir. Behind her severity lie generations of planning and a breeding program the order guards jealously.",
    },
    history: [
      {
        text: {
          es: "Antes de que los Atreides partan hacia Arrakis, Mohiam somete a Paul a la prueba del gom jabbar: el dolor de la caja frente a la muerte inmediata si retira la mano. Paul la supera. Después reprocha a Jessica haber desobedecido a la orden al dar un hijo varón al duque, y se pregunta qué puede llegar a ser ese muchacho.",
          en: "Before the Atreides leave for Arrakis, Mohiam puts Paul through the test of the gom jabbar: the pain of the box set against immediate death if he withdraws his hand. Paul passes. She then reproaches Jessica for disobeying the order by giving the Duke a son, and wonders what that boy might become.",
        },
        spoiler: 0,
        canon: "both",
      },
      {
        text: {
          es: "Mohiam conoce los peligros que aguardan a los Atreides en Arrakis, pero la prioridad de la orden no es salvar a una Casa, sino preservar una línea de sangre. Para la Bene Gesserit, Paul es una incógnita peligrosa: quizá el Kwisatz Haderach que esperaban, quizá un error que conviene vigilar de cerca.",
          en: "Mohiam knows the dangers awaiting the Atreides on Arrakis, but the order's priority is not to save a House but to preserve a bloodline. To the Bene Gesserit, Paul is a dangerous unknown: perhaps the Kwisatz Haderach they have been waiting for, perhaps a mistake that must be watched closely.",
        },
        spoiler: 1,
        canon: "both",
      },
      {
        text: {
          es: "Cuando la guerra estalla en Arrakis, Mohiam permanece junto al Emperador y asiste a su derrota. Comprende entonces que el plan de la Bene Gesserit se le ha escapado de las manos: el Kwisatz Haderach existe, pero ha llegado una generación antes de lo previsto y no obedece a la hermandad.",
          en: "When war breaks out on Arrakis, Mohiam stays at the Emperor's side and witnesses his defeat. She then understands that the Bene Gesserit plan has slipped out of the order's hands: the Kwisatz Haderach exists, but he has arrived a generation early and does not obey the sisterhood.",
        },
        spoiler: 2,
        canon: "both",
      },
    ],
    motivations: {
      text: {
        es: "Mohiam sirve a la Bene Gesserit por encima de cualquier soberano. Su lealtad al Emperador es instrumental: la corte es el lugar idóneo para vigilar los linajes que la orden cultiva desde hace generaciones. Cada una de sus decisiones se mide en función del programa genético.",
        en: "Mohiam serves the Bene Gesserit above any sovereign. Her loyalty to the Emperor is instrumental: the court is the ideal place from which to watch the bloodlines the order has cultivated for generations. Every decision she makes is weighed against the breeding program.",
      },
      spoiler: 0,
      canon: "both",
    },
    relations: [
      { id: "jessica", label: { es: "Antigua discípula", en: "Former pupil" }, spoiler: 0 },
      { id: "paul", label: { es: "Posible Kwisatz Haderach", en: "Potential Kwisatz Haderach" }, spoiler: 0 },
      { id: "shaddam", label: { es: "Su emperador", en: "Her Emperor" }, spoiler: 0 },
      { id: "feyd", label: { es: "Linaje alternativo", en: "Alternative bloodline" }, spoiler: 2 },
      { id: "irulan", label: { es: "Cómplice", en: "Co-conspirator" }, spoiler: 3 },
    ],
    significance: {
      text: {
        es: "Mohiam es el rostro de una fuerza que mueve el Imperio sin ocupar ningún trono. Su prueba del gom jabbar abre la historia y plantea la pregunta que la recorre entera: qué separa a un ser humano de un animal, y quién se arroga el derecho de decidirlo.",
        en: "Mohiam is the face of a force that moves the Imperium without occupying any throne. Her gom jabbar test opens the story and poses the question that runs through all of it: what separates a human being from an animal, and who claims the right to decide.",
      },
      spoiler: 0,
      canon: "both",
    },
    filmVsBook: null,
  },
];
