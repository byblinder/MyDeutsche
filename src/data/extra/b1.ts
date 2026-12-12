import { c, q, type ExtraDeck, type ExtraPack, type ExtraStep } from "./types";

/* ───────────── Konjunktiv II del pasado ───────────── */

const k2PastStep: ExtraStep = {
  slug: "paso-b1x-konjunktiv-ii-vergangenheit",
  level: "B1",
  after: "paso-b1-4-konjunktiv-ii",
  title: "Konjunktiv II del pasado: lo que habría hecho",
  topic: "Modo",
  step_type: "lesson",
  deckSlug: "b1x-konjunktiv-vergangenheit",
  sections: [
    {
      heading: "Formación",
      body: "hätte / wäre + Partizip II. Con verbos de movimiento o cambio de estado y con sein/bleiben/werden: wäre (Ich wäre gekommen). Con el resto: hätte (Ich hätte gewusst).",
    },
    {
      heading: "Para qué sirve",
      body: "Irreales del pasado (Wenn ich mehr gelernt hätte, hätte ich bestanden), lamentos (Hätte ich doch …!) y reproches suaves (Du hättest anrufen sollen).",
    },
    {
      heading: "Con modales",
      body: "hätte + infinitivo + infinitivo del modal: Du hättest früher kommen können. / Ich hätte das nicht sagen sollen.",
    },
  ],
  exercises: [
    q("«Si hubiera estudiado más, habría aprobado.»", ["Wenn ich mehr gelernt hätte, hätte ich bestanden.", "Wenn ich mehr lernte, würde ich bestehen.", "Wenn ich mehr gelernt habe, habe ich bestanden."], "Wenn ich mehr gelernt hätte, hätte ich bestanden.", "Irreal del pasado: hätte + Partizip II en las dos partes."),
    q("«Habría venido, pero tenía que trabajar.»", ["Ich wäre gekommen, aber ich musste arbeiten.", "Ich hätte gekommen, aber …", "Ich würde gekommen, aber …"], "Ich wäre gekommen, aber ich musste arbeiten.", "kommen es verbo de movimiento: wäre + gekommen."),
    q("¿Qué auxiliar va con «bleiben» (quedarse)?", ["wäre geblieben", "hätte geblieben", "würde geblieben"], "wäre geblieben", "bleiben, sein y werden usan sein: ich wäre geblieben."),
    q("«Deberías haber llamado.»", ["Du hättest anrufen sollen.", "Du hättest angerufen sollen.", "Du wärst anrufen sollen."], "Du hättest anrufen sollen.", "Con modal: hätte + infinitivo + sollen (doble infinitivo)."),
    q("Lamento: «¡Ojalá hubiera dicho la verdad!»", ["Hätte ich doch die Wahrheit gesagt!", "Wäre ich doch die Wahrheit gesagt!", "Würde ich doch gesagt!"], "Hätte ich doch die Wahrheit gesagt!", "Hätte ich doch … + Partizip II: deseo irrealizable en el pasado."),
    q("«Si hubiéramos salido antes, habríamos llegado a tiempo.»", ["Wenn wir früher losgefahren wären, wären wir pünktlich angekommen.", "Wenn wir früher losgefahren hätten, hätten wir pünktlich angekommen.", "Wenn wir früher losfahren würden, kämen wir an."], "Wenn wir früher losgefahren wären, wären wir pünktlich angekommen.", "losfahren y ankommen son verbos de movimiento: wären + Partizip II."),
    q("«Ich hätte das nicht sagen ___.»", ["sollen", "gesollt", "soll"], "sollen", "Con modal en Konjunktiv II del pasado se usa el infinitivo del modal: hätte … sagen sollen."),
    q("¿Cuál expresa un reproche educado?", ["Das hättest du mir sagen können.", "Das sagst du mir.", "Das hast du gesagt."], "Das hättest du mir sagen können.", "hättest + infinitivo + können: «podrías habérmelo dicho»."),
    q("Si la frase es «Ich ___ gern gekommen», ¿qué falta?", ["wäre", "hätte", "würde"], "wäre", "kommen → wäre gekommen."),
    q("«Wenn ich Zeit gehabt ___, wäre ich gekommen.»", ["hätte", "wäre", "würde"], "hätte", "haben usa hätte: wenn ich Zeit gehabt hätte."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "⏪",
      title: "Hablar de lo que no pasó",
      text: "«Si hubiera sabido…», «Habría venido…», «Deberías haberlo dicho…». El Konjunktiv II del pasado sirve para lamentos, reproches y suposiciones sobre el pasado.",
    },
    {
      t: "table",
      title: "Se forma con hätte o wäre + Partizip II",
      say: "left",
      rows: [
        ["**ich hätte** gewusst", "habría sabido"],
        ["**du hättest** gemacht", "habrías hecho"],
        ["**ich wäre** gekommen", "habría venido"],
        ["**wir wären** gefahren", "habríamos ido"],
      ],
    },
    {
      t: "rule",
      title: "¿hätte o wäre?",
      text: "**wäre** con los verbos que usan **sein** en Perfekt (movimiento, cambio de estado, **sein, bleiben, werden**). **hätte** con todos los demás.",
      ex: [
        { de: "Ich **wäre** gern **gekommen**.", es: "Habría venido con gusto." },
        { de: "Er **wäre** zu Hause **geblieben**.", es: "Se habría quedado en casa." },
        { de: "Ich **hätte** es **gewusst**.", es: "Lo habría sabido." },
      ],
    },
    {
      t: "rule",
      title: "Frases condicionales irreales",
      text: "Las dos partes llevan Konjunktiv II del pasado. Es lo que no ocurrió.",
      ex: [
        { de: "**Wenn** ich mehr **gelernt hätte**, **hätte** ich **bestanden**.", es: "Si hubiera estudiado más, habría aprobado." },
        { de: "**Wenn** wir früher **losgefahren wären**, **wären** wir pünktlich **angekommen**.", es: "Si hubiéramos salido antes, habríamos llegado a tiempo." },
      ],
    },
    { t: "quick", q: "«Si hubiera tenido tiempo, habría venido.»", choices: ["Wenn ich Zeit gehabt hätte, wäre ich gekommen.", "Wenn ich Zeit habe, komme ich.", "Wenn ich Zeit hätte, käme ich."], a: "Wenn ich Zeit gehabt hätte, wäre ich gekommen." },
    {
      t: "rule",
      title: "Lamentos: Hätte ich doch…!",
      text: "El deseo sobre algo que ya no se puede cambiar. Se pone el verbo al principio y se añade **doch**.",
      ex: [
        { de: "**Hätte ich doch** mehr **gelernt**!", es: "¡Ojalá hubiera estudiado más!" },
        { de: "**Wäre ich doch** früher **aufgestanden**!", es: "¡Ojalá me hubiera levantado antes!" },
      ],
    },
    {
      t: "rule",
      title: "Reproches con modales",
      text: "**hätte + infinitivo + infinitivo del modal.** No se usa Partizip II con modales.",
      ex: [
        { de: "Du **hättest** früher **kommen können**.", es: "Podrías haber venido antes." },
        { de: "Das **hättest** du mir **sagen sollen**.", es: "Deberías habérmelo dicho." },
        { de: "Ich **hätte** das nicht **machen dürfen**.", es: "No debería haberlo hecho." },
      ],
    },
    {
      t: "versus",
      title: "Presente irreal frente a pasado irreal",
      aLabel: "presente irreal",
      bLabel: "pasado irreal",
      a: { de: "Wenn ich Zeit **hätte**, **würde** ich kommen.", es: "Si tuviera tiempo, vendría." },
      b: { de: "Wenn ich Zeit **gehabt hätte**, **wäre** ich **gekommen**.", es: "Si hubiera tenido tiempo, habría venido." },
      why: "Presente: hätte / würde + infinitivo. Pasado: hätte / wäre + Partizip II. Cambia el tiempo en las dos mitades de la frase.",
    },
    { t: "quick", q: "«Deberías haber llamado.»", choices: ["Du hättest anrufen sollen.", "Du hättest angerufen sollen.", "Du wärst anrufen sollen."], a: "Du hättest anrufen sollen.", why: "Con modal: doble infinitivo." },
    {
      t: "tip",
      emoji: "🗣️",
      text: "En la lengua hablada se oye mucho **Ich wäre … gewesen** y **Ich hätte … gehabt**. Para quejas educadas funciona: **Das hätten Sie uns früher sagen können.** (Podrían habérnoslo dicho antes.)",
    },
    {
      t: "table",
      title: "Participios que más usarás",
      say: "left",
      rows: [
        ["**gewesen** / **gehabt**", "sido / tenido"],
        ["**gekommen** · **gegangen**", "venido · ido"],
        ["**gefahren** · **geblieben**", "ido en vehículo · quedado"],
        ["**gewusst** · **gesagt**", "sabido · dicho"],
      ],
    },
    { t: "quick", q: "Con «bleiben» se dice…", choices: ["wäre geblieben", "hätte geblieben", "würde geblieben"], a: "wäre geblieben" },
  ],
};

