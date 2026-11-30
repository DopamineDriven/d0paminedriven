"use client";

import type { ComponentPropsWithRef } from "react";
import { BaseButton } from "@/base/button";
import { X } from "@/icons/x";
import { cn } from "@/lib/utils";
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";

function BaseSheet<const T = unknown>({
  ...props
}: SheetPrimitive.Root.Props<T>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function BaseSheetTrigger<const T = unknown>({
  ...props
}: SheetPrimitive.Trigger.Props<T>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function BaseSheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function BaseSheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function BaseSheetOverlay({
  className,
  ...props
}: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "ui:fixed ui:inset-0 ui:z-50 ui:bg-black/10 ui:transition-opacity ui:duration-150 ui:data-ending-style:opacity-0 ui:data-starting-style:opacity-0 ui:supports-backdrop-filter:backdrop-blur-xs",
        className
      )}
      {...props}
    />
  );
}

function BaseSheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: "top" | "right" | "bottom" | "left";
  showCloseButton?: boolean;
}) {
  return (
    <BaseSheetPortal>
      <BaseSheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "ui:bg-popover ui:text-popover-foreground ui:fixed ui:z-50 ui:flex ui:flex-col ui:gap-4 ui:bg-clip-padding ui:text-sm ui:shadow-lg ui:transition ui:duration-200 ui:ease-in-out ui:data-ending-style:opacity-0 ui:data-starting-style:opacity-0 ui:data-[side=bottom]:inset-x-0 ui:data-[side=bottom]:bottom-0 ui:data-[side=bottom]:h-auto ui:data-[side=bottom]:border-t ui:data-[side=bottom]:data-ending-style:translate-y-10 ui:data-[side=bottom]:data-starting-style:translate-y-10 ui:data-[side=left]:inset-y-0 ui:data-[side=left]:left-0 ui:data-[side=left]:h-full ui:data-[side=left]:w-3/4 ui:data-[side=left]:border-r ui:data-[side=left]:data-ending-style:-translate-x-10 ui:data-[side=left]:data-starting-style:-translate-x-10 ui:data-[side=right]:inset-y-0 ui:data-[side=right]:right-0 ui:data-[side=right]:h-full ui:data-[side=right]:w-3/4 ui:data-[side=right]:border-l ui:data-[side=right]:data-ending-style:translate-x-10 ui:data-[side=right]:data-starting-style:translate-x-10 ui:data-[side=top]:inset-x-0 ui:data-[side=top]:top-0 ui:data-[side=top]:h-auto ui:data-[side=top]:border-b ui:data-[side=top]:data-ending-style:-translate-y-10 ui:data-[side=top]:data-starting-style:-translate-y-10 ui:data-[side=left]:sm:max-w-sm ui:data-[side=right]:sm:max-w-sm",
          className
        )}
        {...props}>
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <BaseButton
                variant="ghost"
                className="ui:absolute ui:top-3 ui:right-3"
                size="icon-sm">
                <X />
                <span className="ui:sr-only">Close</span>
              </BaseButton>
            }
          />
        )}
      </SheetPrimitive.Popup>
    </BaseSheetPortal>
  );
}

function BaseSheetHeader({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("ui:flex ui:flex-col ui:gap-0.5 ui:p-4", className)}
      {...props}
    />
  );
}

function BaseSheetFooter({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("ui:mt-auto ui:flex ui:flex-col ui:gap-2 ui:p-4", className)}
      {...props}
    />
  );
}

function BaseSheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "cn-font-heading ui:text-foreground ui:text-base ui:font-medium",
        className
      )}
      {...props}
    />
  );
}

function BaseSheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("ui:text-muted-foreground ui:text-sm", className)}
      {...props}
    />
  );
}

export {
  BaseSheet,
  BaseSheetTrigger,
  BaseSheetClose,
  BaseSheetContent,
  BaseSheetHeader,
  BaseSheetFooter,
  BaseSheetTitle,
  BaseSheetDescription
};
