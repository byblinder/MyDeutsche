import { c, q, type ExtraDeck, type ExtraPack, type ExtraStep } from "./types";

/* ───────────── Texto de opinión ───────────── */

const argumentierenStep: ExtraStep = {
  slug: "paso-b2x-argumentieren",
  level: "B2",
  after: "paso-b2-8-textkohaerenz",
  title: "Escribir un texto de opinión con estructura",
  topic: "Escribir",
  step_type: "lesson",
  deckSlug: "b2x-argumentieren",
  sections: [
    {
      heading: "Estructura",
      body: "Einleitung (tema y gancho), Standpunkt (tu postura), Argumente con Beispiele (al menos dos), Gegenargument y su Entkräftung, Schluss (Fazit). Un texto B2 se evalúa por contenido, coherencia, vocabulario y corrección.",
    },
    {
      heading: "Conectores de nivel B2",
      body: "zwar … aber, nicht nur … sondern auch, sowohl … als auch, weder … noch, je … desto, falls / sofern, angesichts (+ Genitiv), indem, sodass, folglich, dennoch, darüber hinaus.",
    },
    {
      heading: "Registro",
      body: "Evita la lengua coloquial y las contracciones. Usa un tono neutro y formal: Man kann argumentieren, dass …, Es lässt sich feststellen, dass …",
    },
  ],
  exercises: [
    q("Introducción adecuada para un texto de opinión:", ["Heutzutage wird viel über Homeoffice diskutiert.", "Ich finde Homeoffice cool, weil ja.", "Homeoffice, aha."], "Heutzutage wird viel über Homeoffice diskutiert.", "La introducción sitúa el tema con una frase neutra y formal."),
    q("«No solo es barato, sino también práctico.»", ["Es ist nicht nur billig, sondern auch praktisch.", "Es ist nicht nur billig, aber auch praktisch.", "Es ist nur billig, sondern praktisch."], "Es ist nicht nur billig, sondern auch praktisch.", "nicht nur … sondern auch …"),
    q("«Cuanto más lees, más aprendes.»", ["Je mehr du liest, desto mehr lernst du.", "Je mehr du liest, mehr lernst du.", "Je mehr du liest, desto du lernst mehr."], "Je mehr du liest, desto mehr lernst du.", "je + comparativo + verbo al final, desto + comparativo + verbo en 2.ª posición."),
    q("«Ni lo uno ni lo otro.»", ["weder … noch …", "nicht … oder …", "entweder … noch …"], "weder … noch …", "weder A noch B = ni A ni B."),
    q("«Dada la situación actual, …»", ["Angesichts der aktuellen Lage …", "Angesichts die aktuelle Lage …", "Angesichts der aktuell Lage …"], "Angesichts der aktuellen Lage …", "angesichts + Genitiv."),
    q("«Se ahorra dinero (haciendo) teletrabajo.» (indem)", ["Man spart Geld, indem man im Homeoffice arbeitet.", "Man spart Geld, indem arbeitet man im Homeoffice.", "Man spart Geld, indem im Homeoffice zu arbeiten."], "Man spart Geld, indem man im Homeoffice arbeitet.", "indem + verbo al final = modo, «al/haciendo»."),
    q("«Zwar ist das teuer, ___ lohnt es sich.»", ["aber", "denn", "weil"], "aber", "zwar … aber … introduce una concesión y su contrapunto."),
    q("Conclusión de un texto:", ["Zusammenfassend lässt sich sagen, dass …", "Und tschüss, bis dann.", "Also, so halt."], "Zusammenfassend lässt sich sagen, dass …", "Zusammenfassend lässt sich sagen = en resumen."),
    q("¿Qué registro es el correcto en un texto de opinión B2?", ["neutro y formal", "muy coloquial", "con jerga juvenil"], "neutro y formal", "Evita la jerga y las contracciones: tono neutro."),
    q("«___ man mehr Sport macht, desto gesünder lebt man.»", ["Je", "Wenn", "Weil"], "Je", "je … desto … = cuanto más … más …"),
  ],
  slides: [
    {
      t: "hook",
      emoji: "✍️",
      title: "Convencer por escrito",
      text: "En B2 ya no basta con tener opinión: hay que **estructurarla**, **fundamentarla** y escribirla con el registro correcto. Esta es la receta.",
    },
    {
      t: "table",
      title: "El esqueleto de un texto de opinión",
      say: "none",
      note: "Cinco bloques, unas 150–200 palabras",
      rows: [
        ["**1 · Einleitung**", "Presenta el tema con una frase de contexto"],
        ["**2 · Standpunkt**", "Tu postura, clara y directa"],
        ["**3 · Argumente**", "Dos argumentos, cada uno con ejemplo"],
        ["**4 · Gegenargument**", "Una objeción y por qué no cambia tu opinión"],
        ["**5 · Schluss**", "Conclusión: resume y cierra"],
      ],
    },
    {
      t: "table",
      title: "Redemittel: introducir y tomar postura",
      say: "left",
      rows: [
        ["**Heutzutage wird viel über … diskutiert.**", "Hoy en día se discute mucho sobre …"],
        ["**Das Thema … ist aktueller denn je.**", "El tema … es más actual que nunca."],
        ["**Meiner Ansicht nach …**", "En mi opinión …"],
        ["**Ich bin der festen Überzeugung, dass …**", "Estoy firmemente convencido de que …"],
      ],
    },
    {
      t: "rule",
      title: "Pares de conectores clásicos",
      text: "Dan ritmo al texto y marcan que dominas la sintaxis.",
      ex: [
        { de: "Das ist **nicht nur** praktisch, **sondern auch** günstig.", es: "No solo es práctico, sino también barato." },
        { de: "**Sowohl** Eltern **als auch** Lehrer tragen Verantwortung.", es: "Tanto los padres como los profesores tienen responsabilidad." },
        { de: "Er hat **weder** Zeit **noch** Lust.", es: "No tiene ni tiempo ni ganas." },
        { de: "**Zwar** ist das teuer, **aber** es lohnt sich.", es: "Es caro, sí, pero merece la pena." },
      ],
    },
    {
      t: "rule",
      title: "je … desto …",
      text: "Dos comparativos que crecen a la vez. El primero lleva el verbo al final; el segundo, en posición 2.",
      ex: [
        { de: "**Je mehr** man liest, **desto besser** versteht man.", es: "Cuanto más se lee, mejor se entiende." },
        { de: "**Je früher** du anfängst, **desto weniger** Stress hast du.", es: "Cuanto antes empieces, menos estrés tendrás." },
      ],
    },
    { t: "quick", q: "«Ni A ni B» =", choices: ["weder A noch B", "nicht A oder B", "entweder A noch B"], a: "weder A noch B" },
    {
      t: "rule",
      title: "Condición, causa y modo",
      text: "**falls / sofern** (si), **angesichts + Gen.** (dado, ante), **indem** (haciendo), **sodass** (de modo que).",
      ex: [
        { de: "**Falls** Sie Fragen haben, melden Sie sich.", es: "Si tiene preguntas, avise." },
        { de: "**Angesichts der Lage** ist Vorsicht nötig.", es: "Dada la situación, hay que ser prudente." },
        { de: "Man spart Energie, **indem** man das Licht ausschaltet.", es: "Se ahorra energía apagando la luz." },
        { de: "Es regnete stark, **sodass** wir zu Hause blieben.", es: "Llovía tanto que nos quedamos en casa." },
      ],
    },
    {
      t: "table",
      title: "Conectores para añadir, contraponer y concluir",
      say: "left",
      rows: [
        ["**darüber hinaus · zudem**", "además"],
        ["**dennoch · nichtsdestotrotz**", "sin embargo, pese a ello"],
        ["**folglich · demnach**", "por consiguiente"],
        ["**im Gegensatz dazu**", "en contraste con ello"],
        ["**zusammenfassend lässt sich sagen, dass …**", "en resumen, puede decirse que …"],
      ],
    },
    { t: "quick", q: "«Cuanto más, mejor.»", choices: ["Je mehr, desto besser.", "Je mehr, besser.", "Je mehr desto, besser."], a: "Je mehr, desto besser." },
    {
      t: "versus",
      title: "Registro: coloquial frente a formal",
      aLabel: "demasiado coloquial",
      bLabel: "adecuado",
      a: { de: "Homeoffice ist voll cool, weil man Zeit spart.", es: "El teletrabajo es súper guay porque ahorras tiempo." },
      b: { de: "Homeoffice bietet Vorteile, da man Zeit spart.", es: "El teletrabajo ofrece ventajas, puesto que se ahorra tiempo." },
      why: "En un texto B2 evita voll, krass, echt, und so. Prefiere un vocabulario neutro y conectores como da, denn o weil.",
    },
    {
      t: "tip",
      emoji: "🧪",
      text: "**Argumento = afirmación + razón + ejemplo.** «Homeoffice spart Zeit (afirmación), weil der Arbeitsweg wegfällt (razón). Ein Beispiel: Ich spare täglich eine Stunde (ejemplo).»",
    },
    {
      t: "tip",
      emoji: "🔁",
      text: "Antes de entregar, revisa tres cosas: **comas antes de dass / weil / obwohl**, **el verbo al final** en las subordinadas, y **el caso** tras preposiciones como wegen, trotz o während.",
    },
  ],
};

