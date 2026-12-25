"use client";

import { useEffect, useRef, useState } from "react";
import { makeHop } from "@/components/kimo/hops";
import { Kimo } from "@/components/kimo/kimo";
import { onKimoMoment } from "@/components/kimo/moments";
import { Sign } from "./sign";
import styles from "./scene.module.css";

const LAUGH_MS = 1600;

/** The big Kimo with his sign. He laughs and hops when something happens. */
export function SunKimo() {
  const body = useRef<HTMLDivElement>(null);
  const [laughing, setLaughing] = useState(false);

  useEffect(() => {
    let timer = 0;

    const stop = onKimoMoment((moment) => {
      clearTimeout(timer);
      setLaughing(moment !== "calm");
      if (moment === "calm") return;
      if (moment === "tap") {
        timer = window.setTimeout(() => setLaughing(false), LAUGH_MS);
      }
      makeHop(body.current, moment === "tap" ? "once" : "thrice");
    });

    return () => {
      clearTimeout(timer);
      stop();
    };
  }, []);

  return (
    <div className={styles.kimo}>
      <div ref={body} className={styles.body}>
        <Sign />
        <Kimo face={laughing ? "laughing" : "hello"} className="block w-full">
          {/* The arm that holds the sign. */}
          <path
            d="M25 73C15 81 2 81 -9 75"
            fill="none"
            stroke="#f2b93b"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </Kimo>
      </div>
    </div>
  );
}
