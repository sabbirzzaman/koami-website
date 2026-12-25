import { ChartNoAxesColumn } from "lucide-react";
import { Kimo } from "@/components/kimo/kimo";
import { copy } from "@/content/copy";
import { FeatureCard } from "./feature-card";
import styles from "./month-card.module.css";

const example = { cameIn: 2400, spent: 1035 };
const kept = example.cameIn - example.spent;

const dollars = (amount: number) => `$${amount.toLocaleString("en-US")}`;

export function MonthCard() {
  const { month } = copy;

  return (
    <FeatureCard
      icon={ChartNoAxesColumn}
      tone="bg-[#e6eefd] text-[#1d4ed8]"
      title={month.title}
      lead={month.lead}
      tags={month.tags}
    >
      <p className="text-2xl font-black tracking-tight">{month.name}</p>
      <ul className="mt-3 grid flex-1 content-center gap-4">
        <Bar name={month.cameIn} amount={example.cameIn} color="bg-primary" />
        <Bar name={month.spent} amount={example.spent} color="bg-[#f59e0b]" />
        <Bar name={month.kept} amount={kept} color="bg-ring" />
      </ul>
      <div className="mt-6 flex items-center gap-3 rounded-xl bg-muted px-4 py-3">
        <Kimo face="cheerful" className="w-10 shrink-0" />
        <p className="font-bold text-soft-foreground">{month.note}</p>
      </div>
    </FeatureCard>
  );
}

function Bar({
  name,
  amount,
  color,
}: {
  name: string;
  amount: number;
  color: string;
}) {
  return (
    <li>
      <div className="flex items-baseline justify-between gap-4 font-bold">
        <span className="text-soft-foreground">{name}</span>
        <span className="text-lg font-black tabular-nums">
          {dollars(amount)}
        </span>
      </div>
      <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[#eceee9]">
        <div
          className={`h-full rounded-full ${color} ${styles.fill}`}
          style={{ width: `${(amount / example.cameIn) * 100}%` }}
        />
      </div>
    </li>
  );
}
