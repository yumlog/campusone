import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 border border-input bg-background px-4 py-3 text-[15px] text-foreground transition-[color,box-shadow] outline-none",
        "placeholder:text-muted-foreground",
        "hover:border-primary",
        "read-only:bg-muted/60 read-only:cursor-default read-only:hover:border-input",
        "disabled:bg-muted disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        "aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
