"use client";

import { useState } from "react";
import { HandCoins } from "lucide-react";
import { cn } from "cn";
import { copy } from "@/content/copy";
import { Choices } from "./choices";
import { FeatureCard } from "./feature-card";

export function LendCard() {
  const { lend } = copy;
  const [picked, setPicked] = useState(0);

  return (
    <FeatureCard
      icon={HandCoins}
      tone="bg-[#fff4dc] text-[#9a5b00]"
      title={lend.title}
      lead={lend.lead}
      tags={lend.tags}
    >
      <Choices
        look="segmented"
        label={lend.question}
        options={lend.options.map(({ tone }) => tone)}
        value={picked}
        onChange={setPicked}
      />
      {/* All three lie on top of each other, so the card never changes height. */}
      <div
        aria-live="polite"
        className="mt-4 grid flex-1 items-center rounded-xl rounded-bl-[0.25rem] bg-[#f4faf5] px-5 py-4 text-[1.0625rem] leading-relaxed font-semibold"
      >
        {lend.options.map(({ tone, text }, index) => (
          <p
            key={tone}
            aria-hidden={index !== picked}
            className={cn(
              "col-start-1 row-start-1 transition-opacity duration-200 motion-reduce:transition-none",
              index !== picked && "invisible opacity-0",
            )}
          >
            {text}
          </p>
        ))}
      </div>
    </FeatureCard>
  );
}
