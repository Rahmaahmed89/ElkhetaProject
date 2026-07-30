import { forwardRef } from "react"

import { cn } from "@/lib/utils"

const Card = forwardRef(function Card({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-2xl border border-border/60 bg-card text-card-foreground shadow-xl shadow-black/10 pt-10",
        className,
      )}
      {...props}
    />
  )
})

const CardHeader = forwardRef(function CardHeader({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn("flex flex-col gap-1.5 p-6 sm:p-8", className)}
      {...props}
    />
  )
})

const CardTitle = forwardRef(function CardTitle({ className, ...props }, ref) {
  return (
    <p
      ref={ref}
      className={cn(
        "text-center text-xl font-bold tracking-tight text-balance",
        className,
      )}
      {...props}
    />
  )
})

const CardContent = forwardRef(function CardContent({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn("p-6 pt-0 sm:p-8 sm:pt-0", className)}
      {...props}
    />
  )
})

export { Card, CardHeader, CardTitle, CardContent }
