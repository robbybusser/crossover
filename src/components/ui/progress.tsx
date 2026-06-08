import * as React from "react"
import { cn } from "#/lib/utils"

function Progress({ value = 0, className, ...props }: React.ComponentProps<"div"> & { value?: number }) {
  return (
    <div className={cn("relative h-2 w-full overflow-hidden rounded-full bg-[#1F1F1F]", className)} {...props}>
      <div
        className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}

export { Progress }
