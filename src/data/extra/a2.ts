import { c, q, type ExtraDeck, type ExtraPack, type ExtraStep } from "./types";

/* ───────────── Preposiciones con Dativ ───────────── */

const dativPraepStep: ExtraStep = {
  slug: "paso-a2x-dativ-praepositionen",
  level: "A2",
  after: "paso-a2-1-dativ",
  title: "Preposiciones que siempre piden Dativ",
  topic: "Preposiciones",
  step_type: "lesson",
  deckSlug: "a2x-dativ-praep",
  sections: [
    {
      heading: "Las siete de siempre",
      body: "aus, bei, mit, nach, seit, von, zu: tras ellas, siempre Dativ (dem, der, dem, den + -n). Truco: «aus bei mit nach seit von zu».",
    },
    {
      heading: "Contracciones",
      body: "zu + dem = zum, zu + der = zur, bei + dem = beim, von + dem = vom. Son lo normal en la lengua diaria: zum Arzt, zur Arbeit, beim Bäcker, vom Bahnhof.",
    },
    {
      heading: "Trampas",
      body: "nach Hause (ir a casa) ≠ zu Hause (estar en casa). mit dem Bus (en autobús). seit + presente: Ich wohne seit zwei Jahren hier.",
    },
  ],
  exercises: [
    q("«Voy al médico.»", ["Ich gehe zum Arzt.", "Ich gehe zu den Arzt.", "Ich gehe zu Arzt."], "Ich gehe zum Arzt.", "zu + dem = zum (der Arzt es masculino, Dativ: dem)."),
    q("«Voy en autobús al trabajo.»", ["Ich fahre mit dem Bus zur Arbeit.", "Ich fahre im Bus zur Arbeit.", "Ich fahre mit der Bus zur Arbeit."], "Ich fahre mit dem Bus zur Arbeit.", "mit + Dativ para el medio de transporte; zur = zu + der (die Arbeit)."),
    q("«Estoy en casa.»", ["Ich bin zu Hause.", "Ich bin nach Hause.", "Ich bin in Haus."], "Ich bin zu Hause.", "zu Hause = en casa (lugar). nach Hause = a casa (dirección)."),
    q("«Voy a casa.»", ["Ich gehe nach Hause.", "Ich gehe zu Hause.", "Ich gehe zum Hause."], "Ich gehe nach Hause.", "Con movimiento hacia casa: nach Hause."),
    q("«Vivo aquí desde hace dos años.»", ["Ich wohne seit zwei Jahren hier.", "Ich wohne seit zwei Jahre hier.", "Ich habe seit zwei Jahren hier gewohnt."], "Ich wohne seit zwei Jahren hier.", "seit + Dativ y verbo en presente. Jahr → Jahren (plural en Dativ con -n)."),
    q("«Hablo con mi amigo.»", ["Ich spreche mit meinem Freund.", "Ich spreche mit mein Freund.", "Ich spreche mit meinen Freund."], "Ich spreche mit meinem Freund.", "mit pide Dativ: mein Freund → meinem Freund."),
    q("«Soy de Colombia.»", ["Ich komme aus Kolumbien.", "Ich komme von Kolumbien.", "Ich komme nach Kolumbien."], "Ich komme aus Kolumbien.", "Para el origen: aus + país."),
    q("¿Cuál de estas preposiciones NO pide siempre Dativ?", ["für", "mit", "von"], "für", "für siempre va con Akkusativ: für mich, für den Mann."),
    q("«Estoy en la panadería.» (bei)", ["Ich bin beim Bäcker.", "Ich bin zum Bäcker.", "Ich bin nach dem Bäcker."], "Ich bin beim Bäcker.", "bei + dem = beim: estar en casa de alguien / en un negocio. zum = ir hacia allí."),
    q("«Después de la clase vamos a comer.»", ["Nach dem Unterricht essen wir.", "Nach der Unterricht essen wir.", "Nach den Unterricht essen wir."], "Nach dem Unterricht essen wir.", "der Unterricht es masculino: Dativ dem."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "🔑",
      title: "Siete palabras, un caso",
      text: "Hay preposiciones que siempre llevan **Dativ**, sin excepción. Si las conoces, la mitad de las dudas con el Dativ desaparecen.",
    },
    {
      t: "points",
      title: "Apréndelas como un conjuro",
      items: ["**aus · bei · mit · nach · seit · von · zu**", "Siempre van con Dativ.", "Repítelas hasta que suenen solas."],
    },
    {
      t: "grid",
      title: "El Dativ en un vistazo",
      note: "Los artículos que usarás después de estas preposiciones",
      cols: ["", "masculino", "femenino", "neutro", "plural"],
      rows: [
        ["**der / die / das**", "**dem**", "**der**", "**dem**", "**den** + n"],
        ["**ein / eine**", "**einem**", "**einer**", "**einem**", "—"],
        ["**mein**", "**meinem**", "**meiner**", "**meinem**", "**meinen** + n"],
      ],
    },
    {
      t: "rule",
      title: "mit = con y medio de transporte",
      text: "En español decimos «en autobús». En alemán se dice **con**: **mit dem Bus**.",
      ex: [
        { de: "Ich fahre **mit dem** Bus.", es: "Voy en autobús." },
        { de: "Ich spreche **mit meiner** Chefin.", es: "Hablo con mi jefa." },
        { de: "Wir reisen **mit dem** Zug.", es: "Viajamos en tren." },
      ],
    },
    {
      t: "rule",
      title: "aus y von: origen",
      text: "**aus** = procedencia de un lugar o país. **von** = de una persona o punto de partida.",
      ex: [
        { de: "Ich komme **aus** Spanien.", es: "Soy de España." },
        { de: "Der Zug kommt **aus** Hamburg.", es: "El tren viene de Hamburgo." },
        { de: "Das Geschenk ist **von** meiner Mutter.", es: "El regalo es de mi madre." },
        { de: "Wir arbeiten **von** 9 bis 17 Uhr.", es: "Trabajamos de 9 a 17." },
      ],
    },
    {
      t: "rule",
      title: "zu y nach: hacia dónde",
      text: "**zu** = hacia personas y lugares con artículo. **nach** = ciudades, países sin artículo y «después de».",
      ex: [
        { de: "Ich gehe **zum** Arzt.", es: "Voy al médico." },
        { de: "Wir fahren **nach** Berlin.", es: "Vamos a Berlín." },
        { de: "**Nach dem** Essen trinke ich Kaffee.", es: "Después de comer tomo café." },
      ],
    },
    {
      t: "versus",
      title: "zu Hause ≠ nach Hause",
      aLabel: "estar en casa",
      bLabel: "ir a casa",
      a: { de: "Ich bin **zu Hause**.", es: "Estoy en casa." },
      b: { de: "Ich gehe **nach Hause**.", es: "Voy a casa." },
      why: "Parecen lo mismo pero no: zu Hause = lugar donde estás; nach Hause = dirección hacia donde vas.",
    },
    { t: "quick", q: "«Voy a casa.»", choices: ["Ich gehe nach Hause.", "Ich gehe zu Hause."], a: "Ich gehe nach Hause." },
    {
      t: "rule",
      title: "bei: en casa de, en el trabajo de",
      text: "**bei** = «en casa de» alguien o «en» una empresa o negocio. No indica movimiento.",
      ex: [
        { de: "Ich wohne **bei** meiner Oma.", es: "Vivo en casa de mi abuela." },
        { de: "Er arbeitet **bei** Siemens.", es: "Trabaja en Siemens." },
        { de: "Wir sind **beim** Bäcker.", es: "Estamos en la panadería." },
      ],
    },
    {
      t: "rule",
      title: "seit: desde hace (con presente)",
      text: "**seit** + Dativ y el verbo **en presente**, no en pasado.",
      ex: [
        { de: "Ich wohne **seit** zwei Jahren in Köln.", es: "Vivo en Colonia desde hace dos años." },
        { de: "Ich lerne **seit** Januar Deutsch.", es: "Aprendo alemán desde enero." },
      ],
    },
    {
      t: "table",
      title: "Contracciones habituales",
      say: "left",
      note: "En la lengua hablada casi siempre se contraen",
      rows: [
        ["**zu dem** → **zum**", "zum Arzt, zum Bahnhof"],
        ["**zu der** → **zur**", "zur Arbeit, zur Schule"],
        ["**bei dem** → **beim**", "beim Bäcker, beim Arzt"],
        ["**von dem** → **vom**", "vom Bahnhof"],
      ],
    },
    {
      t: "tip",
      emoji: "⚠️",
      text: "**zum Arzt** = ir al médico (movimiento). **beim Arzt** = estar en el médico. La misma diferencia que **zu** (hacia) y **bei** (en).",
    },
    { t: "quick", q: "«Vengo de la estación.»", choices: ["Ich komme vom Bahnhof.", "Ich komme zum Bahnhof.", "Ich komme beim Bahnhof."], a: "Ich komme vom Bahnhof." },
    { t: "quick", q: "«___ dem Unterricht gehe ich nach Hause.»", choices: ["Nach", "Mit", "Seit"], a: "Nach" },
    { t: "quick", q: "¿Cuál siempre va con Akkusativ?", choices: ["für", "mit", "bei"], a: "für", why: "für, durch, gegen, ohne, um → Akkusativ." },
  ],
};

