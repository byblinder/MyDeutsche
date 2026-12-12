import { c, q, type ExtraDeck, type ExtraStep } from "../types";

/* ───────────── Números ───────────── */

export const zahlenStep: ExtraStep = {
  slug: "paso-a1x-zahlen",
  level: "A1",
  after: "paso-a1-exam-1",
  title: "Números: del 0 al millón y sus trampas",
  topic: "Números",
  step_type: "lesson",
  deckSlug: "a1x-zahlen",
  sections: [
    {
      heading: "13 no es 30",
      body: "-zehn (13–19) y -zig (30–90) se parecen y se confunden: dreizehn = 13, dreißig = 30. Las irregulares: sechzehn (16), siebzehn (17), dreißig (30), sechzig (60), siebzig (70).",
    },
    {
      heading: "Unidad + und + decena",
      body: "Del 21 en adelante la unidad va primero: einundzwanzig (21), fünfundvierzig (45). Las centenas y los miles se escriben pegados: zweihundertfünfunddreißig (235).",
    },
    {
      heading: "Teléfono, precios y años",
      body: "En el teléfono se dice zwo para evitar confundir zwei y drei. 3,50 € = drei Euro fünfzig. 2026 = zweitausendsechsundzwanzig.",
    },
  ],
  exercises: [
    q("¿Qué número es «dreißig»?", ["30", "13", "3"], "30", "-ßig/-zig son las decenas: dreißig = 30. dreizehn = 13."),
    q("¿Qué número es «sechzehn»?", ["16", "60", "6"], "16", "sechzehn (16) pierde la «s»: sech-zehn. sechzig = 60."),
    q("¿Qué número es «siebzig»?", ["70", "17", "7"], "70", "siebzehn = 17, siebzig = 70."),
    q("¿Cómo se dice 45?", ["fünfundvierzig", "vierundfünfzig", "vierzigfünf"], "fünfundvierzig", "Primero la unidad, luego und y la decena: fünf-und-vierzig."),
    q("¿Cómo se dice 21?", ["einundzwanzig", "einsundzwanzig", "zwanzigeins"], "einundzwanzig", "Se pierde la «s» de eins: ein-und-zwanzig."),
    q("Precio: 3,50 €", ["drei Euro fünfzig", "drei Euros fünfzig", "dreißig Euro fünf"], "drei Euro fünfzig", "Euro no cambia en plural tras un número. Los céntimos se dicen sin la palabra «Cent»."),
    q("¿Qué número es «zweihundertfünfunddreißig»?", ["235", "325", "253"], "235", "zwei-hundert-fünf-und-dreißig = 2·100 + 35."),
    q("Año 2026", ["zweitausendsechsundzwanzig", "zwanzig sechsundzwanzig mil", "zweihundertsechsundzwanzig"], "zweitausendsechsundzwanzig", "Los años del 2000 en adelante se dicen como un número normal: zweitausend…"),
    q("Por teléfono, ¿qué dice la gente en lugar de «zwei»?", ["zwo", "drei", "zehn"], "zwo", "zwo evita confundir zwei con drei al teléfono."),
    q("«Ich bin 28 Jahre ___.»", ["alt", "jung", "lang"], "alt", "La edad se dice con alt: Ich bin 28 Jahre alt."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "🔢",
      title: "Los números mandan en tu día a día",
      text: "Precios, teléfonos, direcciones, horarios… Si no entiendes un número, pagas de más o llegas tarde. Vamos a por las trampas.",
    },
    {
      t: "table",
      title: "0 – 12: los que hay que saber de memoria",
      say: "left",
      rows: [
        ["0 · **null**", "1 · **eins**"],
        ["2 · **zwei**", "3 · **drei**"],
        ["4 · **vier**", "5 · **fünf**"],
        ["6 · **sechs**", "7 · **sieben**"],
        ["8 · **acht**", "9 · **neun**"],
        ["10 · **zehn**", "11 · **elf**  ·  12 · **zwölf**"],
      ],
    },
    {
      t: "table",
      title: "13 – 19 frente a 30 – 90",
      say: "both",
      note: "Izquierda: -zehn (13–19). Derecha: -zig (30–90)",
      rows: [
        ["**drei**zehn · 13", "**drei**ßig · 30"],
        ["**vier**zehn · 14", "**vier**zig · 40"],
        ["**fünf**zehn · 15", "**fünf**zig · 50"],
        ["**sech**zehn · 16", "**sech**zig · 60"],
        ["**sieb**zehn · 17", "**sieb**zig · 70"],
        ["**acht**zehn · 18", "**acht**zig · 80"],
        ["**neun**zehn · 19", "**neun**zig · 90"],
      ],
    },
    {
      t: "tip",
      emoji: "👂",
      text: "Para no confundir: **-zehn** suena largo, «tsén». **-zig** suena corto y seco, «tsij». Escucha el final, no el principio. Y recuerda las irregulares: **sech**zehn, **sieb**zehn, **drei**ßig.",
    },
    { t: "quick", q: "¿Qué número es «vierzig»?", choices: ["40", "14", "4"], a: "40" },
    { t: "quick", q: "¿Qué número es «siebzehn»?", choices: ["17", "70", "7"], a: "17" },
    {
      t: "rule",
      title: "Del 21 al 99: la unidad primero",
      text: "**Unidad + und + decena**, todo en una palabra. Como en «cinco y veinte».",
      ex: [
        { de: "**ein**und**zwanzig**", es: "21 (¡sin la s de eins!)" },
        { de: "**fünf**und**dreißig**", es: "35" },
        { de: "**acht**und**achtzig**", es: "88" },
        { de: "**neun**und**neunzig**", es: "99" },
      ],
    },
    { t: "quick", q: "¿Cómo se dice 54?", choices: ["vierundfünfzig", "fünfundvierzig", "fünfzigvier"], a: "vierundfünfzig", why: "Primero el 4 (vier), luego el 50 (fünfzig)." },
    {
      t: "rule",
      title: "Cientos y miles",
      text: "**hundert** y **tausend** se pegan al resto. Detrás de las centenas, el resto se lee normal (sin «y»).",
      ex: [
        { de: "**hundert**", es: "100" },
        { de: "**hunderteins**", es: "101" },
        { de: "**zweihundertfünfunddreißig**", es: "235" },
        { de: "**tausend**", es: "1.000" },
        { de: "**zweitausendfünfhundert**", es: "2.500" },
        { de: "**eine Million**", es: "1.000.000" },
      ],
    },
    {
      t: "rule",
      title: "Años",
      text: "Hasta 1999: pares de cifras («diecinueve cien…»). Desde el 2000: número normal.",
      ex: [
        { de: "**neunzehnhundertneunundneunzig**", es: "1999" },
        { de: "**zweitausendfünf**", es: "2005" },
        { de: "**zweitausendsechsundzwanzig**", es: "2026" },
      ],
    },
    {
      t: "rule",
      title: "Teléfono: dígito a dígito (y zwo)",
      text: "Se dice cifra por cifra o en pares. Y para no confundir **zwei** con **drei**, mucha gente dice **zwo**.",
      ex: [
        { de: "Meine Nummer ist **null eins sieben sechs, drei vier neun acht**.", es: "Mi número es 0176 3498…" },
        { de: "Die Postleitzahl ist **eins null eins eins fünf**.", es: "El código postal es 10115." },
        { de: "Das Zimmer ist **zwo null drei**.", es: "La habitación es la 203." },
      ],
    },
    {
      t: "rule",
      title: "Precios: Euro y Cent",
      text: "**Euro** y **Cent** no llevan -s tras un número. Primero euros, luego céntimos, sin la palabra «coma».",
      ex: [
        { de: "**Was kostet** das? — **Drei Euro fünfzig.**", es: "¿Cuánto cuesta? — 3,50 €" },
        { de: "Das macht **zwölf Euro neunundneunzig**.", es: "Son 12,99 €" },
        { de: "Das kostet **achtzig Cent**.", es: "Cuesta 80 céntimos." },
      ],
    },
    { t: "quick", q: "5,20 € =", choices: ["fünf Euro zwanzig", "fünfzig Euro zwei", "fünf Euros zwanzig"], a: "fünf Euro zwanzig" },
    {
      t: "tip",
      emoji: "⚠️",
      text: "**ein / eins**: contando se dice **eins** («eins, zwei, drei»). Pero antes de un sustantivo es **ein**: **ein Euro**, **ein Uhr**, **ein Kaffee**.",
    },
    {
      t: "table",
      title: "Calcular en voz alta",
      say: "left",
      rows: [
        ["**plus**", "más: drei plus vier ist sieben"],
        ["**minus**", "menos: zehn minus zwei ist acht"],
        ["**mal**", "por: zwei mal fünf ist zehn"],
        ["**geteilt durch**", "dividido entre: zwölf geteilt durch vier ist drei"],
      ],
    },
    { t: "quick", q: "«Ich bin 30 Jahre alt.» = ", choices: ["Tengo 30 años.", "Tengo 13 años.", "Tengo 3 años."], a: "Tengo 30 años." },
  ],
};

