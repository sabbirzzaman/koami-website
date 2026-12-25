import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

/** The app's text field: white, 2px border, as high as the large button. */
function Input({ className, ...props }: InputPrimitive.Props) {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(
        "min-h-14 w-full min-w-0 rounded-lg border-2 border-input bg-card px-5 text-lg font-bold text-foreground outline-none placeholder:font-semibold placeholder:text-muted-foreground focus-visible:ring-4 focus-visible:ring-ring/60 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
