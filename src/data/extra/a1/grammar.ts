import { c, q, type ExtraDeck, type ExtraStep } from "../types";

/* ───────────── Orden de la frase ───────────── */

export const satzbauStep: ExtraStep = {
  slug: "paso-a1x-satzbau",
  level: "A1",
  after: "paso-a1-4-akkusativ",
  title: "Orden de la frase: el verbo, segundo",
  topic: "Sintaxis",
  step_type: "lesson",
  deckSlug: "a1x-satzbau",
  sections: [
    {
      heading: "Regla de oro",
      body: "En una frase afirmativa el verbo conjugado ocupa SIEMPRE la posición 2. Si empiezas con otra cosa (heute, morgen, in Berlin), el sujeto pasa detrás del verbo: Heute lerne ich Deutsch.",
    },
    {
      heading: "Preguntas",
      body: "Pregunta de sí/no: el verbo va primero (Kommst du?). Pregunta con palabra interrogativa: W-Wort + verbo + sujeto (Wann kommst du?).",
    },
    {
      heading: "Conectores und, aber, oder, denn",
      body: "No cambian el orden: la frase que sigue conserva sujeto + verbo. Ich bleibe zu Hause, denn ich bin krank.",
    },
  ],
  exercises: [
    q("Ordena: «Hoy aprendo alemán.»", ["Heute lerne ich Deutsch.", "Heute ich lerne Deutsch.", "Ich heute lerne Deutsch."], "Heute lerne ich Deutsch.", "El verbo siempre es la 2.ª posición: Heute (1) lerne (2) ich (3)."),
    q("Pregunta de sí/no. ¿Cuál es correcta?", ["Kommst du morgen?", "Du kommst morgen?", "Morgen du kommst?"], "Kommst du morgen?", "En las preguntas de sí/no el verbo va en primer lugar."),
    q("Pregunta con palabra interrogativa:", ["Wann kommst du?", "Wann du kommst?", "Du wann kommst?"], "Wann kommst du?", "W-Wort + verbo + sujeto."),
    q("«Mañana voy a Berlín.»", ["Morgen fahre ich nach Berlin.", "Morgen ich fahre nach Berlin.", "Ich morgen fahre nach Berlin."], "Morgen fahre ich nach Berlin.", "Con «morgen» al inicio, el verbo (fahre) sigue en 2.ª posición y el sujeto va detrás."),
    q("Después de «denn» el orden…", ["no cambia: sujeto + verbo", "lleva el verbo al final", "empieza por el verbo"], "no cambia: sujeto + verbo", "und, aber, oder, denn, sondern no alteran el orden: …, denn ich bin müde."),
    q("«Ich bin müde, ___ ich arbeite viel.»", ["denn", "weil", "dass"], "denn", "denn = porque, con orden normal (ich arbeite). Con weil el verbo iría al final."),
    q("¿Cuál es correcta?", ["Am Samstag besuche ich meine Oma.", "Am Samstag ich besuche meine Oma.", "Am Samstag meine Oma besuche ich."], "Am Samstag besuche ich meine Oma.", "Tras «Am Samstag» (posición 1) va el verbo conjugado (besuche), y luego el sujeto."),
    q("En «Heute lerne ich Deutsch», ¿cuántos elementos preceden al verbo?", ["1", "2", "0"], "1", "Solo «Heute». El verbo es la 2.ª posición, no la 2.ª palabra: delante puede haber un bloque de varias palabras."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "🧩",
      title: "El verbo manda",
      text: "En español movemos casi todo de sitio. En alemán hay una regla fija, la más importante de la sintaxis: **el verbo conjugado va en segunda posición**.",
    },
    {
      t: "rule",
      title: "Frase normal: sujeto, verbo, resto",
      text: "Posición 1 = sujeto. Posición 2 = **verbo**. Después, todo lo demás.",
      ex: [
        { de: "Ich **lerne** Deutsch.", es: "Aprendo alemán." },
        { de: "Anna **wohnt** in Köln.", es: "Anna vive en Colonia." },
        { de: "Wir **trinken** Kaffee.", es: "Bebemos café." },
      ],
    },
    {
      t: "versus",
      title: "Si empiezas por otra cosa, el sujeto se va detrás",
      aLabel: "sujeto primero",
      bLabel: "tiempo primero",
      a: { de: "Ich **lerne** heute Deutsch.", es: "Hoy aprendo alemán." },
      b: { de: "Heute **lerne** ich Deutsch.", es: "Hoy aprendo alemán." },
      why: "Es la misma frase. El verbo no se mueve de la posición 2: lo que cambia es qué va delante. Se llama inversión.",
    },
    {
      t: "tip",
      emoji: "❌",
      text: "Error típico de hispanohablantes: «**Heute ich lerne** Deutsch». En español sí se puede («hoy yo aprendo»). En alemán, **nunca**: tras «Heute» va el verbo.",
    },
    { t: "quick", q: "«Mañana trabajo.» →", choices: ["Morgen arbeite ich.", "Morgen ich arbeite.", "Ich morgen arbeite."], a: "Morgen arbeite ich." },
    {
      t: "rule",
      title: "La posición 1 puede ser un bloque entero",
      text: "Lo que cuenta es la **posición**, no la palabra. Un grupo como «In der Stadt» ocupa la posición 1.",
      ex: [
        { de: "**In der Stadt** wohne ich gern.", es: "Me gusta vivir en la ciudad." },
        { de: "**Am Samstag** besuche ich meine Oma.", es: "El sábado visito a mi abuela." },
        { de: "**Nach der Arbeit** gehe ich nach Hause.", es: "Después del trabajo voy a casa." },
      ],
    },
    {
      t: "rule",
      title: "Preguntas de sí / no: el verbo primero",
      text: "Sin palabra interrogativa, el verbo abre la frase. Se responde **Ja** o **Nein**.",
      ex: [
        { de: "**Kommst** du morgen?", es: "¿Vienes mañana?" },
        { de: "**Sprechen** Sie Deutsch?", es: "¿Habla usted alemán?" },
        { de: "**Hast** du Hunger?", es: "¿Tienes hambre?" },
      ],
    },
    {
      t: "rule",
      title: "Preguntas con W: W-Wort + verbo + sujeto",
      text: "wer, was, wo, woher, wohin, wann, wie, warum… siempre seguidas del verbo.",
      ex: [
        { de: "**Wann** kommst du?", es: "¿Cuándo vienes?" },
        { de: "**Woher** kommen Sie?", es: "¿De dónde viene usted?" },
        { de: "**Warum** lernst du Deutsch?", es: "¿Por qué aprendes alemán?" },
      ],
    },
    { t: "quick", q: "¿Cuál es correcta?", choices: ["Wo wohnst du?", "Wo du wohnst?", "Du wo wohnst?"], a: "Wo wohnst du?" },
    {
      t: "rule",
      title: "Cuatro conectores que no cambian nada",
      text: "**und** (y), **aber** (pero), **oder** (o), **denn** (porque) y **sondern** (sino) unen dos frases completas sin alterar su orden.",
      ex: [
        { de: "Ich lerne Deutsch, **und** meine Frau lernt Englisch.", es: "Aprendo alemán y mi mujer aprende inglés." },
        { de: "Ich bin müde, **aber** ich arbeite weiter.", es: "Estoy cansado, pero sigo trabajando." },
        { de: "Ich bleibe zu Hause, **denn** ich bin krank.", es: "Me quedo en casa porque estoy enfermo." },
      ],
    },
    {
      t: "tip",
      emoji: "🔎",
      text: "**denn** ≠ **weil**. Los dos significan «porque», pero con **denn** el orden es normal; con **weil** el verbo se va al final (lo verás en A2).",
    },
    {
      t: "rule",
      title: "Tiempo antes que lugar",
      text: "Cuando hay hora y lugar en la misma frase, lo habitual es **tiempo → lugar**. Ayuda a sonar natural.",
      ex: [
        { de: "Ich fahre **morgen nach Berlin**.", es: "Mañana voy a Berlín." },
        { de: "Wir treffen uns **um acht im Café**.", es: "Quedamos a las ocho en el café." },
      ],
    },
    { t: "quick", q: "«Ich bin müde, ___ ich arbeite viel.»", choices: ["denn", "weil", "dass"], a: "denn", why: "Con denn el orden no cambia." },
    { t: "quick", q: "¿Qué palabra ocupa la posición 2 en «Heute lerne ich Deutsch»?", choices: ["lerne", "ich", "Heute"], a: "lerne" },
  ],
};

