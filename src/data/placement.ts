/**
 * Question bank for the placement exam. Each level has more questions than
 * a block uses, so a retake asks different ones. Every question has exactly
 * one correct choice (distractors are clearly wrong in standard German, not
 * just less elegant). The correct choice is always written first; the exam
 * shuffles choices before showing them.
 */
/** Same levels as the learning path (LEVEL_ORDER), kept here so this file stays server-safe. */
export const PLACEMENT_LEVELS = ["A1", "A2", "B1", "B2"] as const;
export type PlacementLevel = (typeof PLACEMENT_LEVELS)[number];

export type PlacementSkill = "grammar" | "vocab" | "reading" | "listening";

export interface PlacementQuestion {
  id: string;
  skill: PlacementSkill;
  prompt: string;
  /** German text to read before answering (reading). */
  passage?: string;
  /** German text played aloud, never shown (listening). */
  audio?: string;
  /** The first choice is the correct one. */
  choices: string[];
}

/** Questions of each skill in one level block, in the order they are asked. */
export const BLOCK_PLAN: Record<PlacementSkill, number> = {
  grammar: 3,
  vocab: 2,
  reading: 1,
  listening: 2,
};

export const SKILL_LABEL: Record<PlacementSkill, string> = {
  grammar: "Gramática",
  vocab: "Vocabulario",
  reading: "Lectura",
  listening: "Comprensión auditiva",
};

type Draft = Omit<PlacementQuestion, "id" | "skill">;

function group(level: PlacementLevel, skill: PlacementSkill, drafts: Draft[]): PlacementQuestion[] {
  const tag = { grammar: "g", vocab: "v", reading: "r", listening: "l" }[skill];
  return drafts.map((d, i) => ({ id: `${level.toLowerCase()}-${tag}${i + 1}`, skill, ...d }));
}

