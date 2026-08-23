import * as React from "react";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "success" | "warning" | "neutral";
};

export function Badge({ className = "", variant = "default", ...props }: BadgeProps) {
  const classes = [
    "inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]",
    variant === "default" && "border-blue-200 bg-blue-50 text-blue-700",
    variant === "success" && "border-emerald-200 bg-emerald-50 text-emerald-700",
    variant === "warning" && "border-amber-200 bg-amber-50 text-amber-700",
    variant === "neutral" && "border-slate-200 bg-slate-100 text-slate-700",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={classes} {...props} />;
}