export const satzbauDeck: ExtraDeck = {
  slug: "a1x-satzbau",
  level: "A1",
  title: "Frases para practicar el orden",
  topic: "Sintaxis",
  description: "Verbos de uso diario dentro de frases con el verbo en segunda posición.",
  cards: [
    c(null, "lernen", "aprender / estudiar", "Heute lerne ich Deutsch.", "Hoy aprendo alemán.", "verbo"),
    c(null, "wohnen", "vivir (residir)", "In Madrid wohne ich seit zwei Jahren.", "En Madrid vivo desde hace dos años.", "verbo"),
    c(null, "arbeiten", "trabajar", "Morgen arbeite ich von neun bis fünf.", "Mañana trabajo de nueve a cinco.", "verbo"),
    c(null, "kommen", "venir", "Kommst du heute Abend?", "¿Vienes esta noche?", "verbo"),
    c(null, "fahren", "ir (en vehículo)", "Am Wochenende fahren wir nach Hamburg.", "El fin de semana vamos a Hamburgo.", "verbo"),
    c(null, "besuchen", "visitar", "Am Samstag besuche ich meine Oma.", "El sábado visito a mi abuela.", "verbo"),
    c(null, "kochen", "cocinar", "Heute koche ich Nudeln.", "Hoy cocino pasta.", "verbo"),
    c(null, "bleiben", "quedarse", "Ich bleibe zu Hause, denn ich bin krank.", "Me quedo en casa porque estoy enfermo.", "verbo"),
    c(null, "treffen", "encontrar / quedar con", "Wann treffen wir uns?", "¿Cuándo quedamos?", "verbo"),
    c(null, "fragen", "preguntar", "Warum fragst du so viel?", "¿Por qué preguntas tanto?", "verbo"),
  ],
};

