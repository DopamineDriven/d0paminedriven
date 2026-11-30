"use client";

import { cn } from "@/lib/utils";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";

function BaseScrollArea({
  className,
  children,
  ...props
}: ScrollAreaPrimitive.Root.Props) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("ui:relative", className)}
      {...props}>
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="ui:focus-visible:ring-ring/50 ui:size-full ui:rounded-[inherit] ui:transition-[color,box-shadow] ui:outline-none ui:focus-visible:ring-[3px] ui:focus-visible:outline-1">
        {children}
      </ScrollAreaPrimitive.Viewport>
      <BaseScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function BaseScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "ui:flex ui:touch-none ui:p-px ui:transition-colors ui:select-none ui:data-horizontal:h-2.5 ui:data-horizontal:flex-col ui:data-horizontal:border-t ui:data-horizontal:border-t-transparent ui:data-vertical:h-full ui:data-vertical:w-2.5 ui:data-vertical:border-l ui:data-vertical:border-l-transparent",
        className
      )}
      {...props}>
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className="ui:bg-border ui:relative ui:flex-1 ui:rounded-full"
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export { BaseScrollArea, BaseScrollBar };
