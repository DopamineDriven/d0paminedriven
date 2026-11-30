"use client";

import { cn } from "@/lib/utils";
import { Radio as BaseRadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroupPrimitive } from "@base-ui/react/radio-group";

function BaseRadioGroup({
  className,
  ...props
}: BaseRadioGroupPrimitive.Props) {
  return (
    <BaseRadioGroupPrimitive
      data-slot="radio-group"
      className={cn("ui:grid ui:w-full ui:gap-2", className)}
      {...props}
    />
  );
}

function BaseRadioGroupItem({
  className,
  ...props
}: BaseRadioPrimitive.Root.Props) {
  return (
    <BaseRadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "ui:group/radio-group-item ui:peer ui:border-input ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:aria-invalid:border-destructive ui:aria-invalid:ring-destructive/20 ui:aria-invalid:aria-checked:border-primary ui:dark:bg-input/30 ui:dark:aria-invalid:border-destructive/50 ui:dark:aria-invalid:ring-destructive/40 ui:data-checked:border-primary ui:data-checked:bg-primary ui:data-checked:text-primary-foreground ui:dark:data-checked:bg-primary ui:relative ui:flex ui:aspect-square ui:size-4 ui:shrink-0 ui:rounded-full ui:border ui:outline-none ui:after:absolute ui:after:-inset-x-3 ui:after:-inset-y-2 ui:focus-visible:ring-3 ui:disabled:cursor-not-allowed ui:disabled:opacity-50 ui:aria-invalid:ring-3",
        className
      )}
      {...props}>
      <BaseRadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="ui:flex ui:size-4 ui:items-center ui:justify-center">
        <span className="ui:bg-primary-foreground ui:absolute ui:top-1/2 ui:left-1/2 ui:size-2 ui:-translate-x-1/2 ui:-translate-y-1/2 ui:rounded-full" />
      </BaseRadioPrimitive.Indicator>
    </BaseRadioPrimitive.Root>
  );
}

export { BaseRadioGroup, BaseRadioGroupItem };
