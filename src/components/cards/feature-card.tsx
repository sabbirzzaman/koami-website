import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "cn";

type FeatureCardProps = {
  icon: LucideIcon;
  /** Colors of the icon and its tile. */
  tone: string;
  title: string;
  lead: string;
  tags: readonly string[];
  children: ReactNode;
};

export function FeatureCard({
  icon: Icon,
  tone,
  title,
  lead,
  tags,
  children,
}: FeatureCardProps) {
  return (
    <article className="flex min-w-0 flex-col rounded-xl border-2 bg-card p-5 sm:p-7">
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-[0.875rem]",
            tone,
          )}
        >
          <Icon aria-hidden="true" className="size-6" strokeWidth={2.4} />
        </span>
        <div>
          <h3 className="text-2xl leading-tight font-black tracking-tight">
            {title}
          </h3>
          <p className="mt-1 leading-snug font-semibold text-pretty text-muted-foreground">
            {lead}
          </p>
        </div>
      </div>
      <div className="mt-6 flex flex-1 flex-col">{children}</div>
      <ul className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-[0.625rem] bg-muted px-3 py-1.5 text-sm font-bold text-soft-foreground"
          >
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