const dativPraepDeck: ExtraDeck = {
  slug: "a2x-dativ-praep",
  level: "A2",
  title: "Lugares y transporte con preposiciones",
  topic: "Preposiciones",
  description: "Sustantivos de la vida diaria en frases con aus, bei, mit, nach, seit, von y zu.",
  cards: [
    c("der", "Arzt", "médico", "Ich gehe heute zum Arzt.", "Hoy voy al médico.", "lugares"),
    c("der", "Bäcker", "panadero / panadería", "Ich bin gerade beim Bäcker.", "Ahora estoy en la panadería.", "lugares"),
    c("der", "Bahnhof", "estación de tren", "Wir treffen uns am Bahnhof.", "Quedamos en la estación.", "lugares"),
    c("die", "Arbeit", "trabajo", "Ich fahre mit dem Rad zur Arbeit.", "Voy en bici al trabajo.", "lugares"),
    c("die", "Schule", "escuela", "Die Kinder gehen zur Schule.", "Los niños van al colegio.", "lugares"),
    c("der", "Bus", "autobús", "Ich fahre mit dem Bus.", "Voy en autobús.", "transporte"),
    c("der", "Zug", "tren", "Wir reisen mit dem Zug nach München.", "Viajamos en tren a Múnich.", "transporte"),
    c("das", "Rad", "bici", "Er fährt mit dem Rad zum Supermarkt.", "Va en bici al supermercado.", "transporte"),
    c("die", "Familie", "familia", "Ich wohne bei meiner Familie.", "Vivo con mi familia.", "personas"),
    c("das", "Essen", "comida / comer", "Nach dem Essen gehen wir spazieren.", "Después de comer damos un paseo.", "tiempo"),
    c("der", "Unterricht", "clase", "Nach dem Unterricht gehe ich nach Hause.", "Después de clase voy a casa.", "tiempo"),
    c("das", "Jahr", "año", "Ich wohne seit einem Jahr hier.", "Vivo aquí desde hace un año.", "tiempo"),
  ],
};

/* ───────────── Palabras que se confunden ───────────── */