export const zahlenDeck: ExtraDeck = {
  slug: "a1x-zahlen",
  level: "A1",
  title: "Números, precios y teléfono",
  topic: "Números",
  description: "Vocabulario y frases para precios, teléfonos y edades.",
  cards: [
    c("die", "Zahl", "número, cifra", "Welche Zahl ist das?", "¿Qué número es ese?", "números"),
    c("die", "Nummer", "número (de teléfono, de calle)", "Wie ist Ihre Telefonnummer?", "¿Cuál es su número de teléfono?", "números"),
    c("die", "Hausnummer", "número de la casa", "Die Hausnummer ist dreiunddreißig.", "El número de la casa es el treinta y tres.", "dirección"),
    c("die", "Postleitzahl", "código postal", "Meine Postleitzahl ist eins null eins eins fünf.", "Mi código postal es 10115.", "dirección"),
    c("der", "Preis", "precio", "Der Preis ist sehr gut.", "El precio es muy bueno.", "compras"),
    c("der", "Euro", "euro", "Das kostet fünfzehn Euro.", "Eso cuesta quince euros.", "compras"),
    c("der", "Cent", "céntimo", "Das kostet neunundneunzig Cent.", "Eso cuesta noventa y nueve céntimos.", "compras"),
    c("die", "Rechnung", "cuenta, factura", "Die Rechnung, bitte!", "¡La cuenta, por favor!", "compras"),
    c("das", "Alter", "edad", "Wie ist Ihr Alter?", "¿Qué edad tiene?", "personas"),
    c(null, "kosten", "costar", "Was kostet ein Kaffee?", "¿Cuánto cuesta un café?", "compras"),
    c(null, "bezahlen", "pagar", "Ich bezahle mit Karte.", "Pago con tarjeta.", "compras"),
    c(null, "hundert", "cien", "Das Buch kostet hundert Euro.", "El libro cuesta cien euros.", "números"),
  ],
};

/* ───────────── La hora ───────────── */

