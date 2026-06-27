import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  variant?: "default" | "retro";
  progressBg?: string;
}

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({ className, value, variant = "default", progressBg = "bg-primary", ...props }, ref) => {
  if (variant === "retro") {
    return (
      <div className="relative inline-block w-full">
        <ProgressPrimitive.Root
          ref={ref}
          className={cn(
            "relative h-4 w-full overflow-hidden bg-secondary",
            className
          )}
          {...props}
        >
          <ProgressPrimitive.Indicator
            className={cn("h-full w-full flex-1 transition-all", progressBg)}
            style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
          />
        </ProgressPrimitive.Root>
        <div className="absolute top-0 left-0 w-full h-1 bg-foreground dark:bg-ring pointer-events-none" />
        <div className="absolute bottom-0 w-full h-1 bg-foreground dark:bg-ring pointer-events-none" />
        <div className="absolute top-1 -left-1 w-1 h-[calc(100%-8px)] bg-foreground dark:bg-ring pointer-events-none" />
        <div className="absolute top-1 -right-1 w-1 h-[calc(100%-8px)] bg-foreground dark:bg-ring pointer-events-none" />
      </div>
    );
  }

  return (
    <ProgressPrimitive.Root
      ref={ref}
      className={cn(
        "relative h-4 w-full overflow-hidden rounded-full bg-secondary",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={cn("h-full w-full flex-1 transition-all", progressBg)}
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  );
});
Progress.displayName = "8BitProgress";

export { Progress };