const argumentierenDeck: ExtraDeck = {
  slug: "b2x-argumentieren",
  level: "B2",
  title: "Vocabulario para textos de opinión",
  topic: "Escribir",
  description: "Términos para estructurar, defender y matizar un texto.",
  cards: [
    c("der", "Standpunkt", "postura, punto de vista", "Ich möchte meinen Standpunkt erläutern.", "Quiero explicar mi punto de vista.", "estructura"),
    c("die", "These", "tesis", "Die These des Autors ist umstritten.", "La tesis del autor es controvertida.", "estructura"),
    c("das", "Argument", "argumento", "Dieses Argument überzeugt mich nicht.", "Ese argumento no me convence.", "estructura"),
    c("das", "Gegenargument", "contraargumento", "Ein Gegenargument ist der hohe Preis.", "Un contraargumento es el alto precio.", "estructura"),
    c("das", "Fazit", "conclusión", "Als Fazit lässt sich sagen, dass beide Seiten recht haben.", "Como conclusión, puede decirse que ambas partes tienen razón.", "estructura"),
    c(null, "begründen", "fundamentar", "Bitte begründen Sie Ihre Meinung.", "Fundamente su opinión, por favor.", "verbo"),
    c(null, "belegen", "demostrar, respaldar", "Die Zahlen belegen diese Entwicklung.", "Las cifras respaldan esta evolución.", "verbo"),
    c(null, "widerlegen", "refutar", "Diese Behauptung lässt sich leicht widerlegen.", "Esta afirmación se puede refutar fácilmente.", "verbo"),
    c(null, "Stellung nehmen", "pronunciarse", "Der Minister nahm zu dem Vorwurf Stellung.", "El ministro se pronunció sobre la acusación.", "verbo"),
    c(null, "umstritten", "controvertido", "Das Thema ist sehr umstritten.", "El tema es muy controvertido.", "adjetivo"),
    c(null, "überzeugend", "convincente", "Das Beispiel ist überzeugend.", "El ejemplo es convincente.", "adjetivo"),
    c(null, "dennoch", "sin embargo", "Es ist teuer, dennoch lohnt es sich.", "Es caro, pero aun así merece la pena.", "conector"),
  ],
};

/* ───────────── Gráficos y estadísticas ───────────── */

const grafikStep: ExtraStep = {
  slug: "paso-b2x-grafik",
  level: "B2",
  after: "paso-b2x-argumentieren",
  title: "Describir gráficos y estadísticas",
  topic: "Presentar",
  step_type: "lesson",
  deckSlug: "b2x-grafik",
  sections: [
    {
      heading: "Estructura",
      body: "Einleitung (qué muestra la gráfica, de qué fuente, de qué periodo), Beschreibung (datos más relevantes), Vergleich (diferencias y tendencias), Interpretation (causas) y Schluss.",
    },
    {
      heading: "Cantidades",
      body: "die Hälfte (1/2), ein Drittel (1/3), ein Viertel (1/4), zwei Drittel, die Mehrheit, die Minderheit; jeder Zweite, jeder Dritte.",
    },
    {
      heading: "Cambios",
      body: "steigen / sinken / stagnieren. um + diferencia: um 10 % steigen. auf + resultado: auf 50 % steigen. von … auf …: von 20 auf 30 Prozent.",
    },
  ],
  exercises: [
    q("«El gráfico muestra la evolución del paro.»", ["Die Grafik zeigt die Entwicklung der Arbeitslosigkeit.", "Die Grafik zeigt die Entwicklung die Arbeitslosigkeit.", "Die Grafik zeigen die Entwicklung der Arbeitslosigkeit."], "Die Grafik zeigt die Entwicklung der Arbeitslosigkeit.", "die Grafik (singular) → zeigt; Entwicklung + Genitiv."),
    q("«Ha subido un 10 %.»", ["Er ist um 10 Prozent gestiegen.", "Er ist auf 10 Prozent gestiegen.", "Er ist von 10 Prozent gestiegen."], "Er ist um 10 Prozent gestiegen.", "um + cantidad = diferencia. auf + cantidad = valor final."),
    q("«Subió del 20 al 30 %.»", ["Er stieg von 20 auf 30 Prozent.", "Er stieg um 20 auf 30 Prozent.", "Er stieg an 20 zu 30 Prozent."], "Er stieg von 20 auf 30 Prozent.", "von … auf … = de … a …"),
    q("«Un tercio de los encuestados…»", ["Ein Drittel der Befragten …", "Ein Dritte der Befragten …", "Eine Drittel der Befragten …"], "Ein Drittel der Befragten …", "das Drittel (neutro): ein Drittel."),
    q("«La mayoría» =", ["die Mehrheit", "die Minderheit", "die Hälfte"], "die Mehrheit", "Mehrheit = mayoría; Minderheit = minoría."),
    q("«Uno de cada tres» =", ["jeder Dritte", "dritte jeder", "eine Drittel"], "jeder Dritte", "jeder Dritte = uno de cada tres."),
    q("«Según la encuesta…»", ["Laut der Umfrage …", "Nach die Umfrage …", "Laut die Umfrage …"], "Laut der Umfrage …", "laut + Dativ (o Genitiv). Con artículo: laut der Umfrage."),
    q("«En comparación con 2020…»", ["Im Vergleich zu 2020 …", "Im Vergleich 2020 …", "Verglichen zu 2020 …"], "Im Vergleich zu 2020 …", "im Vergleich zu + Dativ."),
    q("«Los precios se mantienen estables.»", ["Die Preise stagnieren.", "Die Preise steigen.", "Die Preise sinken."], "Die Preise stagnieren.", "stagnieren = estancarse, mantenerse."),
    q("«Mientras que X sube, Y baja.»", ["Während X steigt, sinkt Y.", "Während X steigt, Y sinkt.", "Während steigt X, sinkt Y."], "Während X steigt, sinkt Y.", "während (subordinante) manda el verbo al final; la principal sigue con verbo en 2.ª posición."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "📊",
      title: "Convertir números en frases",
      text: "Una tarea clásica en B2: leer un gráfico y explicarlo con precisión. El truco es tener un vocabulario fijo para cantidades y tendencias.",
    },
    {
      t: "table",
      title: "Cómo empezar",
      say: "left",
      rows: [
        ["**Die Grafik zeigt …**", "El gráfico muestra …"],
        ["**Die Statistik gibt Auskunft über …**", "La estadística informa sobre …"],
        ["**Laut der Umfrage …**", "Según la encuesta …"],
        ["**Die Daten stammen von …**", "Los datos proceden de …"],
        ["**Im Zeitraum von 2015 bis 2025 …**", "En el periodo 2015–2025 …"],
      ],
    },
    {
      t: "table",
      title: "Fracciones y proporciones",
      say: "left",
      rows: [
        ["**die Hälfte**", "la mitad (1/2)"],
        ["**ein Drittel**", "un tercio (1/3)"],
        ["**ein Viertel**", "un cuarto (1/4)"],
        ["**zwei Drittel**", "dos tercios (2/3)"],
        ["**die Mehrheit · die Minderheit**", "la mayoría · la minoría"],
        ["**jeder Zweite · jeder Dritte**", "uno de cada dos · de cada tres"],
      ],
    },
    {
      t: "rule",
      title: "Verbos de cambio",
      text: "**steigen** (subir), **sinken** (bajar), **zunehmen** (aumentar), **abnehmen** (disminuir), **stagnieren** (estancarse), **schwanken** (fluctuar).",
      ex: [
        { de: "Die Zahl der Nutzer **steigt**.", es: "El número de usuarios sube." },
        { de: "Die Geburtenrate **sinkt**.", es: "La natalidad baja." },
        { de: "Die Preise **stagnieren**.", es: "Los precios se estancan." },
      ],
    },
    {
      t: "versus",
      title: "um frente a auf",
      aLabel: "um = diferencia",
      bLabel: "auf = valor final",
      a: { de: "Der Anteil stieg **um 10 Prozent**.", es: "La proporción subió un 10 %." },
      b: { de: "Der Anteil stieg **auf 40 Prozent**.", es: "La proporción subió hasta el 40 %." },
      why: "Con um dices cuánto cambió. Con auf dices dónde llegó. Para los dos extremos: von 30 auf 40 Prozent.",
    },
    { t: "quick", q: "«Subió del 20 al 30 %.»", choices: ["Er stieg von 20 auf 30 Prozent.", "Er stieg um 20 auf 30 Prozent.", "Er stieg an 20 zu 30 Prozent."], a: "Er stieg von 20 auf 30 Prozent." },
    {
      t: "table",
      title: "Sustantivos de tendencia",
      say: "left",
      rows: [
        ["**der Anstieg · die Zunahme**", "el aumento"],
        ["**der Rückgang · die Abnahme**", "el descenso"],
        ["**der Höhepunkt**", "el punto máximo"],
        ["**der Tiefstand**", "el mínimo"],
        ["**der Trend**", "la tendencia"],
      ],
    },
    {
      t: "rule",
      title: "Comparar",
      text: "Para contrastar usa **im Vergleich zu**, **im Gegensatz zu**, **während** y **dagegen**.",
      ex: [
        { de: "**Im Vergleich zu** 2020 hat sich die Zahl verdoppelt.", es: "Comparado con 2020, la cifra se ha duplicado." },
        { de: "**Im Gegensatz zu** Männern lesen Frauen mehr.", es: "A diferencia de los hombres, las mujeres leen más." },
        { de: "**Während** der Anteil bei Jüngeren steigt, sinkt er bei Älteren.", es: "Mientras que la proporción sube en los jóvenes, baja en los mayores." },
      ],
    },
    { t: "quick", q: "«Uno de cada tres» =", choices: ["jeder Dritte", "dritte jeder", "eine Drittel"], a: "jeder Dritte" },
    {
      t: "table",
      title: "Interpretar: causas y consecuencias",
      say: "left",
      rows: [
        ["**Das hängt damit zusammen, dass …**", "Esto tiene que ver con que …"],
        ["**Ein Grund dafür ist …**", "Una razón de ello es …"],
        ["**Das lässt sich dadurch erklären, dass …**", "Esto se explica por el hecho de que …"],
        ["**Das könnte darauf hindeuten, dass …**", "Esto podría indicar que …"],
      ],
    },
    {
      t: "rule",
      title: "Un párrafo modelo",
      text: "Todo junto: introducción, dato, comparación e interpretación.",
      ex: [
        { de: "**Die Grafik zeigt** den Anteil der Online-Käufer.", es: "El gráfico muestra la proporción de compradores online." },
        { de: "**Laut der Umfrage** kaufen **zwei Drittel** der Befragten regelmäßig im Internet.", es: "Según la encuesta, dos tercios compran regularmente por internet." },
        { de: "**Im Vergleich zu** 2015 ist der Anteil **um 20 Prozent** gestiegen.", es: "En comparación con 2015, la proporción ha subido un 20 %." },
        { de: "**Das hängt damit zusammen, dass** das Angebot größer geworden ist.", es: "Esto tiene que ver con que la oferta ha crecido." },
      ],
    },
    {
      t: "tip",
      emoji: "🎯",
      text: "No lo leas todo: **elige los 3 o 4 datos más relevantes** (máximo, mínimo, mayor cambio, comparación). Ordenar bien vale más que enumerar todas las cifras.",
    },
  ],
};

