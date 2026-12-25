"use client";

import { useEffect, useRef, useState } from "react";
import { makeHop } from "@/components/kimo/hops";
import { onKimoMoment } from "@/components/kimo/moments";
import { KimoWithSign } from "./kimo-with-sign";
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
        <KimoWithSign face={laughing ? "laughing" : "hello"} />
      </div>
    </div>
  );
}