export const uhrzeitStep: ExtraStep = {
  slug: "paso-a1x-uhrzeit",
  level: "A1",
  after: "paso-a1x-zahlen",
  title: "La hora: oficial y hablada",
  topic: "Tiempo",
  step_type: "lesson",
  deckSlug: "a1x-uhrzeit",
  sections: [
    {
      heading: "Dos formas",
      body: "La oficial (trenes, citas, trabajo) usa 24 h: vierzehn Uhr dreißig. La hablada usa 12 h con vor, nach, Viertel y halb.",
    },
    {
      heading: "La trampa: halb",
      body: "halb drei = 2:30 (media hora HACIA las tres), no 3:30. Siempre se nombra la hora siguiente.",
    },
    {
      heading: "Preposiciones",
      body: "um 8 Uhr (a las 8), von 9 bis 17 Uhr, ab 18 Uhr, gegen 12 Uhr (sobre las 12), bis 5 Uhr.",
    },
  ],
  exercises: [
    q("¿Qué hora es «halb drei»?", ["2:30", "3:30", "3:00"], "2:30", "halb drei = media hora hacia las tres: 2:30."),
    q("¿Qué hora es «Viertel nach sieben»?", ["7:15", "6:45", "7:45"], "7:15", "Viertel nach = y cuarto: 7:15. Viertel vor sieben sería 6:45."),
    q("¿Qué hora es «Viertel vor neun»?", ["8:45", "9:15", "9:45"], "8:45", "Viertel vor neun = las nueve menos cuarto: 8:45."),
    q("18:45 en el lenguaje oficial:", ["achtzehn Uhr fünfundvierzig", "sechs Uhr fünfundvierzig", "achtzehn Uhr vierzig fünf"], "achtzehn Uhr fünfundvierzig", "En el lenguaje oficial se dicen horas y minutos tal cual: 18 + 45."),
    q("8:25 de forma hablada:", ["fünf vor halb neun", "fünf nach halb neun", "fünfundzwanzig nach neun"], "fünf vor halb neun", "Se cuenta desde la media hora: 8:25 = cinco antes de «halb neun»."),
    q("«La clase empieza a las 9.»", ["Der Kurs beginnt um 9 Uhr.", "Der Kurs beginnt am 9 Uhr.", "Der Kurs beginnt im 9 Uhr."], "Der Kurs beginnt um 9 Uhr.", "Para una hora exacta: um + hora."),
    q("«Abrimos de 9 a 17 h.»", ["von 9 bis 17 Uhr", "ab 9 zu 17 Uhr", "um 9 bis 17 Uhr"], "von 9 bis 17 Uhr", "von … bis … = de … a …"),
    q("«morgen früh» significa…", ["mañana por la mañana", "esta mañana", "anoche"], "mañana por la mañana", "morgen (sin mayúscula) = mañana; früh = temprano."),
    q("1:00 se dice…", ["ein Uhr", "eins Uhr", "einen Uhr"], "ein Uhr", "Delante de Uhr va ein. «Es ist eins» también existe, pero sin la palabra Uhr."),
    q("¿Cómo preguntas la hora?", ["Wie spät ist es?", "Wie viele Uhr ist es?", "Was spät ist es?"], "Wie spät ist es?", "También: Wie viel Uhr ist es?"),
  ],
  slides: [
    {
      t: "hook",
      emoji: "🕒",
      title: "Dos relojes en uno",
      text: "En alemán hay una hora **oficial** (como en un horario de tren) y una hora **hablada** (como entre amigos). Entender las dos te evita perder el autobús.",
    },
    {
      t: "table",
      title: "La hora oficial: 24 horas",
      say: "left",
      note: "Se dice la hora y luego los minutos",
      rows: [
        ["**sieben Uhr dreißig**", "7:30"],
        ["**vierzehn Uhr fünfzehn**", "14:15"],
        ["**achtzehn Uhr fünfundvierzig**", "18:45"],
        ["**null Uhr fünf**", "0:05"],
      ],
    },
    {
      t: "rule",
      title: "Cuándo se usa",
      text: "En **horarios de transporte, citas, trabajo, radio y televisión**. Es clara y no admite dudas.",
      ex: [
        { de: "Der Zug fährt um **achtzehn Uhr vierzig** ab.", es: "El tren sale a las 18:40." },
        { de: "Ihr Termin ist um **vierzehn Uhr dreißig**.", es: "Su cita es a las 14:30." },
      ],
    },
    {
      t: "table",
      title: "La hora hablada: lo básico",
      say: "left",
      rows: [
        ["**acht Uhr**", "8:00"],
        ["**fünf nach acht**", "8:05"],
        ["**zehn nach acht**", "8:10"],
        ["**Viertel nach acht**", "8:15"],
        ["**zwanzig nach acht**", "8:20"],
      ],
    },
    {
      t: "table",
      title: "Pasada la media hora",
      say: "left",
      rows: [
        ["**fünf vor halb neun**", "8:25"],
        ["**halb neun**", "8:30"],
        ["**fünf nach halb neun**", "8:35"],
        ["**zwanzig vor neun**", "8:40"],
        ["**Viertel vor neun**", "8:45"],
        ["**zehn vor neun**", "8:50"],
        ["**fünf vor neun**", "8:55"],
      ],
    },
    {
      t: "tip",
      emoji: "⚠️",
      text: "**halb acht** = **7:30**, no 8:30. En alemán se dice «media hora **hacia** las ocho». La hora que nombras es **siempre la siguiente**.",
    },
    { t: "quick", q: "¿Qué hora es «halb zehn»?", choices: ["9:30", "10:30", "10:00"], a: "9:30" },
    { t: "quick", q: "¿Qué hora es «Viertel vor drei»?", choices: ["2:45", "3:15", "3:45"], a: "2:45" },
    {
      t: "tip",
      emoji: "🧭",
      text: "En el este y partes del centro de Alemania oirás **Viertel drei** (2:15) y **dreiviertel drei** (2:45). Es regional. Si dudas, pregunta: «**Wie viel Uhr genau?**» o pide la hora oficial.",
    },
    {
      t: "table",
      title: "Preguntar la hora y la cita",
      say: "left",
      rows: [
        ["**Wie spät ist es?**", "¿Qué hora es?"],
        ["**Wie viel Uhr ist es?**", "¿Qué hora es?"],
        ["**Um wie viel Uhr …?**", "¿A qué hora …?"],
        ["**Wann beginnt der Kurs?**", "¿Cuándo empieza el curso?"],
      ],
    },
    {
      t: "rule",
      title: "um, von … bis, ab, gegen, bis",
      text: "**um** = a las · **von … bis** = de … a · **ab** = a partir de · **gegen** = hacia, sobre · **bis** = hasta.",
      ex: [
        { de: "Der Kurs beginnt **um** 9 Uhr.", es: "El curso empieza a las 9." },
        { de: "Wir haben **von** 9 **bis** 17 Uhr geöffnet.", es: "Abrimos de 9 a 17." },
        { de: "Ich komme **gegen** 12 Uhr.", es: "Llego sobre las 12." },
        { de: "Das Konzert beginnt **ab** 20 Uhr.", es: "Hay entrada desde las 20." },
      ],
    },
    {
      t: "rule",
      title: "1:00 se dice «ein Uhr»",
      text: "Delante de **Uhr** va **ein**, no **eins**. Sin «Uhr» sí es **eins**.",
      ex: [
        { de: "Es ist **ein Uhr**.", es: "Es la una." },
        { de: "Es ist **eins**.", es: "Es la una. (sin Uhr)" },
        { de: "Es ist **zwölf Uhr**.", es: "Son las doce." },
      ],
    },
    {
      t: "table",
      title: "Partes del día",
      say: "left",
      rows: [
        ["**der Morgen** / **morgens**", "la mañana (hasta ~9)"],
        ["**der Vormittag** / **vormittags**", "media mañana"],
        ["**der Mittag** / **mittags**", "mediodía"],
        ["**der Nachmittag** / **nachmittags**", "la tarde"],
        ["**der Abend** / **abends**", "la noche (temprana)"],
        ["**die Nacht** / **nachts**", "la noche cerrada"],
      ],
    },
    {
      t: "versus",
      title: "morgen no es Morgen",
      aLabel: "morgen (minúscula)",
      bLabel: "der Morgen",
      a: { de: "**Morgen** habe ich Zeit.", es: "Mañana tengo tiempo. (día siguiente)" },
      b: { de: "Guten **Morgen**!", es: "¡Buenos días! (parte del día)" },
      why: "morgen = mañana (el día siguiente). der Morgen = la mañana (hasta media mañana). «Mañana por la mañana» = morgen früh.",
    },
    {
      t: "tip",
      emoji: "📅",
      text: "No hay am/pm. Para aclarar se dice **7 Uhr morgens** / **7 Uhr abends**, o la hora oficial: **19 Uhr**. Y combina: **heute Abend**, **morgen Nachmittag**, **gestern Morgen**.",
    },
    { t: "quick", q: "«La clase empieza a las 9» →", choices: ["um 9 Uhr", "am 9 Uhr", "im 9 Uhr"], a: "um 9 Uhr" },
  ],
};