const grafikDeck: ExtraDeck = {
  slug: "b2x-grafik",
  level: "B2",
  title: "Estadísticas y tendencias",
  topic: "Presentar",
  description: "Vocabulario para describir datos, cifras y gráficos.",
  cards: [
    c("die", "Umfrage", "encuesta", "Laut einer Umfrage sind viele unzufrieden.", "Según una encuesta, muchos están descontentos.", "datos"),
    c("die", "Statistik", "estadística", "Die Statistik zeigt einen klaren Trend.", "La estadística muestra una tendencia clara.", "datos"),
    c("der", "Anteil", "proporción", "Der Anteil der Frauen liegt bei 40 Prozent.", "La proporción de mujeres es del 40 %.", "datos"),
    c("der", "Anstieg", "aumento", "Es gab einen starken Anstieg der Preise.", "Hubo un fuerte aumento de los precios.", "tendencia"),
    c("der", "Rückgang", "descenso", "Der Rückgang beträgt fünf Prozent.", "El descenso es del cinco por ciento.", "tendencia"),
    c("die", "Mehrheit", "mayoría", "Die Mehrheit der Befragten stimmt zu.", "La mayoría de los encuestados está de acuerdo.", "datos"),
    c("die", "Minderheit", "minoría", "Nur eine Minderheit lehnt den Plan ab.", "Solo una minoría rechaza el plan.", "datos"),
    c(null, "steigen", "subir", "Die Preise steigen jedes Jahr.", "Los precios suben cada año.", "tendencia"),
    c(null, "sinken", "bajar", "Die Zahl der Besucher ist gesunken.", "El número de visitantes ha bajado.", "tendencia"),
    c(null, "stagnieren", "estancarse", "Die Löhne stagnieren seit Jahren.", "Los salarios llevan años estancados.", "tendencia"),
    c(null, "verdoppeln", "duplicar", "Die Zahl hat sich verdoppelt.", "La cifra se ha duplicado.", "tendencia"),
    c(null, "durchschnittlich", "en promedio", "Durchschnittlich liegt der Wert bei 12.", "En promedio, el valor es 12.", "datos"),
  ],
};

/* ───────────── Nomen-Verb-Verbindungen ───────────── */

