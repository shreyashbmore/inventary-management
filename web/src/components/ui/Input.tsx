import clsx from "clsx";
import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: Props) {
  return (
    <input
      {...props}
      className={clsx(
        "w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black",
        className,
      )}
    />
  );
}