const k2PastDeck: ExtraDeck = {
  slug: "b1x-konjunktiv-vergangenheit",
  level: "B1",
  title: "Lamentos, reproches y oportunidades",
  topic: "Modo",
  description: "Vocabulario para hablar de lo que pudo pasar y no pasó.",
  cards: [
    c("die", "Gelegenheit", "oportunidad", "Ich hätte die Gelegenheit nutzen sollen.", "Debería haber aprovechado la oportunidad.", "pasado irreal"),
    c("der", "Fehler", "error", "Ich hätte den Fehler vermeiden können.", "Podría haber evitado el error.", "pasado irreal"),
    c(null, "bereuen", "arrepentirse", "Ich bereue, dass ich nicht gekommen bin.", "Me arrepiento de no haber venido.", "lamento"),
    c(null, "verpassen", "perder (un tren, una oportunidad)", "Wir hätten fast den Zug verpasst.", "Casi perdemos el tren.", "pasado irreal"),
    c(null, "vermeiden", "evitar", "Das hätte man vermeiden können.", "Eso se podría haber evitado.", "pasado irreal"),
    c("das", "Pech", "mala suerte", "Wir hatten Pech mit dem Wetter.", "Tuvimos mala suerte con el tiempo.", "lamento"),
    c("das", "Glück", "suerte", "Zum Glück ist nichts passiert.", "Por suerte no ha pasado nada.", "lamento"),
    c(null, "eigentlich", "en realidad", "Ich wäre eigentlich gern geblieben.", "En realidad me habría quedado con gusto.", "matiz"),
    c(null, "rechtzeitig", "a tiempo", "Wenn du rechtzeitig angerufen hättest, wäre alles gut gewesen.", "Si hubieras llamado a tiempo, todo habría ido bien.", "tiempo"),
    c("der", "Vorwurf", "reproche", "Das war kein Vorwurf, nur eine Frage.", "No era un reproche, solo una pregunta.", "lamento"),
  ],
};

/* ───────────── Conectores y argumentación ───────────── */