const fvgStep: ExtraStep = {
  slug: "paso-b2x-funktionsverbgefuege",
  level: "B2",
  after: "paso-b2x-grafik",
  title: "Nomen-Verb-Verbindungen: eine Entscheidung treffen",
  topic: "Estilo",
  step_type: "lesson",
  deckSlug: "b2x-funktionsverbgefuege",
  sections: [
    {
      heading: "Qué son",
      body: "Combinaciones fijas de un sustantivo y un verbo con poco significado propio: eine Entscheidung treffen (= entscheiden). Dan un tono más formal y son muy frecuentes en prensa, administración y exámenes B2.",
    },
    {
      heading: "Cómo aprenderlas",
      body: "Siempre en bloque, con la preposición y el caso: Stellung nehmen zu + Dativ, Rücksicht nehmen auf + Akkusativ, Wert legen auf + Akkusativ.",
    },
    {
      heading: "Cuándo usarlas",
      body: "En textos formales: Ich möchte Ihnen einen Vorschlag machen. En la conversación diaria suele bastar el verbo simple: entscheiden, vorschlagen.",
    },
  ],
  exercises: [
    q("«Tomar una decisión»", ["eine Entscheidung treffen", "eine Entscheidung machen", "eine Entscheidung geben"], "eine Entscheidung treffen", "Nomen-Verb fijo: eine Entscheidung treffen."),
    q("«Pronunciarse sobre algo» (con Dativ)", ["Stellung nehmen zu + Dativ", "Stellung nehmen an + Akkusativ", "Stellung machen zu"], "Stellung nehmen zu + Dativ", "Stellung nehmen zu + Dativ."),
    q("«Tener en cuenta»", ["in Betracht ziehen", "in Betracht legen", "zu Betracht nehmen"], "in Betracht ziehen", "in Betracht ziehen = considerar, tener en cuenta."),
    q("«Poner a disposición»", ["zur Verfügung stellen", "zur Verfügung machen", "in Verfügung setzen"], "zur Verfügung stellen", "zur Verfügung stellen / stehen."),
    q("«Hacer uso de un servicio»", ["eine Leistung in Anspruch nehmen", "eine Leistung in Anspruch machen", "eine Leistung zum Anspruch nehmen"], "eine Leistung in Anspruch nehmen", "in Anspruch nehmen = aprovechar, hacer uso de."),
    q("«Tener consideración con alguien»", ["Rücksicht auf jemanden nehmen", "Rücksicht für jemanden nehmen", "Rücksicht bei jemanden nehmen"], "Rücksicht auf jemanden nehmen", "Rücksicht nehmen auf + Akkusativ."),
    q("«Dar importancia a algo»", ["Wert auf etwas legen", "Wert an etwas legen", "Wert zu etwas legen"], "Wert auf etwas legen", "Wert legen auf + Akkusativ."),
    q("«Criticar a alguien» (Nomen-Verb)", ["Kritik an jemandem üben", "Kritik auf jemandem üben", "Kritik für jemandem machen"], "Kritik an jemandem üben", "Kritik üben an + Dativ."),
    q("«Asumir responsabilidad»", ["Verantwortung übernehmen", "Verantwortung nehmen", "Verantwortung machen"], "Verantwortung übernehmen", "Verantwortung übernehmen."),
    q("«Entscheiden» es un verbo simple. La forma Nomen-Verb es…", ["eine Entscheidung treffen", "eine Entscheidung entscheiden", "eine Entscheidung haben"], "eine Entscheidung treffen", "Tiene el mismo sentido y suena más formal."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "🧩",
      title: "Dos palabras que valen por una",
      text: "«Tomar una decisión» en alemán no se dice «machen una decisión», se dice **eine Entscheidung treffen**. Son combinaciones fijas y aparecen en cada texto formal.",
    },
    {
      t: "versus",
      title: "Verbo simple frente a combinación",
      aLabel: "verbo simple",
      bLabel: "Nomen-Verb-Verbindung",
      a: { de: "Wir **entscheiden** heute.", es: "Decidimos hoy." },
      b: { de: "Wir **treffen** heute eine **Entscheidung**.", es: "Hoy tomamos una decisión." },
      why: "El significado es el mismo. La segunda versión es más formal y es la que verás en periódicos, contratos y exámenes.",
    },
    {
      t: "table",
      title: "Las más frecuentes (1)",
      say: "left",
      rows: [
        ["**eine Entscheidung treffen**", "tomar una decisión"],
        ["**einen Vorschlag machen**", "hacer una propuesta"],
        ["**einen Antrag stellen**", "presentar una solicitud"],
        ["**Verantwortung übernehmen**", "asumir responsabilidad"],
        ["**Maßnahmen ergreifen**", "adoptar medidas"],
      ],
    },
    {
      t: "table",
      title: "Las más frecuentes (2)",
      say: "left",
      rows: [
        ["**in Betracht ziehen**", "tener en cuenta"],
        ["**zur Verfügung stellen**", "poner a disposición"],
        ["**in Anspruch nehmen**", "hacer uso de"],
        ["**zur Kenntnis nehmen**", "tomar nota"],
        ["**in Kauf nehmen**", "aceptar (un inconveniente)"],
      ],
    },
    { t: "quick", q: "«Tener en cuenta» =", choices: ["in Betracht ziehen", "in Betracht legen", "zu Betracht nehmen"], a: "in Betracht ziehen" },
    {
      t: "rule",
      title: "Con preposición fija",
      text: "La preposición y el caso forman parte del bloque. Apréndelos juntos.",
      ex: [
        { de: "Der Minister **nimmt Stellung zu** den Vorwürfen. (Dativ)", es: "El ministro se pronuncia sobre las acusaciones." },
        { de: "Wir müssen **Rücksicht auf** die Nachbarn **nehmen**. (Akkusativ)", es: "Tenemos que tener consideración con los vecinos." },
        { de: "Ich **lege großen Wert auf** Pünktlichkeit. (Akkusativ)", es: "Doy mucha importancia a la puntualidad." },
        { de: "Er **übt Kritik an** der Regierung. (Dativ)", es: "Critica al gobierno." },
      ],
    },
    {
      t: "table",
      title: "Más combinaciones útiles",
      say: "left",
      rows: [
        ["**Einfluss nehmen auf** + Akk.", "influir en"],
        ["**einen Beitrag leisten zu** + Dat.", "contribuir a"],
        ["**in Frage stellen**", "poner en duda"],
        ["**unter Beweis stellen**", "demostrar"],
        ["**zur Diskussion stellen**", "someter a debate"],
      ],
    },
    {
      t: "rule",
      title: "En frases completas",
      text: "Así se verían en un texto de opinión o en un correo formal.",
      ex: [
        { de: "Ich möchte Ihnen einen Vorschlag **machen**.", es: "Quisiera hacerle una propuesta." },
        { de: "Die Firma **stellt** den Mitarbeitern ein Auto **zur Verfügung**.", es: "La empresa pone un coche a disposición de los empleados." },
        { de: "Wir **ziehen** mehrere Möglichkeiten **in Betracht**.", es: "Estamos considerando varias posibilidades." },
        { de: "Sie **nimmt** viele Hilfen **in Anspruch**.", es: "Ella aprovecha muchas ayudas." },
      ],
    },
    { t: "quick", q: "«Dar importancia a algo»", choices: ["Wert auf etwas legen", "Wert an etwas legen", "Wert zu etwas legen"], a: "Wert auf etwas legen" },
    { t: "quick", q: "«Poner a disposición» =", choices: ["zur Verfügung stellen", "zur Verfügung machen", "in Verfügung setzen"], a: "zur Verfügung stellen" },
    {
      t: "tip",
      emoji: "⚖️",
      text: "No abuses de ellas al hablar: en una conversación **entscheiden** suena más natural que **eine Entscheidung treffen**. Úsalas en **textos formales, correos y exámenes**.",
    },
    {
      t: "tip",
      emoji: "🧠",
      text: "Para memorizarlas, **escribe cada combinación en una tarjeta con su verbo simple equivalente**: «eine Entscheidung treffen ≈ entscheiden». Así las reconoces y sabes por qué verbo sustituirlas.",
    },
  ],
};

const fvgDeck: ExtraDeck = {
  slug: "b2x-funktionsverbgefuege",
  level: "B2",
  title: "Nomen-Verb-Verbindungen",
  topic: "Estilo",
  description: "Combinaciones fijas de sustantivo y verbo del registro formal.",
  cards: [
    c(null, "Entscheidung treffen", "tomar una decisión", "Wir müssen heute eine Entscheidung treffen.", "Hoy tenemos que tomar una decisión.", "formal"),
    c(null, "Vorschlag machen", "hacer una propuesta", "Darf ich einen Vorschlag machen?", "¿Puedo hacer una propuesta?", "formal"),
    c(null, "in Betracht ziehen", "tener en cuenta", "Wir ziehen mehrere Optionen in Betracht.", "Estamos considerando varias opciones.", "formal"),
    c(null, "zur Verfügung stellen", "poner a disposición", "Die Firma stellt einen Laptop zur Verfügung.", "La empresa proporciona un portátil.", "formal"),
    c(null, "in Anspruch nehmen", "hacer uso de", "Er nimmt die Hilfe der Kollegen in Anspruch.", "Aprovecha la ayuda de los compañeros.", "formal"),
    c(null, "Stellung nehmen", "pronunciarse", "Die Chefin nahm zu dem Problem Stellung.", "La jefa se pronunció sobre el problema.", "formal"),
    c(null, "Rücksicht nehmen", "tener consideración", "Bitte nehmen Sie Rücksicht auf die Nachbarn.", "Por favor, tengan consideración con los vecinos.", "formal"),
    c(null, "Wert legen auf", "dar importancia a", "Ich lege Wert auf gute Zusammenarbeit.", "Doy importancia a una buena colaboración.", "formal"),
    c(null, "Verantwortung übernehmen", "asumir responsabilidad", "Jeder muss Verantwortung übernehmen.", "Todos deben asumir responsabilidad.", "formal"),
    c(null, "Maßnahmen ergreifen", "adoptar medidas", "Die Stadt ergreift Maßnahmen gegen den Lärm.", "La ciudad adopta medidas contra el ruido.", "formal"),
    c(null, "in Frage stellen", "poner en duda", "Er stellt die Ergebnisse in Frage.", "Pone en duda los resultados.", "formal"),
    c(null, "einen Beitrag leisten", "contribuir", "Jeder kann einen Beitrag zum Umweltschutz leisten.", "Todos pueden contribuir a proteger el medio ambiente.", "formal"),
  ],
};

