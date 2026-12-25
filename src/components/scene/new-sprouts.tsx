"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { onKimoMoment } from "@/components/kimo/moments";
import styles from "./new-sprouts.module.css";

/**
 * Where they come up along the crest: across from the middle and down from the
 * top of the hill, on Kimo's 120-wide grid. Each tap plants the next three.
 */
const spots = [
  { x: -36, y: 5 },
  { x: 42, y: 4 },
  { x: 66, y: 8 },
  { x: -66, y: 7 },
  { x: 28, y: 9 },
  { x: 88, y: 5 },
  { x: -88, y: 5 },
  { x: -26, y: 10 },
  { x: 54, y: 12 },
  { x: -52, y: 12 },
  { x: 102, y: 11 },
  { x: -102, y: 11 },
];
const PER_TAP = 3;

export function NewSprouts() {
  const [planted, setPlanted] = useState(0);

  useEffect(
    () =>
      onKimoMoment((moment) => {
        if (moment !== "tap") return;
        setPlanted((count) => Math.min(count + PER_TAP, spots.length));
      }),
    [],
  );

  return spots.slice(0, planted).map(({ x, y }, index) => (
    <svg
      key={x}
      viewBox="0 0 48 32"
      className={styles.sprout}
      style={
        {
          "--x": x,
          "--y": y,
          "--order": index % PER_TAP,
        } as CSSProperties
      }
    >
      <path d="M24 32V10" stroke="#1f8f4e" strokeWidth="3.5" />
      <path d="M24 16C16 5 5 7 3 12C10 20 19 20 24 16Z" fill="#3ccb7f" />
      <path d="M24 12C32 1 44 3 46 8C39 17 29 17 24 12Z" fill="#22b066" />
    </svg>
  ));
}