const argStep: ExtraStep = {
  slug: "paso-b1x-argumentation",
  level: "B1",
  after: "paso-b1-10-indirekte-fragesaetze",
  title: "Argumentar: deshalb, trotzdem, einerseits…andererseits",
  topic: "Argumentación",
  step_type: "lesson",
  deckSlug: "b1x-argumentation",
  sections: [
    {
      heading: "Conectores que no mandan el verbo al final",
      body: "deshalb, deswegen, trotzdem, außerdem, dann, allerdings, dagegen: el verbo va justo detrás (posición 2). Es lo contrario que weil, obwohl o dass.",
    },
    {
      heading: "Estructura de una opinión",
      body: "Einleitung (tema), Meinung (Ich bin der Meinung, dass …), Argumente con ejemplos (erstens, zweitens, außerdem), Gegenargument (andererseits) y Fazit (Zusammenfassend …).",
    },
    {
      heading: "Dos caras",
      body: "Einerseits … andererseits … y zum einen … zum anderen … presentan dos lados de una cuestión.",
    },
  ],
  exercises: [
    q("«Estoy enfermo, por eso me quedo en casa.»", ["Ich bin krank, deshalb bleibe ich zu Hause.", "Ich bin krank, deshalb ich bleibe zu Hause.", "Ich bin krank, deshalb zu Hause bleibe ich."], "Ich bin krank, deshalb bleibe ich zu Hause.", "Tras deshalb, el verbo va en posición 2."),
    q("«Llueve, pero salgo de todas formas.»", ["Es regnet. Trotzdem gehe ich spazieren.", "Es regnet. Trotzdem ich gehe spazieren.", "Es regnet. Trotzdem spazieren gehe ich."], "Es regnet. Trotzdem gehe ich spazieren.", "trotzdem es un conector de posición 1: verbo en posición 2."),
    q("«___ es regnet, gehe ich spazieren.» (aunque)", ["Obwohl", "Trotzdem", "Deshalb"], "Obwohl", "obwohl es subordinante (verbo al final); trotzdem es adverbio (verbo en 2.ª posición)."),
    q("«Además, es muy barato.»", ["Außerdem ist es sehr billig.", "Außerdem es ist sehr billig.", "Außerdem sehr billig ist es."], "Außerdem ist es sehr billig.", "außerdem: verbo en posición 2."),
    q("«Por un lado… por otro lado…»", ["Einerseits … andererseits …", "Einmal … zweimal …", "Erstens … zuerst …"], "Einerseits … andererseits …", "Einerseits … andererseits … contrapone dos aspectos."),
    q("«Weil» frente a «deshalb»: ¿cuál manda el verbo al final?", ["weil", "deshalb"], "weil", "weil es subordinante: Ich bleibe zu Hause, weil ich krank bin."),
    q("Fórmula para concluir (nivel B1):", ["Abschließend möchte ich sagen, dass …", "Zuerst möchte ich sagen, dass …", "Gestern sage ich, dass …"], "Abschließend möchte ich sagen, dass …", "abschließend / zusammenfassend = para terminar."),
    q("«Der Plan hat Vorteile. ___ hat er auch Nachteile.»", ["Allerdings", "Dass", "Obwohl"], "Allerdings", "allerdings = sin embargo (verbo en posición 2: allerdings hat er …)."),
    q("«Erstens … zweitens … ___» (por último)", ["schließlich", "gestern", "danach hier"], "schließlich", "erstens, zweitens, schließlich = primero, segundo, por último."),
    q("Frase correcta:", ["Er hat viel gearbeitet, deshalb ist er müde.", "Er hat viel gearbeitet, deshalb er ist müde.", "Er hat viel gearbeitet, er ist deshalb müde ist."], "Er hat viel gearbeitet, deshalb ist er müde.", "Verbo en 2.ª posición tras deshalb."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "⚖️",
      title: "Defender una postura",
      text: "Dar una opinión es fácil. Estructurarla con argumentos, matices y una conclusión es lo que distingue un B1 de un A2. Aquí están los conectores clave.",
    },
    {
      t: "versus",
      title: "weil frente a deshalb",
      aLabel: "weil → verbo al final",
      bLabel: "deshalb → verbo en 2.ª posición",
      a: { de: "Ich bleibe zu Hause, **weil** ich krank **bin**.", es: "Me quedo en casa porque estoy enfermo." },
      b: { de: "Ich bin krank, **deshalb bleibe** ich zu Hause.", es: "Estoy enfermo, por eso me quedo en casa." },
      why: "Los dos expresan causa-consecuencia, pero el orden cambia. weil es una conjunción subordinante; deshalb es un adverbio que ocupa la posición 1.",
    },
    {
      t: "versus",
      title: "obwohl frente a trotzdem",
      aLabel: "obwohl → verbo al final",
      bLabel: "trotzdem → verbo en 2.ª posición",
      a: { de: "**Obwohl** es regnet, **gehe** ich spazieren.", es: "Aunque llueve, salgo a pasear." },
      b: { de: "Es regnet. **Trotzdem gehe** ich spazieren.", es: "Llueve. Aun así salgo a pasear." },
      why: "Regla útil: conjunción subordinante → verbo al final. Adverbio conector → verbo justo detrás del conector.",
    },
    {
      t: "table",
      title: "Conectores con el verbo en posición 2",
      say: "left",
      rows: [
        ["**deshalb · deswegen · darum**", "por eso"],
        ["**trotzdem**", "a pesar de ello"],
        ["**außerdem · zudem**", "además"],
        ["**allerdings**", "sin embargo"],
        ["**dagegen · hingegen**", "en cambio"],
        ["**dann · danach**", "entonces · después"],
      ],
    },
    { t: "quick", q: "«Es caro. ___ lo compro.»", choices: ["Trotzdem kaufe ich es.", "Trotzdem ich kaufe es.", "Trotzdem es kaufe ich."], a: "Trotzdem kaufe ich es." },
    {
      t: "rule",
      title: "Einerseits … andererseits …",
      text: "Para presentar los dos lados de un tema. También: **zum einen … zum anderen …**",
      ex: [
        { de: "**Einerseits** ist Homeoffice bequem, **andererseits** fehlt der Kontakt zu den Kollegen.", es: "Por un lado el teletrabajo es cómodo, por otro falta el contacto con los compañeros." },
        { de: "**Zum einen** spart man Zeit, **zum anderen** auch Geld.", es: "Por un lado se ahorra tiempo, por otro dinero." },
      ],
    },
    {
      t: "table",
      title: "Ordenar los argumentos",
      say: "left",
      rows: [
        ["**Erstens … zweitens … schließlich …**", "primero … segundo … por último …"],
        ["**Ein wichtiger Punkt ist …**", "Un punto importante es …"],
        ["**Ein Beispiel dafür ist …**", "Un ejemplo de ello es …"],
        ["**Das hat zur Folge, dass …**", "Esto tiene como consecuencia que …"],
      ],
    },
    {
      t: "table",
      title: "Opinar con más fuerza",
      say: "left",
      rows: [
        ["**Ich bin der Meinung, dass …**", "Soy de la opinión de que …"],
        ["**Meiner Ansicht nach …**", "En mi opinión …"],
        ["**Ich halte das für …**", "Lo considero …"],
        ["**Ich bin überzeugt, dass …**", "Estoy convencido de que …"],
      ],
    },
    {
      t: "rule",
      title: "Cómo empezar y cerrar",
      text: "Una introducción con el tema, y un cierre que resuma tu posición.",
      ex: [
        { de: "**Heutzutage** wird viel über das Homeoffice **diskutiert**.", es: "Hoy en día se discute mucho sobre el teletrabajo." },
        { de: "**Zusammenfassend lässt sich sagen**, dass beide Seiten Vorteile haben.", es: "En resumen, ambos lados tienen ventajas." },
        { de: "**Abschließend möchte ich sagen**, dass ich dafür bin.", es: "Para terminar, quiero decir que estoy a favor." },
      ],
    },
    {
      t: "rule",
      title: "Matizar y contraponer",
      text: "Tres palabras muy útiles para no sonar tajante.",
      ex: [
        { de: "Das Auto ist teuer. **Allerdings** ist es sehr sicher.", es: "El coche es caro. Aunque es muy seguro." },
        { de: "In der Stadt ist es laut, **dagegen** ist es auf dem Land ruhig.", es: "En la ciudad hay ruido; en cambio, en el campo hay calma." },
        { de: "Er ist jung, **dennoch** sehr erfahren.", es: "Es joven, pero aun así muy experimentado." },
      ],
    },
    { t: "quick", q: "«Por un lado… por otro lado…»", choices: ["Einerseits … andererseits …", "Erstens … zuerst …", "Einmal … zweimal …"], a: "Einerseits … andererseits …" },
    { t: "quick", q: "¿Cuál manda el verbo al final?", choices: ["weil", "deshalb", "trotzdem"], a: "weil" },
    {
      t: "tip",
      emoji: "🧭",
      text: "Receta rápida para un texto de opinión: **1.** introduce el tema, **2.** di tu postura, **3.** dos argumentos con ejemplo, **4.** un contraargumento y respuesta, **5.** conclusión.",
    },
  ],
};