/* ───────────── Alternativas a la pasiva ───────────── */

const passivStep: ExtraStep = {
  slug: "paso-b2x-passiversatz",
  level: "B2",
  after: "paso-b2x-funktionsverbgefuege",
  title: "Alternativas a la pasiva",
  topic: "Estilo",
  step_type: "lesson",
  deckSlug: "b2x-passiversatz",
  sections: [
    {
      heading: "Cuatro alternativas",
      body: "man + activa (Man kann das lösen); sich lassen + infinitivo (Das lässt sich lösen); sein + zu + infinitivo (Das ist zu lösen); adjetivos en -bar o -lich (lösbar, verständlich).",
    },
    {
      heading: "Matiz",
      body: "sein + zu = posibilidad o necesidad (Das Problem ist leicht zu lösen = se puede resolver; Die Regeln sind zu beachten = deben respetarse). sich lassen = posibilidad (Das lässt sich nicht ändern).",
    },
    {
      heading: "Passiv con bekommen",
      body: "Ich bekomme das Paket geschickt = me envían el paquete. El destinatario (Dativ) pasa a sujeto.",
    },
  ],
  exercises: [
    q("«Eso se puede resolver.» (sich lassen)", ["Das lässt sich lösen.", "Das lässt lösen sich.", "Das lässt sich gelöst."], "Das lässt sich lösen.", "sich lassen + infinitivo = poder ser."),
    q("«El problema se puede resolver fácilmente.» (sein + zu)", ["Das Problem ist leicht zu lösen.", "Das Problem ist leicht lösen.", "Das Problem wird leicht zu lösen."], "Das Problem ist leicht zu lösen.", "sein + zu + infinitivo."),
    q("«Las normas deben respetarse.»", ["Die Regeln sind zu beachten.", "Die Regeln beachten zu sind.", "Die Regeln sind beachten."], "Die Regeln sind zu beachten.", "sein + zu = necesidad: deben respetarse."),
    q("«lösbar» significa…", ["que puede resolverse", "que debe resolverse", "ya resuelto"], "que puede resolverse", "-bar indica posibilidad: lösbar, machbar, erreichbar."),
    q("«Aquí se habla alemán.»", ["Hier spricht man Deutsch.", "Hier spricht Deutsch man.", "Hier man spricht Deutsch."], "Hier spricht man Deutsch.", "man + verbo activo, con sentido impersonal."),
    q("«Me enviaron el paquete.» (bekommen-Passiv)", ["Ich habe das Paket geschickt bekommen.", "Ich habe das Paket schicken bekommen.", "Ich bekam das Paket schicken."], "Ich habe das Paket geschickt bekommen.", "bekommen + Partizip II: el destinatario es sujeto."),
    q("«Esto no se puede cambiar.»", ["Das lässt sich nicht ändern.", "Das lässt nicht ändern sich.", "Das lässt sich nicht geändert."], "Das lässt sich nicht ändern.", "sich lassen: nicht va antes del infinitivo."),
    q("¿Cuál es la equivalente a «Das kann man verstehen»?", ["Das ist verständlich.", "Das wird verstanden.", "Das ist zu verstanden."], "Das ist verständlich.", "-lich aporta el sentido de «se puede»: verständlich = comprensible."),
    q("Pasiva original: «Die Tür wird geschlossen.» Alternativa con man:", ["Man schließt die Tür.", "Man wird die Tür geschlossen.", "Man ist die Tür zu schließen."], "Man schließt die Tür.", "man + activa elimina el agente."),
    q("«Der Antrag ___ bis Freitag einzureichen.» (hay que presentarlo)", ["ist", "wird", "hat"], "ist", "sein + zu + infinitivo (aquí necesidad)."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "🔄",
      title: "Decir lo mismo sin «wird … -t»",
      text: "La pasiva es solo una de las formas de ocultar quién hace la acción. En B2 se espera que domines **cuatro alternativas** más naturales y variadas.",
    },
    {
      t: "rule",
      title: "1 · man + activa",
      text: "El sujeto impersonal «uno / se». Es la alternativa más común.",
      ex: [
        { de: "**Man spricht** hier Deutsch.", es: "Aquí se habla alemán. (Hier wird Deutsch gesprochen.)" },
        { de: "**Man kann** das leicht **lösen**.", es: "Eso puede resolverse fácilmente." },
      ],
    },
    {
      t: "rule",
      title: "2 · sich lassen + infinitivo",
      text: "Expresa posibilidad: «se puede / puede ser». Con **nicht**, imposibilidad.",
      ex: [
        { de: "Das **lässt sich** leicht **lösen**.", es: "Eso se puede resolver fácilmente." },
        { de: "Das **lässt sich** nicht **ändern**.", es: "Eso no se puede cambiar." },
        { de: "Der Fehler **ließ sich** schnell **beheben**.", es: "El error pudo corregirse rápido." },
      ],
    },
    {
      t: "rule",
      title: "3 · sein + zu + infinitivo",
      text: "Según el contexto indica **posibilidad** o **necesidad**.",
      ex: [
        { de: "Das Problem **ist** leicht **zu lösen**.", es: "El problema se puede resolver fácilmente. (posibilidad)" },
        { de: "Die Regeln **sind zu beachten**.", es: "Las normas deben respetarse. (necesidad)" },
        { de: "Der Antrag **ist** bis Freitag **einzureichen**.", es: "La solicitud debe presentarse antes del viernes." },
      ],
    },
    { t: "quick", q: "«Eso no se puede cambiar.»", choices: ["Das lässt sich nicht ändern.", "Das lässt nicht ändern sich.", "Das lässt sich nicht geändert."], a: "Das lässt sich nicht ändern." },
    {
      t: "rule",
      title: "4 · Adjetivos en -bar y -lich",
      text: "Condensan «que puede ser …»: **lösbar**, **machbar**, **erreichbar**, **verständlich**, **erklärlich**.",
      ex: [
        { de: "Die Aufgabe ist **lösbar**.", es: "La tarea tiene solución." },
        { de: "Das ist **nicht machbar**.", es: "Eso no es factible." },
        { de: "Seine Reaktion ist **verständlich**.", es: "Su reacción es comprensible." },
      ],
    },
    {
      t: "rule",
      title: "5 · bekommen + Partizip II",
      text: "El destinatario pasa a ser sujeto. Es coloquial y muy habitual.",
      ex: [
        { de: "Ich **bekomme** das Paket **geschickt**.", es: "Me envían el paquete." },
        { de: "Er **hat** ein Zimmer **angeboten bekommen**.", es: "Le ofrecieron una habitación." },
      ],
    },
    {
      t: "versus",
      title: "Pasiva frente a alternativa",
      aLabel: "pasiva con werden",
      bLabel: "alternativa",
      a: { de: "Das Problem **kann gelöst werden**.", es: "El problema puede ser resuelto." },
      b: { de: "Das Problem **lässt sich lösen**.", es: "El problema se puede resolver." },
      why: "Las dos son correctas. Alternar entre ellas hace tu texto más natural y variado, algo que se valora en B2.",
    },
    { t: "quick", q: "«Aquí se habla alemán.»", choices: ["Hier spricht man Deutsch.", "Hier spricht Deutsch man.", "Hier man spricht Deutsch."], a: "Hier spricht man Deutsch." },
    {
      t: "table",
      title: "Mismo mensaje, cuatro estilos",
      say: "none",
      rows: [
        ["Pasiva", "Das Problem **wird** schnell **gelöst**."],
        ["man", "**Man löst** das Problem schnell."],
        ["sich lassen", "Das Problem **lässt sich** schnell **lösen**."],
        ["sein + zu", "Das Problem **ist** schnell **zu lösen**."],
      ],
    },
    {
      t: "tip",
      emoji: "✍️",
      text: "En un texto B2 **mezcla** las formas: si ya has usado la pasiva con werden dos veces, usa **man**, **sich lassen** o **sein + zu**. Los correctores lo notan.",
    },
  ],
};

