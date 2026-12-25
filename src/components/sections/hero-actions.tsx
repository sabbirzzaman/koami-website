"use client";

import type { ComponentProps } from "react";
import { tellKimo } from "@/components/kimo/moments";

/** A link Kimo cheers for while it's pointed at or focused. */
export function CheeredLink(props: ComponentProps<"a">) {
  return (
    <a
      {...props}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") tellKimo("cheer");
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") tellKimo("calm");
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) tellKimo("cheer");
      }}
      onBlur={() => tellKimo("calm")}
    />
  );
}

/** Lies over the big Kimo, who is part of the scene behind the page. */
export function TapKimo({ label }: { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => tellKimo("tap")}
      className="absolute top-[calc(var(--horizon)-var(--kimo)*0.56)] left-1/2 h-[calc(var(--kimo)*0.56)] w-[calc(var(--kimo)*0.72)] -translate-x-1/2 cursor-pointer touch-manipulation rounded-t-full outline-none select-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-4 focus-visible:ring-ring/60"
    />
  );
}
