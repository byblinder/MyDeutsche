/**
 * Question bank for the placement test. Each level has the same number of
 * questions: grammar, vocabulary and one short reading. Every question has
 * exactly one correct choice (distractors are clearly wrong in standard
 * German, not just less elegant).
 */
export type PlacementLevel = "A1" | "A2" | "B1" | "B2";

export interface PlacementQuestion {
  prompt: string;
  /** Short German text to read before answering. */
  passage?: string;
  choices: string[];
  answer: string;
}

export const PLACEMENT_QUESTIONS: Record<PlacementLevel, PlacementQuestion[]> = {
  A1: [
    {
      prompt: "«Ich ___ aus Spanien.»",
      choices: ["komme", "kommst", "kommt", "kommen"],
      answer: "komme",
    },
    {
      prompt: "«Wie ___ du?» (¿cómo te llamas?)",
      choices: ["heißt", "heiße", "heißen", "bist heißen"],
      answer: "heißt",
    },
    {
      prompt: "«Das ist ___ Schwester.» (mi; die Schwester)",
      choices: ["meine", "mein", "meinen", "meinem"],
      answer: "meine",
    },
    {
      prompt: "«Ich trinke ___ Kaffee.» (un; der Kaffee)",
      choices: ["einen", "ein", "eine", "einem"],
      answer: "einen",
    },
    {
      prompt: "«Wir ___ heute keine Zeit.»",
      choices: ["haben", "habt", "hat", "hast"],
      answer: "haben",
    },
    {
      prompt: "¿Qué hace Anna el fin de semana?",
      passage:
        "Anna wohnt in Köln. Sie arbeitet in einem Café und spielt am Wochenende Tennis.",
      choices: ["Juega al tenis", "Trabaja en un café", "Viaja a Colonia", "Va a clase"],
      answer: "Juega al tenis",
    },
  ],
  A2: [
    {
      prompt: "«Ich helfe ___ Mutter.» (mi; helfen pide Dativ)",
      choices: ["meiner", "meine", "meinen", "meinem"],
      answer: "meiner",
    },
    {
      prompt: "«Gestern ___ ich ins Kino gegangen.»",
      choices: ["bin", "habe", "war", "hatte"],
      answer: "bin",
    },
    {
      prompt: "«Ich bleibe zu Hause, weil ich krank ___.»",
      choices: ["bin", "ist", "sind", "sein"],
      answer: "bin",
    },
    {
      prompt: "«Das Hemd ist schön, aber die Hose ist ___.» (más bonita)",
      choices: ["schöner", "mehr schön", "am schön", "schönste"],
      answer: "schöner",
    },
    {
      prompt: "«Ich lege das Buch auf ___ Tisch.» (der Tisch)",
      choices: ["den", "dem", "der", "des"],
      answer: "den",
    },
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
      answer: "Quedar el domingo",
    },
  ],
  B1: [
    {
      prompt: "«Wenn ich mehr Geld ___, würde ich um die Welt reisen.»",
      choices: ["hätte", "habe", "hatte", "habe gehabt"],
      answer: "hätte",
    },
    {
      prompt: "«Das ist der Mann, ___ ich gestern geholfen habe.»",
      choices: ["dem", "den", "der", "dessen"],
      answer: "dem",
    },
    {
      prompt: "«Die Brücke ___ 1990 gebaut.» (pasiva, pasado)",
      choices: ["wurde", "wird", "hat", "hatte"],
      answer: "wurde",
    },
    {
      prompt: "«___ des schlechten Wetters sind wir zu Hause geblieben.»",
      choices: ["Wegen", "Obwohl", "Weil", "Deshalb"],
      answer: "Wegen",
    },
    {
      prompt: "«Ich lerne Deutsch, ___ in Deutschland zu arbeiten.»",
      choices: ["um", "damit", "dass", "weil"],
      answer: "um",
    },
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
      answer: "Su tren llegó con mucho retraso",
    },
  ],
  B2: [
    {
      prompt: "«Der Minister erklärte, die Lage ___ unter Kontrolle.» (discurso indirecto, estilo de prensa)",
      choices: ["sei", "ist gewesen", "seien", "werde"],
      answer: "sei",
    },
    {
      prompt: "«Die Rechnung muss bis Freitag ___.»",
      choices: ["bezahlt werden", "bezahlen werden", "werden bezahlt", "bezahlt worden"],
      answer: "bezahlt werden",
    },
    {
      prompt: "«Die ___ Preise machen vielen Familien Sorgen.» (los precios que están subiendo)",
      choices: ["steigenden", "steigende", "gestiegen", "steigend"],
      answer: "steigenden",
    },
    {
      prompt: "«Je länger ich in Berlin lebe, ___ besser gefällt es mir.»",
      choices: ["desto", "als", "wie", "dann"],
      answer: "desto",
    },
    {
      prompt: "«Er hat die Prüfung nicht bestanden, ___ mich sehr überrascht hat.»",
      choices: ["was", "das", "der", "wo"],
      answer: "was",
    },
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
      answer: "ahorra desplazamientos, pero difumina el límite entre trabajo y vida privada",
    },
  ],
};