const verwechslungStep: ExtraStep = {
  slug: "paso-a2x-verwechslung",
  level: "A2",
  after: "paso-a2-8-nebensaetze",
  title: "Palabras que se confunden y falsos amigos",
  topic: "Errores frecuentes",
  step_type: "lesson",
  deckSlug: "a2x-verwechslung",
  sections: [
    {
      heading: "das / dass",
      body: "das = artículo o pronombre (se puede sustituir por dieses o welches). dass = conjunción («que») y el verbo va al final: Ich weiß, dass du müde bist.",
    },
    {
      heading: "seit / seid, wann / wenn / als",
      body: "seit = desde. seid = ihr seid (vosotros sois). wann = cuándo (pregunta). wenn = si o cuando (repetido). als = cuando (una vez, en pasado).",
    },
    {
      heading: "Falsos amigos",
      body: "Gift = veneno. bald = pronto. also = así que. fast = casi. Chef = jefe. Rat = consejo. Handy = móvil.",
    },
  ],
  exercises: [
    q("«Sé que estás cansado.»", ["Ich weiß, dass du müde bist.", "Ich weiß, das du müde bist.", "Ich weiß, dass du bist müde."], "Ich weiß, dass du müde bist.", "dass es la conjunción «que» y manda el verbo al final de la subordinada."),
    q("«El libro que leo es interesante.»", ["Das Buch, das ich lese, ist interessant.", "Das Buch, dass ich lese, ist interessant.", "Das Buch, was ich lese, ist interessant."], "Das Buch, das ich lese, ist interessant.", "Aquí das es pronombre relativo (puedes cambiarlo por «welches»), con una sola s."),
    q("«Vosotros ___ muy amables.»", ["seid", "seit", "sind"], "seid", "ihr seid = vosotros sois. seit es la preposición «desde»."),
    q("«Vivo aquí ___ 2020.»", ["seit", "seid", "sind"], "seit", "seit + fecha = desde: seit 2020."),
    q("«¿___ kommst du?» (¿cuándo?)", ["Wann", "Wenn", "Als"], "Wann", "wann = pregunta por la hora o el momento."),
    q("«___ ich Kind war, wohnte ich in Madrid.» (una vez, en pasado)", ["Als", "Wenn", "Wann"], "Als", "als se usa para un momento concreto del pasado."),
    q("«___ ich Zeit habe, rufe ich dich an.» (si / cuando)", ["Wenn", "Wann", "Als"], "Wenn", "wenn = si / cuando (condición o repetición)."),
    q("«Man spricht hier Deutsch.» ¿Qué significa «man»?", ["se / uno", "hombre", "mi"], "se / uno", "man = se, uno (sujeto impersonal). der Mann = el hombre."),
    q("«Das Gift ist gefährlich.» ¿Qué es «Gift»?", ["veneno", "regalo", "pastel"], "veneno", "Falso amigo: Gift = veneno. Un regalo es das Geschenk."),
    q("«Ich komme bald.»", ["Llego pronto.", "Llego calvo.", "Llego tarde."], "Llego pronto.", "bald = pronto. Calvo es kahl."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "🪤",
      title: "Parejas que se confunden hasta los nativos",
      text: "Algunas palabras suenan igual o se parecen tanto que cuesta distinguirlas. Estas son las que más puntos quitan en un examen.",
    },
    {
      t: "versus",
      title: "das ≠ dass",
      aLabel: "das (artículo o pronombre)",
      bLabel: "dass (que)",
      a: { de: "**Das** ist **das** Buch, **das** ich lese.", es: "Ese es el libro que leo." },
      b: { de: "Ich weiß, **dass** du müde bist.", es: "Sé que estás cansado." },
      why: "Truco: si puedes sustituirlo por «dieses», «welches» o «jenes», escribe das (una s). Si es el «que» que introduce una frase, escribe dass (dos s) y el verbo va al final.",
    },
    { t: "quick", q: "«Ich glaube, ___ er recht hat.»", choices: ["dass", "das"], a: "dass" },
    { t: "quick", q: "«Wie heißt ___ Mädchen?»", choices: ["das", "dass"], a: "das" },
    {
      t: "versus",
      title: "seit ≠ seid",
      aLabel: "seit (desde)",
      bLabel: "seid (vosotros sois)",
      a: { de: "Ich wohne **seit** 2020 hier.", es: "Vivo aquí desde 2020." },
      b: { de: "Ihr **seid** sehr nett.", es: "Vosotros sois muy amables." },
      why: "seid es la forma de sein para ihr. seit es una preposición de tiempo. Suenan idéntico.",
    },
    {
      t: "table",
      title: "wann · wenn · als: «cuándo»",
      say: "none",
      rows: [
        ["**wann**", "pregunta: **Wann** kommst du? (¿cuándo?)"],
        ["**wenn**", "si / siempre que: **Wenn** ich Zeit habe… · Immer, **wenn** es regnet…"],
        ["**als**", "una vez en el pasado: **Als** ich Kind war…"],
      ],
    },
    {
      t: "rule",
      title: "Ejemplos que lo aclaran",
      text: "Con **wenn** y **als** el verbo va al final.",
      ex: [
        { de: "**Wann** beginnt der Kurs?", es: "¿Cuándo empieza el curso?" },
        { de: "**Wenn** es regnet, bleibe ich zu Hause.", es: "Si llueve, me quedo en casa." },
        { de: "**Als** ich in Berlin wohnte, hatte ich ein Rad.", es: "Cuando vivía en Berlín, tenía una bici." },
      ],
    },
    { t: "quick", q: "«___ kommst du?» (¿cuándo vienes?)", choices: ["Wann", "Wenn", "Als"], a: "Wann" },
    {
      t: "versus",
      title: "man ≠ Mann",
      aLabel: "man (se, uno)",
      bLabel: "der Mann (hombre)",
      a: { de: "**Man** spricht hier Deutsch.", es: "Aquí se habla alemán." },
      b: { de: "Der **Mann** ist Lehrer.", es: "El hombre es profesor." },
      why: "man con una n es un pronombre impersonal, como «se» o «uno». Mann con dos n es «hombre».",
    },
    {
      t: "rule",
      title: "viel o viele",
      text: "**viel** (sin -e) con cosas no contables (singular). **viele** con plural contable.",
      ex: [
        { de: "Ich habe **viel** Zeit.", es: "Tengo mucho tiempo." },
        { de: "Ich habe **viele** Freunde.", es: "Tengo muchos amigos." },
        { de: "Es gibt **viel** Wasser.", es: "Hay mucha agua." },
      ],
    },
    {
      t: "table",
      title: "Falsos amigos con el español",
      say: "left",
      note: "Cuidado: suenan a una cosa y son otra",
      rows: [
        ["**das Gift**", "veneno (no regalo)"],
        ["**bald**", "pronto (no calvo)"],
        ["**also**", "así que (no «también»)"],
        ["**fast**", "casi (no rápido)"],
        ["**der Chef**", "el jefe (no el cocinero)"],
        ["**der Rat**", "el consejo (no la rata)"],
        ["**das Handy**", "el móvil"],
      ],
    },
    {
      t: "tip",
      emoji: "🧠",
      text: "Para «también» usa **auch**. **also** significa «por lo tanto / así que»: **Ich bin müde, also gehe ich schlafen.** (Estoy cansado, así que me voy a dormir.)",
    },
    { t: "quick", q: "«Das Gift ist gefährlich.» Gift es…", choices: ["veneno", "regalo", "pasta"], a: "veneno" },
    { t: "quick", q: "«Ich bin ___ fertig.» (casi listo)", choices: ["fast", "also", "bald"], a: "fast", why: "fast = casi." },
  ],
};

const verwechslungDeck: ExtraDeck = {
  slug: "a2x-verwechslung",
  level: "A2",
  title: "Falsos amigos y parejas confusas",
  topic: "Errores frecuentes",
  description: "Palabras que los hispanohablantes confunden con mucha frecuencia.",
  cards: [
    c("das", "Gift", "veneno", "Vorsicht, das ist Gift!", "¡Cuidado, eso es veneno!", "falso amigo"),
    c(null, "bald", "pronto", "Wir sehen uns bald.", "Nos vemos pronto.", "falso amigo"),
    c(null, "also", "así que, por tanto", "Es regnet, also bleibe ich zu Hause.", "Llueve, así que me quedo en casa.", "falso amigo"),
    c(null, "fast", "casi", "Ich bin fast fertig.", "Estoy casi listo.", "falso amigo"),
    c("der", "Chef", "jefe", "Mein Chef ist sehr nett.", "Mi jefe es muy amable.", "falso amigo"),
    c("der", "Rat", "consejo", "Danke für deinen Rat!", "¡Gracias por tu consejo!", "falso amigo"),
    c("das", "Handy", "móvil", "Wo ist mein Handy?", "¿Dónde está mi móvil?", "falso amigo"),
    c(null, "man", "se / uno", "Hier spricht man Deutsch.", "Aquí se habla alemán.", "pronombre"),
    c("der", "Mann", "hombre", "Der Mann wartet am Bahnhof.", "El hombre espera en la estación.", "sustantivo"),
    c(null, "wann", "cuándo", "Wann kommt der Zug?", "¿Cuándo llega el tren?", "pregunta"),
    c(null, "wenn", "si / cuando", "Wenn ich Zeit habe, rufe ich an.", "Si tengo tiempo, llamo.", "conjunción"),
    c(null, "als", "cuando (pasado)", "Als ich klein war, wohnte ich in Madrid.", "Cuando era pequeño, vivía en Madrid.", "conjunción"),
  ],
};