/* ───────────── Verbos separables ───────────── */

export const trennbareStep: ExtraStep = {
  slug: "paso-a1x-trennbare-verben",
  level: "A1",
  after: "paso-a1-9-modalverben",
  title: "Verbos separables: aufstehen, einkaufen, anrufen",
  topic: "Verbos",
  step_type: "lesson",
  deckSlug: "a1x-trennbare",
  sections: [
    {
      heading: "Qué son",
      body: "Verbos con un prefijo que se separa y va al final de la frase: aufstehen → Ich stehe um 7 Uhr auf. El prefijo (auf, an, ein, aus, mit, zu, ab...) lleva el acento.",
    },
    {
      heading: "Con modales y en infinitivo",
      body: "Con un modal o en el infinitivo no se separan: Ich muss um 7 Uhr aufstehen.",
    },
    {
      heading: "No separables",
      body: "Los prefijos be-, ge-, er-, ver-, zer-, ent-, emp- y miss- nunca se separan: Ich verstehe dich.",
    },
  ],
  exercises: [
    q("«Me levanto a las 7.»", ["Ich stehe um 7 Uhr auf.", "Ich aufstehe um 7 Uhr.", "Ich stehe auf um 7 Uhr."], "Ich stehe um 7 Uhr auf.", "El prefijo auf- se separa y va al final de la frase."),
    q("«Tengo que levantarme temprano.»", ["Ich muss früh aufstehen.", "Ich muss früh auf stehen.", "Ich stehe früh auf muss."], "Ich muss früh aufstehen.", "Con un modal, el verbo va en infinitivo al final y se mantiene entero."),
    q("«Llamo a mi madre.» (anrufen)", ["Ich rufe meine Mutter an.", "Ich anrufe meine Mutter.", "Ich rufe an meine Mutter."], "Ich rufe meine Mutter an.", "an- va al final: Ich rufe … an."),
    q("¿Cuál de estos verbos NO es separable?", ["verstehen", "einkaufen", "aussteigen"], "verstehen", "ver- es un prefijo inseparable: Ich verstehe dich."),
    q("«Wann ___ der Zug ___?» (ankommen)", ["kommt … an", "ankommt", "kommt an"], "kommt … an", "Wann kommt der Zug an? El prefijo an se coloca al final."),
    q("Pregunta: «¿Vienes (con nosotros)?» (mitkommen)", ["Kommst du mit?", "Mitkommst du?", "Du kommst?"], "Kommst du mit?", "mit- se separa: Kommst du mit?"),
    q("Imperativo de «aufmachen»: «¡Abre la puerta!»", ["Mach die Tür auf!", "Aufmach die Tür!", "Mach auf die Tür!"], "Mach die Tür auf!", "En el imperativo el prefijo también va al final."),
    q("¿Dónde suena el acento en «aufstehen»?", ["AUF-stehen", "auf-STEHEN"], "AUF-stehen", "En los separables el acento cae en el prefijo; en los inseparables, en la raíz (verSTEhen)."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "✂️",
      title: "Verbos que se parten en dos",
      text: "Muchos verbos de la vida diaria (levantarse, llamar, comprar, llegar) llevan un prefijo que **se separa** y viaja al final de la frase.",
    },
    {
      t: "rule",
      title: "Se parten: la raíz queda en la posición 2",
      text: "El verbo conjugado va en la posición 2 y el **prefijo se va al final**.",
      ex: [
        { de: "Ich **stehe** um 7 Uhr **auf**.", es: "Me levanto a las 7. (aufstehen)" },
        { de: "Wir **kaufen** im Supermarkt **ein**.", es: "Compramos en el supermercado. (einkaufen)" },
        { de: "Er **ruft** seine Mutter **an**.", es: "Él llama a su madre. (anrufen)" },
      ],
    },
    {
      t: "table",
      title: "Los más útiles",
      say: "left",
      note: "Toca para oír el infinitivo",
      rows: [
        ["**aufstehen**", "levantarse"],
        ["**einkaufen**", "hacer la compra"],
        ["**anrufen**", "llamar por teléfono"],
        ["**fernsehen**", "ver la tele"],
        ["**ankommen**", "llegar"],
        ["**abfahren**", "salir (un tren, un coche)"],
        ["**mitkommen**", "venir con alguien"],
        ["**anfangen**", "empezar"],
        ["**einladen**", "invitar"],
        ["**aufräumen**", "ordenar, recoger"],
      ],
    },
    { t: "quick", q: "«Ich ___ um 6 Uhr ___.» (aufstehen)", choices: ["stehe … auf", "aufstehe", "stehe auf"], a: "stehe … auf" },
    {
      t: "rule",
      title: "Con modales, vuelven a unirse",
      text: "Si hay **können, müssen, wollen, möchten…**, el verbo se queda **entero en infinitivo**, al final.",
      ex: [
        { de: "Ich **muss** früh **aufstehen**.", es: "Tengo que levantarme temprano." },
        { de: "Wir **wollen** heute **einkaufen**.", es: "Hoy queremos hacer la compra." },
        { de: "**Kannst** du mich später **anrufen**?", es: "¿Puedes llamarme luego?" },
      ],
    },
    {
      t: "versus",
      title: "Ejemplo con y sin modal",
      aLabel: "sin modal",
      bLabel: "con modal",
      a: { de: "Ich **rufe** dich morgen **an**.", es: "Te llamo mañana." },
      b: { de: "Ich **will** dich morgen **anrufen**.", es: "Quiero llamarte mañana." },
      why: "Sin modal el verbo se parte. Con modal, el modal es el verbo conjugado y el otro va entero en infinitivo.",
    },
    {
      t: "rule",
      title: "Preguntas e imperativo",
      text: "El prefijo también va al final en preguntas y órdenes.",
      ex: [
        { de: "Wann **kommt** der Zug **an**?", es: "¿Cuándo llega el tren?" },
        { de: "**Kommst** du **mit**?", es: "¿Vienes?" },
        { de: "**Mach** bitte die Tür **zu**!", es: "¡Cierra la puerta, por favor!" },
      ],
    },
    {
      t: "tip",
      emoji: "⚠️",
      text: "Si el prefijo es **be-, ge-, er-, ver-, zer-, ent-, emp-** o **miss-**, el verbo **no se separa**: **Ich verstehe dich**, **Er bekommt ein Paket**. Se distinguen también por el acento: **AUF**stehen, pero ver**STEH**en.",
    },
    { t: "quick", q: "¿Cuál NO se separa?", choices: ["bekommen", "mitkommen", "ankommen"], a: "bekommen", why: "be- es inseparable: Ich bekomme ein Paket." },
    {
      t: "rule",
      title: "Perfekt: la -ge- va en medio",
      text: "En el participio, la **-ge-** se coloca entre el prefijo y la raíz: **auf-ge-standen**, **ein-ge-kauft**.",
      ex: [
        { de: "Ich **bin** um 7 Uhr **aufgestanden**.", es: "Me levanté a las 7." },
        { de: "Wir **haben** gestern **eingekauft**.", es: "Ayer hicimos la compra." },
      ],
    },
    {
      t: "table",
      title: "Mi rutina de un día",
      say: "left",
      rows: [
        ["Ich **stehe** um 7 Uhr **auf**.", "Me levanto a las 7."],
        ["Ich **frühstücke** um 8 Uhr.", "Desayuno a las 8."],
        ["Ich **fahre** um halb neun **ab**.", "Salgo a las 8:30."],
        ["Ich **kaufe** nach der Arbeit **ein**.", "Hago la compra tras el trabajo."],
        ["Ich **sehe** abends **fern**.", "Por la noche veo la tele."],
      ],
    },
    { t: "quick", q: "«Ich ___ dich heute Abend ___.» (anrufen)", choices: ["rufe … an", "anrufe", "rufe an"], a: "rufe … an" },
  ],
};

