import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Badge — sober institutional badge.
 * Use for certifications, urgency flags, category tags.
 */
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-overline font-medium uppercase tracking-wider transition-colors",
  {
    variants: {
      variant: {
        default: "bg-secondary-200 text-primary-700 border border-hairline",
        outline: "border border-primary-600 text-primary-600 bg-transparent",
        /** Or — pour certifications uniquement (Décennale, RC pro LU) */
        certif: "bg-secondary-100 text-accent-600 border-b border-certif rounded-none px-2 py-1.5",
        /** Urgence vitrée cassée */
        danger: "bg-danger-50 text-danger-500 border border-danger-500/30",
        /** Statut discret */
        muted: "bg-secondary-200 text-neutral-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };