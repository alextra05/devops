import { cn } from "@/lib/utils"
import { ORDER_STEPS, type OrderStatus } from "@/lib/data"
import { Check } from "lucide-react"

export function OrderStatusStepper({ status }: { status: OrderStatus }) {
  const currentIndex = ORDER_STEPS.findIndex((s) => s.key === status)

  return (
    <div className="flex flex-col gap-0">
      {ORDER_STEPS.map((step, i) => {
        const isCompleted = i < currentIndex
        const isCurrent = i === currentIndex
        const isUpcoming = i > currentIndex

        return (
          <div key={step.key} className="flex items-start gap-4">
            {/* Step indicator + connector */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full border-3 border-black font-black transition-colors",
                  isCompleted && "bg-orange-500 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
                  isCurrent && "bg-orange-500 text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] animate-pulse",
                  isUpcoming && "bg-white text-muted-foreground"
                )}
              >
                {isCompleted ? (
                  <Check className="size-5" />
                ) : (
                  <span>{i + 1}</span>
                )}
              </div>
              {/* Connector line */}
              {i < ORDER_STEPS.length - 1 && (
                <div
                  className={cn(
                    "h-10 w-1 rounded-full border-x-2 border-black",
                    i < currentIndex ? "bg-orange-500" : "bg-muted"
                  )}
                />
              )}
            </div>

            {/* Label */}
            <div className="pt-2">
              <p
                className={cn(
                  "font-black leading-tight",
                  isCurrent && "text-orange-500",
                  isCompleted && "text-black",
                  isUpcoming && "text-muted-foreground"
                )}
              >
                {step.label}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