const argDeck: ExtraDeck = {
  slug: "b1x-argumentation",
  level: "B1",
  title: "Conectores y expresiones para argumentar",
  topic: "Argumentación",
  description: "Frases para estructurar opiniones orales y escritas.",
  cards: [
    c(null, "deshalb", "por eso", "Ich bin müde, deshalb gehe ich früh schlafen.", "Estoy cansado, por eso me acuesto temprano.", "consecuencia"),
    c(null, "trotzdem", "aun así", "Es regnet, trotzdem gehe ich raus.", "Llueve, aun así salgo.", "concesión"),
    c(null, "außerdem", "además", "Das Auto ist billig. Außerdem ist es sparsam.", "El coche es barato. Además gasta poco.", "adición"),
    c(null, "allerdings", "sin embargo", "Die Wohnung ist schön. Allerdings ist sie teuer.", "El piso es bonito. Eso sí, es caro.", "contraste"),
    c(null, "einerseits", "por un lado", "Einerseits möchte ich reisen, andererseits fehlt mir das Geld.", "Por un lado quiero viajar; por otro, me falta dinero.", "contraste"),
    c("der", "Vorteil", "ventaja", "Ein Vorteil ist die gute Lage.", "Una ventaja es la buena ubicación.", "argumento"),
    c("der", "Nachteil", "desventaja", "Der Nachteil ist der hohe Preis.", "La desventaja es el alto precio.", "argumento"),
    c("die", "Meinung", "opinión", "Ich bin der Meinung, dass das richtig ist.", "Soy de la opinión de que es correcto.", "argumento"),
    c("das", "Argument", "argumento", "Das ist ein gutes Argument.", "Es un buen argumento.", "argumento"),
    c("das", "Beispiel", "ejemplo", "Ein Beispiel dafür ist das Homeoffice.", "Un ejemplo de ello es el teletrabajo.", "argumento"),
    c(null, "zusammenfassend", "en resumen", "Zusammenfassend lässt sich sagen, dass beide recht haben.", "En resumen, ambos tienen razón.", "cierre"),
    c(null, "schließlich", "por último", "Schließlich möchte ich noch etwas sagen.", "Por último, quiero decir algo más.", "cierre"),
  ],
};

/* ───────────── Candidatura y entrevista ───────────── */

