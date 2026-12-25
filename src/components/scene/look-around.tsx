"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Turns the eyes of the Kimo inside it toward the pointer, or the last tap. */
export function LookAround({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    if (!element) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (still.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = element.getBoundingClientRect();
        const x = event.clientX - (box.left + box.width / 2);
        const y = event.clientY - (box.top + box.height / 2);
        // Full turn once the pointer is a face away; less when it's close.
        const reach = Math.max(Math.hypot(x, y), box.width / 2, 1);
        element.style.setProperty("--look-x", (x / reach).toFixed(2));
        element.style.setProperty("--look-y", (y / reach).toFixed(2));
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
