"use client";

import { cn } from "@/lib/utils";
import { Switch as BaseSwitchPrimitive } from "@base-ui/react/switch";

function BaseSwitch({
  className,
  size = "default",
  ...props
}: BaseSwitchPrimitive.Root.Props & {
  size?: "sm" | "default";
}) {
  return (
    <BaseSwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "ui:peer ui:group/switch ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:aria-invalid:border-destructive ui:aria-invalid:ring-destructive/20 ui:dark:aria-invalid:border-destructive/50 ui:dark:aria-invalid:ring-destructive/40 ui:data-checked:bg-primary ui:data-unchecked:bg-input ui:dark:data-unchecked:bg-input/80 ui:relative ui:inline-flex ui:shrink-0 ui:items-center ui:rounded-full ui:border ui:border-transparent ui:transition-all ui:outline-none ui:after:absolute ui:after:-inset-x-3 ui:after:-inset-y-2 ui:focus-visible:ring-3 ui:aria-invalid:ring-3 ui:data-disabled:cursor-not-allowed ui:data-disabled:opacity-50 ui:data-[size=default]:h-[18.4px] ui:data-[size=default]:w-8 ui:data-[size=sm]:h-3.5 ui:data-[size=sm]:w-6",
        className
      )}
      {...props}>
      <BaseSwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="ui:bg-background ui:dark:data-checked:bg-primary-foreground ui:dark:data-unchecked:bg-foreground ui:pointer-events-none ui:block ui:rounded-full ui:ring-0 ui:transition-transform ui:group-data-[size=default]/switch:size-4 ui:group-data-[size=sm]/switch:size-3 ui:group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] ui:group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] ui:group-data-[size=default]/switch:data-unchecked:translate-x-0 ui:group-data-[size=sm]/switch:data-unchecked:translate-x-0"
      />
    </BaseSwitchPrimitive.Root>
  );
}

export { BaseSwitch };
