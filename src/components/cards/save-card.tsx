"use client";

import { useState } from "react";
import { Sprout } from "lucide-react";
import { copy } from "@/content/copy";
import { dollars, example, perDay, savedFrom } from "@/content/example";
import { Choices } from "./choices";
import { FeatureCard } from "./feature-card";

const percents = [5, 10, 15, 20];
const suggested = percents.indexOf(example.suggestedPercent);

export function SaveCard() {
  const { save } = copy;
  const [picked, setPicked] = useState(suggested);
  const saved = savedFrom(percents[picked]);
  const left = perDay(example.cameIn - example.bills - saved);
  const note =
    picked === suggested
      ? save.suggested
      : picked < suggested
        ? save.less
        : save.more;

  return (
    <FeatureCard
      icon={Sprout}
      tone="bg-[#eceafb] text-[#4b3bb0]"
      title={save.title}
      lead={save.lead}
      tags={save.tags}
    >
      <p className="text-2xl font-black tracking-tight">
        {dollars(example.cameIn)} {save.cameIn}
      </p>
      <Choices
        className="mt-3 [&>label]:flex-1"
        label={save.question}
        options={percents.map((percent) => `${percent}%`)}
        value={picked}
        onChange={setPicked}
      />
      <div aria-live="polite" className="mt-3">
        <p className="font-bold text-primary">{note}</p>
        <dl className="mt-3 divide-y-2 rounded-xl border-2 px-4 font-bold">
          <Row name={save.bills} value={dollars(example.bills)} />
          <Row name={save.pockets} value={dollars(saved)} />
          <Row
            name={save.left}
            value={`${dollars(left)} ${save.perDay}`}
            strong
          />
        </dl>
      </div>
    </FeatureCard>
  );
}

function Row({
  name,
  value,
  strong = false,
}: {
  name: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="text-soft-foreground">{name}</dt>
      <dd
        className={
          strong
            ? "text-xl font-black text-primary tabular-nums"
            : "font-black tabular-nums"
        }
      >
        {value}
      </dd>
    </div>
  );
}
