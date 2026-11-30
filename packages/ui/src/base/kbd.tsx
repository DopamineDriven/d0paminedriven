import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

function BaseKbd({ className, ...props }: ComponentPropsWithRef<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "ui:bg-muted ui:text-muted-foreground ui:in-data-[slot=tooltip-content]:bg-background/20 ui:in-data-[slot=tooltip-content]:text-background ui:dark:in-data-[slot=tooltip-content]:bg-background/10 ui:pointer-events-none ui:inline-flex ui:h-5 ui:w-fit ui:min-w-5 ui:items-center ui:justify-center ui:gap-1 ui:rounded-sm ui:px-1 ui:font-[inherit] ui:text-xs ui:font-medium ui:select-none ui:[&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    />
  );
}

function BaseKbdGroup({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("ui:inline-flex ui:items-center ui:gap-1", className)}
      {...props}
    />
  );
}

export { BaseKbd, BaseKbdGroup };
