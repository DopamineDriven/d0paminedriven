"use client";

import type { ComponentPropsWithRef } from "react";
import { BaseButton } from "@/base/button";
import { cn } from "@/lib/utils";
import { AlertDialog as BaseAlertDialogPrimitive } from "@base-ui/react/alert-dialog";

function BaseAlertDialog({ ...props }: BaseAlertDialogPrimitive.Root.Props) {
  return <BaseAlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

function BaseAlertDialogTrigger({
  ...props
}: BaseAlertDialogPrimitive.Trigger.Props) {
  return (
    <BaseAlertDialogPrimitive.Trigger
      data-slot="alert-dialog-trigger"
      {...props}
    />
  );
}

function BaseAlertDialogPortal({
  ...props
}: BaseAlertDialogPrimitive.Portal.Props) {
  return (
    <BaseAlertDialogPrimitive.Portal
      data-slot="alert-dialog-portal"
      {...props}
    />
  );
}

function BaseAlertDialogOverlay({
  className,
  ...props
}: BaseAlertDialogPrimitive.Backdrop.Props) {
  return (
    <BaseAlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      className={cn(
        "ui:data-open:animate-in ui:data-open:fade-in-0 ui:data-closed:animate-out ui:data-closed:fade-out-0 ui:fixed ui:inset-0 ui:isolate ui:z-50 ui:bg-black/10 ui:duration-100 ui:supports-backdrop-filter:backdrop-blur-xs",
        className
      )}
      {...props}
    />
  );
}

function BaseAlertDialogContent({
  className,
  size = "default",
  ...props
}: BaseAlertDialogPrimitive.Popup.Props & {
  size?: "default" | "sm";
}) {
  return (
    <BaseAlertDialogPortal>
      <BaseAlertDialogOverlay />
      <BaseAlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        data-size={size}
        className={cn(
          "ui:group/alert-dialog-content ui:bg-popover ui:text-popover-foreground ui:ring-foreground/10 ui:data-open:animate-in ui:data-open:fade-in-0 ui:data-open:zoom-in-95 ui:data-closed:animate-out ui:data-closed:fade-out-0 ui:data-closed:zoom-out-95 ui:fixed ui:top-1/2 ui:left-1/2 ui:z-50 ui:grid ui:w-full ui:-translate-x-1/2 ui:-translate-y-1/2 ui:gap-4 ui:rounded-xl ui:p-4 ui:ring-1 ui:duration-100 ui:outline-none ui:data-[size=default]:max-w-xs ui:data-[size=sm]:max-w-xs ui:data-[size=default]:sm:max-w-sm",
          className
        )}
        {...props}
      />
    </BaseAlertDialogPortal>
  );
}

function BaseAlertDialogHeader({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "ui:grid ui:grid-rows-[auto_1fr] ui:place-items-center ui:gap-1.5 ui:text-center ui:has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] ui:has-data-[slot=alert-dialog-media]:gap-x-4 ui:sm:group-data-[size=default]/alert-dialog-content:place-items-start ui:sm:group-data-[size=default]/alert-dialog-content:text-left ui:sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
        className
      )}
      {...props}
    />
  );
}

function BaseAlertDialogFooter({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "ui:bg-muted/50 ui:-mx-4 ui:-mb-4 ui:flex ui:flex-col-reverse ui:gap-2 ui:rounded-b-xl ui:border-t ui:p-4 ui:group-data-[size=sm]/alert-dialog-content:grid ui:group-data-[size=sm]/alert-dialog-content:grid-cols-2 ui:sm:flex-row ui:sm:justify-end",
        className
      )}
      {...props}
    />
  );
}

function BaseAlertDialogMedia({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(
        "ui:bg-muted ui:mb-2 ui:inline-flex ui:size-10 ui:items-center ui:justify-center ui:rounded-md ui:sm:group-data-[size=default]/alert-dialog-content:row-span-2 ui:*:[svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    />
  );
}

function BaseAlertDialogTitle({
  className,
  ...props
}: ComponentPropsWithRef<typeof BaseAlertDialogPrimitive.Title>) {
  return (
    <BaseAlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(
        "cn-font-heading ui:text-base ui:font-medium ui:sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
        className
      )}
      {...props}
    />
  );
}

function BaseAlertDialogDescription({
  className,
  ...props
}: ComponentPropsWithRef<typeof BaseAlertDialogPrimitive.Description>) {
  return (
    <BaseAlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(
        "ui:text-muted-foreground ui:*:[a]:hover:text-foreground ui:text-sm ui:text-balance ui:md:text-pretty ui:*:[a]:underline ui:*:[a]:underline-offset-3",
        className
      )}
      {...props}
    />
  );
}

function BaseAlertDialogAction({
  className,
  ...props
}: ComponentPropsWithRef<typeof BaseButton>) {
  return (
    <BaseButton
      data-slot="alert-dialog-action"
      className={cn(className)}
      {...props}
    />
  );
}

function BaseAlertDialogCancel({
  className,
  variant = "outline",
  size = "default",
  ...props
}: BaseAlertDialogPrimitive.Close.Props &
  Pick<ComponentPropsWithRef<typeof BaseButton>, "variant" | "size">) {
  return (
    <BaseAlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      className={cn(className)}
      render={<BaseButton variant={variant} size={size} />}
      {...props}
    />
  );
}

export {
  BaseAlertDialog,
  BaseAlertDialogAction,
  BaseAlertDialogCancel,
  BaseAlertDialogContent,
  BaseAlertDialogDescription,
  BaseAlertDialogFooter,
  BaseAlertDialogHeader,
  BaseAlertDialogMedia,
  BaseAlertDialogOverlay,
  BaseAlertDialogPortal,
  BaseAlertDialogTitle,
  BaseAlertDialogTrigger
};