export const uhrzeitDeck: ExtraDeck = {
  slug: "a1x-uhrzeit",
  level: "A1",
  title: "La hora y los horarios",
  topic: "Tiempo",
  description: "Para citas, transporte y horarios de apertura.",
  cards: [
    c("die", "Uhr", "reloj / hora", "Es ist neun Uhr.", "Son las nueve.", "hora"),
    c("die", "Uhrzeit", "hora (del día)", "Können Sie mir die Uhrzeit sagen?", "¿Puede decirme la hora?", "hora"),
    c("die", "Stunde", "hora (duración)", "Der Kurs dauert zwei Stunden.", "El curso dura dos horas.", "hora"),
    c("die", "Minute", "minuto", "Der Bus kommt in fünf Minuten.", "El autobús llega en cinco minutos.", "hora"),
    c("der", "Termin", "cita", "Ich habe um zehn Uhr einen Termin.", "Tengo una cita a las diez.", "citas"),
    c("die", "Öffnungszeit", "horario de apertura", "Die Öffnungszeiten sind von neun bis achtzehn Uhr.", "El horario es de nueve a dieciocho horas.", "citas"),
    c("der", "Fahrplan", "horario de trenes", "Laut Fahrplan fährt der Zug um halb acht ab.", "Según el horario, el tren sale a las siete y media.", "transporte"),
    c("die", "Verspätung", "retraso", "Der Zug hat zehn Minuten Verspätung.", "El tren tiene diez minutos de retraso.", "transporte"),
    c(null, "pünktlich", "puntual", "Bitte sei pünktlich!", "¡Por favor, sé puntual!", "hora"),
    c(null, "früh", "temprano", "Ich stehe sehr früh auf.", "Me levanto muy temprano.", "hora"),
    c(null, "spät", "tarde", "Wie spät ist es?", "¿Qué hora es?", "hora"),
    c("die", "Mittagspause", "pausa de mediodía", "Die Mittagspause ist von zwölf bis dreizehn Uhr.", "La pausa del mediodía es de doce a trece horas.", "trabajo"),
  ],
};

/* ───────────── Fechas ───────────── */

