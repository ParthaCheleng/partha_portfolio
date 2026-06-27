import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div className="relative inline-block w-full">
    <div
      ref={ref}
      className={cn(
        "retro bg-card text-card-foreground shadow-sm p-6",
        className
      )}
      {...props}
    />
    <div className="absolute top-0 left-0 w-full h-1.5 bg-foreground dark:bg-ring pointer-events-none" />
    <div className="absolute bottom-0 w-full h-1.5 bg-foreground dark:bg-ring pointer-events-none" />
    <div className="absolute top-1.5 -left-1.5 w-1.5 h-[calc(50%)] bg-foreground dark:bg-ring pointer-events-none" />
    <div className="absolute bottom-1.5 -left-1.5 w-1.5 h-[calc(50%)] bg-foreground dark:bg-ring pointer-events-none" />
    <div className="absolute top-1.5 -right-1.5 w-1.5 h-[calc(50%)] bg-foreground dark:bg-ring pointer-events-none" />
    <div className="absolute bottom-1.5 -right-1.5 w-1.5 h-[calc(50%)] bg-foreground dark:bg-ring pointer-events-none" />
  </div>
));
Card.displayName = "8BitCard";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "8BitCardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "retro text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "8BitCardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("retro text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "8BitCardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "8BitCardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "8BitCardFooter";

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
};