const jobStep: ExtraStep = {
  slug: "paso-b1x-bewerbung",
  level: "B1",
  after: "paso-b1x-argumentation",
  title: "Trabajo: candidatura, currículum y entrevista",
  topic: "Trabajo",
  step_type: "lesson",
  deckSlug: "b1x-bewerbung",
  sections: [
    {
      heading: "Documentos",
      body: "Anschreiben (carta de motivación), Lebenslauf (CV tabular, del más reciente al más antiguo), Zeugnisse (certificados) y Anlagen (adjuntos). La foto ya no es obligatoria.",
    },
    {
      heading: "Frases del Anschreiben",
      body: "Ich bewerbe mich um die Stelle als … / Mit großem Interesse habe ich Ihre Anzeige gelesen. / Zurzeit arbeite ich als … / Zu meinen Stärken gehört … / Ich freue mich über eine Einladung zu einem Vorstellungsgespräch.",
    },
    {
      heading: "Entrevista",
      body: "Erzählen Sie etwas über sich. / Warum möchten Sie bei uns arbeiten? / Was sind Ihre Stärken und Schwächen? / Wann könnten Sie anfangen? / Wie stellen Sie sich Ihr Gehalt vor?",
    },
  ],
  exercises: [
    q("«Carta de motivación» en alemán:", ["das Anschreiben", "der Lebenslauf", "das Zeugnis"], "das Anschreiben", "Anschreiben = carta que acompaña la candidatura."),
    q("Un Lebenslauf tabular se ordena…", ["del puesto más reciente al más antiguo", "del más antiguo al más reciente", "alfabéticamente"], "del puesto más reciente al más antiguo", "En Alemania lo habitual es orden cronológico inverso."),
    q("Empiezas tu carta de forma estándar:", ["Ich bewerbe mich um die Stelle als Ingenieurin.", "Ich möchte arbeiten Ingenieurin.", "Ich suche Stelle du."], "Ich bewerbe mich um die Stelle als Ingenieurin.", "sich bewerben um + Akkusativ = postularse a."),
    q("«Actualmente trabajo como…»", ["Zurzeit arbeite ich als …", "Zurzeit ich arbeite als …", "Zeit arbeite ich bei …"], "Zurzeit arbeite ich als …", "Zurzeit = actualmente; verbo en 2.ª posición."),
    q("«Dispongo de experiencia en…»", ["Ich verfüge über Erfahrung in …", "Ich verfüge von Erfahrung an …", "Ich habe verfügen Erfahrung …"], "Ich verfüge über Erfahrung in …", "verfügen über + Akkusativ = disponer de."),
    q("Te preguntan por tus puntos fuertes:", ["Was sind Ihre Stärken?", "Was sind Ihre Schwächen?", "Was ist Ihr Gehalt?"], "Was sind Ihre Stärken?", "Stärken = puntos fuertes; Schwächen = débiles."),
    q("Un contrato «befristet» es…", ["de duración limitada", "indefinido", "a tiempo parcial"], "de duración limitada", "befristet = con fecha de fin; unbefristet = indefinido."),
    q("«Teilzeit» significa…", ["jornada parcial", "jornada completa", "periodo de prueba"], "jornada parcial", "Teilzeit = parcial; Vollzeit = completa; Probezeit = periodo de prueba."),
    q("Cierras tu carta:", ["Über eine Einladung zu einem Vorstellungsgespräch freue ich mich.", "Ich gehe zu eine Gespräch.", "Ich will Einladung."], "Über eine Einladung zu einem Vorstellungsgespräch freue ich mich.", "sich freuen über + Akkusativ: me alegraría de una invitación."),
    q("«Vorstellungsgespräch» =", ["entrevista de trabajo", "presentación personal", "reunión de equipo"], "entrevista de trabajo", "Vorstellungsgespräch = entrevista de trabajo."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "💼",
      title: "Tu primera candidatura en alemán",
      text: "Un currículum bien hecho y una carta clara valen más que un alemán perfecto. Aquí tienes las piezas y las frases que usan los reclutadores.",
    },
    {
      t: "table",
      title: "Qué se manda",
      say: "left",
      rows: [
        ["**das Anschreiben**", "carta de motivación"],
        ["**der Lebenslauf**", "currículum"],
        ["**die Zeugnisse**", "certificados y títulos"],
        ["**die Anlagen**", "documentos adjuntos"],
        ["**die Stellenanzeige**", "oferta de empleo"],
      ],
    },
    {
      t: "tip",
      emoji: "📄",
      text: "El **Lebenslauf** alemán es **tabular** y va en **orden cronológico inverso** (lo más reciente primero). La foto ya no es obligatoria. Lo normal son 1–2 páginas.",
    },
    {
      t: "table",
      title: "Frases del Anschreiben",
      say: "left",
      rows: [
        ["**Mit großem Interesse habe ich Ihre Anzeige gelesen.**", "He leído su oferta con gran interés."],
        ["**Ich bewerbe mich um die Stelle als …**", "Me postulo al puesto de …"],
        ["**Zurzeit arbeite ich als … bei …**", "Actualmente trabajo como … en …"],
        ["**Ich verfüge über Erfahrung in …**", "Dispongo de experiencia en …"],
        ["**Zu meinen Stärken gehört …**", "Entre mis puntos fuertes está …"],
        ["**Über eine Einladung zu einem Vorstellungsgespräch freue ich mich.**", "Me alegraría una invitación a una entrevista."],
      ],
    },
    {
      t: "rule",
      title: "Verbos con preposición fija",
      text: "En una candidatura aparecen todo el rato. Hay que aprenderlos con su preposición.",
      ex: [
        { de: "Ich **bewerbe mich um** die Stelle.", es: "Me postulo al puesto. (um + Akk)" },
        { de: "Ich **verfüge über** gute Sprachkenntnisse.", es: "Dispongo de buenos idiomas. (über + Akk)" },
        { de: "Ich **freue mich auf** Ihre Antwort.", es: "Espero su respuesta. (auf + Akk)" },
      ],
    },
    { t: "quick", q: "«Me postulo a este puesto.»", choices: ["Ich bewerbe mich um diese Stelle.", "Ich bewerbe mich für diese Stelle an.", "Ich bewerbe mich bei diese Stelle."], a: "Ich bewerbe mich um diese Stelle." },
    {
      t: "table",
      title: "Tu perfil en el CV",
      say: "left",
      rows: [
        ["**Berufserfahrung**", "experiencia laboral"],
        ["**Ausbildung**", "formación"],
        ["**Sprachkenntnisse**", "idiomas"],
        ["**EDV-Kenntnisse**", "informática (ofimática)"],
        ["**Muttersprache: Spanisch**", "lengua materna: español"],
        ["**Deutsch: B1**", "alemán: B1"],
      ],
    },
    {
      t: "table",
      title: "Tipos de contrato",
      say: "left",
      rows: [
        ["**Vollzeit · Teilzeit**", "jornada completa · parcial"],
        ["**befristet · unbefristet**", "temporal · indefinido"],
        ["**die Probezeit**", "periodo de prueba"],
        ["**das Gehalt · der Lohn**", "sueldo (mensual) · salario (por hora)"],
        ["**brutto · netto**", "bruto · neto"],
      ],
    },
    {
      t: "table",
      title: "Preguntas típicas de la entrevista",
      say: "left",
      rows: [
        ["**Erzählen Sie etwas über sich.**", "Cuéntenos algo sobre usted."],
        ["**Warum möchten Sie bei uns arbeiten?**", "¿Por qué quiere trabajar con nosotros?"],
        ["**Was sind Ihre Stärken und Schwächen?**", "¿Cuáles son sus puntos fuertes y débiles?"],
        ["**Wann könnten Sie anfangen?**", "¿Cuándo podría empezar?"],
        ["**Wie stellen Sie sich Ihr Gehalt vor?**", "¿Qué sueldo espera?"],
      ],
    },
    {
      t: "rule",
      title: "Responder con claridad",
      text: "Frases cortas, verbos en la posición correcta y ejemplos concretos.",
      ex: [
        { de: "**Ich habe** drei Jahre als Verkäuferin **gearbeitet**.", es: "He trabajado tres años como vendedora." },
        { de: "**Ich könnte** ab dem ersten Mai **anfangen**.", es: "Podría empezar el 1 de mayo." },
        { de: "**Ich arbeite gern** im Team.", es: "Me gusta trabajar en equipo." },
      ],
    },
    { t: "quick", q: "«Entrevista de trabajo» =", choices: ["Vorstellungsgespräch", "Anschreiben", "Zeugnis"], a: "Vorstellungsgespräch" },
    { t: "quick", q: "«befristet» significa…", choices: ["temporal (con fecha de fin)", "indefinido", "a tiempo parcial"], a: "temporal (con fecha de fin)" },
    {
      t: "tip",
      emoji: "💬",
      text: "En la entrevista se espera puntualidad (llega 10 minutos antes), un apretón de manos, **Sie** y tu apellido. Ante la pregunta del sueldo, da un rango razonable y justifícalo con tu experiencia.",
    },
  ],
};

