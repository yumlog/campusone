import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-sm px-3 py-1 text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default:
          "bg-lime text-lime-foreground",
        secondary:
          "bg-accent text-prose",
        destructive:
          "bg-destructive text-destructive-foreground",
        outline:
          "bg-transparent text-foreground ring-1 ring-inset ring-input",
        ghost:
          "bg-transparent text-prose",
        success:
          "bg-success-muted text-success font-bold",
        warning:
          "bg-warning-muted text-warning font-bold",
        error:
          "bg-error-muted text-destructive font-bold",
        info:
          "bg-info-muted text-info font-bold",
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
