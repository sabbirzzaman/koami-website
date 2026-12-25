"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Kimo } from "@/components/kimo/kimo";
import { copy } from "@/content/copy";
import { Choices } from "./choices";
import { FeatureCard } from "./feature-card";

export function TellCard() {
  const { tell } = copy;
  const [picked, setPicked] = useState(0);
  const answer = tell.options[picked];

  return (
    <FeatureCard
      icon={MessageCircle}
      tone="bg-accent text-primary"
      title={tell.title}
      lead={tell.lead}
      tags={tell.tags}
    >
      <Choices
        label={tell.question}
        options={tell.options.map(({ say }) => `“${say}”`)}
        value={picked}
        onChange={setPicked}
      />
      <div className="mt-auto flex items-end gap-3 pt-6">
        <Kimo face="cheerful" className="w-16 shrink-0 sm:w-20" />
        <div
          aria-live="polite"
          className="min-w-0 flex-1 rounded-xl rounded-bl-[0.25rem] border-2 px-4 py-3"
        >
          <div
            key={picked}
            className="animate-in duration-300 fade-in slide-in-from-bottom-1 motion-reduce:animate-none"
          >
            <p className="text-xl font-black">{answer.title}</p>
            <p className="font-semibold text-muted-foreground">
              {answer.details}
            </p>
          </div>
        </div>
      </div>
    </FeatureCard>
  );
}