/* ───────────── Cartas y correos ───────────── */

const briefeStep: ExtraStep = {
  slug: "paso-a2x-briefe",
  level: "A2",
  after: "paso-a2-10-reflexive-verben",
  title: "Correos y cartas: formal e informal",
  topic: "Escribir",
  step_type: "lesson",
  deckSlug: "a2x-briefe",
  sections: [
    {
      heading: "Informal",
      body: "Liebe Anna, / Hallo Max, ... Viele Grüße / Liebe Grüße / Bis bald, Dein Max. Se usa du, dir, dein en minúscula.",
    },
    {
      heading: "Formal",
      body: "Sehr geehrte Frau Müller, / Sehr geehrter Herr Schmidt, / Sehr geehrte Damen und Herren, ... Mit freundlichen Grüßen. Sie, Ihnen e Ihr siempre con mayúscula.",
    },
    {
      heading: "Estructura",
      body: "Betreff (asunto), Anrede (saludo), motivo (Ich schreibe Ihnen, weil …), petición (Könnten Sie …?), agradecimiento (Vielen Dank im Voraus) y despedida. Tras el saludo con coma, la primera frase empieza en minúscula.",
    },
  ],
  exercises: [
    q("Escribes a una desconocida, Frau Weber:", ["Sehr geehrte Frau Weber,", "Hallo Weber,", "Liebe Frau Weber du,"], "Sehr geehrte Frau Weber,", "Sehr geehrte Frau + apellido es el saludo formal estándar."),
    q("No sabes quién leerá tu correo formal:", ["Sehr geehrte Damen und Herren,", "Liebe Leute,", "Hallo zusammen!"], "Sehr geehrte Damen und Herren,", "Es la fórmula para destinatarios desconocidos."),
    q("Despedida formal:", ["Mit freundlichen Grüßen", "Bis später", "Tschüss"], "Mit freundlichen Grüßen", "Mit freundlichen Grüßen = atentamente, el cierre estándar formal."),
    q("A un amigo cierras con…", ["Liebe Grüße, dein Tom", "Mit freundlichen Grüßen, Tom Müller", "Hochachtungsvoll"], "Liebe Grüße, dein Tom", "Con amigos: Liebe Grüße, Viele Grüße o Bis bald."),
    q("Correo formal: «Gracias de antemano.»", ["Vielen Dank im Voraus.", "Danke im Vorhinein du.", "Tschüss im Voraus."], "Vielen Dank im Voraus.", "Vielen Dank im Voraus = gracias de antemano."),
    q("Correo formal: ¿cómo escribes «usted»?", ["Sie (con mayúscula)", "sie (minúscula)", "du"], "Sie (con mayúscula)", "El trato formal Sie, Ihnen, Ihr siempre se escribe con mayúscula."),
    q("Tras «Sehr geehrter Herr Schmidt,» la primera palabra…", ["empieza en minúscula (salvo nombres)", "siempre en mayúscula", "no se escribe"], "empieza en minúscula (salvo nombres)", "Tras la coma del saludo, la frase sigue en minúscula: Sehr geehrter Herr Schmidt, ich schreibe Ihnen …"),
    q("Quieres decir «Adjunto el documento».", ["Im Anhang finden Sie das Dokument.", "Ich anhänge das Dokument du.", "Das Dokument ist im Haus."], "Im Anhang finden Sie das Dokument.", "der Anhang = el adjunto."),
    q("¿Qué es el «Betreff»?", ["el asunto", "el saludo", "la firma"], "el asunto", "Betreff = asunto del correo."),
    q("Pides amablemente que te envíen información:", ["Könnten Sie mir bitte Informationen schicken?", "Schick mir Informationen!", "Ich will Informationen!"], "Könnten Sie mir bitte Informationen schicken?", "Könnten Sie … ? es la petición cortés estándar."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "✉️",
      title: "Escribir bien abre puertas",
      text: "Un correo al casero, a una escuela o a tu jefe sigue una estructura fija. Aprenderla es la forma más rápida de sonar profesional.",
    },
    {
      t: "table",
      title: "Informal frente a formal",
      say: "none",
      note: "El saludo y la despedida marcan el tono",
      rows: [
        ["**Liebe Anna,** · **Hallo Max,**", "**Sehr geehrte Frau Müller,**"],
        ["**Viele Grüße** · **Liebe Grüße**", "**Mit freundlichen Grüßen**"],
        ["du · dir · dein (minúscula)", "Sie · Ihnen · Ihr (mayúscula)"],
      ],
    },
    {
      t: "rule",
      title: "Saludos formales",
      text: "Hombre, mujer o desconocido: la fórmula cambia.",
      ex: [
        { de: "**Sehr geehrte Frau** Weber,", es: "Estimada señora Weber," },
        { de: "**Sehr geehrter Herr** Schmidt,", es: "Estimado señor Schmidt," },
        { de: "**Sehr geehrte Damen und Herren**,", es: "Estimados señores," },
      ],
    },
    { t: "quick", q: "Escribes al señor Schmidt:", choices: ["Sehr geehrter Herr Schmidt,", "Sehr geehrte Herr Schmidt,", "Hallo Schmidt,"], a: "Sehr geehrter Herr Schmidt,", why: "Herr (masculino) → geehrter." },
    {
      t: "tip",
      emoji: "✍️",
      text: "Después de la coma del saludo, la primera palabra va en **minúscula** (salvo sustantivos y nombres): «Sehr geehrter Herr Schmidt, **ich** schreibe Ihnen, weil …». En español nos sale al revés.",
    },
    {
      t: "rule",
      title: "Estructura de un correo formal",
      text: "Cinco bloques: asunto, saludo, motivo, petición y cierre.",
      ex: [
        { de: "**Betreff:** Anmeldung zum Deutschkurs", es: "Asunto" },
        { de: "**Ich schreibe Ihnen**, weil ich mich anmelden möchte.", es: "Motivo" },
        { de: "**Könnten Sie mir** bitte das Anmeldeformular **schicken**?", es: "Petición" },
        { de: "**Vielen Dank im Voraus.**", es: "Agradecimiento" },
        { de: "**Mit freundlichen Grüßen**, Maria García", es: "Cierre" },
      ],
    },
    {
      t: "table",
      title: "Frases útiles (formal)",
      say: "left",
      rows: [
        ["**Ich schreibe Ihnen wegen …**", "Le escribo por …"],
        ["**Ich möchte mich für … anmelden.**", "Quiero inscribirme en …"],
        ["**Könnten Sie mir bitte … schicken?**", "¿Podría enviarme …?"],
        ["**Im Anhang finden Sie …**", "Adjunto encontrará …"],
        ["**Ich freue mich auf Ihre Antwort.**", "Espero su respuesta."],
      ],
    },
    {
      t: "table",
      title: "Frases útiles (informal)",
      say: "left",
      rows: [
        ["**Danke für deine E-Mail!**", "¡Gracias por tu correo!"],
        ["**Wie geht es dir?**", "¿Cómo estás?"],
        ["**Ich schreibe dir, weil …**", "Te escribo porque …"],
        ["**Kommst du am Samstag?**", "¿Vienes el sábado?"],
        ["**Ich freue mich auf dich!**", "¡Tengo ganas de verte!"],
      ],
    },
    { t: "quick", q: "Cierre formal:", choices: ["Mit freundlichen Grüßen", "Bis bald", "Tschüss"], a: "Mit freundlichen Grüßen" },
    { t: "quick", q: "«Ihnen» (usted) se escribe…", choices: ["con mayúscula", "con minúscula"], a: "con mayúscula" },
    {
      t: "versus",
      title: "Mismo mensaje, dos tonos",
      aLabel: "informal",
      bLabel: "formal",
      a: { de: "**Kannst du** mir bitte **deine** Nummer schicken?", es: "¿Puedes mandarme tu número?" },
      b: { de: "**Könnten Sie** mir bitte **Ihre** Nummer schicken?", es: "¿Podría enviarme su número?" },
      why: "Könnten (condicional) suena más cortés que kannst/können. Con Sie y Ihre en mayúscula.",
    },
    {
      t: "tip",
      emoji: "📅",
      text: "La fecha se escribe **Berlin, den 12. Mai 2026** o **12.05.2026**. En un correo ya aparece automática; en una carta a mano va arriba a la derecha.",
    },
  ],
};

