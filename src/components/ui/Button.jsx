import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-burgundy text-white px-7 py-3.5 hover:bg-burgundy/90",
        gold: "border border-gold/70 text-gold px-7 py-3.5 hover:bg-gold hover:text-ivory",
        outline:
          "border border-burgundy/30 text-burgundy px-7 py-3.5 hover:bg-burgundy hover:text-white",
        ghost: "hover:bg-white/10",
      },
      size: { default: "", sm: "text-sm", lg: "text-base", icon: "h-11 w-11" },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
