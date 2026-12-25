import { buttonVariants } from "@/components/ui/button";
import { copy } from "@/content/copy";
import { appStoreUrl, launch } from "@/content/launch";
import { cn } from "cn";
import { CheeredLink } from "./hero-actions";

const stores = [
  { url: appStoreUrl, label: copy.stores.ios },
  { url: launch.playStoreUrl, label: copy.stores.android },
].filter(({ url }) => url);

export const isLaunched = stores.length > 0;

/**
 * A button for every store Koami is in; nothing before the launch. Two of them
 * share one row on a phone, with only the phone's name showing.
 */
export function StoreLinks({
  variant,
  className,
}: {
  variant?: "default" | "sunny";
  className?: string;
}) {
  const share = stores.length > 1;

  return (
    <div className="flex gap-4">
      {stores.map(({ url, label }) => (
        <CheeredLink
          key={label}
          href={url}
          className={cn(
            buttonVariants({ size: "lg", variant }),
            "flex-1 whitespace-nowrap",
            className,
          )}
        >
          <span>
            <span className={share ? "max-sm:sr-only" : undefined}>
              {copy.stores.get}{" "}
            </span>
            {label}
          </span>
        </CheeredLink>
      ))}
    </div>
  );
}
