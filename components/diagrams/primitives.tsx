/** Shared SVG building blocks for animated architecture diagrams. */

export function Node({
  x,
  y,
  w,
  h,
  label,
  sub,
  color,
  dim = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  color: string;
  dim?: boolean;
}) {
  return (
    <g opacity={dim ? 0.35 : 1}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill="var(--diagram-node-fill)"
        stroke={color}
        strokeOpacity={0.55}
        strokeWidth={1.2}
      />
      <text
        x={x + w / 2}
        y={y + (sub ? h / 2 - 4 : h / 2 + 4)}
        textAnchor="middle"
        fill="var(--diagram-text)"
        fontSize={14}
        fontWeight={600}
        fontFamily="var(--font-jetbrains)"
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 14}
          textAnchor="middle"
          fill="var(--diagram-sub)"
          fontSize={12}
          fontFamily="var(--font-jetbrains)"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

export function Flow({
  d,
  color,
  delay = 0,
  duration = 3.2,
}: {
  d: string;
  color: string;
  delay?: number;
  duration?: number;
}) {
  return (
    <g>
      <path d={d} stroke={color} strokeOpacity={0.25} strokeWidth={1.4} fill="none" />
      <path
        d={d}
        className="flow-line"
        stroke={color}
        strokeOpacity={0.8}
        strokeWidth={1.4}
        fill="none"
      />
      <circle r={3.2} fill={color}>
        <animateMotion
          dur={`${duration}s`}
          begin={`${delay}s`}
          repeatCount="indefinite"
          path={d}
        />
      </circle>
    </g>
  );
}

export function Label({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <text
      x={x}
      y={y}
      fill="var(--diagram-sub)"
      fontSize={12.5}
      fontFamily="var(--font-jetbrains)"
      letterSpacing={3}
    >
      {text}
    </text>
  );
}