const jobDeck: ExtraDeck = {
  slug: "b1x-bewerbung",
  level: "B1",
  title: "Búsqueda de empleo",
  topic: "Trabajo",
  description: "Candidatura, currículum, entrevista y contrato.",
  cards: [
    c("die", "Bewerbung", "candidatura", "Ich schicke meine Bewerbung per E-Mail.", "Envío mi candidatura por correo.", "empleo"),
    c("das", "Anschreiben", "carta de motivación", "Das Anschreiben sollte kurz sein.", "La carta de motivación debería ser breve.", "empleo"),
    c("der", "Lebenslauf", "currículum", "Mein Lebenslauf hat eine Seite.", "Mi currículum tiene una página.", "empleo"),
    c("die", "Stelle", "puesto", "Ich suche eine Stelle als Ingenieur.", "Busco un puesto de ingeniero.", "empleo"),
    c("das", "Vorstellungsgespräch", "entrevista de trabajo", "Ich habe morgen ein Vorstellungsgespräch.", "Mañana tengo una entrevista de trabajo.", "empleo"),
    c("die", "Berufserfahrung", "experiencia laboral", "Ich habe fünf Jahre Berufserfahrung.", "Tengo cinco años de experiencia laboral.", "empleo"),
    c("die", "Stärke", "punto fuerte", "Eine meiner Stärken ist Teamarbeit.", "Uno de mis puntos fuertes es el trabajo en equipo.", "empleo"),
    c("das", "Gehalt", "sueldo", "Das Gehalt wird jeden Monat bezahlt.", "El sueldo se paga cada mes.", "contrato"),
    c("die", "Probezeit", "periodo de prueba", "Die Probezeit dauert sechs Monate.", "El periodo de prueba dura seis meses.", "contrato"),
    c(null, "befristet", "temporal", "Der Vertrag ist auf ein Jahr befristet.", "El contrato es temporal, de un año.", "contrato"),
    c(null, "sich bewerben", "postularse", "Ich bewerbe mich um diese Stelle.", "Me postulo a este puesto.", "verbo"),
    c(null, "verfügen über", "disponer de", "Ich verfüge über gute Deutschkenntnisse.", "Dispongo de buenos conocimientos de alemán.", "verbo"),
  ],
};

/* ───────────── Reclamaciones ───────────── */