export const datumStep: ExtraStep = {
  slug: "paso-a1x-datum",
  level: "A1",
  after: "paso-a1x-uhrzeit",
  title: "Días, meses y fechas",
  topic: "Tiempo",
  step_type: "lesson",
  deckSlug: "a1x-datum",
  sections: [
    {
      heading: "Días y meses",
      body: "Los días, meses y estaciones son masculinos (der Montag, der Mai, der Sommer). am + día, im + mes o estación, um + hora: am Montag, im Mai, im Sommer, um 8 Uhr.",
    },
    {
      heading: "Ordinales y fecha",
      body: "1.º erste, 2.º zweite, 3.º dritte, 7.º siebte, 8.º achte; del 20 en adelante -ste. Heute ist der 12. Mai = der zwölfte Mai. Con am lleva -n: am zwölften Mai.",
    },
    {
      heading: "Formato",
      body: "Día.mes.año con puntos: 12.05.2026. En cartas: Berlin, den 12. Mai 2026.",
    },
  ],
  exercises: [
    q("«El lunes» =", ["am Montag", "im Montag", "um Montag"], "am Montag", "Días de la semana con am: am Montag, am Freitag."),
    q("«En mayo» =", ["im Mai", "am Mai", "um Mai"], "im Mai", "Meses y estaciones con im: im Mai, im Sommer."),
    q("¿Cómo se dice «3.º» (tercero)?", ["dritte", "dreite", "drite"], "dritte", "Irregulares: erste (1.º), zweite (2.º), dritte (3.º), siebte (7.º), achte (8.º)."),
    q("«Heute ist der 5. Mai.»", ["der fünfte Mai", "der fünf Mai", "der fünften Mai"], "der fünfte Mai", "Tras «der», el ordinal lleva -te hasta el 19: der fünfte."),
    q("«Mi cumpleaños es el 12 de abril.»", ["Mein Geburtstag ist am zwölften April.", "Mein Geburtstag ist im zwölften April.", "Mein Geburtstag ist um zwölf April."], "Mein Geburtstag ist am zwölften April.", "am + ordinal con -n: am zwölften April."),
    q("05.03.2026 se lee…", ["5 de marzo", "3 de mayo"], "5 de marzo", "El orden es día.mes.año, como en España: 05.03. = 5 de marzo."),
    q("¿Qué día de la semana va entre Mittwoch y Freitag?", ["Donnerstag", "Dienstag", "Samstag"], "Donnerstag", "Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag."),
    q("«Ayer» en alemán:", ["gestern", "morgen", "heute"], "gestern", "gestern = ayer; heute = hoy; morgen = mañana; übermorgen = pasado mañana."),
    q("«20.º» =", ["zwanzigste", "zwanzigte", "zwanzigste Tag"], "zwanzigste", "Del 20 en adelante se añade -ste: zwanzigste, dreißigste."),
    q("«En invierno»", ["im Winter", "am Winter", "um Winter"], "im Winter", "Las estaciones van con im: im Frühling, im Sommer, im Herbst, im Winter."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "📅",
      title: "Cuándo: la pregunta más repetida",
      text: "Citas, cumpleaños, plazos, fiestas. Con días, meses y ordinales puedes fijar casi cualquier fecha.",
    },
    {
      t: "table",
      title: "Los días de la semana",
      say: "left",
      note: "Todos son masculinos: der Montag…",
      rows: [
        ["**Montag**", "lunes"],
        ["**Dienstag**", "martes"],
        ["**Mittwoch**", "miércoles"],
        ["**Donnerstag**", "jueves"],
        ["**Freitag**", "viernes"],
        ["**Samstag**", "sábado (en el norte también Sonnabend)"],
        ["**Sonntag**", "domingo"],
      ],
    },
    {
      t: "table",
      title: "Los meses",
      say: "left",
      note: "Todos masculinos. En Austria: Jänner",
      rows: [
        ["**Januar**", "enero"],
        ["**Februar**", "febrero"],
        ["**März**", "marzo"],
        ["**April**", "abril"],
        ["**Mai**", "mayo"],
        ["**Juni**", "junio"],
        ["**Juli**", "julio"],
        ["**August**", "agosto"],
        ["**September**", "septiembre"],
        ["**Oktober**", "octubre"],
        ["**November**", "noviembre"],
        ["**Dezember**", "diciembre"],
      ],
    },
    {
      t: "grid",
      title: "am · im · um",
      note: "Tres preposiciones que no se mezclan",
      cols: ["Preposición", "Con", "Ejemplo"],
      rows: [
        ["**am**", "días y fechas", "am Montag · am 5. Mai"],
        ["**im**", "meses y estaciones", "im Mai · im Sommer"],
        ["**um**", "horas", "um 8 Uhr"],
      ],
    },
    { t: "quick", q: "«En julio» =", choices: ["im Juli", "am Juli", "um Juli"], a: "im Juli" },
    { t: "quick", q: "«El viernes» =", choices: ["am Freitag", "im Freitag", "um Freitag"], a: "am Freitag" },
    {
      t: "table",
      title: "Estaciones",
      say: "left",
      rows: [
        ["**der Frühling**", "primavera"],
        ["**der Sommer**", "verano"],
        ["**der Herbst**", "otoño"],
        ["**der Winter**", "invierno"],
      ],
    },
    {
      t: "rule",
      title: "Ordinales: 1.º a 19.º",
      text: "Se añade **-te** a la forma del número. Hay irregulares: **erste, dritte, siebte, achte**.",
      ex: [
        { de: "**der erste** Mai", es: "el 1 de mayo" },
        { de: "**der zweite** März", es: "el 2 de marzo" },
        { de: "**der dritte** Juni", es: "el 3 de junio" },
        { de: "**der siebte** Juli", es: "el 7 de julio" },
        { de: "**der zwölfte** April", es: "el 12 de abril" },
      ],
    },
    {
      t: "rule",
      title: "Ordinales: del 20.º en adelante",
      text: "Aquí se añade **-ste**.",
      ex: [
        { de: "**der zwanzigste** Mai", es: "el 20 de mayo" },
        { de: "**der einundzwanzigste** Mai", es: "el 21 de mayo" },
        { de: "**der dreißigste** August", es: "el 30 de agosto" },
      ],
    },
    { t: "quick", q: "¿Cómo se dice «3.º»?", choices: ["dritte", "dreite", "drite"], a: "dritte" },
    {
      t: "rule",
      title: "Preguntar y decir la fecha",
      text: "**Der Wievielte ist heute?** o **Welches Datum ist heute?** Respuesta: **Heute ist der …**",
      ex: [
        { de: "**Heute ist der** zwölfte Mai.", es: "Hoy es 12 de mayo." },
        { de: "**Welcher Tag** ist heute?", es: "¿Qué día es hoy? (de la semana)" },
        { de: "Heute ist **Montag**.", es: "Hoy es lunes." },
      ],
    },
    {
      t: "rule",
      title: "Con «am», el ordinal lleva -n",
      text: "**der** zwölfte Mai → **am** zwölfte**n** Mai. Para cumpleaños y citas.",
      ex: [
        { de: "Ich habe **am** dritte**n** Mai Geburtstag.", es: "Mi cumpleaños es el 3 de mayo." },
        { de: "Der Termin ist **am** erste**n** Dezember.", es: "La cita es el 1 de diciembre." },
        { de: "Wann hast du Geburtstag? — **Am** zwanzigste**n** April.", es: "¿Cuándo es tu cumple? — El 20 de abril." },
      ],
    },
    {
      t: "tip",
      emoji: "✍️",
      text: "Formato escrito: **día.mes.año** con puntos, como en España: **12.05.2026** es el 12 de mayo. En cartas: **Berlin, den 12. Mai 2026** (el punto tras el día sustituye al ordinal).",
    },
    {
      t: "table",
      title: "Palabras de tiempo",
      say: "left",
      rows: [
        ["**vorgestern**", "anteayer"],
        ["**gestern**", "ayer"],
        ["**heute**", "hoy"],
        ["**morgen**", "mañana"],
        ["**übermorgen**", "pasado mañana"],
        ["**am Wochenende**", "el fin de semana"],
        ["**jeden Tag**", "todos los días"],
        ["**nächste Woche**", "la semana que viene"],
      ],
    },
    { t: "quick", q: "«Pasado mañana» =", choices: ["übermorgen", "vorgestern", "gestern"], a: "übermorgen" },
  ],
};

