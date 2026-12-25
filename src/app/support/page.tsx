import { ChevronDown } from "lucide-react";
import { TextPage, textPageMetadata } from "@/components/text-page";
import { support } from "@/content/support";

export const metadata = textPageMetadata({ path: "/support", ...support });

export default function Support() {
  return (
    <TextPage title={support.title} lead={support.lead} face="talking">
      <div className="mt-8 grid gap-3">
        {support.questions.map(({ ask, answer }) => (
          <details
            key={ask}
            className="group rounded-xl border-2 bg-card open:pb-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-extrabold text-foreground outline-none focus-visible:ring-4 focus-visible:ring-ring/60 [&::-webkit-details-marker]:hidden">
              {ask}
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p className="px-5">{answer}</p>
          </details>
        ))}
      </div>
    </TextPage>
  );
}
