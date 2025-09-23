import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  gradientEffect?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, gradientEffect = true, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    const gradientColors = [
      "#ff6d1b",
      "#ffee55",
      "#5bff89",
      "#4d8aff",
      "#6b5fff",
      "#ff64f9",
      "#ff6565",
    ];
    const animationSpeed = 2;
    const glowSize = 4;
    const gradientString = gradientColors.join(", ");

    if (gradientEffect) {
      return (
        <>
          <style
            dangerouslySetInnerHTML={{
              __html: `
              .btn-gradient::before {
                content: "";
                background: linear-gradient(90deg, ${gradientString});
                height: 30%;
                width: 80%;
                position: absolute;
                bottom: -20%;
                z-index: -1;
                background-size: 200%;
                animation: gradient-animate ${animationSpeed}s infinite linear;
                filter: blur(calc(${glowSize} * 0.2rem));
              }
    
              .btn-gradient:hover::before {
                animation: gradient-animate ${animationSpeed / 4}s infinite linear;
              }
    
              @keyframes gradient-animate {
                0% {
                  background-position: 0;
                }
                100% {
                  background-position: 200%;
                }
              }
            `,
            }}
          />
          <Comp
            className={cn(buttonVariants({ variant, size, className }), 'btn-gradient', 'relative', 'z-10', 'overflow-hidden')}
            ref={ref}
            {...props}
          />
        </>
      )
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