export const PLACEMENT_BANK: Record<PlacementLevel, PlacementQuestion[]> = {
  A1: [
    ...group("A1", "grammar", [
      { prompt: "«Ich ___ aus Spanien.»", choices: ["komme", "kommst", "kommt", "kommen"] },
      { prompt: "«Wie ___ du?» (¿cómo te llamas?)", choices: ["heißt", "heiße", "heißen", "bist"] },
      {
        prompt: "«Das ist ___ Schwester.» (mi; die Schwester)",
        choices: ["meine", "mein", "meinen", "meinem"],
      },
      {
        prompt: "«Ich trinke ___ Kaffee.» (un; der Kaffee)",
        choices: ["einen", "ein", "eine", "einem"],
      },
      { prompt: "«Wir ___ heute keine Zeit.»", choices: ["haben", "habt", "hat", "hast"] },
      { prompt: "«Ich habe ___ Auto.» (no tengo coche)", choices: ["kein", "nicht", "keine", "nein"] },
      {
        prompt: "Elige la frase correcta.",
        choices: [
          "Am Montag fahre ich nach Berlin.",
          "Am Montag ich fahre nach Berlin.",
          "Am Montag fahren ich nach Berlin.",
          "Ich am Montag fahre nach Berlin.",
        ],
      },
    ]),
    ...group("A1", "vocab", [
      {
        prompt: "¿Qué día va después de «Mittwoch»?",
        choices: ["Donnerstag", "Dienstag", "Freitag", "Montag"],
      },
      { prompt: "«zweiundvierzig» es…", choices: ["42", "24", "22", "44"] },
      {
        prompt: "Alguien te dice «Danke!». ¿Qué respondes?",
        choices: ["Bitte!", "Tschüss!", "Guten Morgen!", "Entschuldigung!"],
      },
      {
        prompt: "«Die Rechnung, bitte.» se dice…",
        choices: [
          "en un restaurante, para pagar",
          "al entrar en una tienda",
          "para preguntar por una calle",
          "al saludar a alguien",
        ],
      },
      { prompt: "«das Brot» es…", choices: ["el pan", "el agua", "el queso", "la carne"] },
    ]),
    ...group("A1", "reading", [
      {
        prompt: "¿Qué hace Anna el fin de semana?",
        passage: "Anna wohnt in Köln. Sie arbeitet in einem Café und spielt am Wochenende Tennis.",
        choices: ["Juega al tenis", "Trabaja en un café", "Viaja a Colonia", "Va a clase"],
      },
      {
        prompt: "¿Abre la panadería el domingo?",
        passage:
          "Bäckerei Müller – Öffnungszeiten: Montag bis Freitag 6 bis 18 Uhr, Samstag 6 bis 13 Uhr, Sonntag geschlossen.",
        choices: [
          "No, el domingo cierra",
          "Sí, de 6 a 13",
          "Sí, de 6 a 18",
          "Solo por la tarde",
        ],
      },
    ]),
    ...group("A1", "listening", [
      {
        prompt: "¿Dónde vive Markus?",
        audio: "Hallo, ich heiße Markus. Ich bin dreißig Jahre alt und wohne in Hamburg.",
        choices: ["En Hamburgo", "En Berlín", "En Múnich", "En Colonia"],
      },
      {
        prompt: "¿A qué hora sale el tren?",
        audio: "Der Zug nach München fährt um vierzehn Uhr zwanzig von Gleis drei.",
        choices: ["A las 14:20", "A las 14:30", "A las 20:14", "A las 3:20"],
      },
      {
        prompt: "¿Cuánto cuesta un kilo de manzanas?",
        audio: "Ein Kilo Äpfel kostet zwei Euro fünfzig.",
        choices: ["2,50 €", "5,20 €", "2,15 €", "12,50 €"],
      },
      {
        prompt: "¿Dónde está el baño?",
        audio: "Entschuldigung, wo ist die Toilette? Geradeaus und dann links.",
        choices: [
          "Recto y luego a la izquierda",
          "Recto y luego a la derecha",
          "A la izquierda y luego recto",
          "Arriba, en el primer piso",
        ],
      },
    ]),
  ],
  A2: [
    ...group("A2", "grammar", [
      {
        prompt: "«Ich helfe ___ Mutter.» (mi; helfen pide Dativ)",
        choices: ["meiner", "meine", "meinen", "meinem"],
      },
      { prompt: "«Gestern ___ ich ins Kino gegangen.»", choices: ["bin", "habe", "war", "hatte"] },
      { prompt: "«Ich bleibe zu Hause, weil ich krank ___.»", choices: ["bin", "ist", "sind", "sein"] },
      {
        prompt: "«Das Hemd ist schön, aber die Hose ist ___.» (más bonita)",
        choices: ["schöner", "mehr schön", "am schön", "schönste"],
      },
      { prompt: "«Ich lege das Buch auf ___ Tisch.» (der Tisch)", choices: ["den", "dem", "der", "des"] },
      {
        prompt: "«Gestern ___ ich nicht kommen, ich war krank.»",
        choices: ["konnte", "kann", "könnte", "gekonnt"],
      },
      {
        prompt: "Elige la frase correcta.",
        choices: [
          "Ich weiß nicht, ob er morgen kommt.",
          "Ich weiß nicht, ob kommt er morgen.",
          "Ich weiß nicht, ob er kommt morgen.",
          "Ich weiß nicht, er morgen kommt ob.",
        ],
      },
      { prompt: "«Ich freue ___ auf das Wochenende.»", choices: ["mich", "mir", "sich", "dich"] },
    ]),
    ...group("A2", "vocab", [
      {
        prompt: "«Ich habe Kopfschmerzen.» significa…",
        choices: ["Me duele la cabeza", "Tengo hambre", "Estoy cansado", "Tengo frío"],
      },
      {
        prompt: "«Die Wohnung ist leider zu ___, nur 30 Quadratmeter.»",
        choices: ["klein", "groß", "hell", "laut"],
      },
      { prompt: "Lo contrario de «billig» es…", choices: ["teuer", "schnell", "leicht", "alt"] },
      {
        prompt: "«Kannst du mich vom Bahnhof ___?» (recoger)",
        choices: ["abholen", "aufstehen", "ausziehen", "einschlafen"],
      },
      {
        prompt: "«Ich habe morgen einen Termin beim Arzt.» «Termin» es…",
        choices: ["una cita", "un término", "un examen", "una receta"],
      },
    ]),
    ...group("A2", "reading", [
      {
        prompt: "¿Qué propone Eva?",
        passage:
          "Lieber Tom, leider kann ich am Samstag nicht kommen, ich muss arbeiten. Wie wäre es mit Sonntag? Liebe Grüße, Eva",
        choices: [
          "Quedar el domingo",
          "Quedar el sábado",
          "Trabajar juntos el sábado",
          "No volver a quedar",
        ],
      },
      {
        prompt: "¿Qué es cierto sobre la habitación?",
        passage:
          "Zimmer frei! Helles WG-Zimmer, 15 m², 380 € warm, ab 1. März. Nur für Nichtraucher, keine Haustiere.",
        choices: [
          "El precio incluye la calefacción",
          "Se pueden tener mascotas",
          "Está libre desde enero",
          "Se puede fumar dentro",
        ],
      },
    ]),
    ...group("A2", "listening", [
      {
        prompt: "¿A qué hora llega Paul?",
        audio:
          "Hallo Lisa, hier ist Paul. Ich komme heute leider später, mein Bus hat Verspätung. Ich bin um halb acht da.",
        choices: ["A las 7:30", "A las 8:30", "A las 8:00", "A las 7:00"],
      },
      {
        prompt: "¿Qué tiempo hizo el domingo?",
        audio:
          "Am Wochenende war ich mit meiner Familie am See. Wir sind geschwommen und haben gegrillt, aber am Sonntag hat es geregnet.",
        choices: ["Llovió", "Hizo sol", "Nevó", "Hizo mucho calor"],
      },
      {
        prompt: "¿Cuándo es la cita con el dentista?",
        audio:
          "Guten Tag, ich hätte gern einen Termin beim Zahnarzt. Geht es am Donnerstagvormittag? Donnerstag ist leider voll, aber am Freitag um zehn ist noch etwas frei.",
        choices: [
          "El viernes a las 10",
          "El jueves por la mañana",
          "El jueves a las 10",
          "El viernes por la tarde",
        ],
      },
      {
        prompt: "¿Qué pasa con el tren a Fráncfort?",
        audio:
          "Achtung an Gleis fünf: Der ICE nach Frankfurt fällt heute aus. Bitte nehmen Sie den Regionalzug um zehn nach neun.",
        choices: [
          "Hoy no circula",
          "Llega con retraso",
          "Sale desde otro andén",
          "Sale antes de la hora",
        ],
      },
    ]),
  ],
  B1: [
    ...group("B1", "grammar", [
      {
        prompt: "«Wenn ich mehr Geld ___, würde ich um die Welt reisen.»",
        choices: ["hätte", "habe", "hatte", "habe gehabt"],
      },
      {
        prompt: "«Das ist der Mann, ___ ich gestern geholfen habe.»",
        choices: ["dem", "den", "der", "dessen"],
      },
      { prompt: "«Die Brücke ___ 1990 gebaut.» (pasiva, pasado)", choices: ["wurde", "wird", "hat", "hatte"] },
      {
        prompt: "«___ des schlechten Wetters sind wir zu Hause geblieben.»",
        choices: ["Wegen", "Obwohl", "Weil", "Deshalb"],
      },
      {
        prompt: "«Ich lerne Deutsch, ___ in Deutschland zu arbeiten.»",
        choices: ["um", "damit", "dass", "weil"],
      },
      {
        prompt: "«Als ich klein ___, habe ich in Madrid gewohnt.»",
        choices: ["war", "bin", "wurde", "wäre"],
      },
      {
        prompt: "«Ich habe vergessen, das Fenster ___.»",
        choices: ["zu schließen", "schließen", "zu geschlossen", "geschlossen"],
      },
      {
        prompt: "«Der Film war so langweilig, ___ ich eingeschlafen bin.»",
        choices: ["dass", "damit", "ob", "weil"],
      },
    ]),
    ...group("B1", "vocab", [
      {
        prompt: "«Kannst du mir einen ___ geben? Ich weiß nicht, was ich machen soll.»",
        choices: ["Rat", "Rad", "Rest", "Raum"],
      },
      {
        prompt: "«Die Miete ist im letzten Jahr stark ___.»",
        choices: ["gestiegen", "gestellt", "gestanden", "gestorben"],
      },
      {
        prompt: "«Ich muss die Rechnung bis Ende des Monats ___.»",
        choices: ["bezahlen", "verdienen", "sparen", "kosten"],
      },
      {
        prompt: "«rechtzeitig» significa…",
        choices: ["a tiempo", "con razón", "a la derecha", "en realidad"],
      },
      {
        prompt: "«Ich habe mich ___ entschieden, das Angebot anzunehmen.»",
        choices: ["dafür", "davon", "darüber", "damit"],
      },
    ]),
    ...group("B1", "reading", [
      {
        prompt: "¿Por qué no fue Jonas a la fiesta?",
        passage:
          "Eigentlich wollte Jonas am Freitag zur Party gehen. Weil sein Zug aber über zwei Stunden Verspätung hatte, kam er erst nach Mitternacht nach Hause und ging direkt ins Bett.",
        choices: [
          "Su tren llegó con mucho retraso",
          "No tenía ganas de ir",
          "Tenía que trabajar el viernes",
          "La fiesta se canceló",
        ],
      },
      {
        prompt: "¿Qué tiene que hacer la señora Weber?",
        passage:
          "Sehr geehrte Frau Weber, vielen Dank für Ihre Bewerbung. Wir würden Sie gern persönlich kennenlernen und laden Sie zu einem Vorstellungsgespräch am 12. Mai um 10 Uhr ein. Bitte bestätigen Sie den Termin bis zum 5. Mai. Mit freundlichen Grüßen, Thomas Klein",
        choices: [
          "Confirmar la entrevista antes del 5 de mayo",
          "Enviar su currículum antes del 12 de mayo",
          "Llamar a Thomas Klein el 12 de mayo",
          "Presentarse en la empresa el 5 de mayo",
        ],
      },
    ]),
    ...group("B1", "listening", [
      {
        prompt: "¿Cómo se siente ahora con su decisión?",
        audio:
          "Ich wollte eigentlich Medizin studieren, aber meine Noten waren nicht gut genug. Deshalb habe ich zuerst eine Ausbildung als Krankenpfleger gemacht, und heute bin ich sehr froh darüber.",
        choices: [
          "Está contento con ella",
          "Se arrepiente",
          "Le da igual",
          "Quiere volver a intentar Medicina",
        ],
      },
      {
        prompt: "¿Qué problema tienen los viajeros que van a Colonia?",
        audio:
          "Liebe Fahrgäste, wegen einer Störung hat unser Zug etwa zwanzig Minuten Verspätung. Reisende nach Köln erreichen ihren Anschluss leider nicht.",
        choices: [
          "Perderán su conexión",
          "Su tren está cancelado",
          "Tienen que cambiar de andén",
          "Llegarán veinte minutos antes",
        ],
      },
      {
        prompt: "¿Qué ofrece quien habla?",
        audio:
          "Ich würde dir gern beim Umzug helfen, aber am Samstag muss ich arbeiten. Wenn es dir passt, komme ich am Sonntag vorbei.",
        choices: [
          "Ayudar con la mudanza el domingo",
          "Ayudar con la mudanza el sábado",
          "Prestar su coche para la mudanza",
          "Nada: no tiene tiempo",
        ],
      },
      {
        prompt: "¿Qué cambia en la empresa?",
        audio:
          "Ab nächstem Monat bietet unsere Firma flexible Arbeitszeiten an. Man muss nur zwischen zehn und fünfzehn Uhr im Büro sein.",
        choices: [
          "Horario flexible, pero hay que estar de 10 a 15",
          "Todos trabajarán solo de 10 a 15",
          "Se podrá trabajar siempre desde casa",
          "La oficina cerrará a las 15",
        ],
      },
    ]),
  ],
  B2: [
    ...group("B2", "grammar", [
      {
        prompt: "«Der Minister erklärte, die Lage ___ unter Kontrolle.» (discurso indirecto, estilo de prensa)",
        choices: ["sei", "ist gewesen", "seien", "werde"],
      },
      {
        prompt: "«Die Rechnung muss bis Freitag ___.»",
        choices: ["bezahlt werden", "bezahlen werden", "werden bezahlt", "bezahlt worden"],
      },
      {
        prompt: "«Die ___ Preise machen vielen Familien Sorgen.» (los precios que están subiendo)",
        choices: ["steigenden", "steigende", "gestiegen", "steigend"],
      },
      {
        prompt: "«Je länger ich in Berlin lebe, ___ besser gefällt es mir.»",
        choices: ["desto", "als", "wie", "dann"],
      },
      {
        prompt: "«Er hat die Prüfung nicht bestanden, ___ mich sehr überrascht hat.»",
        choices: ["was", "das", "der", "wo"],
      },
      {
        prompt: "«Hätte ich das früher ___, wäre ich nicht gekommen.»",
        choices: ["gewusst", "wissen", "gewesen", "wüsste"],
      },
      {
        prompt: "«___ er sich sehr bemüht hat, hat er die Stelle nicht bekommen.»",
        choices: ["Obwohl", "Trotzdem", "Weil", "Dennoch"],
      },
      {
        prompt: "«Die Kollegin, ___ Vorschlag angenommen wurde, ist sehr zufrieden.»",
        choices: ["deren", "dessen", "die", "der"],
      },
    ]),
    ...group("B2", "vocab", [
      {
        prompt: "«Wegen der Krise hat die Firma beschlossen, 200 Stellen ___.» (recortar)",
        choices: ["abzubauen", "abzunehmen", "abzuziehen", "abzulegen"],
      },
      {
        prompt: "«Die Entscheidung wurde ___ getroffen.» (por unanimidad)",
        choices: ["einstimmig", "eindeutig", "einseitig", "einmalig"],
      },
      {
        prompt: "«Das kommt nicht in ___!» (¡ni hablar!)",
        choices: ["Frage", "Sache", "Rede", "Ordnung"],
      },
      {
        prompt: "«Er hat die Verantwortung für den Fehler ___.»",
        choices: ["übernommen", "unternommen", "eingenommen", "vernommen"],
      },
      {
        prompt: "«Ich gehe davon ___, dass das Projekt pünktlich fertig wird.»",
        choices: ["aus", "an", "ab", "auf"],
      },
    ]),
    ...group("B2", "reading", [
      {
        prompt: "Según el texto, el teletrabajo…",
        passage:
          "Zwar spart das Homeoffice vielen Beschäftigten den täglichen Arbeitsweg, allerdings klagen Studien zufolge immer mehr von ihnen darüber, dass die Grenze zwischen Beruf und Privatleben verschwimmt.",
        choices: [
          "ahorra desplazamientos, pero difumina el límite entre trabajo y vida privada",
          "solo tiene ventajas según los estudios",
          "hace que la gente trabaje menos horas",
          "está prohibido en muchas empresas",
        ],
      },
      {
        prompt: "¿Qué temen los críticos?",
        passage:
          "Immer mehr Städte verbannen Autos aus ihren Innenstädten. Befürworter verweisen auf sauberere Luft und mehr Lebensqualität, Kritiker hingegen befürchten, dass der Einzelhandel Kunden verliert, die bislang mit dem Auto zum Einkaufen kamen.",
        choices: [
          "Que las tiendas del centro pierdan clientes",
          "Que empeore la calidad del aire",
          "Que la gente se vaya del centro",
          "Que suba el precio de los coches",
        ],
      },
    ]),
    ...group("B2", "listening", [
      {
        prompt: "Según la encuesta, dos tercios de las personas…",
        audio:
          "Laut einer aktuellen Umfrage würden zwei Drittel der Befragten auf ein höheres Gehalt verzichten, wenn sie dafür eine Vier-Tage-Woche bekämen.",
        choices: [
          "renunciarían a cobrar más a cambio de trabajar cuatro días",
          "quieren cobrar más y trabajar cinco días",
          "ya trabajan solo cuatro días a la semana",
          "rechazan la semana de cuatro días",
        ],
      },
      {
        prompt: "¿Qué pasa con la conferencia?",
        audio:
          "Der Vortrag, der ursprünglich für Dienstag angesetzt war, muss wegen Krankheit des Referenten leider auf unbestimmte Zeit verschoben werden.",
        choices: [
          "Se aplaza sin fecha fija",
          "Se mantiene el martes",
          "Se cancela para siempre",
          "Se adelanta al lunes",
        ],
      },
      {
        prompt: "¿Qué opina quien habla sobre el plan?",
        audio:
          "Ich will ja nicht behaupten, dass der Plan schlecht ist. Aber ob er sich in so kurzer Zeit umsetzen lässt, wage ich zu bezweifeln.",
        choices: [
          "Duda que pueda hacerse en tan poco tiempo",
          "Cree que el plan es malo",
          "Está convencido de que saldrá bien",
          "Pide más tiempo para pensarlo",
        ],
      },
      {
        prompt: "Según quien habla, las autoridades…",
        audio:
          "Hätten die Behörden früher reagiert, wäre der Schaden deutlich geringer ausgefallen.",
        choices: [
          "reaccionaron tarde",
          "evitaron todos los daños",
          "reaccionaron a tiempo",
          "no tuvieron nada que ver",
        ],
      },
    ]),
  ],
};

