"use client";

import type { VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";

const badgeVariants = cva(
  "ui:inline-flex ui:items-center ui:justify-center ui:rounded-md ui:border ui:px-2 ui:py-0.5 ui:text-xs ui:font-medium ui:w-fit ui:whitespace-nowrap ui:shrink-0 ui:[&>svg]:size-3 ui:gap-1 ui:[&>svg]:pointer-events-none ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:focus-visible:ring-[3px] ui:aria-invalid:ring-destructive/20 ui:dark:aria-invalid:ring-destructive/40 ui:aria-invalid:border-destructive ui:transition-[color,box-shadow] ui:overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "ui:border-transparent ui:bg-primary ui:text-primary-foreground ui:[a&]:hover:bg-primary/90",
        secondary:
          "ui:border-transparent ui:bg-secondary ui:text-secondary-foreground ui:[a&]:hover:bg-secondary/90",
        destructive:
          "ui:border-transparent ui:bg-destructive ui:text-white ui:[a&]:hover:bg-destructive/90 ui:focus-visible:ring-destructive/20 ui:dark:focus-visible:ring-destructive/40 ui:dark:bg-destructive/60",
        outline:
          "ui:text-foreground ui:[a&]:hover:bg-accent ui:[a&]:hover:text-accent-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)
interface BadgeProps
  extends ComponentPropsWithRef<"span">,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean;
}

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants, type BadgeProps };