export const datumDeck: ExtraDeck = {
  slug: "a1x-datum",
  level: "A1",
  title: "Días, meses y fechas",
  topic: "Tiempo",
  description: "Para citas, cumpleaños y plazos.",
  cards: [
    c("der", "Montag", "lunes", "Am Montag habe ich Deutschkurs.", "El lunes tengo curso de alemán.", "días"),
    c("das", "Wochenende", "fin de semana", "Am Wochenende besuche ich meine Eltern.", "El fin de semana visito a mis padres.", "días"),
    c("der", "Monat", "mes", "Die Miete bezahle ich jeden Monat.", "El alquiler lo pago cada mes.", "tiempo"),
    c("das", "Datum", "fecha", "Welches Datum ist heute?", "¿Qué fecha es hoy?", "tiempo"),
    c("der", "Geburtstag", "cumpleaños", "Ich habe am dritten Mai Geburtstag.", "Mi cumpleaños es el 3 de mayo.", "tiempo"),
    c("der", "Feiertag", "festivo", "Am Montag ist Feiertag.", "El lunes es festivo.", "tiempo"),
    c("der", "Urlaub", "vacaciones", "Im Sommer mache ich Urlaub.", "En verano me voy de vacaciones.", "tiempo"),
    c("die", "Woche", "semana", "Nächste Woche habe ich frei.", "La semana que viene libro.", "tiempo"),
    c(null, "heute", "hoy", "Heute ist Dienstag.", "Hoy es martes.", "tiempo"),
    c(null, "gestern", "ayer", "Gestern war ich im Kino.", "Ayer estuve en el cine.", "tiempo"),
    c(null, "morgen", "mañana", "Morgen habe ich einen Termin.", "Mañana tengo una cita.", "tiempo"),
    c(null, "übermorgen", "pasado mañana", "Übermorgen fliege ich nach Wien.", "Pasado mañana vuelo a Viena.", "tiempo"),
  ],
};

/* ───────────── Datos personales ───────────── */

