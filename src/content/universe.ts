import type { UniverseContent } from "./types";

export const universe: UniverseContent = {
  intro: {
    es: "Año 10.191 AG. La humanidad se extiende por innumerables mundos bajo un imperio interestelar tan vasto como feudal: un emperador, casas nobles que gobiernan planetas como feudos y la Cofradía Espacial, dueña de los viajes entre las estrellas. Hace milenios que se prohibieron las máquinas pensantes; desde entonces, cada cálculo, cada profecía y cada traición pasan por mentes humanas.",
    en: "Year 10,191 AG. Humanity is spread across countless worlds under an interstellar empire as vast as it is feudal: an emperor, noble houses ruling planets as fiefs, and the Spacing Guild, master of travel between the stars. Thinking machines were outlawed millennia ago; ever since, every calculation, every prophecy and every betrayal has passed through human minds.",
  },
  chapters: [
    {
      id: "imperium",
      kicker: { es: "Imperio", en: "Imperium" },
      title: { es: "El Trono del León Dorado", en: "The Golden Lion Throne" },
      body: {
        es: "En la cúspide del Imperio reina el Emperador Padishah Shaddam IV, heredero de la Casa Corrino, una dinastía antigua que ocupa el Trono del León Dorado. Su autoridad descansa sobre dos pilares: el prestigio del trono y los Sardaukar, soldados fanáticos temidos en todo el universo conocido. Por debajo, la sociedad queda encerrada en las faufreluches, un código de rangos que asigna a cada persona un lugar fijo, desde los grandes señores hasta los pyons que trabajan la tierra. El orden parece eterno. En la práctica, el Emperador gobierna equilibrando rivales a los que no puede ignorar.",
        en: "At the summit of the Imperium sits the Padishah Emperor Shaddam IV, heir of House Corrino, an ancient dynasty that occupies the Golden Lion Throne. His authority rests on two pillars: the prestige of the throne and the Sardaukar, soldier-fanatics feared across the known universe. Beneath him, society is locked into the faufreluches, a code of rank that gives every person a fixed place, from the great lords down to the pyons who work the land. The order looks eternal. In practice, the Emperor rules by balancing rivals he cannot afford to ignore.",
      },
      aside: {
        es: "Padishah es un título persa, que suele traducirse como «gran rey», usado por sultanes otomanos y emperadores mogoles. Herbert tomó buena parte de su vocabulario del persa, el árabe y otras lenguas de la Tierra para dar al futuro lejano un eco antiguo.",
        en: "Padishah is a real Persian title, usually rendered as 'great king', once borne by Ottoman sultans and Mughal emperors. Herbert drew much of his vocabulary from Persian, Arabic and other Earth languages, giving the far future an ancient ring.",
      },
      canon: "both",
      image: "brion-tomb",
    },
    {
      id: "landsraad",
      kicker: { es: "Política", en: "Politics" },
      title: { es: "Un trípode de poder", en: "A tripod of power" },
      body: {
        es: "El Emperador no gobierna solo. El Landsraad reúne a las Grandes Casas, que juntas pueden frenar la ambición imperial. La riqueza circula por la CHOAM, la inmensa compañía que controla el comercio del Imperio; sus puestos directivos, repartidos entre el trono y las Casas, son una fuente de fortuna e influencia que toda familia ambiciona. Fuera de ambos se sitúa la Cofradía Espacial, dueña de las rutas entre las estrellas. Emperador, Landsraad y Cofradía forman un trípode: ninguno puede inclinarse demasiado sin desestabilizar a los otros dos, y buena parte de las intrigas de Dune nace de esa tensión.",
        en: "The Emperor does not govern alone. The Landsraad gathers the Great Houses, and together they can check imperial ambition. Wealth flows through CHOAM, the vast company that controls trade across the Imperium; its directorships, shared between the throne and the Houses, are a source of riches and influence that every family covets. Outside both stands the Spacing Guild, owner of the routes between the stars. Emperor, Landsraad and Guild form a tripod: none can lean too far without unsettling the other two, and much of the intrigue in Dune grows from that tension.",
      },
      aside: {
        es: "CHOAM son las siglas de Combine Honnete Ober Advancer Mercantiles. Según el apéndice de la novela, la controlan el Emperador y las Grandes Casas, con la Cofradía y la Bene Gesserit como socios silenciosos.",
        en: "CHOAM stands for Combine Honnete Ober Advancer Mercantiles. According to the novel's appendix, the Emperor and the Great Houses control it, with the Guild and the Bene Gesserit as silent partners.",
      },
      canon: "novel",
      image: null,
    },
    {
      id: "great-houses",
      kicker: { es: "Casas", en: "Houses" },
      title: { es: "Feudos, venganzas y armas prohibidas", en: "Fiefs, feuds and forbidden weapons" },
      body: {
        es: "Cada Gran Casa gobierna planetas como feudos imperiales y mantiene sus propias tropas, espías y mentats. Sus rivalidades se dirimen bajo la Gran Convención, la tregua universal cuya ley principal prohíbe usar armas atómicas contra seres humanos. Incluso las venganzas tienen reglas: el kanly, la vendetta formal entre Casas, se libra dentro de límites estrictos y bajo supervisión oficial. Cada Casa custodia además un arsenal atómico familiar, un elemento disuasorio que jamás debe volverse contra personas. Los ejércitos de las Casas no están a la altura de los Sardaukar; por eso, un duque cuyos soldados empiezan a igualarlos se convierte en una amenaza para el trono.",
        en: "Each Great House governs planets as imperial fiefs and keeps its own troops, spies and Mentats. Their rivalries unfold under the Great Convention, the universal truce whose chief law forbids the use of atomics against human beings. Even feuds have rules: kanly, the formal vendetta between Houses, is fought within strict limits and under official oversight. Every House also guards a stock of family atomics, a deterrent that must never be turned on people. House armies are no match for the Sardaukar, which is why a Duke whose soldiers begin to rival them becomes a threat to the throne.",
      },
      aside: {
        es: "El kanly y los cambios de feudo los supervisa un Juez del Cambio, designado por el Landsraad y el Emperador. En Arrakis ese papel recae en el planetólogo Liet-Kynes, un hombre en la novela y una mujer en la película de 2021.",
        en: "Kanly and changes of fief are overseen by a Judge of the Change, appointed by the Landsraad and the Emperor. On Arrakis the role falls to the planetologist Liet-Kynes, a man in the novel and a woman in the 2021 film.",
      },
      canon: "novel",
      image: "stad-norway",
    },
    {
      id: "butlerian-jihad",
      kicker: { es: "Origen", en: "Origins" },
      title: { es: "La guerra contra las máquinas pensantes", en: "The war against thinking machines" },
      body: {
        es: "Hace milenios, la humanidad se alzó contra los ordenadores, las máquinas pensantes y los robots conscientes. La Yihad Butleriana dejó un mandamiento que aún lo condiciona todo: ninguna máquina puede fabricarse a semejanza de la mente humana. Sin ellas, las personas tuvieron que convertirse en máquinas. Los mentats aprendieron a calcular, analizar y aconsejar con una lógica rigurosa. La Bene Gesserit afinó cuerpo y mente hasta una precisión que ningún aparato podría igualar. La Cofradía Espacial se volcó en unas matemáticas casi puras y en la melange para cruzar el espacio. El aparente arcaísmo del Imperio es el precio de aquella elección.",
        en: "Millennia ago, humanity rose against computers, thinking machines and conscious robots. The Butlerian Jihad left behind a commandment that still shapes everything: no machine may be made in the likeness of a human mind. Without them, people had to become the machines. Mentats were trained to calculate, analyze and advise with rigorous logic. The Bene Gesserit refined body and mind to a precision no device could match. The Spacing Guild turned to almost pure mathematics and to melange to cross space. The apparent archaism of the Imperium is the price of that ancient choice.",
      },
      aside: {
        es: "En la novela, los mentats beben zumo de safo, que les deja una mancha rojo rubí en los labios. La película de 2021 conserva el detalle como una marca oscura en el labio inferior de sus mentats.",
        en: "In the novel, Mentats drink sapho juice, which leaves a deep ruby stain on their lips. The 2021 film keeps the detail as a dark mark on the lower lip of its Mentats.",
      },
      canon: "novel",
      image: null,
    },
    {
      id: "arrakis",
      kicker: { es: "El planeta", en: "The planet" },
      title: { es: "Un planeta llamado Dune", en: "A planet called Dune" },
      body: {
        es: "Arrakis es un mundo de arena y roca sin agua al descubierto, barrido por tormentas colosales y dominado bajo la superficie por gusanos gigantes. Es también la única fuente conocida de la melange, la sustancia más valiosa del Imperio. Durante décadas, la Casa Harkonnen lo gobernó y se enriqueció sin medida. Ahora el Emperador entrega el feudo a sus rivales, la Casa Atreides. El duque Leto sabe que semejante regalo esconde una trampa: un planeta difícil de gobernar, una población nativa recelosa de los extranjeros y unos enemigos que se marchan conociendo cada rincón. Aun así, acepta.",
        en: "Arrakis is a world of sand and rock with no open water, swept by colossal storms and ruled beneath the surface by giant worms. It is also the only known source of melange, the most valuable substance in the Imperium. For decades House Harkonnen governed it and grew immensely rich. Now the Emperor hands the fief to their rivals, House Atreides. Duke Leto knows that such a gift hides a trap: a planet hard to govern, a native population wary of outsiders, and departing enemies who know every corner of it. He accepts nonetheless.",
      },
      aside: {
        es: "Villeneuve rodó los exteriores de Arrakis en Wadi Rum (Jordania) y en las dunas de Liwa (Abu Dabi). La roca jordana y los mares de arena emiratíes dan al planeta sus dos rostros.",
        en: "Villeneuve shot the Arrakis exteriors in Wadi Rum, Jordan, and in the dunes of Liwa, Abu Dhabi. Jordan's rock and the Emirates' sand seas give the planet its two faces.",
      },
      canon: "both",
      image: "wadi-rum-1",
    },
    {
      id: "melange",
      kicker: { es: "Especia", en: "Spice" },
      title: { es: "La especia que sostiene el Imperio", en: "The spice that holds the Imperium" },
      body: {
        es: "La melange desprende un leve aroma a canela y, sin embargo, nada en el Imperio vale más. Consumida con regularidad, prolonga la vida y agudiza la conciencia; en grandes dosis puede abrir la mente a destellos de presciencia. Es también profundamente adictiva: quien depende de ella no puede abandonarla sin más, y la exposición prolongada tiñe los ojos de un azul total. La nobleza la consume como un lujo, la Cofradía la necesita para navegar y la Bene Gesserit recurre a ella en sus ritos más profundos. Quien controla su flujo tiene una palanca sobre todos los poderes del universo.",
        en: "Melange carries a faint scent of cinnamon, yet nothing in the Imperium is worth more. Taken regularly, it prolongs life and sharpens awareness; in large doses it can open the mind to flashes of prescience. It is also deeply addictive: those who depend on it cannot simply give it up, and long exposure turns the eyes entirely blue. Nobles consume it as a luxury, the Guild needs it to navigate and the Bene Gesserit rely on it in their deepest rites. Whoever controls its flow holds a lever over every power in the universe.",
      },
      aside: {
        es: "Las películas de Villeneuve hacen visible la especia: un polvo anaranjado y centelleante suspendido en el aire del desierto. En la película de 2021, respirarlo en pleno desierto basta para desencadenar una de las visiones de Paul.",
        en: "Villeneuve's films make the spice visible: a shimmering orange dust that hangs in the desert air. In the 2021 film, breathing it in the open desert is enough to trigger one of Paul's visions.",
      },
      canon: "both",
      image: "desert-night",
    },
    {
      id: "guild",
      kicker: { es: "Cofradía", en: "Guild" },
      title: { es: "Los dueños del vacío", en: "The masters of the void" },
      body: {
        es: "La Cofradía Espacial ostenta el monopolio de los viajes entre las estrellas y de la banca interestelar; el propio calendario imperial cuenta los años desde el inicio de ese monopolio, de ahí las siglas AG (After Guild). Sus inmensos cruceros transportan en sus bodegas ejércitos, mercaderes y casas enteras. Sus rutas dependen de navegantes que, impregnados de melange, vislumbran un camino seguro a través del espacio. La Cofradía se presenta como neutral y lleva a quien pague su precio. Pero su dependencia de la especia convierte Arrakis en una cuestión de supervivencia, y su silencio es una forma de poder.",
        en: "The Spacing Guild holds the monopoly on travel between the stars and on interstellar banking; the Imperial calendar itself counts its years from the start of that monopoly, hence the letters AG, After Guild. Its immense heighliners carry armies, merchants and entire households in their holds. Their routes depend on navigators who, steeped in melange, glimpse a safe path through space. The Guild presents itself as neutral, carrying anyone who pays its price. Yet its dependence on spice makes Arrakis a matter of survival for it, and its silence is a form of power.",
      },
      aside: {
        es: "La novela de 1965 nunca muestra a un navegante; Herbert describe el primero en El mesías de Dune. La película de 2021 adelanta esa imagen posterior y presenta a un navegante dentro de un tanque de gas anaranjado.",
        en: "The 1965 novel never shows a navigator in person; Herbert first describes one in Dune Messiah. The 2021 film brings that later image forward, presenting a navigator inside a tank of orange gas.",
      },
      canon: "both",
      image: null,
    },
    {
      id: "bene-gesserit",
      kicker: { es: "Hermandad", en: "Sisterhood" },
      title: { es: "La hermandad que piensa en siglos", en: "The sisterhood that thinks in centuries" },
      body: {
        es: "La Bene Gesserit es una antigua escuela de mujeres adiestradas para dominar el cuerpo, la mente y las emociones. Su percepción es tan fina que una Decidora de Verdad detecta cualquier mentira, y mediante la Voz una hermana puede doblegar la voluntad ajena solo con el tono. Sirven como consejeras, consortes y Decidoras de Verdad en las grandes cortes mientras persiguen un programa genético secreto que entrelaza linajes durante generaciones. Su meta es el Kwisatz Haderach, un hombre cuya mente llegaría adonde no alcanza la suya. Con la Missionaria Protectiva siembran además leyendas protectoras en mundos lejanos, listas para cualquier hermana que las necesite.",
        en: "The Bene Gesserit are an ancient school of women trained to master body, mind and emotion. Their perception is so refined that a Truthsayer can detect any lie, and through the Voice a sister can bend another's will with tone alone. They serve as advisers, consorts and Truthsayers in the great courts while pursuing a hidden breeding program that weaves bloodlines across generations. Its goal is the Kwisatz Haderach, a man whose mind could reach where theirs cannot. Through the Missionaria Protectiva they also seed protective legends on distant worlds, ready for any sister in need.",
      },
      aside: {
        es: "El nombre evoca la fórmula jurídica latina quamdiu se bene gesserit, «mientras se conduzca bien», empleada durante siglos para cargos que se conservaban mientras durara la buena conducta.",
        en: "The name echoes the Latin legal formula quamdiu se bene gesserit, 'as long as he shall behave well', long used for offices held during good conduct.",
      },
      canon: "both",
      image: null,
    },
    {
      id: "fremen",
      kicker: { es: "Fremen", en: "Fremen" },
      title: { es: "El pueblo del desierto profundo", en: "The people of the deep desert" },
      body: {
        es: "Más allá de la Muralla Escudo viven los Fremen, descendientes de pueblos errantes que llegaron a Arrakis hace mucho. Se agrupan en sietches ocultos en la roca, comunidades dirigidas por un Naib y unidas por una lealtad feroz. El agua gobierna sus vidas: recuperan cada gota, incluso la de los muertos, porque el agua de una persona pertenece a la tribu. Cruzan las dunas caminando sin ritmo para no llamar a los gusanos. Los funcionarios imperiales los desprecian como un puñado disperso de salvajes. El duque Leto sospecha lo contrario y cree que Arrakis será de quien se gane su confianza: el poder del desierto.",
        en: "Beyond the Shield Wall live the Fremen, descendants of wanderers who reached Arrakis long ago. They gather in sietches hidden in the rock, communities led by a Naib and bound by fierce loyalty. Water governs their lives: they reclaim every drop, even from the dead, because a person's water belongs to the tribe. They cross the dunes walking without rhythm so as not to summon the worms. Imperial officials dismiss them as a scattered handful of savages. Duke Leto suspects otherwise, and believes Arrakis will belong to whoever earns their trust: desert power.",
      },
      aside: {
        es: "La novela menciona el chakobsa como lengua de los Fremen, pero solo ofrece palabras sueltas. Para las películas de Villeneuve, el lingüista David J. Peterson lo desarrolló hasta convertirlo en un idioma que los actores pudieran hablar de verdad.",
        en: "The novel names Chakobsa as a language the Fremen speak but offers only scattered words. For Villeneuve's films, linguist David J. Peterson developed it into a language the actors could actually speak.",
      },
      canon: "both",
      image: "liwa-dunes-1",
    },
    {
      id: "power-web",
      kicker: { es: "Poder", en: "Power" },
      title: { es: "Donde se cruzan fe, ecología e imperio", en: "Where faith, ecology and empire meet" },
      body: {
        es: "Ninguna fuerza actúa sola en Dune. El Emperador necesita a la Cofradía, la Cofradía necesita la especia, la especia procede de un desierto que solo los Fremen comprenden de verdad, y la Bene Gesserit sembró creencias entre ellos hace mucho tiempo. La política se convierte en ecología, y la ecología, en fe. Herbert tejió esa red para examinar cómo el poder se sirve de la religión y cómo las personas entregan su juicio a un salvador prometido. Leída con atención, Dune no celebra a su héroe tanto como advierte contra los líderes carismáticos y el fervor que los acompaña.",
        en: "No force in Dune acts alone. The Emperor needs the Guild, the Guild needs the spice, the spice comes from a desert that only the Fremen truly understand, and the Bene Gesserit planted beliefs among them long ago. Politics becomes ecology, and ecology becomes faith. Herbert built this web to examine how power makes use of religion and how people surrender their judgment to a promised savior. Read closely, Dune does not celebrate its hero so much as warn against charismatic leaders and the fervor that follows them.",
      },
      aside: {
        es: "La semilla de Dune fue un artículo que Herbert quiso escribir a finales de los años cincuenta sobre la fijación de dunas móviles cerca de Florence, en Oregón. No llegó a publicarse entonces, pero la idea de la ecología como poder ya no lo abandonó.",
        en: "The seed of Dune was a magazine article Herbert set out to write in the late 1950s about efforts to stabilize moving dunes near Florence, Oregon. It went unpublished at the time, but the idea of ecology as power stayed with him.",
      },
      canon: "both",
      image: "wadi-rum-3",
    },
  ],
  glossary: [
    {
      term: "Bene Gesserit",
      definition: {
        es: "Antigua hermandad de mujeres adiestradas en disciplinas mentales y físicas; aconseja a las grandes cortes y dirige en secreto un programa genético de generaciones.",
        en: "Ancient sisterhood of women trained in mental and physical disciplines; it advises the great courts and secretly runs a breeding program spanning generations.",
      },
    },
    {
      term: "CHOAM",
      definition: {
        es: "La gran compañía comercial del Imperio, controlada por el Emperador y las Grandes Casas. Sus puestos directivos son una fuente decisiva de riqueza e influencia.",
        en: "The great trading company of the Imperium, controlled by the Emperor and the Great Houses. Its directorships are a decisive source of wealth and influence.",
      },
    },
    {
      term: "Faufreluches",
      definition: {
        es: "Rígido sistema de distinción de clases que impone el Imperio y que asigna a cada persona un lugar fijo en el orden social.",
        en: "The rigid system of class distinction enforced by the Imperium, which assigns every person a fixed place in the social order.",
      },
    },
    {
      term: "Fedaykin",
      definition: {
        es: "Comandos de la muerte fremen: guerreros que han jurado dar la vida para reparar una injusticia.",
        en: "Fremen death commandos: warriors sworn to give their lives in order to right a wrong.",
      },
    },
    {
      term: "Gom jabbar",
      definition: {
        es: "Aguja envenenada que la Bene Gesserit emplea en una prueba de humanidad: quien retira la mano del dolor, muere.",
        en: "A poisoned needle used by the Bene Gesserit in a test of humanity: whoever pulls their hand away from the pain dies.",
      },
    },
    {
      term: "Holtzman",
      definition: {
        es: "Nombre del efecto en que se basan los escudos: un campo que detiene los objetos rápidos pero deja pasar los lentos.",
        en: "Name of the effect behind shields: a field that stops fast-moving objects but lets slow ones pass through.",
      },
    },
    {
      term: "Kanly",
      definition: {
        es: "Enemistad o vendetta formal entre Grandes Casas, librada según las estrictas reglas de la Gran Convención.",
        en: "Formal feud or vendetta between Great Houses, waged under the strict rules of the Great Convention.",
      },
    },
    {
      term: "Kwisatz Haderach",
      definition: {
        es: "«El acortamiento del camino»: el hombre que la Bene Gesserit busca con su programa genético, cuya mente podría tender puentes a través del espacio y el tiempo.",
        en: "'The shortening of the way': the man the Bene Gesserit seek through their breeding program, whose mind could bridge space and time.",
      },
    },
    {
      term: "Landsraad",
      definition: {
        es: "La asamblea de las Grandes Casas del Imperio, contrapeso político del poder del Emperador.",
        en: "The assembly of the Great Houses of the Imperium, a political counterweight to the Emperor's power.",
      },
    },
    {
      term: "Lisan al-Gaib",
      definition: {
        es: "«La Voz del Mundo Exterior»: en las leyendas mesiánicas de los Fremen, un profeta llegado de otro planeta cuya venida se espera.",
        en: "'The Voice from the Outer World': in Fremen messianic legends, a prophet from another planet whose coming is awaited.",
      },
    },
    {
      term: "Melange",
      definition: {
        es: "La especia de Arrakis, que no existe en ningún otro lugar. Prolonga la vida, expande la conciencia, hace posible la navegación espacial y crea adicción.",
        en: "The spice of Arrakis, found nowhere else. It prolongs life, expands consciousness, makes space navigation possible and is deeply addictive.",
      },
    },
    {
      term: "Mentat",
      definition: {
        es: "Ser humano adiestrado para realizar las tareas lógicas y de cálculo que antes se confiaban a las máquinas pensantes.",
        en: "A human trained to perform the logical and computational tasks once entrusted to thinking machines.",
      },
    },
    {
      term: "Muad'Dib",
      definition: {
        es: "El ratón canguro del desierto de Arrakis, admirado por los Fremen por su sabiduría para sobrevivir; ven su silueta en la segunda luna.",
        en: "The desert kangaroo mouse of Arrakis, admired by the Fremen for its wisdom in surviving; they see its shape on the second moon.",
      },
    },
    {
      term: "Naib",
      definition: {
        es: "Líder de un sietch. Por tradición, el Naib ha jurado no dejarse capturar nunca con vida por el enemigo.",
        en: "Leader of a sietch. By tradition, a Naib has sworn never to be taken alive by the enemy.",
      },
    },
    {
      term: "Padishah",
      definition: {
        es: "Título de origen persa que ostenta el Emperador, cabeza de la Casa Corrino y soberano del Imperio.",
        en: "Title of Persian origin borne by the Emperor, head of House Corrino and sovereign of the Imperium.",
      },
    },
    {
      term: "Sardaukar",
      definition: {
        es: "Los soldados fanáticos del Emperador Padishah, una fuerza de élite cuya ferocidad sostiene el poder imperial.",
        en: "The soldier-fanatics of the Padishah Emperor, an elite force whose ferocity underpins imperial power.",
      },
    },
    {
      term: "Sayyadina",
      definition: {
        es: "Mujer que ocupa un papel religioso entre los Fremen, como acólita dentro de su jerarquía espiritual.",
        en: "A woman who holds a religious role among the Fremen, serving as an acolyte within their spiritual hierarchy.",
      },
    },
    {
      term: "Shai-Hulud",
      definition: {
        es: "Nombre fremen del gusano de arena gigante de Arrakis, venerado como el Viejo Padre Eternidad y el Abuelo del Desierto.",
        en: "The Fremen name for the giant sandworm of Arrakis, revered as Old Father Eternity and Grandfather of the Desert.",
      },
    },
    {
      term: "Sietch",
      definition: {
        es: "En chakobsa, «lugar de reunión en tiempos de peligro»: una comunidad fremen que vive oculta en cuevas dentro de la roca.",
        en: "In Chakobsa, 'place of assembly in time of danger': a Fremen community living hidden in caves within the rock.",
      },
    },
  ],
};
