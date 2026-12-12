import type { Slide } from "./slides";

/** Lecciones B1: tiempos del pasado, relativas, modo, pasiva, Genitiv, subordinadas, adjetivos y preposiciones. */
export const B1_SLIDES: Record<string, Slide[]> = {
  "paso-b1-1-praeteritum-alle-verben": [
    { t: "hook", emoji: "📰", title: "El Präteritum", text: "El pasado de la **escritura**: noticias, cuentos y novelas. Al hablar usas el Perfekt; al leer, verás el Präteritum por todas partes." },
    {
      t: "versus",
      title: "Hablar frente a escribir",
      aLabel: "hablando (Perfekt)",
      bLabel: "escribiendo (Präteritum)",
      a: { de: "Gestern **habe** ich einen Film **gesehen**.", es: "Ayer vi una película." },
      b: { de: "Gestern **sah** ich einen Film.", es: "Ayer vi una película." },
      why: "Mismo significado. En conversación se usa el Perfekt; en textos escritos y narraciones, el Präteritum. Con sein, haben y los modales se usa el Präteritum incluso hablando.",
    },
    {
      t: "rule",
      title: "Verbos regulares (débiles)",
      text: "Raíz + **-te** + terminación. No cambian la vocal.",
      ex: [
        { de: "ich mach**te** · du mach**test** · er mach**te**", es: "hacía / hice" },
        { de: "wir mach**ten** · ihr mach**tet** · sie mach**ten**", es: "hacíamos…" },
        { de: "Die Zeitung berichtet**e** über den Unfall.", es: "El periódico informó del accidente." },
      ],
    },
    { t: "quick", q: "Präteritum de «spielen» (ich):", choices: ["spielte", "spielt", "gespielt"], a: "spielte" },
    {
      t: "table",
      title: "Verbos fuertes (irregulares): cambian la vocal",
      say: "left",
      note: "No hay regla: hay que memorizarlos",
      rows: [
        ["**schreiben** → **schrieb**", "escribir"],
        ["**sprechen** → **sprach**", "hablar"],
        ["**gehen** → **ging**", "ir"],
        ["**sehen** → **sah**", "ver"],
        ["**kommen** → **kam**", "venir"],
        ["**finden** → **fand**", "encontrar"],
      ],
    },
    {
      t: "rule",
      title: "Terminaciones de los fuertes",
      text: "**ich** y **er/sie/es** no llevan terminación. El resto, como siempre.",
      ex: [
        { de: "ich **schrieb** · er **schrieb**", es: "sin terminación" },
        { de: "du schrieb**st** · wir schrieb**en**", es: "-st · -en" },
        { de: "ihr schrieb**t** · sie schrieb**en**", es: "-t · -en" },
      ],
    },
    {
      t: "table",
      title: "Mixtos: vocal cambia y llevan -te",
      say: "left",
      rows: [
        ["**bringen** → **brachte**", "traer"],
        ["**denken** → **dachte**", "pensar"],
        ["**wissen** → **wusste**", "saber"],
        ["**kennen** → **kannte**", "conocer"],
        ["**nennen** → **nannte**", "nombrar"],
      ],
    },
    { t: "quick", q: "«Er ___ nach Hause.» (gehen)", choices: ["ging", "geht", "gegangen"], a: "ging" },
    {
      t: "rule",
      title: "Sein, haben y modales",
      text: "Estos siempre se oyen en Präteritum, también al hablar.",
      ex: [
        { de: "Ich **war** gestern krank.", es: "Ayer estuve enfermo." },
        { de: "Wir **hatten** keine Zeit.", es: "No teníamos tiempo." },
        { de: "Er **musste** arbeiten.", es: "Tenía que trabajar." },
      ],
    },
    {
      t: "tip",
      emoji: "📚",
      text: "Para estudiar los fuertes, aprende **tres formas juntas**: gehen – ging – gegangen. Así tienes Präteritum y Perfekt de golpe. Lee noticias breves en alemán: verás el Präteritum en acción.",
    },
  ],

  "paso-b1-2-plusquamperfekt": [
    { t: "hook", emoji: "⏮️", title: "El pasado del pasado", text: "El **Plusquamperfekt** sitúa una acción **antes** de otra acción pasada: «Ya había comido cuando llegaste»." },
    {
      t: "rule",
      title: "Formación",
      text: "**hatte** o **war** (Präteritum del auxiliar) + **Partizip II**.",
      ex: [
        { de: "Ich **hatte** schon **gegessen**.", es: "Ya había comido." },
        { de: "Er **war** schon **gegangen**.", es: "Ya se había ido." },
        { de: "Wir **hatten** den Film **gesehen**.", es: "Habíamos visto la película." },
      ],
    },
    { t: "quick", q: "«Ya había llegado.»", choices: ["Er war schon angekommen.", "Er hatte schon angekommen.", "Er ist schon angekommen."], a: "Er war schon angekommen.", why: "ankommen usa sein." },
    {
      t: "versus",
      title: "Perfekt frente a Plusquamperfekt",
      aLabel: "Perfekt (hecho reciente)",
      bLabel: "Plusquamperfekt (antes de otro)",
      a: { de: "Ich **habe** gegessen.", es: "He comido." },
      b: { de: "Ich **hatte** gegessen, als du kamst.", es: "Había comido cuando llegaste." },
      why: "El Plusquamperfekt solo tiene sentido si hay otro hecho pasado de referencia.",
    },
    {
      t: "rule",
      title: "nachdem + Plusquamperfekt",
      text: "**nachdem** (después de que) pide Plusquamperfekt en la subordinada y **Präteritum** en la principal.",
      ex: [
        { de: "**Nachdem** ich gegessen **hatte**, ging ich spazieren.", es: "Después de haber comido, salí a pasear." },
        { de: "**Nachdem** er angekommen **war**, rief er an.", es: "Después de llegar, llamó." },
      ],
    },
    { t: "quick", q: "«Nachdem wir gegessen ___, gingen wir.»", choices: ["hatten", "haben", "waren"], a: "hatten" },
    {
      t: "rule",
      title: "bevor y als",
      text: "**bevor** no necesita Plusquamperfekt (se usa el mismo tiempo). **als** puede llevarlo para marcar la anterioridad.",
      ex: [
        { de: "**Bevor** ich ging, **schloss** ich die Tür.", es: "Antes de irme, cerré la puerta." },
        { de: "**Als** ich ankam, **war** der Zug schon **abgefahren**.", es: "Cuando llegué, el tren ya había salido." },
      ],
    },
    {
      t: "table",
      title: "Palabras que acompañan al Plusquamperfekt",
      say: "left",
      rows: [
        ["**schon · bereits**", "ya"],
        ["**noch nicht**", "todavía no"],
        ["**vorher · zuvor**", "antes"],
        ["**nachdem**", "después de que"],
      ],
    },
    {
      t: "tip",
      emoji: "🎬",
      text: "Piensa en una película con flashback: la escena actual va en Präteritum y el flashback, en **Plusquamperfekt**. Así sabes qué ocurrió primero.",
    },
  ],

  "paso-b1-3-relativsaetze": [
    { t: "hook", emoji: "🔗", title: "Oraciones de relativo", text: "Añaden información a un sustantivo: «el profesor **que** me ayudó». Se parecen a «que, quien, el cual» del español." },
    {
      t: "rule",
      title: "El verbo va al final",
      text: "Es una subordinada: coma antes, verbo conjugado **al final**.",
      ex: [
        { de: "Die Universität, **die ich besuche**, ist gut.", es: "La universidad que visito es buena." },
        { de: "Der Kurs, **der morgen beginnt**, ist voll.", es: "El curso que empieza mañana está lleno." },
      ],
    },
    {
      t: "grid",
      title: "Pronombres relativos",
      note: "Casi iguales que el artículo definido. Cambia el genitivo y el dativo plural.",
      cols: ["", "der", "die", "das", "plural"],
      rows: [
        ["Nominativ", "der", "die", "das", "die"],
        ["Akkusativ", "den", "die", "das", "die"],
        ["Dativ", "dem", "der", "dem", "denen"],
        ["Genitiv", "dessen", "deren", "dessen", "deren"],
      ],
    },
    {
      t: "rule",
      title: "El género lo da el sustantivo; el caso, el verbo",
      text: "Pregúntate: **¿de qué sustantivo habla?** (género) y **¿qué función tiene en la frase relativa?** (caso).",
      ex: [
        { de: "Der Mann, **den** ich kenne, …", es: "El hombre al que conozco (Akkusativ: kennen)" },
        { de: "Der Mann, **dem** ich helfe, …", es: "El hombre al que ayudo (Dativ: helfen)" },
        { de: "Der Mann, **der** hier wohnt, …", es: "El hombre que vive aquí (Nominativ: sujeto)" },
      ],
    },
    { t: "quick", q: "«Die Frau, ___ ich helfe, ist nett.»", choices: ["der", "die", "den"], a: "der", why: "helfen + Dativ, femenino: der." },
    {
      t: "rule",
      title: "Con preposición",
      text: "La preposición va **delante** del relativo y decide el caso.",
      ex: [
        { de: "Das ist die Stadt, **in der** ich wohne.", es: "Esa es la ciudad en la que vivo." },
        { de: "Der Freund, **mit dem** ich lerne, …", es: "El amigo con el que estudio, …" },
        { de: "Die Firma, **für die** er arbeitet, …", es: "La empresa para la que trabaja, …" },
      ],
    },
    { t: "quick", q: "«Der Kurs, ___ ich teilnehme…» (teilnehmen an + Dativ)", choices: ["an dem", "an den", "an der"], a: "an dem" },
    {
      t: "rule",
      title: "Genitiv: dessen y deren",
      text: "Significan «cuyo / cuya». No llevan artículo después.",
      ex: [
        { de: "Der Mann, **dessen** Auto kaputt ist, …", es: "El hombre cuyo coche está roto, …" },
        { de: "Die Frau, **deren** Sohn Arzt ist, …", es: "La mujer cuyo hijo es médico, …" },
      ],
    },
    {
      t: "tip",
      emoji: "🧭",
      text: "Receta en tres pasos: **1)** encuentra el sustantivo al que se refiere, **2)** mira su género y número, **3)** averigua el caso por el verbo o la preposición de la frase relativa.",
    },
  ],

  "paso-b1-4-konjunktiv-ii": [
    { t: "hook", emoji: "🌈", title: "Konjunktiv II", text: "El modo de lo **irreal, lo deseado y lo educado**: «Yo vendría», «Si tuviera tiempo», «Quisiera un café»." },
    {
      t: "rule",
      title: "würde + infinitivo",
      text: "La forma más fácil: **würde** (conjugado) + infinitivo al final.",
      ex: [
        { de: "Ich **würde** gern nach Berlin **fahren**.", es: "Me gustaría ir a Berlín." },
        { de: "Wir **würden** früher **kommen**.", es: "Vendríamos antes." },
      ],
    },
    {
      t: "table",
      title: "würde: conjugación",
      say: "none",
      rows: [
        ["ich **würde**", "wir **würden**"],
        ["du **würdest**", "ihr **würdet**"],
        ["er / sie / es **würde**", "sie / Sie **würden**"],
      ],
    },
    {
      t: "table",
      title: "Formas propias (no uses würde con ellas)",
      say: "left",
      note: "Con estos verbos suenan mejor",
      rows: [
        ["**sein** → **wäre**", "sería"],
        ["**haben** → **hätte**", "tendría"],
        ["**können** → **könnte**", "podría"],
        ["**müssen** → **müsste**", "tendría que"],
        ["**wollen** → **wollte**", "querría"],
        ["**dürfen** → **dürfte**", "podría (permiso)"],
      ],
    },
    { t: "quick", q: "«Tendría más tiempo.»", choices: ["Ich hätte mehr Zeit.", "Ich würde mehr Zeit haben.", "Ich habe mehr Zeit."], a: "Ich hätte mehr Zeit.", why: "Con haben se prefiere hätte." },
    {
      t: "rule",
      title: "Frases con wenn: lo irreal",
      text: "**Wenn** + Konjunktiv II (verbo al final), + resultado en Konjunktiv II.",
      ex: [
        { de: "**Wenn** ich Zeit **hätte**, **würde** ich reisen.", es: "Si tuviera tiempo, viajaría." },
        { de: "**Wenn** ich du **wäre**, **würde** ich anrufen.", es: "Si yo fuera tú, llamaría." },
      ],
    },
    { t: "quick", q: "«Si fuera rico, compraría una casa.»", choices: ["Wenn ich reich wäre, würde ich ein Haus kaufen.", "Wenn ich reich bin, kaufe ich ein Haus.", "Wenn ich reich wäre, kaufte ich ein Haus würde."], a: "Wenn ich reich wäre, würde ich ein Haus kaufen." },
    {
      t: "table",
      title: "Cortesía: pedir con suavidad",
      say: "left",
      rows: [
        ["**Ich hätte gern einen Kaffee.**", "Quisiera un café."],
        ["**Könnten Sie mir helfen?**", "¿Podría ayudarme?"],
        ["**Würden Sie bitte das Fenster öffnen?**", "¿Le importaría abrir la ventana?"],
        ["**Dürfte ich Sie etwas fragen?**", "¿Podría preguntarle algo?"],
      ],
    },
    {
      t: "rule",
      title: "Consejos y deseos",
      text: "**Ich würde …** / **An deiner Stelle würde ich …** / **Ich wünschte, …**",
      ex: [
        { de: "**An deiner Stelle würde** ich mehr schlafen.", es: "En tu lugar dormiría más." },
        { de: "Ich **wünschte**, ich **hätte** mehr Zeit.", es: "Ojalá tuviera más tiempo." },
      ],
    },
    {
      t: "tip",
      emoji: "💡",
      text: "Para el pasado («habría hecho») mira la lección **Konjunktiv II del pasado**: hätte / wäre + Partizip II.",
    },
  ],

  "paso-b1-5-passiv": [
    { t: "hook", emoji: "🌱", title: "La voz pasiva", text: "Cuando importa **lo que ocurre**, no quién lo hace: «La basura **se separa**», «El bosque **fue protegido**»." },
    {
      t: "rule",
      title: "Presente: werden + Partizip II",
      text: "**werden** (conjugado) en 2.ª posición + **Partizip II** al final.",
      ex: [
        { de: "Der Müll **wird** **getrennt**.", es: "La basura se separa." },
        { de: "Die Bäume **werden** **gepflanzt**.", es: "Los árboles son plantados." },
      ],
    },
    {
      t: "rule",
      title: "Pasado: wurde + Partizip II",
      text: "**wurde / wurden** + Partizip II. Es el tiempo de las noticias y la historia.",
      ex: [
        { de: "Der Wald **wurde** **geschützt**.", es: "El bosque fue protegido." },
        { de: "Die Flaschen **wurden** **recycelt**.", es: "Las botellas fueron recicladas." },
      ],
    },
    { t: "quick", q: "«Las ventanas fueron cerradas.»", choices: ["Die Fenster wurden geschlossen.", "Die Fenster werden geschlossen.", "Die Fenster sind schließen."], a: "Die Fenster wurden geschlossen." },
    {
      t: "rule",
      title: "El agente con von (personas) y durch (causa)",
      text: "**von + Dativ** para quien actúa. **durch + Akkusativ** para el medio o la causa.",
      ex: [
        { de: "Der Wald wurde **von den Bewohnern** geschützt.", es: "El bosque fue protegido por los habitantes." },
        { de: "Das Haus wurde **durch einen Sturm** zerstört.", es: "La casa fue destruida por una tormenta." },
      ],
    },
    {
      t: "versus",
      title: "Activa frente a pasiva",
      aLabel: "activa",
      bLabel: "pasiva",
      a: { de: "Die Stadt **baut** ein neues Radwegenetz.", es: "La ciudad construye una nueva red de carriles bici." },
      b: { de: "Ein neues Radwegenetz **wird** (von der Stadt) **gebaut**.", es: "Se construye una nueva red de carriles bici." },
      why: "El objeto de la activa pasa a ser sujeto. El agente se puede omitir cuando no importa o no se conoce.",
    },
    {
      t: "table",
      title: "Vocabulario de medio ambiente",
      say: "left",
      rows: [
        ["**der Müll · die Abfälle**", "basura · residuos"],
        ["**recyceln**", "reciclar"],
        ["**der Umweltschutz**", "protección del medio ambiente"],
        ["**die Energie sparen**", "ahorrar energía"],
        ["**erneuerbare Energien**", "energías renovables"],
      ],
    },
    { t: "quick", q: "«El agente (personas) en la pasiva lleva…»", choices: ["von + Dativ", "für + Akkusativ", "mit + Dativ"], a: "von + Dativ" },
    {
      t: "tip",
      emoji: "⚠️",
      text: "**werden** en la pasiva ≠ **werden** del futuro. En la pasiva lleva **Partizip II** (wird gebaut); en el futuro, **infinitivo** (wird bauen).",
    },
  ],

  "paso-b1-6-genitiv": [
    { t: "hook", emoji: "🏠", title: "El Genitiv", text: "El caso de la **posesión** y de las preposiciones formales: «la casa **del vecino**», «a causa **de la fianza**»." },
    {
      t: "grid",
      title: "Artículos en Genitiv",
      cols: ["", "der", "die", "das", "plural"],
      rows: [
        ["Genitiv", "**des** + s", "**der**", "**des** + s", "**der**"],
        ["ein-", "eines + s", "einer", "eines + s", "–"],
        ["mein-", "meines + s", "meiner", "meines + s", "meiner"],
      ],
    },
    {
      t: "rule",
      title: "Masculino y neutro: el sustantivo recibe -s",
      text: "Con **-es** si es de una sílaba o termina en s, ß, x, z.",
      ex: [
        { de: "das Auto **des Mieter**s", es: "el coche del inquilino" },
        { de: "die Höhe **des Hauses**", es: "la altura de la casa" },
        { de: "die Tür **der Wohnung**", es: "la puerta del piso (femenino: sin -s)" },
      ],
    },
    { t: "quick", q: "«El precio ___ Wohnung» (die Wohnung)", choices: ["der", "des", "den"], a: "der" },
    {
      t: "versus",
      title: "Genitiv frente a von + Dativ",
      aLabel: "escrito formal",
      bLabel: "lengua hablada",
      a: { de: "Das ist das Auto **des Nachbarn**.", es: "Ese es el coche del vecino." },
      b: { de: "Das ist das Auto **von dem Nachbarn**.", es: "Ese es el coche del vecino." },
      why: "El Genitiv es más formal y escrito. Al hablar es muy frecuente usar von + Dativ. Ambas son correctas.",
    },
    {
      t: "table",
      title: "Preposiciones con Genitiv",
      say: "left",
      rows: [
        ["**wegen**", "a causa de"],
        ["**trotz**", "a pesar de"],
        ["**während**", "durante"],
        ["**statt · anstatt**", "en lugar de"],
        ["**innerhalb · außerhalb**", "dentro de · fuera de"],
      ],
    },
    {
      t: "rule",
      title: "En frases",
      text: "Las usarás mucho para explicar causas y circunstancias.",
      ex: [
        { de: "**Wegen der Kaution** musste ich lange sparen.", es: "Por la fianza tuve que ahorrar mucho." },
        { de: "**Trotz des Lärms** schläft er gut.", es: "A pesar del ruido duerme bien." },
        { de: "**Während des Umzugs** half mir mein Bruder.", es: "Durante la mudanza me ayudó mi hermano." },
      ],
    },
    { t: "quick", q: "«A pesar de la lluvia»", choices: ["trotz des Regens", "trotz dem Regen", "trotz der Regen"], a: "trotz des Regens" },
    {
      t: "table",
      title: "Vocabulario de vivienda",
      say: "left",
      rows: [
        ["**die Miete · die Kaution**", "alquiler · fianza"],
        ["**der Mieter · der Vermieter**", "inquilino · casero"],
        ["**der Mietvertrag**", "contrato de alquiler"],
        ["**die Nebenkosten**", "gastos de comunidad / suministros"],
        ["**der Umzug**", "la mudanza"],
      ],
    },
    {
      t: "tip",
      emoji: "📝",
      text: "Nombres propios en Genitiv: **Annas Auto** (sin artículo, con -s). Con nombres terminados en s: **Thomas' Auto**.",
    },
  ],

  "paso-b1-7-nebensaetze-obwohl-damit-umzu": [
    { t: "hook", emoji: "💭", title: "Contraste y finalidad", text: "Tres formas de dar sentido a tus frases: **obwohl** (aunque), **damit** (para que) y **um … zu** (para)." },
    {
      t: "rule",
      title: "obwohl = aunque (concesión)",
      text: "Introduce algo que contradice lo esperado. Verbo al final.",
      ex: [
        { de: "Ich bin glücklich, **obwohl** ich viel **arbeite**.", es: "Soy feliz aunque trabajo mucho." },
        { de: "**Obwohl** es **regnet**, gehe ich spazieren.", es: "Aunque llueve, salgo a pasear." },
      ],
    },
    {
      t: "versus",
      title: "obwohl frente a weil",
      aLabel: "obwohl (contra la lógica)",
      bLabel: "weil (según la lógica)",
      a: { de: "Er schläft, **obwohl** er Kaffee getrunken hat.", es: "Duerme aunque ha bebido café." },
      b: { de: "Er schläft, **weil** er müde ist.", es: "Duerme porque está cansado." },
      why: "obwohl explica algo inesperado. weil da la razón normal.",
    },
    { t: "quick", q: "«Aunque estoy cansado, trabajo.»", choices: ["Obwohl ich müde bin, arbeite ich.", "Weil ich müde bin, arbeite ich.", "Obwohl ich bin müde, arbeite ich."], a: "Obwohl ich müde bin, arbeite ich." },
    {
      t: "rule",
      title: "um … zu: mismo sujeto",
      text: "Finalidad con **infinitivo con zu**. Solo si el sujeto es el mismo en las dos partes.",
      ex: [
        { de: "Ich atme tief, **um** mich **zu** beruhigen.", es: "Respiro hondo para calmarme." },
        { de: "Er lernt Deutsch, **um** in Berlin **zu** arbeiten.", es: "Aprende alemán para trabajar en Berlín." },
      ],
    },
    {
      t: "rule",
      title: "damit: sujetos distintos",
      text: "**damit** = «para que», con verbo conjugado al final.",
      ex: [
        { de: "Ich erkläre es, **damit** du dich besser **fühlst**.", es: "Lo explico para que te sientas mejor." },
        { de: "Sie spricht langsam, **damit** wir sie **verstehen**.", es: "Habla despacio para que la entendamos." },
      ],
    },
    { t: "quick", q: "«Lo repito para que lo entiendas.»", choices: ["Ich wiederhole es, damit du es verstehst.", "Ich wiederhole es, um du es zu verstehen.", "Ich wiederhole es, damit zu verstehen."], a: "Ich wiederhole es, damit du es verstehst." },
    {
      t: "versus",
      title: "um … zu frente a damit",
      aLabel: "mismo sujeto",
      bLabel: "sujetos distintos",
      a: { de: "Ich lerne, **um** die Prüfung **zu** bestehen.", es: "Estudio para aprobar el examen." },
      b: { de: "Ich lerne mit dir, **damit** du die Prüfung **bestehst**.", es: "Estudio contigo para que apruebes." },
      why: "Un sujeto → um … zu. Dos sujetos → damit.",
    },
    {
      t: "table",
      title: "Vocabulario de sentimientos",
      say: "left",
      rows: [
        ["**glücklich · traurig**", "feliz · triste"],
        ["**sich ärgern**", "enfadarse"],
        ["**sich freuen**", "alegrarse"],
        ["**Angst haben**", "tener miedo"],
        ["**sich beruhigen**", "calmarse"],
      ],
    },
  ],

  "paso-b1-8-adjektivdeklination-completa": [
    { t: "hook", emoji: "🧩", title: "Adjetivos: las tres declinaciones", text: "La terminación del adjetivo depende de si hay **artículo definido**, **indefinido** o **ninguno**. La clave: algo en la frase debe marcar el caso." },
    {
      t: "rule",
      title: "Declinación débil: der / die / das",
      text: "El artículo ya marca género y caso: el adjetivo suele llevar **-e** o **-en**.",
      ex: [
        { de: "der gut**e** Kaffee", es: "el buen café (Nominativ)" },
        { de: "den gut**en** Kaffee", es: "el buen café (Akkusativ)" },
        { de: "mit dem gut**en** Kaffee", es: "con el buen café (Dativ)" },
      ],
    },
    {
      t: "grid",
      title: "Débil: la tabla completa",
      note: "Solo hay dos terminaciones: -e y -en",
      cols: ["", "m", "f", "n", "plural"],
      rows: [
        ["Nom", "-e", "-e", "-e", "-en"],
        ["Akk", "-en", "-e", "-e", "-en"],
        ["Dat", "-en", "-en", "-en", "-en"],
        ["Gen", "-en", "-en", "-en", "-en"],
      ],
    },
    { t: "quick", q: "mit dem alt___ Mann", choices: ["-en", "-e", "-er"], a: "-en" },
    {
      t: "rule",
      title: "Con ein / mein / kein",
      text: "Donde el artículo **no** muestra género (ein, mein… en m. Nom. y n. Nom./Akk.), el adjetivo lleva **la marca fuerte**.",
      ex: [
        { de: "ein gut**er** Kaffee (m. Nom.)", es: "un buen café" },
        { de: "ein gut**es** Kind (n. Nom.)", es: "un buen niño" },
        { de: "eine gut**e** Idee (f.)", es: "una buena idea" },
      ],
    },
    {
      t: "grid",
      title: "Mixta (ein-): solo cambia en tres casillas",
      cols: ["", "m", "f", "n", "plural"],
      rows: [
        ["Nom", "**-er**", "-e", "**-es**", "-en"],
        ["Akk", "-en", "-e", "**-es**", "-en"],
        ["Dat", "-en", "-en", "-en", "-en"],
      ],
    },
    {
      t: "rule",
      title: "Sin artículo: declinación fuerte",
      text: "El adjetivo toma las terminaciones del artículo definido (**-er, -e, -es, -en…**).",
      ex: [
        { de: "gut**er** Kaffee", es: "buen café (Nominativ)" },
        { de: "mit gut**em** Wetter", es: "con buen tiempo (Dativ)" },
        { de: "frisch**e** Brötchen", es: "panecillos frescos (plural)" },
      ],
    },
    { t: "quick", q: "___ (sin artículo): «con buen tiempo»", choices: ["mit gutem Wetter", "mit guten Wetter", "mit gute Wetter"], a: "mit gutem Wetter" },
    {
      t: "table",
      title: "Cuál usar",
      say: "none",
      rows: [
        ["der / die / das / dieser / jeder", "débil: -e / -en"],
        ["ein / mein / kein", "mixta: -er, -es, solo donde el artículo no marca"],
        ["sin artículo", "fuerte: terminaciones del artículo definido"],
      ],
    },
    {
      t: "tip",
      emoji: "🔍",
      text: "Después de **viele, einige, wenige, mehrere** y de los números el adjetivo es **fuerte**: viele neue Bücher. Después de **alle, beide**: débil: alle neuen Bücher.",
    },
  ],

  "paso-b1-9-verben-mit-praepositionen": [
    { t: "hook", emoji: "🧲", title: "Verbos con preposición fija", text: "Muchos verbos van siempre con la **misma** preposición. No se deducen: hay que aprenderlos **en bloque**, con su caso." },
    {
      t: "table",
      title: "Con Akkusativ",
      say: "left",
      rows: [
        ["**warten auf**", "esperar a"],
        ["**sich interessieren für**", "interesarse por"],
        ["**denken an**", "pensar en"],
        ["**sich freuen auf** (futuro)", "alegrarse por algo que viene"],
        ["**sich freuen über** (presente/pasado)", "alegrarse por algo que ya ha pasado"],
        ["**sich ärgern über**", "enfadarse por"],
      ],
    },
    {
      t: "rule",
      title: "En frases",
      text: "Preposición fija y Akkusativ.",
      ex: [
        { de: "Ich **warte auf** den Bus.", es: "Espero el autobús." },
        { de: "Er **interessiert sich für** Musik.", es: "Se interesa por la música." },
        { de: "Ich **denke an** meine Familie.", es: "Pienso en mi familia." },
      ],
    },
    { t: "quick", q: "«Me intereso por el arte.»", choices: ["Ich interessiere mich für Kunst.", "Ich interessiere mich an Kunst.", "Ich interessiere mich über Kunst."], a: "Ich interessiere mich für Kunst." },
    {
      t: "table",
      title: "Con Dativ",
      say: "left",
      rows: [
        ["**Angst haben vor**", "tener miedo de"],
        ["**träumen von**", "soñar con"],
        ["**sich verabschieden von**", "despedirse de"],
        ["**teilnehmen an**", "participar en"],
        ["**leiden unter**", "sufrir por"],
        ["**sich beschäftigen mit**", "ocuparse de"],
      ],
    },
    {
      t: "versus",
      title: "sich freuen auf ≠ sich freuen über",
      aLabel: "auf = el futuro",
      bLabel: "über = lo presente o pasado",
      a: { de: "Ich **freue mich auf** den Urlaub.", es: "Tengo ganas de las vacaciones (todavía no han llegado)." },
      b: { de: "Ich **freue mich über** das Geschenk.", es: "Me alegra el regalo (ya lo tengo)." },
      why: "Mismo verbo, cambia la preposición según el momento. Es de los errores que más se ven en B1.",
    },
    { t: "quick", q: "«Tengo miedo a los perros.»", choices: ["Ich habe Angst vor Hunden.", "Ich habe Angst von Hunden.", "Ich habe Angst über Hunde."], a: "Ich habe Angst vor Hunden." },
    {
      t: "rule",
      title: "Preguntar: wo(r)- + preposición",
      text: "Para cosas: **wo + preposición** (**wor-** si empieza por vocal). Para personas: preposición + **wen / wem**.",
      ex: [
        { de: "**Worauf** wartest du? — Auf den Zug.", es: "¿Qué esperas?" },
        { de: "**Auf wen** wartest du? — Auf meinen Freund.", es: "¿A quién esperas?" },
        { de: "**Woran** denkst du? — An den Urlaub.", es: "¿En qué piensas?" },
      ],
    },
    {
      t: "rule",
      title: "Responder: da(r)- + preposición",
      text: "Para no repetir una cosa: **da + preposición** (**dar-** si empieza por vocal).",
      ex: [
        { de: "Ich warte **darauf**, dass er anruft.", es: "Espero a que llame." },
        { de: "Ich freue mich **darüber**.", es: "Me alegro de ello." },
        { de: "Ich denke oft **daran**.", es: "Pienso a menudo en ello." },
      ],
    },
    {
      t: "tip",
      emoji: "🗂️",
      text: "Estudia estos verbos con una **frase completa** y su caso: «Ich warte auf **den Bus**» te enseña verbo, preposición y Akkusativ a la vez.",
    },
  ],

  "paso-b1-10-indirekte-fragesaetze": [
    { t: "hook", emoji: "🕵️", title: "Preguntas indirectas", text: "«¿Dónde vive?» se convierte en «No sé **dónde vive**». Educadas y muy frecuentes: el verbo se va al final." },
    {
      t: "rule",
      title: "Con palabra interrogativa (W-Wort)",
      text: "La W-Frage se mantiene como conjunción y el verbo va **al final**.",
      ex: [
        { de: "Wo wohnt er? → Ich weiß nicht, **wo er wohnt**.", es: "No sé dónde vive." },
        { de: "Wann kommt der Zug? → Weißt du, **wann der Zug kommt**?", es: "¿Sabes cuándo llega el tren?" },
      ],
    },
    {
      t: "rule",
      title: "Con ob (sí/no)",
      text: "Si la pregunta original se responde con sí o no, usa **ob** («si»).",
      ex: [
        { de: "Kommst du? → Ich weiß nicht, **ob du kommst**.", es: "No sé si vienes." },
        { de: "Ist das richtig? → Ich frage mich, **ob das richtig ist**.", es: "Me pregunto si es correcto." },
      ],
    },
    { t: "quick", q: "«No sé si tiene tiempo.»", choices: ["Ich weiß nicht, ob er Zeit hat.", "Ich weiß nicht, ob hat er Zeit.", "Ich weiß nicht, dass er Zeit hat."], a: "Ich weiß nicht, ob er Zeit hat." },
    {
      t: "table",
      title: "Frases que introducen la pregunta",
      say: "left",
      rows: [
        ["**Ich weiß nicht, …**", "No sé …"],
        ["**Können Sie mir sagen, …?**", "¿Puede decirme …?"],
        ["**Ich frage mich, …**", "Me pregunto …"],
        ["**Haben Sie eine Ahnung, …?**", "¿Tiene idea de …?"],
        ["**Es interessiert mich, …**", "Me interesa saber …"],
      ],
    },
    {
      t: "versus",
      title: "Directa frente a indirecta",
      aLabel: "directa",
      bLabel: "indirecta (más cortés)",
      a: { de: "Wo ist der Bahnhof?", es: "¿Dónde está la estación?" },
      b: { de: "Können Sie mir sagen, **wo der Bahnhof ist**?", es: "¿Puede decirme dónde está la estación?" },
      why: "La forma indirecta suena más amable con desconocidos. El verbo conjugado va al final.",
    },
    { t: "quick", q: "«¿Puede decirme cuánto cuesta?»", choices: ["Können Sie mir sagen, was es kostet?", "Können Sie mir sagen, was kostet es?", "Können Sie mir sagen, ob was es kostet?"], a: "Können Sie mir sagen, was es kostet?" },
    {
      t: "rule",
      title: "Verbos separables y modales al final",
      text: "El verbo separable se une; en tiempos compuestos, auxiliar al final.",
      ex: [
        { de: "Ich weiß nicht, **wann er ankommt**.", es: "No sé cuándo llega." },
        { de: "Ich weiß nicht, **wann er angekommen ist**.", es: "No sé cuándo ha llegado." },
        { de: "Ich weiß nicht, **was ich machen soll**.", es: "No sé qué debo hacer." },
      ],
    },
    {
      t: "tip",
      emoji: "✨",
      text: "En «**Weißt du, wo er wohnt?**» la frase entera es una pregunta (verbo en 1.ª posición), pero la subordinada mantiene el verbo al final y no lleva signo propio.",
    },
  ],
};