const complaintStep: ExtraStep = {
  slug: "paso-b1x-beschwerde",
  level: "B1",
  after: "paso-b1x-bewerbung",
  title: "Reclamar y pedir soluciones",
  topic: "Vida diaria",
  step_type: "lesson",
  deckSlug: "b1x-beschwerde",
  sections: [
    {
      heading: "Quejarse con educación",
      body: "Ich möchte mich über … beschweren. / Leider funktioniert … nicht. / Das ist nicht in Ordnung. Se mantiene el Sie y se evita insultar.",
    },
    {
      heading: "Pedir una solución",
      body: "Ich möchte mein Geld zurück. / Ich möchte das Gerät umtauschen. / Könnten Sie das reparieren? / Ich erwarte eine Erstattung. / Bitte schicken Sie mir einen Ersatz.",
    },
    {
      heading: "Documentos",
      body: "der Kassenbon / der Kaufbeleg (ticket de compra), die Rechnung (factura), die Garantie, die Reklamation (reclamación).",
    },
  ],
  exercises: [
    q("«Quiero quejarme del servicio.»", ["Ich möchte mich über den Service beschweren.", "Ich möchte mich für den Service beschweren.", "Ich möchte beschweren den Service."], "Ich möchte mich über den Service beschweren.", "sich beschweren über + Akkusativ."),
    q("El aparato no funciona:", ["Das Gerät funktioniert leider nicht.", "Das Gerät funktioniert leider nichts.", "Das Gerät nicht funktioniert."], "Das Gerät funktioniert leider nicht.", "nicht va al final cuando niega el verbo."),
    q("Quieres que te devuelvan el dinero:", ["Ich möchte mein Geld zurück.", "Ich will Geld rückwärts.", "Ich habe mein Geld zurück."], "Ich möchte mein Geld zurück.", "Ich möchte mein Geld zurück = quiero que me devuelvan mi dinero."),
    q("Cambiar un producto:", ["umtauschen", "bestellen", "ausleihen"], "umtauschen", "umtauschen = cambiar un producto por otro."),
    q("¿Qué necesitas para reclamar en una tienda?", ["der Kassenbon", "die Speisekarte", "der Fahrplan"], "der Kassenbon", "Kassenbon = ticket de caja."),
    q("«Könnten Sie das bitte reparieren?» es…", ["una petición educada", "una orden brusca", "una pregunta sobre precios"], "una petición educada", "Könnten Sie … ? suaviza la petición."),
    q("«Erstattung» significa…", ["reembolso", "garantía", "descuento"], "reembolso", "Erstattung = devolución del dinero."),
    q("«Ich erwarte eine Antwort bis Freitag.»", ["Espero una respuesta antes del viernes.", "Espero una respuesta después del viernes.", "No espero respuesta."], "Espero una respuesta antes del viernes.", "erwarten = esperar (exigir); bis = hasta."),
    q("¿Qué es la «Garantie»?", ["la garantía", "la factura", "el descuento"], "la garantía", "Garantie = garantía; Rechnung = factura."),
    q("Para expresar enfado con educación:", ["Das ist leider nicht in Ordnung.", "Das ist alles dumm.", "Sie lügen."], "Das ist leider nicht in Ordnung.", "Leider + nicht in Ordnung = no está bien (suave)."),
  ],
  slides: [
    {
      t: "hook",
      emoji: "🛠️",
      title: "Cuando algo sale mal",
      text: "Un aparato roto, una factura que no cuadra, una habitación sucia. En Alemania se reclama mucho y con formalidad. Con estas frases te tomarán en serio.",
    },
    {
      t: "table",
      title: "Quejarse con educación",
      say: "left",
      rows: [
        ["**Ich möchte mich über … beschweren.**", "Quiero quejarme de …"],
        ["**Leider funktioniert … nicht.**", "Lamentablemente … no funciona."],
        ["**Das ist nicht in Ordnung.**", "Esto no está bien."],
        ["**Ich bin damit nicht zufrieden.**", "No estoy satisfecho con eso."],
        ["**Das war nicht so abgesprochen.**", "No era lo acordado."],
      ],
    },
    {
      t: "rule",
      title: "Describir el problema",
      text: "Algo **ist kaputt**, **funktioniert nicht**, **fehlt**, o **ist beschädigt**. Di cuándo ocurrió.",
      ex: [
        { de: "Der Fernseher **ist kaputt**.", es: "El televisor está roto." },
        { de: "Die Heizung **funktioniert seit Montag nicht**.", es: "La calefacción no funciona desde el lunes." },
        { de: "Im Paket **fehlt** ein Teil.", es: "En el paquete falta una pieza." },
      ],
    },
    { t: "quick", q: "«El aparato está roto.»", choices: ["Das Gerät ist kaputt.", "Das Gerät hat kaputt.", "Das Gerät wird kaputt."], a: "Das Gerät ist kaputt." },
    {
      t: "table",
      title: "Pedir una solución",
      say: "left",
      rows: [
        ["**Ich möchte mein Geld zurück.**", "Quiero que me devuelvan el dinero."],
        ["**Ich möchte das Gerät umtauschen.**", "Quiero cambiar el aparato."],
        ["**Könnten Sie das bitte reparieren?**", "¿Podría repararlo, por favor?"],
        ["**Bitte schicken Sie mir einen Ersatz.**", "Por favor, envíeme un repuesto."],
        ["**Ich erwarte eine Erstattung.**", "Espero un reembolso."],
      ],
    },
    {
      t: "table",
      title: "Palabras de la reclamación",
      say: "left",
      rows: [
        ["**die Reklamation**", "reclamación"],
        ["**der Kassenbon · der Kaufbeleg**", "ticket · comprobante de compra"],
        ["**die Rechnung**", "factura"],
        ["**die Garantie**", "garantía"],
        ["**der Mangel**", "defecto"],
        ["**die Erstattung**", "reembolso"],
      ],
    },
    {
      t: "tip",
      emoji: "📑",
      text: "En Alemania muchos comercios piden el **Kassenbon**. Guárdalo: sin él, cambiar o devolver un producto puede ser difícil. Para reclamaciones graves se escribe una **Beschwerde** formal y se fija un plazo.",
    },
    {
      t: "rule",
      title: "Frases de correo formal de queja",
      text: "Escribe claro: qué pasó, qué pides y para cuándo.",
      ex: [
        { de: "**Ich schreibe Ihnen**, weil das bestellte Gerät **defekt** angekommen ist.", es: "Le escribo porque el aparato pedido ha llegado defectuoso." },
        { de: "**Ich bitte Sie**, mir das Geld **zu erstatten**.", es: "Le ruego que me reembolse el dinero." },
        { de: "**Bitte antworten Sie bis zum** 15. Mai.", es: "Por favor, responda antes del 15 de mayo." },
      ],
    },
    { t: "quick", q: "«Cambiar un producto» =", choices: ["umtauschen", "bestellen", "ausleihen"], a: "umtauschen" },
    { t: "quick", q: "«Erstattung» =", choices: ["reembolso", "garantía", "descuento"], a: "reembolso" },
    {
      t: "versus",
      title: "Mismo problema, dos tonos",
      aLabel: "poco educado",
      bLabel: "educado y eficaz",
      a: { de: "Das Ding ist Schrott. Geld zurück!", es: "Esto es basura. ¡Devuélvanme el dinero!" },
      b: { de: "Leider **funktioniert das Gerät nicht**. **Könnten Sie** es **umtauschen**?", es: "Lamentablemente el aparato no funciona. ¿Podría cambiarlo?" },
      why: "Quien reclama con educación y datos concretos suele conseguir más. El tono formal también protege tus derechos si la reclamación escala.",
    },
  ],
};

