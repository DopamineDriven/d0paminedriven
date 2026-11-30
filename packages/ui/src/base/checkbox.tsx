"use client";

import { Check } from "@/icons/check";
import { cn } from "@/lib/utils";
import { Checkbox as BaseCheckboxPrimitive } from "@base-ui/react/checkbox";

function BaseCheckbox({
  className,
  ...props
}: BaseCheckboxPrimitive.Root.Props) {
  return (
    <BaseCheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "ui:peer ui:border-input ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:aria-invalid:border-destructive ui:aria-invalid:ring-destructive/20 ui:aria-invalid:aria-checked:border-primary ui:dark:bg-input/30 ui:dark:aria-invalid:border-destructive/50 ui:dark:aria-invalid:ring-destructive/40 ui:data-checked:border-primary ui:data-checked:bg-primary ui:data-checked:text-primary-foreground ui:dark:data-checked:bg-primary ui:relative ui:flex ui:size-4 ui:shrink-0 ui:items-center ui:justify-center ui:rounded-sm ui:border ui:transition-colors ui:outline-none ui:group-has-disabled/field:opacity-50 ui:after:absolute ui:after:-inset-x-3 ui:after:-inset-y-2 ui:focus-visible:ring-3 ui:disabled:cursor-not-allowed ui:disabled:opacity-50 ui:aria-invalid:ring-3",
        className
      )}
      {...props}>
      <BaseCheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="ui:grid ui:place-content-center ui:text-current ui:transition-none ui:[&>svg]:size-3.5">
        <Check />
      </BaseCheckboxPrimitive.Indicator>
    </BaseCheckboxPrimitive.Root>
  );
}

export { BaseCheckbox };
