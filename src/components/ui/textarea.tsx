import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-30 w-full rounded-sm border border-input bg-accent px-5 py-4 text-base font-medium text-foreground transition-all duration-200 outline-none",
        "placeholder:text-muted-foreground",
        "hover:border-foreground",
        "focus:border-foreground focus:shadow-[0_0_0_2px_rgba(255,255,255,0.15)]",
        "read-only:bg-muted read-only:cursor-default read-only:hover:border-input",
        "disabled:bg-muted disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        "aria-invalid:border-destructive aria-invalid:focus:shadow-[0_0_0_2px_rgba(242,48,69,0.25)]",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
