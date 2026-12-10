const P = {
  person: "M10 9a3 3 0 100-6 3 3 0 000 6zM4 17c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5",
  article: "M4 16L10 4l6 12M6.5 12h7",
  grid: "M3.5 3.5h5v5h-5zM11.5 3.5h5v5h-5zM3.5 11.5h5v5h-5zM11.5 11.5h5v5h-5z",
  bolt: "M11 2L4 11h5l-1 7 7-9h-5l1-7z",
  clock: "M10 3a7 7 0 100 14 7 7 0 000-14zM10 6v4l2.5 2",
  sliders: "M3 6h8M15 6h2M3 14h2M9 14h8M13 4v4M7 12v4",
  cube: "M10 2.5l6.5 3.5v8L10 17.5 3.5 14V6L10 2.5zM3.5 6L10 9.5 16.5 6M10 9.5v8",
  drop: "M10 2.5S4.5 8 4.5 12a5.5 5.5 0 0011 0C15.5 8 10 2.5 10 2.5z",
  link: "M3 10h14M13 6l4 4-4 4M7 6l-4 4 4 4",
  ban: "M10 3a7 7 0 100 14 7 7 0 000-14zM5 5l10 10",
  question: "M7.5 7.5a2.5 2.5 0 115 0c0 1.7-2.5 2-2.5 4M10 15v.5",
  branch: "M6 3v9M6 12a3 3 0 003 3h5M6 7h5a3 3 0 013 3M14 12v6",
  swap: "M3 7h12l-3-3M17 13H5l3 3",
  pen: "M12.5 3.5l4 4L7 17H3v-4l9.5-9.5z",
  chat: "M3 4.5h14v9H8l-4 3v-3H3v-9z",
  asterisk: "M10 3v14M4 6.5l12 7M16 6.5l-12 7",
  house: "M3 9.5L10 3l7 6.5V17h-4.5v-5h-5v5H3V9.5z",
  pin: "M10 18s5.5-5 5.5-9a5.5 5.5 0 00-11 0c0 4 5.5 9 5.5 9zM10 10.5a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z",
  bag: "M4 6.5h12l-1 10.5H5L4 6.5zM7 6.5V5a3 3 0 016 0v1.5",
  book: "M4 3.5h9a2 2 0 012 2v11H6a2 2 0 01-2-2v-11zM4 14.5a2 2 0 012-2h9",
  hash: "M7 3l-1 14M14 3l-1 14M3.5 7.5h13M3 12.5h13",
  star: "M10 2.5l2.2 4.8 5.3.6-3.9 3.6 1.1 5.2L10 14l-4.7 2.7 1.1-5.2L2.5 7.9l5.3-.6L10 2.5z",
  heart:
    "M10 16.5S3 12.3 3 7.8A3.8 3.8 0 0110 6a3.8 3.8 0 017 1.8c0 4.5-7 8.7-7 8.7z",
  globe:
    "M10 3a7 7 0 100 14 7 7 0 000-14zM3 10h14M10 3c2.5 2.2 2.5 11.8 0 14M10 3c-2.5 2.2-2.5 11.8 0 14",
  case: "M3 7h14v9H3V7zM7 7V4.5h6V7",
  dot: "M10 6a4 4 0 100 8 4 4 0 000-8z",
};

const MAP: Record<string, keyof typeof P> = {
  Pronombres: "person",
  Artículos: "article",
  Casos: "grid",
  Verbos: "bolt",
  "Tiempos verbales": "clock",
  Modo: "sliders",
  Sustantivos: "cube",
  Adjetivos: "drop",
  Preposiciones: "link",
  Negación: "ban",
  Preguntas: "question",
  "Oraciones subordinadas": "branch",
  "Voz pasiva": "swap",
  Estilo: "pen",
  Registro: "chat",
  Excepciones: "asterisk",
  "Casa y familia": "house",
  "Ciudad y viajes": "pin",
  "Comida y compras": "bag",
  Gramática: "book",
  "Números y tiempo": "hash",
  "Ocio y cultura": "star",
  Salud: "heart",
  "Sociedad y actualidad": "globe",
  "Trabajo y trámites": "case",
};

/** Icono de línea para un tema de gramática o de vocabulario. */
export default function TopicIcon({
  topic,
  size = 20,
  className,
}: {
  topic: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? "shrink-0"}
      aria-hidden
    >
      <path d={P[MAP[topic] ?? "dot"]} />
    </svg>
  );
}