const briefeDeck: ExtraDeck = {
  slug: "a2x-briefe",
  level: "A2",
  title: "Correos, cartas y gestiones",
  topic: "Escribir",
  description: "Vocabulario para escribir correos formales e informales.",
  cards: [
    c("der", "Betreff", "asunto", "Der Betreff ist wichtig.", "El asunto es importante.", "correo"),
    c("die", "Anrede", "saludo", "Die Anrede ist formell.", "El saludo es formal.", "correo"),
    c("der", "Anhang", "adjunto", "Im Anhang finden Sie meinen Lebenslauf.", "En el adjunto encontrará mi currículum.", "correo"),
    c("die", "Anfrage", "consulta, solicitud", "Ich habe eine Anfrage zum Kurs.", "Tengo una consulta sobre el curso.", "correo"),
    c("die", "Anmeldung", "inscripción", "Die Anmeldung ist bis Freitag möglich.", "La inscripción es posible hasta el viernes.", "gestión"),
    c("die", "Antwort", "respuesta", "Ich warte auf Ihre Antwort.", "Espero su respuesta.", "correo"),
    c("der", "Gruß", "saludo (despedida)", "Viele Grüße aus Berlin!", "¡Muchos saludos desde Berlín!", "correo"),
    c(null, "schicken", "enviar", "Können Sie mir die Unterlagen schicken?", "¿Puede enviarme los documentos?", "verbo"),
    c(null, "antworten", "responder", "Ich antworte Ihnen morgen.", "Le respondo mañana.", "verbo"),
    c(null, "mitteilen", "comunicar", "Bitte teilen Sie mir Ihre Adresse mit.", "Por favor, comuníqueme su dirección.", "verbo"),
    c(null, "sich anmelden", "inscribirse", "Ich möchte mich für den Kurs anmelden.", "Quiero inscribirme en el curso.", "verbo"),
    c("die", "Unterlagen", "documentos", "Ich schicke Ihnen die Unterlagen per E-Mail.", "Le envío los documentos por correo.", "gestión"),
  ],
};

/* ───────────── Teléfono y citas ───────────── */

