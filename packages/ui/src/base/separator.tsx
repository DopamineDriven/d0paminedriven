"use client";

import { cn } from "@/lib/utils";
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";

function BaseSeparator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "ui:bg-border ui:shrink-0 ui:data-horizontal:h-px ui:data-horizontal:w-full ui:data-vertical:w-px ui:data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  );
}

export { BaseSeparator };
