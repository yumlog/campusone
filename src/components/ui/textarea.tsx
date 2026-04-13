import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-30 w-full border border-input bg-background px-4 py-3 text-[15px] text-foreground transition-[color,box-shadow] outline-none",
        "placeholder:text-muted-foreground",
        "hover:border-primary",
        "read-only:bg-muted/60 read-only:cursor-default read-only:hover:border-input",
        "disabled:bg-muted disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        "aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