const telefonStep: ExtraStep = {
  slug: "paso-a2x-telefon",
  level: "A2",
  after: "paso-a2x-briefe",
  title: "Teléfono y citas",
  topic: "Comunicación",
  step_type: "lesson",
  deckSlug: "a2x-telefon",
  sections: [
    {
      heading: "Contestar y presentarse",
      body: "Al contestar se dice el apellido: Müller, guten Tag. Para presentarte al llamar: Hier spricht Maria García. Ich möchte gern mit Frau Weber sprechen.",
    },
    {
      heading: "Citas",
      body: "Ich möchte einen Termin vereinbaren. Passt Ihnen Dienstag um zehn Uhr? Das passt mir gut. Leider geht das nicht. Könnten wir den Termin verschieben? Ich muss den Termin absagen.",
    },
    {
      heading: "Problemas",
      body: "Wie bitte? Noch einmal, bitte. Die Verbindung ist schlecht. Ich habe mich verwählt. Kann ich eine Nachricht hinterlassen? Ich rufe später zurück.",
    },
  ],
  exercises: [
    q("Llamas y quieres hablar con la señora Weber:", ["Ich möchte gern mit Frau Weber sprechen.", "Ich will Frau Weber.", "Sprechen Sie mit mir Frau Weber."], "Ich möchte gern mit Frau Weber sprechen.", "Ich möchte gern … sprechen es la petición cortés."),
    q("Al contestar el teléfono en el trabajo:", ["Müller, guten Tag.", "Hallo, wer ist da?", "Ja?"], "Müller, guten Tag.", "En un entorno formal se dice el apellido y un saludo."),
    q("«Un momento, por favor.»", ["Einen Moment, bitte.", "Ein Moment, bitte du.", "Noch Moment, bitte."], "Einen Moment, bitte.", "Einen Moment, bitte (Akkusativ)."),
    q("Quieres concertar una cita:", ["Ich möchte einen Termin vereinbaren.", "Ich vereinbare Termin mir.", "Ich habe Termin machen."], "Ich möchte einen Termin vereinbaren.", "einen Termin vereinbaren = concertar una cita."),
    q("«¿Le va bien el martes a las 10?»", ["Passt Ihnen Dienstag um 10 Uhr?", "Ist Dienstag um 10 Uhr gut du?", "Passt Sie Dienstag um 10 Uhr?"], "Passt Ihnen Dienstag um 10 Uhr?", "passen + Dativ: Passt Ihnen …? (Ihnen = a usted)."),
    q("No puedes ir a la cita:", ["Ich muss den Termin leider absagen.", "Ich muss den Termin leider ansagen.", "Ich komme nicht Termin."], "Ich muss den Termin leider absagen.", "absagen = cancelar. verschieben = aplazar."),
    q("Te has equivocado de número:", ["Ich habe mich verwählt.", "Ich habe mich verwandelt.", "Ich habe mich geirrt Nummer."], "Ich habe mich verwählt.", "sich verwählen = marcar mal."),
    q("La persona no está. Preguntas si puedes…", ["Kann ich eine Nachricht hinterlassen?", "Kann ich eine Nachricht verlassen?", "Kann ich Nachricht machen?"], "Kann ich eine Nachricht hinterlassen?", "hinterlassen = dejar (un mensaje)."),
    q("No se oye bien:", ["Die Verbindung ist schlecht.", "Das Telefon ist schlecht.", "Die Leitung ist laut."], "Die Verbindung ist schlecht.", "die Verbindung = la conexión / la línea."),
    q("Llegarás unos minutos tarde:", ["Ich komme leider etwas später.", "Ich komme leider etwas spät.", "Ich bin leider später kommen."], "Ich komme leider etwas später.", "später = más tarde; Ich komme etwas später = Llegaré un poco más tarde."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "📞",
      title: "El teléfono, sin pánico",
      text: "Hablar por teléfono es más difícil que cara a cara: no hay gestos. Con unas frases hechas lo haces con tranquilidad.",
    },
    {
      t: "table",
      title: "Contestar y presentarte",
      say: "left",
      rows: [
        ["**Müller, guten Tag.**", "Contestas diciendo tu apellido"],
        ["**Hier spricht** Maria García.", "Soy Maria García (al llamar)"],
        ["**Ich möchte gern mit** Frau Weber **sprechen.**", "Quisiera hablar con la señora Weber"],
        ["**Einen Moment, bitte. Ich verbinde Sie.**", "Un momento, le paso"],
      ],
    },
    {
      t: "tip",
      emoji: "🇩🇪",
      text: "Al teléfono, en Alemania, quien contesta **dice su apellido** (o el nombre de la empresa). Si dices solo «¿Sí?», se entiende como poco educado.",
    },
    {
      t: "table",
      title: "La persona no está",
      say: "left",
      rows: [
        ["**Sie ist leider nicht da.**", "No está"],
        ["**Er ist in einer Besprechung.**", "Está en una reunión"],
        ["**Kann ich eine Nachricht hinterlassen?**", "¿Puedo dejar un mensaje?"],
        ["**Ich rufe später noch einmal an.**", "Volveré a llamar luego"],
        ["**Bitte rufen Sie mich zurück.**", "Por favor, llámeme"],
      ],
    },
    { t: "quick", q: "«Sie ist in einer Besprechung» significa…", choices: ["Está en una reunión", "Está de vacaciones", "Está enferma"], a: "Está en una reunión" },
    {
      t: "table",
      title: "Concertar una cita",
      say: "left",
      rows: [
        ["**Ich möchte einen Termin vereinbaren.**", "Quiero concertar una cita"],
        ["**Wann haben Sie Zeit?**", "¿Cuándo tiene tiempo?"],
        ["**Passt Ihnen Dienstag um zehn Uhr?**", "¿Le va bien el martes a las diez?"],
        ["**Ja, das passt mir gut.**", "Sí, me va bien"],
        ["**Leider geht das nicht.**", "Lamentablemente no puedo"],
      ],
    },
    {
      t: "rule",
      title: "Aplazar o cancelar",
      text: "**verschieben** = aplazar. **absagen** = cancelar. **bestätigen** = confirmar.",
      ex: [
        { de: "Könnten wir den Termin **verschieben**?", es: "¿Podríamos aplazar la cita?" },
        { de: "Ich muss den Termin leider **absagen**.", es: "Lamentablemente tengo que cancelar la cita." },
        { de: "Ich möchte den Termin **bestätigen**.", es: "Quiero confirmar la cita." },
      ],
    },
    {
      t: "rule",
      title: "Llegas tarde",
      text: "Avisar es lo que se espera: la puntualidad es muy importante en Alemania.",
      ex: [
        { de: "Ich komme leider **etwas später**.", es: "Llegaré un poco más tarde." },
        { de: "Ich bin in **zehn Minuten** da.", es: "Estoy ahí en diez minutos." },
        { de: "Der Zug hat **Verspätung**.", es: "El tren llega con retraso." },
      ],
    },
    {
      t: "table",
      title: "Cuando algo falla",
      say: "left",
      rows: [
        ["**Wie bitte?**", "¿Cómo dice?"],
        ["**Könnten Sie das bitte wiederholen?**", "¿Podría repetirlo?"],
        ["**Könnten Sie bitte langsamer sprechen?**", "¿Podría hablar más despacio?"],
        ["**Die Verbindung ist schlecht.**", "La línea va mal"],
        ["**Ich habe mich verwählt.**", "Me he equivocado de número"],
      ],
    },
    { t: "quick", q: "Cancelar una cita =", choices: ["absagen", "verschieben", "vereinbaren"], a: "absagen" },
    { t: "quick", q: "«Passt Ihnen Montag?» responde afirmativamente:", choices: ["Ja, das passt mir gut.", "Ja, das passt Sie gut.", "Ja, es passt gut mich."], a: "Ja, das passt mir gut." },
    {
      t: "tip",
      emoji: "📱",
      text: "Si te hacen deletrear tu nombre, usa el alfabeto: «**García**: G – A – R – C – I – A». Y los números por teléfono: «**zwo**» en lugar de «zwei».",
    },
  ],
};

const telefonDeck: ExtraDeck = {
  slug: "a2x-telefon",
  level: "A2",
  title: "Teléfono y citas",
  topic: "Comunicación",
  description: "Frases y palabras para llamar, concertar y cancelar citas.",
  cards: [
    c("der", "Termin", "cita", "Ich habe morgen einen Termin beim Arzt.", "Mañana tengo cita con el médico.", "cita"),
    c(null, "vereinbaren", "concertar", "Ich möchte einen Termin vereinbaren.", "Quiero concertar una cita.", "cita"),
    c(null, "verschieben", "aplazar", "Können wir den Termin verschieben?", "¿Podemos aplazar la cita?", "cita"),
    c(null, "absagen", "cancelar", "Leider muss ich den Termin absagen.", "Lamentablemente tengo que cancelar la cita.", "cita"),
    c(null, "bestätigen", "confirmar", "Bitte bestätigen Sie den Termin per E-Mail.", "Por favor, confirme la cita por correo.", "cita"),
    c("die", "Nachricht", "mensaje", "Ich habe Ihnen eine Nachricht hinterlassen.", "Le he dejado un mensaje.", "teléfono"),
    c("die", "Verbindung", "conexión, línea", "Die Verbindung ist leider schlecht.", "Lamentablemente la línea va mal.", "teléfono"),
    c("die", "Besprechung", "reunión", "Frau Weber ist gerade in einer Besprechung.", "La señora Weber está ahora en una reunión.", "teléfono"),
    c(null, "zurückrufen", "devolver la llamada", "Ich rufe Sie später zurück.", "Le devuelvo la llamada luego.", "teléfono"),
    c(null, "sich verwählen", "marcar mal", "Entschuldigung, ich habe mich verwählt.", "Perdone, me he equivocado de número.", "teléfono"),
    c(null, "passen", "ir bien, encajar", "Passt Ihnen Montag um acht?", "¿Le va bien el lunes a las ocho?", "cita"),
    c("die", "Verspätung", "retraso", "Entschuldigen Sie die Verspätung!", "¡Disculpe el retraso!", "cita"),
  ],
};