export const datenStep: ExtraStep = {
  slug: "paso-a1x-daten",
  level: "A1",
  after: "paso-a1x-datum",
  title: "Tus datos: formularios y presentarte",
  topic: "Vida diaria",
  step_type: "lesson",
  deckSlug: "a1x-daten",
  sections: [
    {
      heading: "El formulario típico",
      body: "Vorname (nombre de pila), Nachname (apellido), Geburtsdatum, Geburtsort, Staatsangehörigkeit, Adresse (Straße + Hausnummer, PLZ + Ort), Telefon, E-Mail, Familienstand, Beruf y Unterschrift.",
    },
    {
      heading: "Dictar una dirección de correo",
      body: "@ = at, . = Punkt, - = Bindestrich, _ = Unterstrich: maria.garcia@mail.de = maria Punkt garcia at mail Punkt de.",
    },
    {
      heading: "Profesión",
      body: "Ich bin Lehrer / Lehrerin. Ich arbeite als Ingenieur bei Siemens. La forma femenina añade -in.",
    },
  ],
  exercises: [
    q("¿Qué es el «Vorname»?", ["el nombre de pila", "el apellido", "el segundo apellido"], "el nombre de pila", "Vorname = lo que va antes (nombre de pila). Nachname = apellido."),
    q("«Geburtsdatum» es…", ["fecha de nacimiento", "lugar de nacimiento", "edad"], "fecha de nacimiento", "Geburtsdatum = fecha de nacimiento; Geburtsort = lugar de nacimiento."),
    q("Dirección: ¿cuál es el orden correcto en Alemania?", ["Musterstraße 12, 10115 Berlin", "12 Musterstraße, Berlin 10115", "Berlin, 10115, Musterstraße 12"], "Musterstraße 12, 10115 Berlin", "Calle + número, y en la línea siguiente código postal + ciudad."),
    q("Dictas «ana@mail.de»:", ["ana at mail Punkt de", "ana arroba mail punto de", "ana a mail dot de"], "ana at mail Punkt de", "@ se dice «at» y . se dice «Punkt»."),
    q("«Ich bin ___.» (soy profesora)", ["Lehrerin", "Lehrer", "Lehrerinnen"], "Lehrerin", "La forma femenina de Lehrer es Lehrerin."),
    q("«Ich arbeite ___ Ingenieur.»", ["als", "wie", "für"], "als", "arbeiten als + profesión = trabajar de…"),
    q("«ledig» significa…", ["soltero/a", "casado/a", "divorciado/a"], "soltero/a", "ledig = soltero; verheiratet = casado; geschieden = divorciado."),
    q("Te piden «Unterschrift». Tienes que…", ["firmar", "escribir tu dirección", "dar tu teléfono"], "firmar", "Unterschrift = firma. Unterschreiben = firmar."),
    q("«Bitte füllen Sie das Formular ___.»", ["aus", "ein", "an"], "aus", "ausfüllen (separable) = rellenar: füllen Sie … aus."),
    q("Pedir que repitan el correo electrónico:", ["Können Sie das bitte wiederholen?", "Ich möchte eine Rechnung.", "Wie spät ist es?"], "Können Sie das bitte wiederholen?", "wiederholen = repetir."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "📝",
      title: "Cuando te piden tus datos",
      text: "Ayuntamiento, banco, médico, un curso… En todos los sitios te pedirán lo mismo. Vamos a dejarlo automático.",
    },
    {
      t: "table",
      title: "El formulario típico",
      say: "left",
      note: "Toca para oír cada campo",
      rows: [
        ["**Vorname**", "nombre de pila"],
        ["**Nachname** (Familienname)", "apellido"],
        ["**Geburtsdatum**", "fecha de nacimiento"],
        ["**Geburtsort**", "lugar de nacimiento"],
        ["**Staatsangehörigkeit**", "nacionalidad"],
        ["**Familienstand**", "estado civil"],
        ["**Beruf**", "profesión"],
        ["**Unterschrift**", "firma"],
      ],
    },
    {
      t: "tip",
      emoji: "⚠️",
      text: "**Vorname** = «lo de antes» (nombre de pila). **Nachname** = «lo de después» (apellido). Con dos apellidos españoles se suelen escribir **juntos** en la casilla de Nachname: lo habitual es copiarlos tal cual están en tu pasaporte.",
    },
    {
      t: "rule",
      title: "La dirección alemana",
      text: "Primero **calle + número**, luego **código postal (5 cifras) + ciudad**.",
      ex: [
        { de: "**Musterstraße 12**", es: "Calle Muster, número 12" },
        { de: "**10115 Berlin**", es: "Código postal y ciudad" },
        { de: "Ich wohne **in der Hauptstraße 5**.", es: "Vivo en la calle Principal, 5." },
      ],
    },
    {
      t: "table",
      title: "Estado civil",
      say: "left",
      rows: [
        ["**ledig**", "soltero/a"],
        ["**verheiratet**", "casado/a"],
        ["**geschieden**", "divorciado/a"],
        ["**verwitwet**", "viudo/a"],
        ["**in Partnerschaft**", "en pareja"],
      ],
    },
    {
      t: "rule",
      title: "Tu profesión",
      text: "**Ich bin …** o **Ich arbeite als …**. Los oficios tienen forma femenina con **-in**.",
      ex: [
        { de: "Ich **bin** Lehrerin.", es: "Soy profesora." },
        { de: "Mein Bruder **arbeitet als** Ingenieur.", es: "Mi hermano trabaja de ingeniero." },
        { de: "Ich **bin** Student.", es: "Soy estudiante." },
      ],
    },
    { t: "quick", q: "«Geburtsdatum» =", choices: ["fecha de nacimiento", "lugar de nacimiento", "dirección"], a: "fecha de nacimiento" },
    {
      t: "table",
      title: "Dictar un e-mail",
      say: "left",
      note: "Los símbolos tienen nombre",
      rows: [
        ["**at**", "@ (arroba)"],
        ["**Punkt**", ". (punto)"],
        ["**Bindestrich**", "- (guion)"],
        ["**Unterstrich**", "_ (guion bajo)"],
      ],
    },
    {
      t: "rule",
      title: "Ejemplo completo",
      text: "Todo junto: deletrea lo difícil con el alfabeto que ya conoces.",
      ex: [
        { de: "maria **Punkt** garcia **at** mail **Punkt** de", es: "maria.garcia@mail.de" },
        { de: "j **Bindestrich** müller **at** web **Punkt** de", es: "j-mueller@web.de (Ü se dice «Ü»)" },
      ],
    },
    {
      t: "table",
      title: "Frases que oirás en una ventanilla",
      say: "left",
      rows: [
        ["**Wie ist Ihr Name?**", "¿Cómo se llama?"],
        ["**Wie schreibt man das?**", "¿Cómo se escribe?"],
        ["**Wie ist Ihre Adresse?**", "¿Cuál es su dirección?"],
        ["**Wie ist Ihre Telefonnummer?**", "¿Cuál es su teléfono?"],
        ["**Füllen Sie bitte das Formular aus.**", "Rellene el formulario, por favor."],
        ["**Unterschreiben Sie hier.**", "Firme aquí."],
      ],
    },
    {
      t: "rule",
      title: "Pedir ayuda con el formulario",
      text: "Con una frase educada tienes medio trámite hecho.",
      ex: [
        { de: "**Können Sie mir helfen?**", es: "¿Puede ayudarme?" },
        { de: "**Was bedeutet** «Geburtsort»?", es: "¿Qué significa «Geburtsort»?" },
        { de: "**Können Sie das bitte wiederholen?**", es: "¿Puede repetirlo, por favor?" },
      ],
    },
    { t: "quick", q: "«Unterschrift» =", choices: ["firma", "dirección", "apellido"], a: "firma" },
    { t: "quick", q: "En «ana@mail.de» la @ se dice…", choices: ["at", "Punkt", "Strich"], a: "at" },
  ],
};

