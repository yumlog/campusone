import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-14 w-full min-w-0 rounded-sm border border-input bg-accent px-5 py-4 text-base font-medium text-foreground transition-all duration-200 outline-none",
        "placeholder:text-muted-foreground",
        "hover:border-foreground",
        "focus:border-foreground focus:shadow-[0_0_0_2px_rgba(255,255,255,0.15)]",
        "read-only:bg-muted read-only:cursor-default read-only:hover:border-input",
        "disabled:bg-muted disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        "aria-invalid:border-destructive aria-invalid:focus:shadow-[0_0_0_2px_rgba(242,48,69,0.25)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
