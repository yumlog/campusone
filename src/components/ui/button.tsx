import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-bold uppercase tracking-wide transition-all duration-200 outline-none cursor-pointer disabled:pointer-events-none disabled:opacity-40 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground rounded-[200px] border-none hover:bg-primary-hover active:bg-primary-active",
        destructive:
          "bg-destructive text-destructive-foreground rounded-[200px] border-none hover:bg-destructive-hover active:bg-destructive-active",
        outline:
          "bg-background text-foreground rounded-[200px] border border-foreground hover:bg-muted active:bg-accent",
        secondary:
          "bg-muted text-foreground rounded-[200px] border-none hover:bg-accent active:bg-border",
        ghost:
          "bg-transparent text-foreground border-none hover:text-lime active:text-lime",
        link: "text-foreground underline-offset-4 hover:underline border-none bg-transparent",
      },
      size: {
        sm: "h-10 px-5 text-sm",
        default: "h-14 px-8 text-lg",
        lg: "h-14 px-10 text-lg",
        icon: "size-14 rounded-[200px]",
        "icon-sm": "size-10 rounded-[200px]",
        "icon-lg": "size-14 rounded-[200px]",
        circle:
          "size-[140px] rounded-full text-2xl shadow-halo hover:shadow-halo-hover",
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
