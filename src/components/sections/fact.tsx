"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "cn";
import styles from "./facts.module.css";

const MOVE_MS = 900;

export type FactMove = "flip" | "wave" | "grow" | "jump";

type FactProps = {
  number: string;
  label: string;
  tint: string;
  /** What he does when he's pointed at or tapped. */
  move: FactMove;
  /** His place in the row: they come up one after another. */
  order: number;
  children: ReactNode;
};

/** A small Kimo standing on a fact about the app. */
export function Fact({
  number,
  label,
  tint,
  move,
  order,
  children,
}: FactProps) {
  const [moving, setMoving] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const play = () => {
    if (moving) return;
    setMoving(true);
    timer.current = window.setTimeout(() => setMoving(false), MOVE_MS);
  };

  return (
    <li
      className="flex flex-col items-center select-none"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") play();
      }}
      onClick={play}
    >
      <div
        className={cn("-mb-1.5 w-[clamp(3rem,9.5svh,5.5rem)]", styles.arrive)}
        style={
          {
            "--order": order,
            // Shifts his idle moves, so the four don't blink together.
            "--kimo-offset": `${-0.7 - order * 0.8}s`,
          } as CSSProperties
        }
      >
        <div className={cn(styles.kimo, moving && styles[move])}>
          {children}
        </div>
      </div>
      <p
        className={cn(
          "relative flex min-h-[4.25rem] w-full flex-col justify-center rounded-full border-2 border-white px-1 py-1.5 leading-tight sm:px-2",
          tint,
        )}
      >
        <strong className="text-xl font-black sm:text-2xl">{number}</strong>{" "}
        <span className="text-[clamp(0.75rem,3.4vw,0.8125rem)] font-bold text-soft-foreground sm:text-sm">
          {label}
        </span>
      </p>
    </li>
  );
}