const passivDeck: ExtraDeck = {
  slug: "b2x-passiversatz",
  level: "B2",
  title: "Verbos y adjetivos con sentido pasivo",
  topic: "Estilo",
  description: "Ejemplos para practicar las alternativas a la pasiva.",
  cards: [
    c(null, "lösen", "resolver", "Das Problem lässt sich leicht lösen.", "El problema se puede resolver fácilmente.", "sich lassen"),
    c(null, "beheben", "corregir (un fallo)", "Der Fehler ließ sich schnell beheben.", "El fallo pudo corregirse rápido.", "sich lassen"),
    c(null, "beachten", "respetar, tener en cuenta", "Die Regeln sind unbedingt zu beachten.", "Las normas deben respetarse sin falta.", "sein + zu"),
    c(null, "einreichen", "presentar (documentos)", "Der Antrag ist bis Freitag einzureichen.", "La solicitud debe presentarse antes del viernes.", "sein + zu"),
    c(null, "ändern", "cambiar", "Das lässt sich nicht mehr ändern.", "Eso ya no se puede cambiar.", "sich lassen"),
    c(null, "lösbar", "resoluble", "Die Aufgabe ist lösbar.", "La tarea tiene solución.", "-bar"),
    c(null, "machbar", "factible", "Der Plan ist machbar.", "El plan es factible.", "-bar"),
    c(null, "verständlich", "comprensible", "Seine Reaktion ist verständlich.", "Su reacción es comprensible.", "-lich"),
    c(null, "erreichbar", "alcanzable", "Das Ziel ist erreichbar.", "El objetivo es alcanzable.", "-bar"),
    c(null, "bekommen", "recibir", "Ich bekomme das Paket morgen geschickt.", "Mañana me envían el paquete.", "bekommen-Passiv"),
  ],
};

/* ───────────── Errores que cuestan puntos ───────────── */

const fehlerStep: ExtraStep = {
  slug: "paso-b2x-fehlerfallen",
  level: "B2",
  after: "paso-b2x-passiversatz",
  title: "Errores que cuestan puntos en B2",
  topic: "Errores frecuentes",
  step_type: "lesson",
  deckSlug: "b2x-fehlerfallen",
  sections: [
    {
      heading: "Genitiv tras preposición",
      body: "wegen, trotz, während, aufgrund, innerhalb, außerhalb + Genitiv: wegen des Wetters, trotz des Regens. En la lengua hablada se oye el Dativ, pero en un examen se espera el Genitiv.",
    },
    {
      heading: "dass o infinitivo con zu",
      body: "Mismo sujeto: infinitivo con zu (Ich hoffe, dich bald zu sehen). Sujetos distintos: dass (Ich hoffe, dass du bald kommst).",
    },
    {
      heading: "Comas",
      body: "En alemán la coma delante de una subordinada es obligatoria: dass, weil, obwohl, ob, wenn, relativos y grupos de infinitivo largos.",
    },
  ],
  exercises: [
    q("«A causa del mal tiempo…»", ["Wegen des schlechten Wetters …", "Wegen dem schlechten Wetter …", "Wegen das schlechte Wetter …"], "Wegen des schlechten Wetters …", "wegen + Genitiv en registro formal."),
    q("«A pesar de la lluvia…»", ["Trotz des Regens …", "Trotz dem Regen …", "Trotz der Regen …"], "Trotz des Regens …", "trotz + Genitiv: des Regens."),
    q("«Espero verte pronto.» (mismo sujeto)", ["Ich hoffe, dich bald zu sehen.", "Ich hoffe, dass ich dich bald sehen.", "Ich hoffe, bald dich sehen."], "Ich hoffe, dich bald zu sehen.", "Mismo sujeto: infinitivo con zu."),
    q("«Espero que vengas pronto.» (sujetos distintos)", ["Ich hoffe, dass du bald kommst.", "Ich hoffe, du bald zu kommen.", "Ich hoffe, dass du bald kommen."], "Ich hoffe, dass du bald kommst.", "Sujetos distintos: dass + verbo al final."),
    q("«No sé si viene.»", ["Ich weiß nicht, ob er kommt.", "Ich weiß nicht, wenn er kommt.", "Ich weiß nicht, dass er kommt ob."], "Ich weiß nicht, ob er kommt.", "ob introduce una pregunta indirecta de sí/no."),
    q("«Todos los libros nuevos»", ["alle neuen Bücher", "alle neue Bücher", "alle neuer Bücher"], "alle neuen Bücher", "Tras alle el adjetivo lleva -en (declinación débil)."),
    q("«Muchos libros nuevos»", ["viele neue Bücher", "viele neuen Bücher", "viele neuer Bücher"], "viele neue Bücher", "Tras viele el adjetivo toma la terminación fuerte: -e."),
    q("¿Dónde va la coma?", ["Ich weiß, dass du müde bist.", "Ich weiß dass, du müde bist.", "Ich weiß dass du müde, bist."], "Ich weiß, dass du müde bist.", "La coma va antes de la conjunción subordinante: , dass."),
    q("«Sin decir nada, se fue.»", ["Ohne etwas zu sagen, ging er.", "Ohne etwas sagen, ging er.", "Ohne dass sagen, ging er."], "Ohne etwas zu sagen, ging er.", "ohne … zu + infinitivo."),
    q("«en lugar de quedarse en casa»", ["anstatt zu Hause zu bleiben", "anstatt zu Hause bleiben", "anstatt dass zu Hause bleiben"], "anstatt zu Hause zu bleiben", "anstatt … zu + infinitivo (mismo sujeto)."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "🎯",
      title: "Los errores que más puntos quitan",
      text: "En B2 ya no te penalizan por faltas de nivel A1. Te penalizan por **detalles**: un caso, una coma, una terminación. Estos son los más frecuentes.",
    },
    {
      t: "rule",
      title: "1 · wegen, trotz, während + Genitiv",
      text: "En escrito formal y en exámenes se usa el **Genitiv**. (En la conversación diaria se oye Dativ y no pasa nada.)",
      ex: [
        { de: "**Wegen des** schlechten Wetters blieben wir zu Hause.", es: "Por el mal tiempo nos quedamos en casa." },
        { de: "**Trotz des** Regens ging er spazieren.", es: "A pesar de la lluvia salió a pasear." },
        { de: "**Während der** Prüfung ist das Handy aus.", es: "Durante el examen el móvil está apagado." },
      ],
    },
    { t: "quick", q: "«A pesar de la lluvia…»", choices: ["Trotz des Regens", "Trotz dem Regen", "Trotz der Regen"], a: "Trotz des Regens" },
    {
      t: "versus",
      title: "dass o infinitivo con zu",
      aLabel: "mismo sujeto → zu",
      bLabel: "sujetos distintos → dass",
      a: { de: "Ich hoffe, **dich bald zu sehen**.", es: "Espero verte pronto." },
      b: { de: "Ich hoffe, **dass du bald kommst**.", es: "Espero que vengas pronto." },
      why: "Si el sujeto de las dos acciones es el mismo (yo espero, yo veo), se usa infinitivo con zu. Si cambia (yo espero, tú vienes), dass.",
    },
    {
      t: "rule",
      title: "2 · ob y wenn no son lo mismo",
      text: "**ob** = si (pregunta indirecta). **wenn** = si (condición) o cuando (repetido).",
      ex: [
        { de: "Ich weiß nicht, **ob** er kommt.", es: "No sé si viene." },
        { de: "**Wenn** er kommt, freue ich mich.", es: "Si viene, me alegro." },
      ],
    },
    {
      t: "table",
      title: "3 · Terminaciones del adjetivo en plural",
      say: "none",
      note: "Depende de la palabra que lo precede",
      rows: [
        ["**alle · beide** (débil)", "alle neu**en** Bücher"],
        ["**viele · einige · wenige · mehrere** (fuerte)", "viele neu**e** Bücher"],
        ["sin determinante (fuerte)", "neu**e** Bücher"],
      ],
    },
    { t: "quick", q: "«Muchos libros nuevos»", choices: ["viele neue Bücher", "viele neuen Bücher", "viele neuer Bücher"], a: "viele neue Bücher" },
    {
      t: "rule",
      title: "4 · Comas: delante de toda subordinada",
      text: "En alemán la coma es **obligatoria** antes de dass, weil, obwohl, ob, wenn, de las oraciones de relativo y de muchos grupos de infinitivo.",
      ex: [
        { de: "Ich weiß**,** dass du müde bist.", es: "Sé que estás cansado." },
        { de: "Das ist das Buch**,** das ich lese.", es: "Ese es el libro que leo." },
        { de: "Er ging, ohne etwas zu sagen.", es: "Se fue sin decir nada. (coma opcional con ohne … zu corto)" },
      ],
    },
    {
      t: "rule",
      title: "5 · ohne … zu, anstatt … zu, um … zu",
      text: "Tres estructuras de infinitivo para «sin», «en lugar de» y «para». Misma persona.",
      ex: [
        { de: "**Ohne** etwas **zu sagen**, ging er.", es: "Sin decir nada, se fue." },
        { de: "**Anstatt** zu Hause **zu bleiben**, geht er aus.", es: "En lugar de quedarse en casa, sale." },
        { de: "Ich lerne Deutsch, **um** in Berlin **zu arbeiten**.", es: "Aprendo alemán para trabajar en Berlín." },
      ],
    },
    { t: "quick", q: "«Sin decir nada, se fue.»", choices: ["Ohne etwas zu sagen, ging er.", "Ohne etwas sagen, ging er.", "Ohne dass sagen, ging er."], a: "Ohne etwas zu sagen, ging er." },
    {
      t: "tip",
      emoji: "🔎",
      text: "Antes de entregar un texto haz una **ronda de revisión**: **(1)** comas antes de cada subordinada, **(2)** verbo al final en las subordinadas, **(3)** casos tras preposiciones, **(4)** terminaciones de adjetivos. Cuatro pasadas, cuatro errores menos.",
    },
  ],
};

