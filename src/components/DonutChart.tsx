interface DonutSegment {
  key: string;
  value: number;
  colorClass: string;
  label: string;
}

interface DonutChartProps {
  segments: DonutSegment[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  centerSubLabel?: string;
  /** Key of the segment highlighted (hover or selection). */
  activeKey?: string | null;
  onHover?: (key: string | null) => void;
  onSelect?: (key: string) => void;
}

/** Interactive progress ring built with plain SVG (no external deps). */
export default function DonutChart({
  segments,
  size = 140,
  strokeWidth = 16,
  centerLabel,
  centerSubLabel,
  activeKey = null,
  onHover,
  onSelect,
}: DonutChartProps) {
  const pad = 6; // room for the hovered stroke to grow
  const radius = (size - strokeWidth) / 2 - pad;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const visible = segments.filter((s) => s.value > 0);
  const gap = visible.length > 1 ? 3 : 0;

  const arcs = visible.map((s, i) => {
    const before = visible.slice(0, i).reduce((sum, v) => sum + v.value, 0);
    const full = (s.value / total) * circumference;
    return {
      ...s,
      dash: Math.max(full - gap, 0.5),
      start: (before / total) * circumference,
    };
  });

  const active = segments.find((s) => s.key === activeKey && s.value > 0);

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-stone-800"
        />
        {arcs.map((arc) => {
          const isActive = arc.key === activeKey;
          const dim = activeKey !== null && !isActive;
          return (
            <circle
              key={arc.key}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              strokeWidth={isActive ? strokeWidth + 6 : strokeWidth}
              strokeDasharray={`${arc.dash} ${circumference - arc.dash}`}
              strokeDashoffset={-arc.start}
              role="button"
              aria-label={`${arc.label}: ${arc.value}`}
              className={`${arc.colorClass} cursor-pointer transition-all duration-200 ${
                dim ? "opacity-30" : ""
              }`}
              onMouseEnter={() => onHover?.(arc.key)}
              onMouseLeave={() => onHover?.(null)}
              onClick={() => onSelect?.(arc.key)}
            />
          );
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <span className="font-display text-3xl leading-none font-bold">
          {active ? active.value : centerLabel}
        </span>
        <span className="mt-1 text-xs leading-tight text-stone-500">
          {active
            ? `${active.label} · ${Math.round((active.value / total) * 100)}%`
            : centerSubLabel}
        </span>
      </div>
    </div>
  );
}
