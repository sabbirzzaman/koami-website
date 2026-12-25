import { cn } from "cn";
import type { ReactNode } from "react";
import { faces, type KimoFace, type KimoFaceName } from "./faces";
import styles from "./kimo.module.css";

const color = {
  body: "#ffd66b",
  belly: "#ffe7a1",
  stem: "#1f8f4e",
  leafLeft: "#3ccb7f",
  leafRight: "#22b066",
  arm: "#f2b93b",
  eyeInk: "#1b1b1b",
  mouth: "#3a2a0a",
  cheek: "#ffa987",
};

type KimoProps = {
  face?: KimoFaceName;
  /** What he's doing, for screen readers. Leave out when he's decoration. */
  label?: string;
  className?: string;
  /** Drawn behind his body, on the same 120×120 grid. */
  behind?: ReactNode;
  /** Drawn in front of him: what he holds or wears. */
  children?: ReactNode;
};

/**
 * Kimo, redrawn from the app's `sprout_avatar_painter.dart` on the same
 * 120×120 grid. A parent can turn his eyes with `--look-x` and `--look-y`
 * (-1 to 1).
 */
export function Kimo({
  face = "cheerful",
  label,
  className,
  behind,
  children,
}: KimoProps) {
  const look: KimoFace = faces[face];

  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("overflow-visible", className)}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
    >
      {behind}
      <g className={styles.leaves}>
        <path
          d="M60 36V16"
          stroke={color.stem}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M60 22C49 9 35 12 32 18C42 27 54 27 60 22Z"
          fill={color.leafLeft}
        />
        <path
          d="M60 18C70 5 86 7 89 13C80 23 66 23 60 18Z"
          fill={color.leafRight}
        />
      </g>

      {look.armsUp && (
        <>
          <path
            d="M60 28C52 20 44 22 42 26C48 32 56 32 60 28Z"
            fill={color.leafLeft}
          />
          <g
            fill="none"
            stroke={color.arm}
            strokeWidth="7"
            strokeLinecap="round"
          >
            <path d="M22 68C10 58 10 44 16 36" />
            <path d="M98 68C110 58 110 44 104 36" />
          </g>
        </>
      )}

      <ellipse cx="60" cy="74" rx="40" ry="38" fill={color.body} />
      <ellipse cx="60" cy="86" rx="25" ry="18" fill={color.belly} />

      <Eyes look={look} />
      {look.cheeks && (
        <g fill={color.cheek} fillOpacity="0.7">
          <circle cx="37" cy="80" r="5" />
          <circle cx="83" cy="80" r="5" />
        </g>
      )}
      <Mouth mouth={look.mouth} />

      {look.waving && (
        <path
          className={styles.wave}
          data-part="wave"
          d="M98 62C106 56 108 48 104 42"
          fill="none"
          stroke={color.arm}
          strokeWidth="7"
          strokeLinecap="round"
        />
      )}
      {children}
    </svg>
  );
}

function Eyes({ look }: { look: KimoFace }) {
  if (look.happyEyes) {
    return (
      <path
        d="M38 66q8-8 16 0M66 66q8-8 16 0"
        fill="none"
        stroke={color.eyeInk}
        strokeWidth="4"
        strokeLinecap="round"
      />
    );
  }

  const [x, y] = look.lookAt ?? [0, 0];
  return (
    <g className={styles.eyes}>
      {[46, 74].map((eye) => (
        <g key={eye}>
          <circle cx={eye} cy="66" r="9" fill="#fff" />
          <g className={styles.pupil}>
            <circle cx={eye + x} cy={66 + y} r="5" fill={color.eyeInk} />
            {look.eyeHighlights && (
              <circle cx={eye + x + 1.5} cy={64 + y} r="1.6" fill="#fff" />
            )}
          </g>
        </g>
      ))}
    </g>
  );
}

function Mouth({ mouth }: { mouth: KimoFace["mouth"] }) {
  switch (mouth) {
    case "cheer":
      return <path d="M48 81Q60 99 72 81Z" fill={color.mouth} />;
    case "talk":
      return <ellipse cx="60" cy="86" rx="7" ry="5" fill={color.mouth} />;
    default:
      return (
        <path
          d={mouth === "grin" ? "M50 82Q60 93 70 82" : "M52 84Q60 90 68 84"}
          fill="none"
          stroke={color.mouth}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      );
  }
}
