import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-colors [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground",
        secondary:
          "bg-accent text-prose",
        destructive:
          "bg-destructive text-destructive-foreground",
        outline:
          "bg-transparent text-foreground ring-1 ring-inset ring-input",
        ghost:
          "bg-transparent text-prose",
        /* Status chips — uppercase, 11px */
        success:
          "bg-success-muted text-success text-[11px] font-semibold uppercase tracking-wide",
        warning:
          "bg-warning-muted text-warning text-[11px] font-semibold uppercase tracking-wide",
        error:
          "bg-error-muted text-destructive text-[11px] font-semibold uppercase tracking-wide",
        info:
          "bg-info-muted text-info text-[11px] font-semibold uppercase tracking-wide",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