export const datenDeck: ExtraDeck = {
  slug: "a1x-daten",
  level: "A1",
  title: "Datos personales y formularios",
  topic: "Vida diaria",
  description: "El vocabulario que aparece en cualquier formulario.",
  cards: [
    c("der", "Vorname", "nombre de pila", "Mein Vorname ist Carlos.", "Mi nombre de pila es Carlos.", "formulario"),
    c("der", "Nachname", "apellido", "Wie ist Ihr Nachname?", "¿Cuál es su apellido?", "formulario"),
    c("das", "Geburtsdatum", "fecha de nacimiento", "Mein Geburtsdatum ist der zwölfte April.", "Mi fecha de nacimiento es el 12 de abril.", "formulario"),
    c("der", "Geburtsort", "lugar de nacimiento", "Mein Geburtsort ist Sevilla.", "Mi lugar de nacimiento es Sevilla.", "formulario"),
    c("die", "Staatsangehörigkeit", "nacionalidad", "Meine Staatsangehörigkeit ist spanisch.", "Mi nacionalidad es española.", "formulario"),
    c("die", "Adresse", "dirección", "Wie ist Ihre Adresse?", "¿Cuál es su dirección?", "formulario"),
    c("der", "Wohnort", "lugar de residencia", "Mein Wohnort ist Köln.", "Mi lugar de residencia es Colonia.", "formulario"),
    c("die", "E-Mail-Adresse", "correo electrónico", "Wie lautet Ihre E-Mail-Adresse?", "¿Cuál es su dirección de correo?", "formulario"),
    c("der", "Beruf", "profesión", "Was sind Sie von Beruf?", "¿A qué se dedica usted?", "formulario"),
    c("die", "Unterschrift", "firma", "Ihre Unterschrift fehlt noch.", "Todavía falta su firma.", "formulario"),
    c("das", "Formular", "formulario", "Ich fülle das Formular aus.", "Relleno el formulario.", "formulario"),
    c(null, "verheiratet", "casado/a", "Ich bin verheiratet und habe zwei Kinder.", "Estoy casado y tengo dos hijos.", "estado civil"),
  ],
};

/* ───────────── Examen ───────────── */

export const a1xExamStep: ExtraStep = {
  slug: "paso-a1x-exam",
  level: "A1",
  after: "paso-a1x-daten",
  title: "Examen: sonidos, números, hora y fechas",
  topic: "Examen",
  step_type: "exam",
  deckSlug: null,
  sections: [
    {
      heading: "Repasa antes de empezar",
      body: "Este examen mezcla el alfabeto y los sonidos, los números (13 vs 30), la hora (halb, Viertel), las fechas con ordinales y los datos personales. Necesitas al menos un 70 % para aprobar.",
    },
  ],
  exercises: [
    q("¿Cómo suena «Wein» (vino)?", ["vain", "viin", "uein"], "vain", "ei = «ai» y w = «v»: Wein = «vain»."),
    q("¿Cuál es el número «dreißig»?", ["30", "13", "33"], "30", "dreißig = 30; dreizehn = 13."),
    q("«Das kostet 4,50 €.»", ["vier Euro fünfzig", "vierzig Euro fünf", "vierzehn Euro fünf"], "vier Euro fünfzig", "Se dicen primero los euros y después los céntimos."),
    q("¿Qué hora es «halb sieben»?", ["6:30", "7:30", "7:00"], "6:30", "halb sieben = media hora hacia las siete: 6:30."),
    q("15:15 en hora oficial:", ["fünfzehn Uhr fünfzehn", "Viertel nach drei Uhr", "drei Uhr fünfzehn Viertel"], "fünfzehn Uhr fünfzehn", "En la hora oficial se dice la hora de 24 h y los minutos."),
    q("«El martes a las 10»:", ["am Dienstag um 10 Uhr", "im Dienstag um 10 Uhr", "um Dienstag am 10 Uhr"], "am Dienstag um 10 Uhr", "am con días, um con horas."),
    q("«El 3 de mayo» →", ["am dritten Mai", "am dreite Mai", "im dritten Mai"], "am dritten Mai", "Tras am, el ordinal lleva -n; y 3.º es dritte."),
    q("¿Qué es «Nachname»?", ["apellido", "nombre de pila", "dirección"], "apellido", "Nachname = apellido; Vorname = nombre de pila."),
    q("«Straße» lleva ß porque…", ["la vocal a es larga", "la vocal a es corta", "es una palabra extranjera"], "la vocal a es larga", "Tras vocal larga o diptongo se escribe ß; tras vocal corta, ss (Fluss)."),
    q("«morgen früh» =", ["mañana por la mañana", "anoche", "esta mañana"], "mañana por la mañana", "morgen = mañana (el día siguiente); früh = temprano."),
  ],
  slides: [],
};

export const A1_NUMBERS_STEPS: ExtraStep[] = [
  zahlenStep,
  uhrzeitStep,
  datumStep,
  datenStep,
  a1xExamStep,
];

export const A1_NUMBERS_DECKS: ExtraDeck[] = [zahlenDeck, uhrzeitDeck, datumDeck, datenDeck];
