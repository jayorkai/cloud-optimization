import * as React from "react"
import { cn } from "@/lib/utils"

function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col gap-0 overflow-hidden rounded-[20px] bg-white p-6 text-card-foreground shadow-sm border border-gray-100",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ 
  className, 
  icon: Icon, // Added Icon prop
  iconClassName,
  ...props 
}: React.ComponentProps<"div"> & { icon?: React.ElementType; iconClassName?: string }) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "flex items-start justify-between mb-4",
        className
      )}
      {...props}
    >
      <div className="flex flex-col gap-1.5">
        {props.children}
      </div>
      {Icon && (
        <div className={cn(
          "p-2.5 rounded-xl bg-gray-50 text-gray-500", 
          iconClassName
        )}>
          <Icon size={20} />
        </div>
      )}
    </div>
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-[15px] font-medium text-gray-500 tracking-tight",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

// Custom component for the big number
function CardMetric({ className, ...props }: React.ComponentProps<"div">) {
    return (
      <div
        className={cn("text-[28px] font-bold text-slate-900 leading-none", className)}
        {...props}
      />
    )
}

// Custom component for the footer/trend line
function CardTrend({ 
    className, 
    trend, 
    label, 
    isPositive 
}: { className?: string; trend: string; label: string; isPositive?: boolean }) {
  return (
    <div className={cn("flex items-center gap-1.5 text-[13px] font-medium", className)}>
      <span className={isPositive ? "text-emerald-500" : "text-rose-500"}>
        {trend}
      </span>
      <span className="text-gray-400 uppercase tracking-wider text-[11px] font-bold">
        {label}
      </span>
    </div>
  )
}

export {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardMetric,
  CardTrend
}