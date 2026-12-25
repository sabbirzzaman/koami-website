"use client";

import { useId } from "react";
import { cn } from "cn";

/**
 * One choice out of a few, as real radio buttons: arrow keys and screen
 * readers work by themselves. `segmented` is the app's grey switch, `tiles`
 * its white buttons on a ledge.
 */
export function Choices({
  label,
  options,
  value,
  onChange,
  look = "tiles",
  className,
}: {
  label: string;
  options: readonly string[];
  value: number;
  onChange: (index: number) => void;
  look?: "tiles" | "segmented";
  className?: string;
}) {
  const name = useId();

  return (
    <fieldset
      className={cn(
        "flex min-w-0",
        look === "segmented"
          ? "gap-1 rounded-[0.875rem] bg-[#eff1ec] p-1"
          : "flex-wrap gap-2 pb-[3px]",
        className,
      )}
    >
      <legend className="sr-only">{label}</legend>
      {options.map((option, index) => (
        <label
          key={option}
          className={cn(
            "grid min-h-11 cursor-pointer place-items-center px-3.5 text-center leading-tight font-extrabold transition-[translate,box-shadow,background-color,color] duration-150 select-none has-focus-visible:ring-4 has-focus-visible:ring-ring/60 motion-reduce:transition-none",
            look === "segmented"
              ? "flex-1 rounded-[0.625rem] text-muted-foreground hover:text-foreground has-checked:bg-card has-checked:text-foreground has-checked:shadow-[0_2px_0_#daddd6]"
              : "rounded-[0.875rem] border-2 bg-card shadow-[0_3px_0_var(--border)] hover:bg-background active:translate-y-[3px] active:shadow-none has-checked:border-ring has-checked:bg-accent has-checked:text-accent-foreground has-checked:shadow-[0_3px_0_var(--ring)]",
          )}
        >
          <input
            type="radio"
            name={name}
            className="sr-only"
            checked={index === value}
            onChange={() => onChange(index)}
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}