export interface ProductionTask {
  /** What to do, shown to the learner. */
  prompt: string;
  /** Ideas to cover, shown as hints. */
  points: string[];
  /** Words for writing, seconds for speaking: a guide, not a hard limit. */
  target: number;
}

/** Writing tasks, one per level, in the style of Goethe/telc exams. */
export const WRITING_TASKS: Record<PlacementLevel, ProductionTask> = {
  A1: {
    prompt: "Preséntate en alemán.",
    points: ["Cómo te llamas y de dónde eres", "Dónde vives", "A qué te dedicas", "Qué te gusta hacer"],
    target: 30,
  },
  A2: {
    prompt: "Escribe un mensaje a un amigo alemán sobre tu último fin de semana.",
    points: ["Qué hiciste y con quién", "Qué te gustó más", "Propón quedar la semana que viene"],
    target: 50,
  },
  B1: {
    prompt: "Cuenta en un foro una experiencia de viaje, buena o mala.",
    points: ["Adónde fuiste y qué pasó", "Cómo te sentiste", "Qué recomendarías a otros viajeros"],
    target: 80,
  },
  B2: {
    prompt: "¿Es mejor trabajar desde casa que en la oficina? Escribe tu opinión.",
    points: ["Argumentos a favor", "Argumentos en contra", "Tu conclusión, justificada"],
    target: 120,
  },
};

/** Speaking tasks, one per level. */
export const SPEAKING_TASKS: Record<PlacementLevel, ProductionTask> = {
  A1: {
    prompt: "Habla de tu familia.",
    points: ["Quién hay en tu familia", "Cómo se llaman y cuántos años tienen", "Dónde viven"],
    target: 30,
  },
  A2: {
    prompt: "Describe tu día normal.",
    points: ["A qué hora te levantas", "Qué haces por la mañana y por la tarde", "Qué haces el fin de semana"],
    target: 40,
  },
  B1: {
    prompt: "Si pudieras vivir un año en otro país, ¿cuál elegirías y por qué?",
    points: ["Qué país y por qué", "Qué harías allí", "Qué echarías de menos"],
    target: 50,
  },
  B2: {
    prompt: "¿Las redes sociales hacen más bien o más mal a la sociedad?",
    points: ["Ventajas", "Inconvenientes", "Tu postura, con un ejemplo"],
    target: 60,
  },
};
