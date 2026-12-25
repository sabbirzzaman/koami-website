import Link from "next/link";
import { QuestionList } from "@/components/question-list";
import { buttonVariants } from "@/components/ui/button";
import { copy } from "@/content/copy";
import { support } from "@/content/support";

/** The few that decide whether someone gets the app; the rest is on /support. */
export function Questions() {
  const { questions } = copy;

  return (
    <section
      id="questions"
      aria-labelledby="questions-title"
      className="mx-auto grid max-w-6xl scroll-mt-4 items-start gap-6 px-4 pb-20 sm:px-6 md:grid-cols-[1fr_1.6fr] md:gap-12"
    >
      <div>
        <h2
          id="questions-title"
          className="text-[clamp(2rem,5vw,3rem)] leading-tight font-black tracking-tight text-balance"
        >
          {questions.title}
        </h2>
        <p className="mt-1 text-lg font-semibold text-soft-foreground sm:text-xl">
          {questions.lead}
        </p>
        <Link
          href="/support"
          className={buttonVariants({ variant: "outline", className: "mt-5" })}
        >
          {questions.all}
        </Link>
      </div>
      <QuestionList questions={support.first} />
    </section>
  );
}
