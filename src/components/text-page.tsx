import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import type { KimoFaceName } from "@/components/kimo/faces";
import { Kimo } from "@/components/kimo/kimo";
import { SiteFooter } from "@/components/site-footer";
import { copy } from "@/content/copy";

const link =
  "rounded-sm text-primary outline-none focus-visible:ring-4 focus-visible:ring-ring/60";

type Page = { path: string; title: string; description: string };

export function textPageMetadata({ path, title, description }: Page): Metadata {
  const full = `${title} · ${copy.brand}`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: copy.brand,
      title: full,
      description,
      url: path,
    },
  };
}

/** Questions, Privacy and Terms: Kimo, a title, plain text, and our address. */
export function TextPage({
  title,
  lead,
  updated,
  face,
  children,
}: {
  title: string;
  lead: string;
  updated?: string;
  face: KimoFaceName;
  children: ReactNode;
}) {
  const { updatedOn, ask, email } = copy.textPages;

  return (
    <>
      <div className="mx-auto max-w-2xl px-5 pt-5 pb-8 sm:px-8">
        <header>
          <Link
            href="/"
            className={`inline-block py-1 text-2xl font-black tracking-tight ${link}`}
          >
            {copy.brand}
          </Link>
        </header>
        <main className="pt-12 text-lg font-semibold text-pretty text-soft-foreground">
          <Kimo face={face} className="w-20" />
          <h1 className="mt-4 text-[clamp(2.5rem,8vw,3rem)] leading-tight font-black tracking-tight text-foreground">
            {title}
          </h1>
          {updated && (
            <p className="mt-1 text-base">
              {updatedOn} {updated}
            </p>
          )}
          <p className="mt-6">{lead}</p>
          {children}
          <p className="mt-10 rounded-xl border-2 bg-card px-5 py-4 font-bold">
            {ask}{" "}
            <a
              href={`mailto:${email}`}
              className={`underline underline-offset-4 ${link}`}
            >
              {email}
            </a>
          </p>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}

export function TextSections({
  sections,
}: {
  sections: readonly { title: string; text: readonly string[] }[];
}) {
  return sections.map(({ title, text }) => (
    <section key={title} className="mt-10">
      <h2 className="text-2xl font-black tracking-tight text-foreground">
        {title}
      </h2>
      {text.map((paragraph) => (
        <p key={paragraph} className="mt-3">
          {paragraph}
        </p>
      ))}
    </section>
  ));
}