const complaintDeck: ExtraDeck = {
  slug: "b1x-beschwerde",
  level: "B1",
  title: "Reclamaciones y devoluciones",
  topic: "Vida diaria",
  description: "Para reclamar en tiendas, hoteles y servicios.",
  cards: [
    c("die", "Beschwerde", "queja", "Ich möchte eine Beschwerde einreichen.", "Quiero presentar una queja.", "queja"),
    c("die", "Reklamation", "reclamación", "Die Reklamation wurde bearbeitet.", "La reclamación fue tramitada.", "queja"),
    c("der", "Mangel", "defecto", "Das Zimmer hat mehrere Mängel.", "La habitación tiene varios defectos.", "queja"),
    c("die", "Garantie", "garantía", "Das Gerät hat zwei Jahre Garantie.", "El aparato tiene dos años de garantía.", "compras"),
    c("der", "Kassenbon", "ticket de compra", "Haben Sie den Kassenbon dabei?", "¿Lleva el ticket?", "compras"),
    c("die", "Erstattung", "reembolso", "Die Erstattung dauert zehn Tage.", "El reembolso tarda diez días.", "compras"),
    c(null, "umtauschen", "cambiar", "Kann ich die Hose umtauschen?", "¿Puedo cambiar los pantalones?", "compras"),
    c(null, "reparieren", "reparar", "Der Techniker repariert die Heizung.", "El técnico repara la calefacción.", "queja"),
    c(null, "sich beschweren", "quejarse", "Ich möchte mich über den Lärm beschweren.", "Quiero quejarme del ruido.", "queja"),
    c(null, "kaputt", "roto", "Die Waschmaschine ist kaputt.", "La lavadora está rota.", "queja"),
    c(null, "zufrieden", "satisfecho", "Ich bin mit dem Service nicht zufrieden.", "No estoy satisfecho con el servicio.", "queja"),
    c(null, "defekt", "defectuoso", "Das Gerät ist defekt angekommen.", "El aparato llegó defectuoso.", "queja"),
  ],
};

/* ───────────── Examen ───────────── */

const b1xExamStep: ExtraStep = {
  slug: "paso-b1x-exam",
  level: "B1",
  after: "paso-b1x-beschwerde",
  title: "Examen: argumentar, trabajar y reclamar",
  topic: "Examen",
  step_type: "exam",
  deckSlug: null,
  sections: [
    {
      heading: "Repasa antes de empezar",
      body: "Mezcla el Konjunktiv II del pasado, los conectores con verbo en 2.ª posición, el vocabulario de candidaturas y las frases para reclamar. Necesitas al menos un 70 %.",
    },
  ],
  exercises: [
    q("«Habría venido, pero estaba enfermo.»", ["Ich wäre gekommen, aber ich war krank.", "Ich hätte gekommen, aber ich war krank.", "Ich würde gekommen, aber ich war krank."], "Ich wäre gekommen, aber ich war krank.", "kommen → wäre gekommen."),
    q("«Si hubiera sabido eso, no habría dicho nada.»", ["Wenn ich das gewusst hätte, hätte ich nichts gesagt.", "Wenn ich das wusste, hätte ich nichts sagen.", "Wenn ich das weiß, sage ich nichts."], "Wenn ich das gewusst hätte, hätte ich nichts gesagt.", "Irreal del pasado: hätte + Partizip II en ambas partes."),
    q("«Deberías haberlo dicho.»", ["Das hättest du sagen sollen.", "Das hättest du gesagt sollen.", "Das wärst du sagen sollen."], "Das hättest du sagen sollen.", "Con modal: infinitivo + sollen."),
    q("«Es caro; aun así lo compro.»", ["Es ist teuer. Trotzdem kaufe ich es.", "Es ist teuer. Trotzdem ich kaufe es.", "Es ist teuer, trotzdem es kaufe ich."], "Es ist teuer. Trotzdem kaufe ich es.", "Verbo en 2.ª posición tras trotzdem."),
    q("¿Qué conjunción manda el verbo al final?", ["weil", "deshalb", "außerdem"], "weil", "weil es subordinante."),
    q("«Me postulo al puesto de ingeniera.»", ["Ich bewerbe mich um die Stelle als Ingenieurin.", "Ich bewerbe mich für Stelle Ingenieurin an.", "Ich suche Stelle als Ingenieurin sich."], "Ich bewerbe mich um die Stelle als Ingenieurin.", "sich bewerben um + Akk."),
    q("«Lebenslauf» =", ["currículum", "carta de motivación", "entrevista"], "currículum", "Lebenslauf = CV; Anschreiben = carta; Vorstellungsgespräch = entrevista."),
    q("Reclamas: «El aparato no funciona.»", ["Das Gerät funktioniert leider nicht.", "Das Gerät funktioniert leider kein.", "Das Gerät ist funktioniert nicht."], "Das Gerät funktioniert leider nicht.", "nicht niega el verbo y va al final."),
    q("Pides el dinero de vuelta:", ["Ich möchte mein Geld zurück.", "Ich möchte mein Geld zurückgeben.", "Ich gebe mein Geld her."], "Ich möchte mein Geld zurück.", "zurück = de vuelta."),
    q("«Einerseits … andererseits …» se usa para…", ["presentar los dos lados de una cuestión", "dar órdenes", "pedir la hora"], "presentar los dos lados de una cuestión", "Contrapone dos aspectos: por un lado, por otro."),
  ],
  slides: [],
};

export const B1_EXTRA: ExtraPack = {
  steps: [k2PastStep, argStep, jobStep, complaintStep, b1xExamStep],
  decks: [k2PastDeck, argDeck, jobDeck, complaintDeck],
};
