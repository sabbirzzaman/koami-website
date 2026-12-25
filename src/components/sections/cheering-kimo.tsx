"use client";

import { useEffect, useRef } from "react";
import { makeHop } from "@/components/kimo/hops";
import { Kimo } from "@/components/kimo/kimo";

/** Cheers once when he comes into view, and hops when he's tapped. */
export function CheeringKimo({ className }: { className?: string }) {
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = body.current;
    if (!element) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        makeHop(element, "thrice");
        watcher.disconnect();
      },
      { threshold: 1 },
    );
    watcher.observe(element);
    return () => watcher.disconnect();
  }, []);

  return (
    <div
      ref={body}
      className={className}
      onClick={() => makeHop(body.current, "once")}
    >
      <Kimo face="cheering" className="block w-full" />
    </div>
  );
}
