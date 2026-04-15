import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

interface StepperProps {
  steps: string[]
  currentStep: number // 0-indexed
  className?: string
}

function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn("flex items-start w-full", className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep
        const isCurrent = index === currentStep

        return (
          <div key={index} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  "flex size-9 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors shrink-0",
                  isCompleted && "border-lime bg-lime text-lime-foreground",
                  isCurrent && "border-foreground bg-transparent text-foreground",
                  !isCompleted && !isCurrent && "border-border bg-transparent text-muted-foreground"
                )}
              >
                {isCompleted ? <CheckIcon className="size-4" /> : <span>{index + 1}</span>}
              </div>
              <span
                className={cn(
                  "text-xs font-semibold uppercase text-center leading-tight max-w-16",
                  isCurrent && "text-foreground",
                  !isCurrent && "text-muted-foreground"
                )}
              >
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-px mx-1 mb-6 transition-colors",
                  isCompleted ? "bg-lime" : "bg-border"
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

export { Stepper }
