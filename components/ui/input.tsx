import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Input — institutional-style input.
 * Border hairline, focus: primary-600 + shadow-focus ring.
 */
const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-md border border-hairline bg-secondary-100 px-4 py-2",
          "text-body font-body text-neutral-700 placeholder:text-neutral-500",
          "transition-colors duration-100 ease-out-soft",
          "focus:outline-none focus:border-primary-600 focus:shadow-focus",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };