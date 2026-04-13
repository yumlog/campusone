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
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "flex size-8 items-center justify-center border-2 text-sm font-medium transition-colors shrink-0",
                  isCompleted && "border-primary bg-primary text-primary-foreground",
                  isCurrent && "border-primary bg-background text-primary",
                  !isCompleted && !isCurrent && "border-border bg-background text-muted-foreground"
                )}
              >
                {isCompleted ? <CheckIcon className="size-4" /> : <span>{index + 1}</span>}
              </div>
              <span
                className={cn(
                  "text-xs text-center leading-tight max-w-16",
                  isCurrent && "text-foreground font-medium",
                  !isCurrent && "text-muted-foreground"
                )}
              >
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-px mx-1 mb-5 transition-colors",
                  isCompleted ? "bg-primary" : "bg-border"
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
