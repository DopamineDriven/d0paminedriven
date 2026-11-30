"use client";

import type { VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef } from "react";
import { BaseButton } from "@/base/button";
import { BaseInput } from "@/base/input";
import { BaseTextarea } from "@/base/textarea";
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";

function BaseInputGroup({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "ui:group/input-group ui:border-input ui:has-disabled:bg-input/50 ui:has-[[data-slot=input-group-control]:focus-visible]:border-ring ui:has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 ui:has-[[data-slot][aria-invalid=true]]:border-destructive ui:has-[[data-slot][aria-invalid=true]]:ring-destructive/20 ui:dark:bg-input/30 ui:dark:has-disabled:bg-input/80 ui:dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 ui:relative ui:flex ui:h-8 ui:w-full ui:min-w-0 ui:items-center ui:rounded-lg ui:border ui:transition-colors ui:outline-none ui:in-data-[slot=combobox-content]:focus-within:border-inherit ui:in-data-[slot=combobox-content]:focus-within:ring-0 ui:has-disabled:opacity-50 ui:has-[[data-slot=input-group-control]:focus-visible]:ring-3 ui:has-[[data-slot][aria-invalid=true]]:ring-3 ui:has-[>[data-align=block-end]]:h-auto ui:has-[>[data-align=block-end]]:flex-col ui:has-[>[data-align=block-start]]:h-auto ui:has-[>[data-align=block-start]]:flex-col ui:has-[>textarea]:h-auto ui:has-[>[data-align=block-end]]:[&>input]:pt-3 ui:has-[>[data-align=block-start]]:[&>input]:pb-3 ui:has-[>[data-align=inline-end]]:[&>input]:pr-1.5 ui:has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
        className
      )}
      {...props}
    />
  );
}

const baseInputGroupAddonVariants = cva(
  "ui:flex ui:h-auto ui:cursor-text ui:items-center ui:justify-center ui:gap-2 ui:py-1.5 ui:text-sm ui:font-medium ui:text-muted-foreground ui:select-none ui:group-data-[disabled=true]/input-group:opacity-50 ui:[&>kbd]:rounded-[calc(var(--radius)-5px)] ui:[&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "ui:order-first ui:pl-2 ui:has-[>button]:ml-[-0.3rem] ui:has-[>kbd]:ml-[-0.15rem]",
        "inline-end":
          "ui:order-last ui:pr-2 ui:has-[>button]:mr-[-0.3rem] ui:has-[>kbd]:mr-[-0.15rem]",
        "block-start":
          "ui:order-first ui:w-full ui:justify-start ui:px-2.5 ui:pt-2 ui:group-has-[>input]/input-group:pt-2 ui:[.border-b,[class~='ui:border-b']]:pb-2",
        "block-end":
          "ui:order-last ui:w-full ui:justify-start ui:px-2.5 ui:pb-2 ui:group-has-[>input]/input-group:pb-2 ui:[.border-t,[class~='ui:border-t']]:pt-2"
      }
    },
    defaultVariants: {
      align: "inline-start"
    }
  }
);

function BaseInputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: ComponentPropsWithRef<"div"> &
  VariantProps<typeof baseInputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(baseInputGroupAddonVariants({ align }), className)}
      onClick={e => {
        if ((e.target as HTMLElement).closest("button")) {
          return;
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus();
      }}
      {...props}
    />
  );
}

const baseInputGroupButtonVariants = cva(
  "ui:flex ui:items-center ui:gap-2 ui:text-sm ui:shadow-none",
  {
    variants: {
      size: {
        xs: "ui:h-6 ui:gap-1 ui:rounded-[calc(var(--radius)-3px)] ui:px-1.5 ui:[&>svg:not([class*='size-'])]:size-3.5",
        sm: "",
        "icon-xs":
          "ui:size-6 ui:rounded-[calc(var(--radius)-3px)] ui:p-0 ui:has-[>svg]:p-0",
        "icon-sm": "ui:size-8 ui:p-0 ui:has-[>svg]:p-0"
      }
    },
    defaultVariants: {
      size: "xs"
    }
  }
);

function BaseInputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<ComponentPropsWithRef<typeof BaseButton>, "size" | "type"> &
  VariantProps<typeof baseInputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset";
  }) {
  return (
    <BaseButton
      type={type}
      data-size={size}
      variant={variant}
      className={cn(baseInputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
}

function BaseInputGroupText({
  className,
  ...props
}: ComponentPropsWithRef<"span">) {
  return (
    <span
      className={cn(
        "ui:text-muted-foreground ui:flex ui:items-center ui:gap-2 ui:text-sm ui:[&_svg]:pointer-events-none ui:[&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  );
}

function BaseInputGroupInput({
  className,
  ...props
}: ComponentPropsWithRef<"input">) {
  return (
    <BaseInput
      data-slot="input-group-control"
      className={cn(
        "ui:flex-1 ui:rounded-none ui:border-0 ui:bg-transparent ui:shadow-none ui:ring-0 ui:focus-visible:ring-0 ui:disabled:bg-transparent ui:aria-invalid:ring-0 ui:dark:bg-transparent ui:dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  );
}

function BaseInputGroupTextarea({
  className,
  ...props
}: ComponentPropsWithRef<"textarea">) {
  return (
    <BaseTextarea
      data-slot="input-group-control"
      className={cn(
        "ui:flex-1 ui:resize-none ui:rounded-none ui:border-0 ui:bg-transparent ui:py-2 ui:shadow-none ui:ring-0 ui:focus-visible:ring-0 ui:disabled:bg-transparent ui:aria-invalid:ring-0 ui:dark:bg-transparent ui:dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  );
}

export {
  BaseInputGroup,
  BaseInputGroupAddon,
  BaseInputGroupButton,
  BaseInputGroupText,
  BaseInputGroupInput,
  BaseInputGroupTextarea,
  baseInputGroupAddonVariants,
  baseInputGroupButtonVariants
};
