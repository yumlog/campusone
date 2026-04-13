import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap text-[15px] font-semibold transition-colors outline-none disabled:pointer-events-none disabled:opacity-40 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground border border-primary hover:bg-primary-hover active:bg-primary-active",
        destructive:
          "bg-destructive text-destructive-foreground border border-destructive hover:bg-destructive-hover active:bg-destructive-active",
        outline:
          "bg-transparent text-primary border border-input hover:bg-muted active:bg-border",
        secondary:
          "bg-transparent text-primary border border-input hover:bg-muted active:bg-border",
        ghost:
          "bg-transparent text-primary border-none hover:bg-muted active:bg-border",
        link: "text-primary underline-offset-4 hover:underline border-none bg-transparent",
      },
      size: {
        sm: "h-8 px-4 py-2 text-[13px]",
        default: "h-[42px] px-6 py-3",
        lg: "h-12 px-9 py-4 text-[17px]",
        icon: "size-[42px]",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