/* ───────────── Opinar, aceptar, invitar ───────────── */

const meinungStep: ExtraStep = {
  slug: "paso-a2x-meinung",
  level: "A2",
  after: "paso-a2x-telefon",
  title: "Dar tu opinión, aceptar y rechazar",
  topic: "Comunicación",
  step_type: "lesson",
  deckSlug: "a2x-meinung",
  sections: [
    {
      heading: "Opinar",
      body: "Ich finde, dass … / Ich denke, … / Meiner Meinung nach … / Ich glaube, … Tras dass el verbo va al final.",
    },
    {
      heading: "Acuerdo y desacuerdo",
      body: "Da stimme ich zu. / Das sehe ich auch so. / Du hast recht. — Das sehe ich anders. / Da bin ich anderer Meinung. / Das stimmt nicht ganz.",
    },
    {
      heading: "Invitar, aceptar, rechazar",
      body: "Hast du Lust, … zu …? / Wollen wir …? / Ja, gern! / Gute Idee! — Leider habe ich keine Zeit. / Das geht leider nicht. / Vielleicht ein anderes Mal.",
    },
  ],
  exercises: [
    q("Opinas que el curso es útil:", ["Ich finde, dass der Kurs nützlich ist.", "Ich finde, dass der Kurs ist nützlich.", "Ich finde, der Kurs nützlich ist dass."], "Ich finde, dass der Kurs nützlich ist.", "Tras dass, el verbo va al final: … dass der Kurs nützlich ist."),
    q("Estás de acuerdo:", ["Da stimme ich zu.", "Da bin ich dagegen.", "Das sehe ich anders."], "Da stimme ich zu.", "zustimmen = estar de acuerdo."),
    q("No estás de acuerdo (educado):", ["Da bin ich anderer Meinung.", "Das stimmt genau.", "Da stimme ich zu."], "Da bin ich anderer Meinung.", "Da bin ich anderer Meinung = Yo opino otra cosa."),
    q("Invitas a un amigo al cine:", ["Hast du Lust, ins Kino zu gehen?", "Hast du Kino gehen?", "Du hast Lust Kino?"], "Hast du Lust, ins Kino zu gehen?", "Lust haben + zu + infinitivo = apetecer."),
    q("Aceptas la invitación:", ["Ja, gern!", "Nein, danke.", "Leider nicht."], "Ja, gern!", "Ja, gern = sí, con gusto."),
    q("Rechazas con educación:", ["Leider habe ich keine Zeit.", "Ich will nicht.", "Das ist dumm."], "Leider habe ich keine Zeit.", "Leider + razón breve es la forma educada de decir que no."),
    q("Propones algo:", ["Wie wäre es mit einem Kaffee?", "Wie ist es mit Kaffee du?", "Was Kaffee?"], "Wie wäre es mit einem Kaffee?", "Wie wäre es mit …? = ¿Qué tal …?"),
    q("«Meiner Meinung ___ ist das zu teuer.»", ["nach", "mit", "von"], "nach", "Meiner Meinung nach = en mi opinión."),
    q("Quieres decir «Tienes razón».", ["Du hast recht.", "Du bist recht.", "Du hast richtig."], "Du hast recht.", "recht haben = tener razón."),
    q("Pospones el plan:", ["Vielleicht ein anderes Mal.", "Niemals mehr.", "Ich komme gestern."], "Vielleicht ein anderes Mal.", "Vielleicht ein anderes Mal = quizá otro día."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "💬",
      title: "Opinar sin sonar brusco",
      text: "En alemán la franqueza se valora, pero hay fórmulas que suavizan. Con estas frases das tu punto de vista, aceptas o rechazas invitaciones y propones planes.",
    },
    {
      t: "table",
      title: "Dar tu opinión",
      say: "left",
      rows: [
        ["**Ich finde, dass …**", "Creo / opino que …"],
        ["**Ich denke, …**", "Pienso que …"],
        ["**Ich glaube, …**", "Creo que …"],
        ["**Meiner Meinung nach …**", "En mi opinión …"],
        ["**Für mich ist … wichtig.**", "Para mí es importante …"],
      ],
    },
    {
      t: "rule",
      title: "Tras «dass», el verbo se va al final",
      text: "Con **Ich finde, dass …** el verbo conjugado va al final de la frase. Con **Ich denke / glaube** sin dass, el orden es normal.",
      ex: [
        { de: "Ich finde, **dass** der Kurs sehr **nützlich ist**.", es: "Creo que el curso es muy útil." },
        { de: "Ich denke, der Kurs **ist** nützlich.", es: "Pienso que el curso es útil." },
        { de: "**Meiner Meinung nach** ist das zu teuer.", es: "En mi opinión es demasiado caro." },
      ],
    },
    {
      t: "table",
      title: "Estar de acuerdo",
      say: "left",
      rows: [
        ["**Da stimme ich zu.**", "Estoy de acuerdo"],
        ["**Das sehe ich auch so.**", "Yo también lo veo así"],
        ["**Du hast recht.**", "Tienes razón"],
        ["**Genau!**", "¡Exacto!"],
      ],
    },
    {
      t: "table",
      title: "No estar de acuerdo, con educación",
      say: "left",
      rows: [
        ["**Das sehe ich anders.**", "Yo lo veo distinto"],
        ["**Da bin ich anderer Meinung.**", "Yo opino otra cosa"],
        ["**Das stimmt nicht ganz.**", "No es del todo cierto"],
        ["**Ich bin nicht sicher.**", "No estoy seguro"],
      ],
    },
    { t: "quick", q: "Para decir «Tienes razón»:", choices: ["Du hast recht.", "Du bist recht.", "Du hast richtig."], a: "Du hast recht." },
    {
      t: "table",
      title: "Invitar y proponer",
      say: "left",
      rows: [
        ["**Hast du Lust, ins Kino zu gehen?**", "¿Te apetece ir al cine?"],
        ["**Wollen wir etwas trinken gehen?**", "¿Vamos a tomar algo?"],
        ["**Wie wäre es mit einem Kaffee?**", "¿Qué tal un café?"],
        ["**Was hältst du von einem Spaziergang?**", "¿Qué te parece un paseo?"],
        ["**Ich lade dich zum Essen ein.**", "Te invito a comer"],
      ],
    },
    {
      t: "table",
      title: "Aceptar",
      say: "left",
      rows: [
        ["**Ja, gern!**", "¡Sí, con gusto!"],
        ["**Gute Idee!**", "¡Buena idea!"],
        ["**Das klingt gut.**", "Suena bien"],
        ["**Super, ich komme mit.**", "Genial, voy"],
      ],
    },
    {
      t: "table",
      title: "Rechazar con educación",
      say: "left",
      rows: [
        ["**Leider habe ich keine Zeit.**", "Lamentablemente no tengo tiempo"],
        ["**Das geht leider nicht.**", "Lamentablemente no puede ser"],
        ["**Ich muss leider arbeiten.**", "Lamentablemente tengo que trabajar"],
        ["**Vielleicht ein anderes Mal.**", "Quizá otro día"],
      ],
    },
    {
      t: "tip",
      emoji: "🤝",
      text: "Un «no» alemán suele ir con un **leider** («lamentablemente») y una razón breve. No hace falta inventar excusas largas: es directo y se acepta tal cual.",
    },
    { t: "quick", q: "Rechazas con educación:", choices: ["Leider habe ich keine Zeit.", "Ich will nicht.", "Das ist dumm."], a: "Leider habe ich keine Zeit." },
    { t: "quick", q: "«Hast du Lust, ___ gehen?» (¿te apetece ir…?)", choices: ["ins Kino zu", "Kino zu", "in Kino"], a: "ins Kino zu", why: "Lust haben + … zu + infinitivo: ins Kino zu gehen." },
  ],
};