export const trennbareDeck: ExtraDeck = {
  slug: "a1x-trennbare",
  level: "A1",
  title: "Verbos separables del día a día",
  topic: "Verbos",
  description: "Rutina diaria con verbos con prefijo separable.",
  cards: [
    c(null, "aufstehen", "levantarse", "Ich stehe um sieben Uhr auf.", "Me levanto a las siete.", "separable"),
    c(null, "einkaufen", "hacer la compra", "Wir kaufen am Samstag ein.", "Hacemos la compra el sábado.", "separable"),
    c(null, "anrufen", "llamar por teléfono", "Ich rufe dich später an.", "Te llamo luego.", "separable"),
    c(null, "fernsehen", "ver la televisión", "Abends sehen wir fern.", "Por la noche vemos la tele.", "separable"),
    c(null, "ankommen", "llegar", "Der Zug kommt um acht Uhr an.", "El tren llega a las ocho.", "separable"),
    c(null, "abfahren", "salir (transporte)", "Der Bus fährt in fünf Minuten ab.", "El autobús sale en cinco minutos.", "separable"),
    c(null, "mitkommen", "venir con alguien", "Kommst du mit ins Kino?", "¿Vienes al cine?", "separable"),
    c(null, "anfangen", "empezar", "Der Kurs fängt um neun Uhr an.", "El curso empieza a las nueve.", "separable"),
    c(null, "einladen", "invitar", "Ich lade dich zum Essen ein.", "Te invito a comer.", "separable"),
    c(null, "aufräumen", "ordenar", "Du musst dein Zimmer aufräumen.", "Tienes que ordenar tu habitación.", "separable"),
    c(null, "aussteigen", "bajarse", "Wir steigen am Hauptbahnhof aus.", "Nos bajamos en la estación central.", "separable"),
    c(null, "zumachen", "cerrar", "Mach bitte die Tür zu.", "Cierra la puerta, por favor.", "separable"),
  ],
};
