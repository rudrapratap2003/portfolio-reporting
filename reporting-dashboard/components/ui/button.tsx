import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
};

export function Button({ className = "", variant = "default", size = "default", ...props }: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
    size === "sm" && "h-8 px-3",
    size === "lg" && "h-10 px-4",
    size === "default" && "h-9 px-3",
    variant === "default" && "bg-slate-900 text-white hover:bg-slate-800",
    variant === "secondary" && "bg-slate-100 text-slate-900 hover:bg-slate-200",
    variant === "outline" && "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
    variant === "ghost" && "text-slate-700 hover:bg-slate-100",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <button className={classes} {...props} />;
}