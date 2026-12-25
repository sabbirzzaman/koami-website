import Link from "next/link";
import { copy } from "@/content/copy";

export function SiteFooter() {
  const { owner, label, links } = copy.footer;

  return (
    <footer className="flex flex-wrap items-center justify-center gap-x-5 px-5 pt-8 pb-10 font-bold text-soft-foreground">
      <span>{owner}</span>
      <nav aria-label={label} className="flex gap-x-5">
        {links.map(({ href, name }) => (
          <Link
            key={href}
            href={href}
            className="rounded-sm py-2.5 underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/60"
          >
            {name}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