const fehlerDeck: ExtraDeck = {
  slug: "b2x-fehlerfallen",
  level: "B2",
  title: "Preposiciones de Genitiv y estructuras clave",
  topic: "Errores frecuentes",
  description: "Frases modelo para evitar errores típicos en B2.",
  cards: [
    c(null, "wegen", "a causa de", "Wegen des Wetters bleiben wir zu Hause.", "A causa del tiempo nos quedamos en casa.", "Genitiv"),
    c(null, "trotz", "a pesar de", "Trotz des Regens gehen wir spazieren.", "A pesar de la lluvia salimos a pasear.", "Genitiv"),
    c(null, "während", "durante", "Während des Films darf man nicht telefonieren.", "Durante la película no se debe telefonear.", "Genitiv"),
    c(null, "aufgrund", "debido a", "Aufgrund der hohen Kosten fällt das Projekt aus.", "Debido a los altos costes, el proyecto se cancela.", "Genitiv"),
    c(null, "innerhalb", "dentro de", "Innerhalb einer Woche bekommen Sie eine Antwort.", "Dentro de una semana recibirá una respuesta.", "Genitiv"),
    c(null, "ohne … zu", "sin + infinitivo", "Er ging, ohne sich zu verabschieden.", "Se fue sin despedirse.", "infinitivo"),
    c(null, "anstatt … zu", "en lugar de", "Anstatt zu arbeiten, schläft er.", "En lugar de trabajar, duerme.", "infinitivo"),
    c(null, "um … zu", "para + infinitivo", "Ich lerne, um besser zu verstehen.", "Estudio para comprender mejor.", "infinitivo"),
    c(null, "ob", "si (indirecta)", "Ich frage mich, ob das stimmt.", "Me pregunto si eso es cierto.", "pregunta indirecta"),
    c(null, "hoffen", "esperar", "Ich hoffe, dich bald zu sehen.", "Espero verte pronto.", "infinitivo"),
  ],
};

/* ───────────── Partículas modales ───────────── */

const partikelnStep: ExtraStep = {
  slug: "paso-b2x-modalpartikeln",
  level: "B2",
  after: "paso-b2x-fehlerfallen",
  title: "Partículas modales: doch, mal, ja, eben, halt",
  topic: "Lengua real",
  step_type: "lesson",
  deckSlug: "b2x-modalpartikeln",
  sections: [
    {
      heading: "Qué son",
      body: "Palabras cortas y átonas (doch, mal, ja, eben, halt, denn, eigentlich, ruhig, wohl) que no cambian el contenido de la frase, sino la actitud del hablante: suavizan, insisten, expresan sorpresa o resignación. No tienen traducción literal.",
    },
    {
      heading: "Las que más oirás",
      body: "doch (insistencia o contradicción), mal (suaviza una petición), ja (evidencia o sorpresa), eben / halt (resignación), denn (interés en preguntas), eigentlich (en realidad), ruhig (adelante), wohl (probablemente).",
    },
    {
      heading: "Dónde se colocan",
      body: "Dentro de la frase, detrás del verbo y del sujeto o pronombre: Komm doch mal her! / Das ist ja interessant!",
    },
  ],
  exercises: [
    q("«¡Anda, vente!» (invitación insistente)", ["Komm doch mit!", "Komm ja mit!", "Komm eben mit!"], "Komm doch mit!", "doch en imperativo suaviza o anima: «¡anda, ven!»."),
    q("Pides ayuda con suavidad:", ["Kannst du mir mal helfen?", "Kannst du mir doch helfen?", "Kannst du mir ja helfen?"], "Kannst du mir mal helfen?", "mal suaviza la petición: «¿me echas una mano?»."),
    q("«Ya ves, es médico.» (información compartida)", ["Er ist ja Arzt.", "Er ist mal Arzt.", "Er ist eben Arzt."], "Er ist ja Arzt.", "ja señala algo ya conocido o evidente."),
    q("«Pues entonces me quedo en casa» (resignado)", ["Dann bleibe ich halt zu Hause.", "Dann bleibe ich ja zu Hause.", "Dann bleibe ich mal zu Hause."], "Dann bleibe ich halt zu Hause.", "halt (y eben) expresan aceptación: «qué le vamos a hacer»."),
    q("«¿No vienes?» — «¡Sí, voy!» (contradice una negación)", ["Doch!", "Ja!", "Nein!"], "Doch!", "doch responde afirmativamente a una pregunta o afirmación negativa."),
    q("«¿Cómo te llamas?» con interés amable", ["Wie heißt du denn?", "Wie heißt du doch?", "Wie heißt du mal?"], "Wie heißt du denn?", "denn en preguntas suaviza o muestra interés."),
    q("«Por cierto, ¿qué hora es?»", ["Wie spät ist es eigentlich?", "Wie spät ist es halt?", "Wie spät ist es doch?"], "Wie spät ist es eigentlich?", "eigentlich = «en realidad / por cierto» al cambiar de tema."),
    q("«Puedes venir cuando quieras.» (sin problema)", ["Du kannst ruhig kommen.", "Du kannst halt kommen.", "Du kannst ja kommen."], "Du kannst ruhig kommen.", "ruhig = «adelante, sin problema»."),
    q("«Seguramente está enfermo.»", ["Er ist wohl krank.", "Er ist mal krank.", "Er ist denn krank."], "Er ist wohl krank.", "wohl expresa suposición: «probablemente»."),
    q("¿Qué efecto tiene «mal» en «Komm mal her»?", ["suaviza el imperativo", "lo hace más agresivo", "no tiene ningún efecto"], "suaviza el imperativo", "mal vuelve la orden más amable y cotidiana."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "🗣️",
      title: "Lo que no sale en los libros",
      text: "Si oyes alemán real, notas palabritas como **doch**, **mal**, **ja**, **halt**. No cambian el significado literal, pero cambian cómo suena la frase. Son lo que más distingue a un hablante nativo.",
    },
    {
      t: "rule",
      title: "doch: ánimo e insistencia",
      text: "Con imperativos significa «anda, venga». También contradice una frase negativa.",
      ex: [
        { de: "Komm **doch** mit!", es: "¡Anda, vente!" },
        { de: "— Du kommst nicht? — **Doch**, ich komme!", es: "— ¿No vienes? — ¡Sí, claro que voy!" },
        { de: "Das stimmt **doch** nicht!", es: "¡Pero eso no es verdad!" },
      ],
    },
    {
      t: "rule",
      title: "mal: suaviza una petición",
      text: "Convierte una orden en algo cotidiano y amable.",
      ex: [
        { de: "Kannst du mir **mal** helfen?", es: "¿Me echas una mano?" },
        { de: "Komm **mal** her!", es: "¡Ven un momento!" },
        { de: "Schau **mal**!", es: "¡Mira!" },
      ],
    },
    { t: "quick", q: "Pides ayuda con suavidad:", choices: ["Kannst du mir mal helfen?", "Kannst du mir doch helfen?", "Kannst du mir ja helfen?"], a: "Kannst du mir mal helfen?" },
    {
      t: "rule",
      title: "ja: lo que ya sabemos, o sorpresa",
      text: "Indica algo evidente o compartido. También muestra sorpresa.",
      ex: [
        { de: "Er ist **ja** Arzt.", es: "Es médico, ya sabes." },
        { de: "Das ist **ja** interessant!", es: "¡Vaya, qué interesante!" },
        { de: "Du bist **ja** schon da!", es: "¡Pero si ya estás aquí!" },
      ],
    },
    {
      t: "rule",
      title: "eben y halt: resignación",
      text: "«Es así» o «qué se le va a hacer». **halt** es más coloquial.",
      ex: [
        { de: "Das ist **eben** so.", es: "Es así, qué le vamos a hacer." },
        { de: "Dann bleibe ich **halt** zu Hause.", es: "Pues entonces me quedo en casa." },
        { de: "Man kann **halt** nicht alles haben.", es: "No se puede tener todo." },
      ],
    },
    {
      t: "rule",
      title: "denn y eigentlich en preguntas",
      text: "**denn** muestra interés. **eigentlich** equivale a «por cierto» o «en realidad».",
      ex: [
        { de: "Wie heißt du **denn**?", es: "¿Y tú cómo te llamas?" },
        { de: "Was machst du **denn** da?", es: "¿Qué estás haciendo ahí?" },
        { de: "Wie spät ist es **eigentlich**?", es: "Por cierto, ¿qué hora es?" },
      ],
    },
    {
      t: "rule",
      title: "ruhig y wohl",
      text: "**ruhig** da permiso con naturalidad. **wohl** expresa suposición.",
      ex: [
        { de: "Du kannst **ruhig** kommen.", es: "Puedes venir sin problema." },
        { de: "Er ist **wohl** krank.", es: "Probablemente está enfermo." },
        { de: "Sie hat **wohl** den Zug verpasst.", es: "Seguramente ha perdido el tren." },
      ],
    },
    {
      t: "table",
      title: "Chuleta rápida",
      say: "none",
      rows: [
        ["**doch**", "ánimo, insistencia, contradicción"],
        ["**mal**", "suaviza órdenes y peticiones"],
        ["**ja**", "evidencia o sorpresa"],
        ["**eben · halt**", "resignación"],
        ["**denn**", "interés en una pregunta"],
        ["**eigentlich**", "en realidad, por cierto"],
        ["**ruhig**", "adelante, sin problema"],
        ["**wohl**", "probablemente"],
      ],
    },
    { t: "quick", q: "«Probablemente está enfermo.»", choices: ["Er ist wohl krank.", "Er ist mal krank.", "Er ist denn krank."], a: "Er ist wohl krank." },
    { t: "quick", q: "«Pues me quedo en casa» (resignado)", choices: ["Dann bleibe ich halt zu Hause.", "Dann bleibe ich mal zu Hause.", "Dann bleibe ich denn zu Hause."], a: "Dann bleibe ich halt zu Hause." },
    {
      t: "tip",
      emoji: "🎧",
      text: "Estas partículas se **escuchan**, no se traducen. Al principio **entiéndelas** y, cuando suenen familiares, empieza a usar **mal**, **doch** y **ja**. Son las más seguras.",
    },
  ],
};

