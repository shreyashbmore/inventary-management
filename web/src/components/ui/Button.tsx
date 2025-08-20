"use client";
import clsx from "clsx";
import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  const styles = {
    primary: "bg-black text-white hover:bg-neutral-800",
    secondary: "bg-white text-black border hover:bg-neutral-50",
    ghost: "bg-transparent hover:bg-neutral-100",
  }[variant];
  return (
    <button
      {...props}
      className={clsx(
        "inline-flex items-center justify-center rounded px-4 py-2 text-sm font-medium border border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
        styles,
        className,
      )}
    />
  );
}