const meinungDeck: ExtraDeck = {
  slug: "a2x-meinung",
  level: "A2",
  title: "Opiniones, planes e invitaciones",
  topic: "Comunicación",
  description: "Frases para opinar, quedar y negociar planes.",
  cards: [
    c("die", "Meinung", "opinión", "Meiner Meinung nach ist das richtig.", "En mi opinión eso es correcto.", "opinión"),
    c(null, "finden", "opinar / encontrar", "Ich finde, dass das Essen gut ist.", "Creo que la comida está buena.", "opinión"),
    c(null, "zustimmen", "estar de acuerdo", "Ich stimme dir zu.", "Estoy de acuerdo contigo.", "opinión"),
    c(null, "anders", "distinto", "Ich sehe das anders.", "Yo lo veo distinto.", "opinión"),
    c(null, "recht haben", "tener razón", "Du hast recht!", "¡Tienes razón!", "opinión"),
    c("die", "Lust", "ganas", "Hast du Lust auf einen Film?", "¿Te apetece una película?", "plan"),
    c(null, "einladen", "invitar", "Ich lade dich zum Geburtstag ein.", "Te invito a mi cumpleaños.", "plan"),
    c(null, "vorschlagen", "proponer", "Ich schlage ein Treffen am Freitag vor.", "Propongo vernos el viernes.", "plan"),
    c(null, "gern", "con gusto", "Ja, gern, ich komme mit.", "Sí, con gusto, voy.", "plan"),
    c(null, "leider", "lamentablemente", "Leider habe ich keine Zeit.", "Lamentablemente no tengo tiempo.", "plan"),
    c(null, "vielleicht", "quizá", "Vielleicht ein anderes Mal.", "Quizá otro día.", "plan"),
    c("die", "Idee", "idea", "Das ist eine gute Idee!", "¡Es una buena idea!", "plan"),
  ],
};

/* ───────────── Examen ───────────── */

const a2xExamStep: ExtraStep = {
  slug: "paso-a2x-exam",
  level: "A2",
  after: "paso-a2x-meinung",
  title: "Examen: comunicación del día a día",
  topic: "Examen",
  step_type: "exam",
  deckSlug: null,
  sections: [
    {
      heading: "Repasa antes de empezar",
      body: "Este examen mezcla preposiciones con Dativ, parejas que se confunden (das/dass, seit/seid, wann/wenn/als), correos formales, teléfono y citas, y frases para opinar e invitar. Necesitas al menos un 70 %.",
    },
  ],
  exercises: [
    q("«Voy al médico.»", ["Ich gehe zum Arzt.", "Ich gehe zu den Arzt.", "Ich gehe nach Arzt."], "Ich gehe zum Arzt.", "zu + dem = zum."),
    q("«Estoy en casa.»", ["Ich bin zu Hause.", "Ich bin nach Hause.", "Ich bin in Hause."], "Ich bin zu Hause.", "zu Hause = en casa; nach Hause = a casa."),
    q("«Sé ___ estás cansado.»", ["dass", "das", "was"], "dass", "dass introduce la subordinada: Ich weiß, dass du müde bist."),
    q("«Vosotros ___ mis amigos.»", ["seid", "seit", "sind"], "seid", "ihr seid = vosotros sois."),
    q("«___ kommt der Bus?» (¿cuándo?)", ["Wann", "Wenn", "Als"], "Wann", "wann = pregunta por el momento."),
    q("Correo formal a Frau Müller:", ["Sehr geehrte Frau Müller,", "Hallo Müller,", "Liebe Frau Müller du,"], "Sehr geehrte Frau Müller,", "Saludo formal estándar."),
    q("Cierre formal:", ["Mit freundlichen Grüßen", "Bis später", "Tschüss"], "Mit freundlichen Grüßen", "Atentamente."),
    q("Al teléfono contestas en el trabajo:", ["Müller, guten Tag.", "Hallo, wer bist du?", "Ja?"], "Müller, guten Tag.", "Se dice el apellido."),
    q("Cancelas una cita:", ["Ich muss den Termin leider absagen.", "Ich muss den Termin leider vereinbaren.", "Ich muss den Termin leider bestätigen."], "Ich muss den Termin leider absagen.", "absagen = cancelar."),
    q("Opinas y el verbo va al final:", ["Ich finde, dass das Essen gut ist.", "Ich finde, dass das Essen ist gut.", "Ich finde, dass ist das Essen gut."], "Ich finde, dass das Essen gut ist.", "Tras dass, el verbo conjugado va al final."),
  ],
  slides: [],
};

export const A2_EXTRA: ExtraPack = {
  steps: [
    dativPraepStep,
    verwechslungStep,
    briefeStep,
    telefonStep,
    meinungStep,
    a2xExamStep,
  ],
  decks: [dativPraepDeck, verwechslungDeck, briefeDeck, telefonDeck, meinungDeck],
};
