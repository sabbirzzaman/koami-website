import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { copy } from "@/content/copy";
import { launch } from "@/content/launch";
import { CheeredLink } from "./hero-actions";

const stores = [
  { url: launch.appStore, name: copy.stores.ios },
  { url: launch.playStore, name: copy.stores.android },
].filter(({ url }) => url);

const onGreen =
  "focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary";

/**
 * A button for every store. Two of them share one row on a phone, where only
 * the phone's name fits. `sunny` is for the green panel.
 */
export function StoreLinks({
  variant,
  className,
}: {
  variant?: "default" | "sunny";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-4", className)}>
      {stores.map(({ url, name }) => (
        <CheeredLink
          key={name}
          href={url}
          className={cn(
            buttonVariants({ size: "lg", variant }),
            "whitespace-nowrap max-sm:flex-1",
            variant === "sunny" && onGreen,
          )}
        >
          <span>
            <span className={stores.length > 1 ? "max-sm:sr-only" : undefined}>
              {copy.stores.get}{" "}
            </span>
            {name}
          </span>
        </CheeredLink>
      ))}
    </div>
  );
}
