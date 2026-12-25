/**
 * Hills and field share one drawing: 1600 wide, with the crest of the hill
 * Kimo rises behind at (800, 0). Whatever is higher has a negative y.
 */
const VIEW = "0 0 1600 640";
const FIT = "xMidYMin slice";

const HILL = "M-400 120C0 60 420 0 800 0S1600 60 2000 120V900H-400Z";

/** Where the rows meet, a little behind the crest. */
const VANISH = { x: 800, y: -40 };
const DEPTH = 640;
const ROW = 170;

const round = (value: number) => Math.round(value * 10) / 10;

/** A point on the field: `row` counts from the middle, `near` goes 0 (far) to 1. */
const at = (row: number, near: number) => ({
  x: round(VANISH.x + row * ROW * near),
  y: round(VANISH.y + DEPTH * near),
});

const rows = Array.from({ length: 41 }, (_, i) => (i - 20) * 2).map((row) => {
  const left = at(row - 0.5, 1.5);
  const right = at(row + 0.5, 1.5);
  return `M${VANISH.x} ${VANISH.y}L${left.x} ${left.y}H${right.x}Z`;
});

const sprouts = [0.17, 0.24, 0.34, 0.48, 0.68, 0.95].flatMap((near) =>
  Array.from({ length: 41 }, (_, i) => (i - 20) * 2)
    .map((row) => ({ ...at(row, near), size: round(near * 1.5) }))
    .filter(({ x }) => x > -60 && x < 1660),
);

export function FarHills({ className }: { className?: string }) {
  return (
    <svg viewBox={VIEW} preserveAspectRatio={FIT} className={className}>
      <path
        d="M-400 200V-60C-200 -130 0 -170 180 -120C360 -70 470 -10 640 20V200Z"
        fill="#dcefe0"
      />
      <path
        d="M2000 200V-90C1840 -150 1640 -190 1440 -130C1260 -76 1130 -14 960 20V200Z"
        fill="#dcefe0"
      />
      <path
        d="M-400 200V20C-160 -50 60 -60 260 -20C400 8 500 30 620 40V200Z"
        fill="#cde7d3"
      />
      <path
        d="M2000 200V10C1800 -60 1560 -70 1350 -24C1200 8 1100 30 980 40V200Z"
        fill="#cde7d3"
      />
    </svg>
  );
}

export function Field({ className }: { className?: string }) {
  return (
    <svg viewBox={VIEW} preserveAspectRatio={FIT} className={className}>
      <defs>
        <clipPath id="field">
          <path d={HILL} />
        </clipPath>
        <g id="sprout">
          <path d="M0 0V-22" stroke="#5fb583" strokeWidth="3" />
          <path d="M0 -16C-8 -26 -19 -24 -21 -19C-14 -12 -5 -12 0 -16Z" />
          <path d="M0 -20C8 -30 20 -28 22 -23C15 -16 5 -16 0 -20Z" />
        </g>
      </defs>
      <path d={HILL} fill="#d9eedd" />
      <g clipPath="url(#field)">
        <path d={rows.join("")} fill="#c9e6d0" />
      </g>
      <g fill="#7cc79a">
        {sprouts.map(({ x, y, size }) => (
          <use
            key={`${x},${y}`}
            href="#sprout"
            transform={`translate(${x} ${y}) scale(${size})`}
          />
        ))}
      </g>
    </svg>
  );
}
