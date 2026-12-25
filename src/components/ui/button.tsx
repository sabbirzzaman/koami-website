import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

/**
 * The app's "chunky" button: a solid face on a ledge that it sinks into when
 * pressed. The ledge is a shadow, so it takes no space: leave 4px below.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg text-center font-extrabold transition-[translate,box-shadow,background-color] duration-100 outline-none select-none focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:bg-border disabled:text-muted-foreground disabled:shadow-[0_4px_0_var(--input)] aria-invalid:border-destructive motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_4px_0_var(--primary-ledge)] hover:bg-[#137437] active:translate-y-1 active:shadow-[0_0_0_var(--primary-ledge)]",
        sunny:
          "bg-[#ffd66b] text-foreground shadow-[0_4px_0_#c98d14] hover:bg-[#ffcc47] active:translate-y-1 active:shadow-[0_0_0_#c98d14]",
        outline:
          "border-2 border-border bg-card text-foreground shadow-[0_3px_0_var(--border)] hover:bg-background active:translate-y-[3px] active:shadow-[0_0_0_var(--border)]",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-11 px-5 py-2 text-base",
        lg: "min-h-14 px-7 py-2 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
