import { ChevronDown } from "lucide-react";
import { cn } from "cn";

export type Question = { ask: string; answer: string };

/** Opens in place, also without JavaScript. */
export function QuestionList({
  questions,
  className,
}: {
  questions: readonly Question[];
  className?: string;
}) {
  return (
    <div className={cn("grid gap-3", className)}>
      {questions.map(({ ask, answer }) => (
        <details
          key={ask}
          className="group rounded-xl border-2 bg-card text-lg text-pretty open:pb-5"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-extrabold text-foreground outline-none focus-visible:ring-4 focus-visible:ring-ring/60 [&::-webkit-details-marker]:hidden">
            {ask}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <p className="px-5 font-semibold text-soft-foreground">{answer}</p>
        </details>
      ))}
    </div>
  );
}
