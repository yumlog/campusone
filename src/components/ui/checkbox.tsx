"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer size-5 shrink-0 rounded-[4px] border-2 border-input bg-transparent transition-colors outline-none",
        "hover:border-foreground",
        "disabled:cursor-not-allowed disabled:opacity-40",
        "data-[state=checked]:border-lime data-[state=checked]:bg-lime data-[state=checked]:text-lime-foreground",
        "data-[state=indeterminate]:border-lime data-[state=indeterminate]:bg-lime data-[state=indeterminate]:text-lime-foreground",
        "aria-invalid:border-destructive",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <CheckIcon className="size-3.5" strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