const partikelnDeck: ExtraDeck = {
  slug: "b2x-modalpartikeln",
  level: "B2",
  title: "Partículas del habla real",
  topic: "Lengua real",
  description: "Frases cortas con partículas modales para entrenar el oído.",
  cards: [
    c(null, "doch", "anda / pero sí", "Komm doch mit!", "¡Anda, vente!", "partícula"),
    c(null, "mal", "(suaviza)", "Schau mal, wie schön das ist!", "¡Mira qué bonito es!", "partícula"),
    c(null, "ja", "(evidencia / sorpresa)", "Das ist ja toll!", "¡Pero qué estupendo!", "partícula"),
    c(null, "eben", "es así", "Das ist eben so.", "Es así, qué le vamos a hacer.", "partícula"),
    c(null, "halt", "pues (resignado)", "Dann gehen wir halt zu Fuß.", "Pues vamos andando.", "partícula"),
    c(null, "denn", "(interés en preguntas)", "Wo warst du denn gestern?", "¿Y dónde estuviste ayer?", "partícula"),
    c(null, "eigentlich", "en realidad / por cierto", "Eigentlich wollte ich schon gehen.", "En realidad ya quería irme.", "partícula"),
    c(null, "ruhig", "sin problema", "Sag es ruhig, ich bin nicht böse.", "Dilo sin problema, no me enfado.", "partícula"),
    c(null, "wohl", "probablemente", "Das ist wohl ein Missverständnis.", "Probablemente es un malentendido.", "partícula"),
    c(null, "schon", "ya / seguro", "Das wird schon klappen.", "Ya verás que sale bien.", "partícula"),
  ],
};

/* ───────────── Examen ───────────── */

const b2xExamStep: ExtraStep = {
  slug: "paso-b2x-exam",
  level: "B2",
  after: "paso-b2x-modalpartikeln",
  title: "Examen: textos, datos y lengua real",
  topic: "Examen",
  step_type: "exam",
  deckSlug: null,
  sections: [
    {
      heading: "Repasa antes de empezar",
      body: "Mezcla estructura de textos de opinión, descripción de gráficos, Nomen-Verb-Verbindungen, alternativas a la pasiva, errores típicos y partículas modales. Necesitas al menos un 70 %.",
    },
  ],
  exercises: [
    q("«Cuanto antes empieces, mejor.»", ["Je früher du anfängst, desto besser.", "Je früher du anfängst, besser.", "Je früher anfängst du, desto besser."], "Je früher du anfängst, desto besser.", "je + comparativo (verbo al final), desto + comparativo."),
    q("«No solo es barato, sino también bueno.»", ["Es ist nicht nur billig, sondern auch gut.", "Es ist nicht nur billig, aber auch gut.", "Es ist nur billig sondern gut."], "Es ist nicht nur billig, sondern auch gut.", "nicht nur … sondern auch …"),
    q("Las ventas subieron del 20 % al 35 %:", ["von 20 auf 35 Prozent", "um 20 auf 35 Prozent", "an 20 bis 35 Prozent"], "von 20 auf 35 Prozent", "von … auf …"),
    q("«Uno de cada tres»", ["jeder Dritte", "eine Dritte", "dritte jeder"], "jeder Dritte", "jeder Dritte = uno de cada tres."),
    q("«Tomar una decisión»", ["eine Entscheidung treffen", "eine Entscheidung machen", "eine Entscheidung nehmen"], "eine Entscheidung treffen", "Nomen-Verb-Verbindung fija."),
    q("«Dar importancia a la puntualidad»", ["Wert auf Pünktlichkeit legen", "Wert zu Pünktlichkeit legen", "Wert für Pünktlichkeit legen"], "Wert auf Pünktlichkeit legen", "Wert legen auf + Akkusativ."),
    q("«Eso se puede resolver.»", ["Das lässt sich lösen.", "Das lässt lösen sich.", "Das ist lösen."], "Das lässt sich lösen.", "sich lassen + infinitivo."),
    q("«A pesar del ruido»", ["Trotz des Lärms", "Trotz dem Lärm", "Trotz der Lärm"], "Trotz des Lärms", "trotz + Genitiv."),
    q("«¿Me echas una mano?» con tono suave", ["Kannst du mir mal helfen?", "Kannst du mir eben helfen?", "Kannst du mir wohl helfen?"], "Kannst du mir mal helfen?", "mal suaviza la petición."),
    q("«Probablemente está de viaje.»", ["Er ist wohl verreist.", "Er ist halt verreist.", "Er ist doch verreist."], "Er ist wohl verreist.", "wohl = suposición."),
  ],
  slides: [],
};

export const B2_EXTRA: ExtraPack = {
  steps: [
    argumentierenStep,
    grafikStep,
    fvgStep,
    passivStep,
    fehlerStep,
    partikelnStep,
    b2xExamStep,
  ],
  decks: [argumentierenDeck, grafikDeck, fvgDeck, passivDeck, fehlerDeck, partikelnDeck],
};
