import * as React from "react"
import { cn } from "@/lib/utils"

const Progress = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value?: number; max?: number }
>(({ className, value = 0, max = 100, ...props }, ref) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  const getColorClass = (percent: number) => {
    if (percent < 30) return "bg-red-500"
    if (percent < 50) return "bg-orange-500"
    if (percent < 90) return "bg-blue-500"
    return "bg-green-500"
  }

  return (
    <div
      ref={ref}
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800",
        className
      )}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      {...props}
    >
      <div
        className={cn(
          "relative h-full w-full flex-1 transition-all duration-300 ease-in-out overflow-hidden",
          getColorClass(percentage)
        )}
        style={{ transform: `translateX(-${100 - percentage}%)` }}
      >
        <div
          className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] dark:bg-[linear-gradient(45deg,rgba(0,0,0,0.15)_25%,transparent_25%,transparent_50%,rgba(0,0,0,0.15)_50%,rgba(0,0,0,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem]"
          style={{ animation: "progress-stripe 1s linear infinite" }}
        />
        <style>{`
          @keyframes progress-stripe {
            from { background-position: 1rem 0; }
            to { background-position: 0 0; }
          }
        `}</style>
      </div>
    </div>
  )
})
Progress.displayName = "Progress"

export { Progress }
