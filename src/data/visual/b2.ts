import type { Slide } from "./slides";

/** Lecciones B2: discurso indirecto, pasiva modal, participios, nominalización, conectores, relativas, futuro y cohesión. */
export const B2_SLIDES: Record<string, Slide[]> = {
  "paso-b2-1-konjunktiv-i": [
    { t: "hook", emoji: "🗞️", title: "Discurso indirecto", text: "El **Konjunktiv I** cita lo que otros dijeron sin comprometerse con que sea verdad. Es el modo de la prensa: «Der Minister sagte, die Lage **sei** stabil»." },
    {
      t: "rule",
      title: "Formación: raíz + terminaciones de Konjunktiv",
      text: "Raíz del infinitivo + **-e, -est, -e, -en, -et, -en**. En la práctica se usa sobre todo la **3.ª persona del singular**.",
      ex: [
        { de: "er mach**e** · er komm**e** · er könn**e**", es: "él haga / venga / pueda" },
        { de: "er hab**e** · er werd**e**", es: "él tenga / vaya a" },
        { de: "er **sei**", es: "él sea (único verbo con forma propia)" },
      ],
    },
    {
      t: "table",
      title: "Los verbos clave",
      say: "left",
      rows: [
        ["**sein** → er **sei**", "sea"],
        ["**haben** → er **habe**", "tenga"],
        ["**können** → er **könne**", "pueda"],
        ["**müssen** → er **müsse**", "deba"],
        ["**werden** → er **werde**", "vaya a / llegue a ser"],
      ],
    },
    { t: "quick", q: "Konjunktiv I de «er hat»:", choices: ["er habe", "er hätte", "er hat"], a: "er habe" },
    {
      t: "versus",
      title: "Directo frente a indirecto",
      aLabel: "directo",
      bLabel: "indirecto",
      a: { de: "Der Politiker sagt: «Die Reform **ist** notwendig.»", es: "El político dice: «La reforma es necesaria.»" },
      b: { de: "Der Politiker sagt, die Reform **sei** notwendig.", es: "El político dice que la reforma es necesaria." },
      why: "El tiempo del verbo se mantiene y la frase indirecta puede llevar o no dass. Sin dass, el verbo va en 2.ª posición.",
    },
    {
      t: "rule",
      title: "El pasado: sei / habe + Partizip II",
      text: "Para algo ya ocurrido: **sei** o **habe** + Partizip II.",
      ex: [
        { de: "Er sagte, er **sei** gestern **gekommen**.", es: "Dijo que vino ayer." },
        { de: "Sie meint, sie **habe** das Buch **gelesen**.", es: "Dice que ha leído el libro." },
      ],
    },
    {
      t: "rule",
      title: "Cuando coincide con el indicativo → Konjunktiv II",
      text: "Si la forma de Konjunktiv I es **igual** al indicativo (sobre todo en plural), se usa Konjunktiv II para que se note que es estilo indirecto.",
      ex: [
        { de: "Sie sagen, sie **hätten** keine Zeit.", es: "Dicen que no tienen tiempo. («haben» sería idéntico al indicativo)" },
        { de: "Sie sagten, sie **kämen** morgen.", es: "Dijeron que vendrían mañana." },
      ],
    },
    { t: "quick", q: "«Dijeron que tienen hambre.» (plural)", choices: ["Sie sagten, sie hätten Hunger.", "Sie sagten, sie haben Hunger.", "Sie sagten, sie habe Hunger."], a: "Sie sagten, sie hätten Hunger." },
    {
      t: "table",
      title: "Verbos para citar",
      say: "left",
      rows: [
        ["**behaupten**", "afirmar (con duda)"],
        ["**erklären · mitteilen**", "explicar · comunicar"],
        ["**berichten**", "informar"],
        ["**betonen**", "subrayar"],
        ["**zugeben**", "admitir"],
      ],
    },
    {
      t: "tip",
      emoji: "📰",
      text: "El Konjunktiv I es sobre todo **escrito**. Al hablar se usa el indicativo («Er sagt, dass er krank ist») o el Konjunktiv II. Reconócelo en prensa y úsalo en textos formales.",
    },
  ],

  "paso-b2-2-passiv-mit-modalverben": [
    { t: "hook", emoji: "💼", title: "Pasiva con modales", text: "«Debe firmarse», «No puede deshacerse». Es el lenguaje de contratos, normas y textos económicos." },
    {
      t: "rule",
      title: "Formación",
      text: "**Modal** (conjugado) + **Partizip II** + **werden** (infinitivo, al final).",
      ex: [
        { de: "Der Vertrag **muss** unterschrieben **werden**.", es: "El contrato debe firmarse." },
        { de: "Die Rechnung **kann** online bezahlt **werden**.", es: "La factura se puede pagar online." },
      ],
    },
    { t: "quick", q: "«La solicitud debe presentarse.»", choices: ["Der Antrag muss eingereicht werden.", "Der Antrag muss eingereicht wird.", "Der Antrag wird müssen eingereicht."], a: "Der Antrag muss eingereicht werden." },
    {
      t: "table",
      title: "Con diferentes modales",
      say: "left",
      rows: [
        ["**muss … werden**", "debe ser …"],
        ["**kann … werden**", "puede ser …"],
        ["**darf … werden**", "se permite …"],
        ["**soll … werden**", "se supone que debe ser …"],
        ["**darf nicht … werden**", "no se debe …"],
      ],
    },
    {
      t: "versus",
      title: "Activa frente a pasiva modal",
      aLabel: "activa",
      bLabel: "pasiva con modal",
      a: { de: "Man **muss** den Vertrag **unterschreiben**.", es: "Hay que firmar el contrato." },
      b: { de: "Der Vertrag **muss unterschrieben werden**.", es: "El contrato debe firmarse." },
      why: "La pasiva pone el foco en el objeto y deja anónimo a quien actúa. Es lo normal en documentos formales.",
    },
    {
      t: "rule",
      title: "Pasado: wurde + modal en Perfekt",
      text: "Para el pasado se usa **Präteritum del modal** + Partizip II + **werden**.",
      ex: [
        { de: "Der Vertrag **musste** unterschrieben **werden**.", es: "El contrato debía firmarse." },
        { de: "Die Frist **konnte** nicht verlängert **werden**.", es: "El plazo no pudo ampliarse." },
      ],
    },
    {
      t: "rule",
      title: "Frases económicas habituales",
      text: "Para leer y escribir informes.",
      ex: [
        { de: "Die Kosten **müssen gesenkt werden**.", es: "Hay que reducir los costes." },
        { de: "Die Investition **kann** nicht rückgängig gemacht **werden**.", es: "La inversión no puede deshacerse." },
        { de: "Neue Stellen **sollen** geschaffen **werden**.", es: "Se deben crear nuevos puestos." },
      ],
    },
    { t: "quick", q: "Posición de «werden» en la frase:", choices: ["al final", "en 2.ª posición", "tras el sujeto"], a: "al final", why: "Es un infinitivo que acompaña al modal y va al final." },
    {
      t: "table",
      title: "Vocabulario económico",
      say: "left",
      rows: [
        ["**der Vertrag · die Frist**", "contrato · plazo"],
        ["**die Kosten senken**", "reducir costes"],
        ["**die Investition**", "la inversión"],
        ["**der Gewinn · der Verlust**", "beneficio · pérdida"],
        ["**der Arbeitsmarkt**", "mercado laboral"],
      ],
    },
    {
      t: "tip",
      emoji: "🔁",
      text: "Dos infinitivos al final: **Partizip II + werden**. El modal conjugado va en 2.ª posición. Si recuerdas «modal … Partizip werden», no fallas.",
    },
  ],

  "paso-b2-3-partizipialattribute": [
    { t: "hook", emoji: "🎭", title: "Participios como adjetivo", text: "En lugar de una oración de relativo larga, un **participio** delante del sustantivo: «la novela **publicada**», «la demanda **creciente**»." },
    {
      t: "rule",
      title: "Partizip I (activo): infinitivo + -d",
      text: "Describe una acción **en curso**: algo que está haciendo algo.",
      ex: [
        { de: "die **steigende** Nachfrage", es: "la demanda creciente" },
        { de: "das **schlafende** Kind", es: "el niño dormido (que duerme)" },
        { de: "ein **lächelnder** Mann", es: "un hombre sonriente" },
      ],
    },
    {
      t: "rule",
      title: "Partizip II (pasivo o terminado)",
      text: "Describe algo **hecho** o **sufrido**.",
      ex: [
        { de: "der **veröffentlichte** Roman", es: "la novela publicada" },
        { de: "das **geschlossene** Fenster", es: "la ventana cerrada" },
        { de: "die **gestohlene** Tasche", es: "el bolso robado" },
      ],
    },
    { t: "quick", q: "«la película estrenada»", choices: ["der veröffentlichte Film", "der veröffentlichende Film", "der veröffentlichen Film"], a: "der veröffentlichte Film", why: "Partizip II → algo ya hecho." },
    {
      t: "versus",
      title: "Relativa frente a participio",
      aLabel: "oración de relativo",
      bLabel: "participio condensado",
      a: { de: "der Roman, **der veröffentlicht wurde**", es: "la novela que fue publicada" },
      b: { de: "der **veröffentlichte** Roman", es: "la novela publicada" },
      why: "El participio comprime la frase. Es muy propio de textos científicos y periodísticos.",
    },
    {
      t: "rule",
      title: "Se declina como un adjetivo",
      text: "El participio recibe las terminaciones de adjetivo según el artículo y el caso.",
      ex: [
        { de: "Die **steigende** Nachfrage …", es: "La creciente demanda …" },
        { de: "Wegen der **steigenden** Preise …", es: "Debido a los precios crecientes …" },
        { de: "Ein **bekannter** Künstler …", es: "Un artista conocido …" },
      ],
    },
    { t: "quick", q: "Partizip I de «lesen»:", choices: ["lesend", "gelesen", "lesen"], a: "lesend" },
    {
      t: "rule",
      title: "Participios extendidos",
      text: "Pueden llevar complementos delante. Se leen **de atrás hacia delante**.",
      ex: [
        { de: "die **von vielen Touristen besuchte** Ausstellung", es: "la exposición visitada por muchos turistas" },
        { de: "der **seit Jahren erwartete** Film", es: "la película esperada desde hace años" },
      ],
    },
    {
      t: "table",
      title: "Vocabulario de cultura",
      say: "left",
      rows: [
        ["**die Ausstellung**", "la exposición"],
        ["**der Roman**", "la novela"],
        ["**die Aufführung**", "la representación"],
        ["**veröffentlichen**", "publicar"],
        ["**berühmt · bekannt**", "famoso · conocido"],
      ],
    },
    {
      t: "tip",
      emoji: "🧪",
      text: "Para entender un participio extendido: encuentra el **artículo** y el **sustantivo**; todo lo que hay en medio es la oración de relativo comprimida. Después tradúcela como relativa.",
    },
  ],

  "paso-b2-4-nominalisierung": [
    { t: "hook", emoji: "🔬", title: "Nominalización", text: "Convertir verbos y adjetivos en **sustantivos** hace los textos más densos y formales: es el estilo de la ciencia y la administración." },
    {
      t: "table",
      title: "Verbo → sustantivo",
      say: "left",
      rows: [
        ["**entwickeln** → **die Entwicklung**", "desarrollar → desarrollo"],
        ["**forschen** → **die Forschung**", "investigar → investigación"],
        ["**entscheiden** → **die Entscheidung**", "decidir → decisión"],
        ["**verändern** → **die Veränderung**", "cambiar → cambio"],
        ["**lösen** → **die Lösung**", "resolver → solución"],
      ],
    },
    {
      t: "table",
      title: "Terminaciones frecuentes",
      say: "none",
      note: "Casi todas son femeninas (die)",
      rows: [
        ["**-ung**", "die Entwicklung, die Erfahrung"],
        ["**-heit · -keit**", "die Gesundheit, die Möglichkeit"],
        ["**-ion**", "die Information, die Reaktion"],
        ["**infinitivo → das**", "das Lernen, das Arbeiten"],
      ],
    },
    { t: "quick", q: "«entscheiden» → ", choices: ["die Entscheidung", "der Entscheid", "das Entscheiden-ung"], a: "die Entscheidung" },
    {
      t: "versus",
      title: "Frase verbal frente a nominal",
      aLabel: "con subordinada",
      bLabel: "nominalizada",
      a: { de: "**Weil** die Technologie sich **entwickelt**, …", es: "Porque la tecnología se desarrolla, …" },
      b: { de: "**Aufgrund der** technologischen **Entwicklung**, …", es: "Debido al desarrollo tecnológico, …" },
      why: "La versión nominal sustituye una subordinada por una preposición con Genitiv. Es más compacta y formal.",
    },
    {
      t: "table",
      title: "Conectores → preposiciones",
      say: "left",
      note: "Casi todos piden Genitiv",
      rows: [
        ["**weil** → **wegen / aufgrund**", "porque → a causa de"],
        ["**obwohl** → **trotz**", "aunque → a pesar de"],
        ["**während** → **während**", "mientras → durante"],
        ["**nachdem** → **nach** (Dat.)", "después de que → tras"],
        ["**damit** → **zur / zum**", "para que → para"],
      ],
    },
    { t: "quick", q: "«Obwohl es regnet» → ", choices: ["Trotz des Regens", "Wegen des Regens", "Während des Regens"], a: "Trotz des Regens" },
    {
      t: "rule",
      title: "El sujeto pasa a Genitiv",
      text: "El sujeto de la oración verbal se convierte en **complemento del nombre** (Genitiv) o en un adjetivo.",
      ex: [
        { de: "Die Forscher **entdecken** etwas. → **die Entdeckung** der Forscher", es: "el descubrimiento de los investigadores" },
        { de: "Die Preise **steigen**. → **der Anstieg** der Preise", es: "el aumento de los precios" },
      ],
    },
    {
      t: "rule",
      title: "En un párrafo",
      text: "Combina varios verbos en una sola frase más densa.",
      ex: [
        { de: "**Die Entwicklung** neuer Technologien **führt zu einer Veränderung** des Arbeitsmarkts.", es: "El desarrollo de nuevas tecnologías lleva a un cambio del mercado laboral." },
      ],
    },
    {
      t: "tip",
      emoji: "⚖️",
      text: "No lo abuses: el exceso de sustantivos hace el texto pesado. Alterna una frase **nominal** con otra **verbal** para que fluya.",
    },
  ],

  "paso-b2-5-konnektoren-erweitert": [
    { t: "hook", emoji: "🧵", title: "Conectores para argumentar", text: "Un B2 se nota en cómo **enlazas ideas**. Estos conectores dan estructura y matiz a una argumentación." },
    {
      t: "rule",
      title: "je … desto: proporción",
      text: "Dos comparativos. El primero con verbo al final; el segundo con verbo en 2.ª posición.",
      ex: [
        { de: "**Je mehr** wir forschen, **desto mehr** verstehen wir.", es: "Cuanto más investigamos, más entendemos." },
        { de: "**Je früher** du anfängst, **desto besser**.", es: "Cuanto antes empieces, mejor." },
      ],
    },
    {
      t: "rule",
      title: "sowohl … als auch · weder … noch",
      text: "«Tanto … como …» y «ni … ni …».",
      ex: [
        { de: "Die Studie ist **sowohl** interessant **als auch** wichtig.", es: "El estudio es tan interesante como importante." },
        { de: "Wir haben **weder** Zeit **noch** Budget.", es: "No tenemos ni tiempo ni presupuesto." },
      ],
    },
    { t: "quick", q: "«Ni lo uno ni lo otro.»", choices: ["weder … noch", "nicht … oder", "kein … noch"], a: "weder … noch" },
    {
      t: "rule",
      title: "zwar … aber / nicht nur … sondern auch",
      text: "Concesión y adición. Dan ritmo a la frase.",
      ex: [
        { de: "**Zwar** ist es teuer, **aber** es lohnt sich.", es: "Es caro, sí, pero merece la pena." },
        { de: "Das ist **nicht nur** günstig, **sondern auch** nachhaltig.", es: "No solo es barato, sino también sostenible." },
      ],
    },
    {
      t: "table",
      title: "Conectores con el verbo en 2.ª posición",
      say: "left",
      rows: [
        ["**folglich · demnach**", "por consiguiente"],
        ["**dennoch · trotzdem**", "aun así"],
        ["**darüber hinaus · zudem**", "además"],
        ["**hingegen · dagegen**", "en cambio"],
        ["**somit · also**", "así pues"],
      ],
    },
    {
      t: "table",
      title: "Conectores subordinantes (verbo al final)",
      say: "left",
      rows: [
        ["**sodass**", "de modo que"],
        ["**indem**", "haciendo / mediante"],
        ["**falls · sofern**", "en caso de que · siempre que"],
        ["**während**", "mientras que (contraste)"],
        ["**da**", "puesto que (causa conocida)"],
      ],
    },
    { t: "quick", q: "«Se aprende hablando.»", choices: ["Man lernt, indem man spricht.", "Man lernt, indem spricht man.", "Man lernt, sodass man spricht."], a: "Man lernt, indem man spricht." },
    {
      t: "versus",
      title: "während: tiempo frente a contraste",
      aLabel: "tiempo",
      bLabel: "contraste",
      a: { de: "**Während** ich arbeite, hört er Musik.", es: "Mientras yo trabajo, él escucha música." },
      b: { de: "Er ist ruhig, **während** sie sehr laut ist.", es: "Él es tranquilo, mientras que ella es muy ruidosa." },
      why: "Según el contexto significa «mientras» (simultaneidad) o «mientras que» (contraste).",
    },
    {
      t: "tip",
      emoji: "🧭",
      text: "Regla de oro: **conjunción subordinante → verbo al final**. **Adverbio conector → verbo justo después**. Si dudas, pregúntate cuál es.",
    },
  ],

  "paso-b2-6-relativsaetze-erweitert": [
    { t: "hook", emoji: "🧲", title: "Relativas avanzadas", text: "Cuando el antecedente no es una persona o cosa simple: **was**, **wo** y **wo(r)-** + preposición." },
    {
      t: "rule",
      title: "was: toda una frase o algo indefinido",
      text: "**was** va tras **alles, etwas, nichts, das, vieles** o cuando el antecedente es **una oración entera**.",
      ex: [
        { de: "Er kam spät, **was** mich ärgerte.", es: "Llegó tarde, lo cual me molestó." },
        { de: "Alles, **was** ich weiß, habe ich gelesen.", es: "Todo lo que sé, lo he leído." },
        { de: "Das ist etwas, **was** ich nicht verstehe.", es: "Eso es algo que no entiendo." },
      ],
    },
    { t: "quick", q: "«Todo lo que dices es cierto.»", choices: ["Alles, was du sagst, ist wahr.", "Alles, das du sagst, ist wahr.", "Alles, der du sagst, ist wahr."], a: "Alles, was du sagst, ist wahr." },
    {
      t: "rule",
      title: "wo: lugar y tiempo",
      text: "**wo** sustituye a «en el que» con lugares y a veces con tiempo.",
      ex: [
        { de: "Das ist die Stadt, **wo** ich geboren wurde.", es: "Esa es la ciudad donde nací." },
        { de: "Es gibt Tage, **wo** nichts klappt.", es: "Hay días en que nada sale bien." },
      ],
    },
    {
      t: "rule",
      title: "wo(r)- + preposición (para cosas)",
      text: "En lugar de «preposición + relativo», con cosas se puede usar **wo(r)-** + preposición.",
      ex: [
        { de: "Das Projekt, **worüber** wir sprechen, …", es: "El proyecto del que hablamos, …" },
        { de: "Das Thema, **womit** er sich beschäftigt, …", es: "El tema con el que se ocupa, …" },
      ],
    },
    {
      t: "versus",
      title: "Dos formas con preposición",
      aLabel: "con relativo normal",
      bLabel: "con wo(r)-",
      a: { de: "Das Thema, **über das** wir sprechen, …", es: "El tema del que hablamos, …" },
      b: { de: "Das Thema, **worüber** wir sprechen, …", es: "El tema del que hablamos, …" },
      why: "Ambas son correctas con cosas. Con personas no se usa wo(r)-: «Der Mann, über den wir sprechen».",
    },
    { t: "quick", q: "«La persona de la que hablamos»", choices: ["die Person, über die wir sprechen", "die Person, worüber wir sprechen", "die Person, was wir sprechen"], a: "die Person, über die wir sprechen" },
    {
      t: "table",
      title: "Cuándo usar cada uno",
      say: "none",
      rows: [
        ["**der / die / das / die**", "antecedente concreto (persona o cosa)"],
        ["**was**", "alles, etwas, nichts, das, una frase entera"],
        ["**wo**", "lugares (y a veces tiempo)"],
        ["**wo(r)- + prep.**", "cosas con preposición"],
      ],
    },
    {
      t: "rule",
      title: "Superlativos nominalizados",
      text: "Tras un adjetivo superlativo sustantivado se usa **was**.",
      ex: [
        { de: "Das Beste, **was** ich tun kann, ist warten.", es: "Lo mejor que puedo hacer es esperar." },
        { de: "Das Schönste, **was** ich erlebt habe, war die Reise.", es: "Lo más bonito que he vivido fue el viaje." },
      ],
    },
    {
      t: "tip",
      emoji: "🧐",
      text: "Si no sabes si usar **das** o **was** tras un neutro: ¿es un sustantivo concreto (**das Buch, das**) o algo vago (**alles, nichts, das Beste**)? Concreto → das. Vago → was.",
    },
  ],

  "paso-b2-7-futur": [
    { t: "hook", emoji: "🔮", title: "El futuro", text: "En alemán casi siempre se usa el **presente** con una palabra de tiempo. El **Futur** se reserva para predicciones, promesas y suposiciones." },
    {
      t: "rule",
      title: "Futur I: werden + infinitivo",
      text: "**werden** conjugado en 2.ª posición + **infinitivo** al final.",
      ex: [
        { de: "Es **wird** morgen **regnen**.", es: "Mañana lloverá." },
        { de: "Ich **werde** dir **helfen**.", es: "Te ayudaré. (promesa)" },
      ],
    },
    {
      t: "table",
      title: "werden: conjugación",
      say: "none",
      rows: [
        ["ich **werde**", "wir **werden**"],
        ["du **wirst**", "ihr **werdet**"],
        ["er / sie / es **wird**", "sie / Sie **werden**"],
      ],
    },
    { t: "quick", q: "«Te llamaré mañana.» (más natural)", choices: ["Ich rufe dich morgen an.", "Ich werde dich morgen anrufen.", "Ich habe dich morgen angerufen."], a: "Ich rufe dich morgen an.", why: "Con una palabra de tiempo el presente basta y suena más natural." },
    {
      t: "versus",
      title: "Presente frente a Futur I",
      aLabel: "presente + tiempo",
      bLabel: "Futur I",
      a: { de: "Ich **fahre** morgen nach Berlin.", es: "Mañana voy a Berlín. (plan)" },
      b: { de: "Es **wird** bald **schneien**.", es: "Pronto nevará. (predicción)" },
      why: "Para planes y citas, el presente. Para predicciones, promesas o énfasis, Futur I.",
    },
    {
      t: "rule",
      title: "Futur I para suposiciones del presente",
      text: "Con **wohl, vermutlich, bestimmt**: algo que supones ahora.",
      ex: [
        { de: "Er **wird** **wohl** krank **sein**.", es: "Estará enfermo." },
        { de: "Sie **wird** jetzt **bestimmt** zu Hause **sein**.", es: "Seguro que ahora estará en casa." },
      ],
    },
    {
      t: "rule",
      title: "Futur II: werden + Partizip II + haben / sein",
      text: "Suposición sobre el **pasado** o algo que **habrá ocurrido** en el futuro.",
      ex: [
        { de: "Er **wird** schon **angekommen sein**.", es: "Ya habrá llegado." },
        { de: "Bis Montag **werde** ich es **geschafft haben**.", es: "Para el lunes lo habré conseguido." },
      ],
    },
    { t: "quick", q: "«Ya habrá llegado.»", choices: ["Er wird schon angekommen sein.", "Er wird schon ankommen.", "Er ist schon ankommen."], a: "Er wird schon angekommen sein." },
    {
      t: "table",
      title: "Resumen",
      say: "none",
      rows: [
        ["**presente + mañana**", "planes y citas"],
        ["**Futur I**", "predicciones, promesas, suposición del presente"],
        ["**Futur II**", "suposición del pasado o acción acabada en el futuro"],
      ],
    },
    {
      t: "tip",
      emoji: "🕰️",
      text: "Los hispanohablantes usan demasiado el Futur I porque en español es normal. En alemán, el **presente + palabra de tiempo** suena más natural en la mayoría de los casos.",
    },
  ],

  "paso-b2-8-textkohaerenz": [
    { t: "hook", emoji: "🧱", title: "Cohesión textual", text: "Un texto B2 no es una lista de frases: es una **argumentación que fluye**. Los conectores y las referencias lo consiguen." },
    {
      t: "table",
      title: "Organizar el texto",
      say: "left",
      rows: [
        ["**zunächst · zuerst**", "en primer lugar"],
        ["**außerdem · darüber hinaus**", "además"],
        ["**allerdings · jedoch**", "sin embargo"],
        ["**dennoch · trotzdem**", "aun así"],
        ["**schließlich · abschließend**", "por último"],
      ],
    },
    {
      t: "rule",
      title: "Un párrafo con estructura",
      text: "Cada conector indica una función: abrir, añadir, matizar o cerrar.",
      ex: [
        { de: "**Zunächst** ist das Angebot günstig.", es: "En primer lugar, la oferta es barata." },
        { de: "**Außerdem** ist die Lage ideal.", es: "Además, la ubicación es ideal." },
        { de: "**Allerdings** fehlt ein Parkplatz.", es: "Sin embargo, falta una plaza de aparcamiento." },
        { de: "**Schließlich** überwiegen die Vorteile.", es: "Al final, las ventajas pesan más." },
      ],
    },
    { t: "quick", q: "«Sin embargo» (matiz):", choices: ["allerdings", "außerdem", "schließlich"], a: "allerdings" },
    {
      t: "rule",
      title: "Evitar repeticiones: pronombres y sinónimos",
      text: "Repetir la misma palabra cansa. Usa pronombres, sinónimos o sustantivos más generales.",
      ex: [
        { de: "Die Studie zeigt …  **Sie** belegt außerdem …  **Diese Untersuchung** …", es: "die Studie → sie → diese Untersuchung" },
        { de: "Der Minister … **Der Politiker** … **Er** …", es: "variar la forma de referirse a la misma persona" },
      ],
    },
    {
      t: "table",
      title: "Palabras de referencia",
      say: "left",
      rows: [
        ["**dies · das** (+ Nomen)", "esto"],
        ["**dabei · dadurch · daher**", "con ello · por eso · de ahí"],
        ["**diese Entwicklung · dieser Aspekt**", "referencia con sustantivo"],
        ["**ersteres · letzteres**", "lo primero · lo último"],
      ],
    },
    { t: "quick", q: "Para evitar repetir «die Studie» puedes decir…", choices: ["diese Untersuchung", "die Studie die Studie", "wenn Studie"], a: "diese Untersuchung" },
    {
      t: "versus",
      title: "Texto pobre frente a texto cohesionado",
      aLabel: "pobre",
      bLabel: "cohesionado",
      a: { de: "Die Wohnung ist günstig. Die Wohnung ist hell. Die Wohnung ist laut.", es: "El piso es barato. El piso es luminoso. El piso es ruidoso." },
      b: { de: "Die Wohnung ist günstig und hell. **Allerdings** ist **sie** ziemlich laut.", es: "El piso es barato y luminoso. Eso sí, es bastante ruidoso." },
      why: "Un pronombre, un conector y la unión de dos frases cortas dan fluidez y claridad.",
    },
    {
      t: "rule",
      title: "Cierre y resumen",
      text: "Para terminar con claridad.",
      ex: [
        { de: "**Zusammenfassend** lässt sich sagen, dass …", es: "En resumen, puede decirse que …" },
        { de: "**Abschließend** möchte ich betonen, dass …", es: "Para terminar, quiero subrayar que …" },
        { de: "**Insgesamt** überwiegen die Vorteile.", es: "En conjunto, predominan las ventajas." },
      ],
    },
    {
      t: "tip",
      emoji: "🔎",
      text: "Revisión final de un texto: **(1)** ¿empiezo y cierro con claridad?, **(2)** ¿cada párrafo tiene una idea?, **(3)** ¿hay conectores variados?, **(4)** ¿repito palabras? Corrige esas cuatro cosas y subirás de nivel.",
    },
  ],
};
