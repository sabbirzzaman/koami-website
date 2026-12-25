"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Choices } from "@/components/cards/choices";
import { KimoWithSign } from "@/components/scene/kimo-with-sign";
import { copy } from "@/content/copy";
import { dollars, loans, month } from "@/content/example";
import styles from "./compare.module.css";

const { compare } = copy;
const answers = [Today, ComingBack, WhereItWent];

export function CompareDemo() {
  const [picked, setPicked] = useState(0);
  const { ask, reply } = compare.questions[picked];
  const Answer = answers[picked];

  return (
    <>
      <Choices
        className="mt-6"
        label={compare.pick}
        options={compare.questions.map((question) => question.ask)}
        value={picked}
        onChange={setPicked}
      />
      <div aria-live="polite" className="mt-5 grid gap-5 md:grid-cols-2">
        <Side name={compare.chat} note={compare.example}>
          <div
            key={picked}
            className="flex flex-1 flex-col justify-center gap-3 pb-5 font-semibold sm:pb-7"
          >
            <p className="max-w-[85%] self-end rounded-xl rounded-br-[0.25rem] bg-accent px-4 py-3 text-accent-foreground">
              {ask}
            </p>
            <div className="relative max-w-[90%] self-start rounded-xl rounded-bl-[0.25rem] bg-muted px-4 py-3">
              <span className={styles.dots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <p className={styles.reply}>{reply}</p>
            </div>
          </div>
        </Side>
        <Side name={copy.brand} note={compare.there}>
          <div key={picked} className={`flex flex-1 flex-col ${styles.answer}`}>
            <Answer />
          </div>
        </Side>
      </div>
    </>
  );
}

function Side({
  name,
  note,
  children,
}: {
  name: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <article className="flex min-h-[19rem] min-w-0 flex-col overflow-hidden rounded-xl border-2 bg-card px-5 pt-5 sm:min-h-[21rem] sm:px-7 sm:pt-6">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl leading-tight font-black tracking-tight">
          {name}
        </h3>
        <span className="text-sm font-bold text-muted-foreground">{note}</span>
      </div>
      {children}
    </article>
  );
}

/** Kimo comes up from the bottom edge of the card with his sign. */
function Today() {
  return (
    <>
      <p className="sr-only">{compare.today}</p>
      <div
        aria-hidden="true"
        className="relative mt-auto -mb-5 w-(--kimo) translate-x-[18%] self-center"
        style={{ "--kimo": "min(52vw, 13.5rem)" } as CSSProperties}
      >
        <KimoWithSign face="hello" still />
      </div>
    </>
  );
}

function ComingBack() {
  const { back } = compare;
  const total = loans.reduce((sum, { owes }) => sum + owes, 0);

  return (
    <List title={back.title} total={total}>
      {loans.map(({ name, owes, paid }) => (
        <Row
          key={name}
          name={`${name} ${back.owes} ${dollars(owes)}`}
          value={paid ? `${dollars(paid)} ${back.paid}` : back.due}
        />
      ))}
    </List>
  );
}

function WhereItWent() {
  return (
    <List title={compare.went} total={month.spent}>
      {month.categories.map(({ name, amount }) => (
        <Row key={name} name={name} value={dollars(amount)} />
      ))}
    </List>
  );
}

function List({
  title,
  total,
  children,
}: {
  title: string;
  total: number;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col justify-center pb-5 sm:pb-7">
      <p className="flex items-baseline justify-between gap-4 font-bold text-soft-foreground">
        {title}
        <strong className="text-3xl font-black text-primary tabular-nums">
          {dollars(total)}
        </strong>
      </p>
      <dl className="mt-3 divide-y-2 rounded-xl border-2 px-4 font-bold">
        {children}
      </dl>
    </div>
  );
}

function Row({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2">
      <dt>{name}</dt>
      <dd className="text-soft-foreground tabular-nums">{value}</dd>
    </div>
  );
}
