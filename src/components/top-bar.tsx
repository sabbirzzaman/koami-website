import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { copy } from "@/content/copy";

const focus =
  "rounded-sm outline-none focus-visible:ring-4 focus-visible:ring-ring/60";

/**
 * On a phone only the name and the button fit, and over the hero just the name:
 * the store buttons are right below it.
 */
export function TopBar({ overHero = false }: { overHero?: boolean }) {
  const { label, links, get } = copy.topBar;

  return (
    <header
      className={cn(
        "flex items-center justify-between gap-6 px-5 pt-3 pb-1 sm:px-8",
        overHero && "absolute inset-x-0 top-0 z-10",
      )}
    >
      <Link
        href="/"
        className={`py-1 text-2xl font-black tracking-tight text-primary ${focus}`}
      >
        {copy.brand}
      </Link>
      <nav aria-label={label} className="flex items-center gap-7">
        {links.map(({ href, name }) => (
          <Link
            key={href}
            href={href}
            className={`py-2.5 font-extrabold text-soft-foreground hover:text-foreground max-sm:hidden ${focus}`}
          >
            {name}
          </Link>
        ))}
        <Link
          href="/#get"
          className={buttonVariants({
            variant: "outline",
            className: overHero ? "max-sm:hidden" : undefined,
          })}
        >
          {get}
        </Link>
      </nav>
    </header>
  );
}
