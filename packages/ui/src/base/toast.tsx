"use client";

import type { JSX } from "react";
import { BaseButton } from "@/base/button";
import { CircleCheck } from "@/icons/circle-check";
import { Info } from "@/icons/info";
import { Loader } from "@/icons/loader";
import { OctagonX } from "@/icons/octagon-x";
import { TriangleAlert } from "@/icons/triangle-alert";
import { X } from "@/icons/x";
import { cn } from "@/lib/utils";
import { Toast as BaseToastPrimitive } from "@base-ui/react/toast";

const toast = BaseToastPrimitive.createToastManager();

function BaseToastProvider({ ...props }: BaseToastPrimitive.Provider.Props) {
  return <BaseToastPrimitive.Provider {...props} />;
}

function BaseToastPortal({ ...props }: BaseToastPrimitive.Portal.Props) {
  return <BaseToastPrimitive.Portal data-slot="toast-portal" {...props} />;
}

function BaseToastViewport({
  className,
  ...props
}: BaseToastPrimitive.Viewport.Props) {
  return (
    <BaseToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={cn(
        "ui:pointer-events-none ui:fixed ui:inset-x-4 ui:bottom-4 ui:z-50 ui:mx-auto ui:w-auto ui:max-w-sm ui:outline-none ui:sm:right-4 ui:sm:left-auto ui:sm:mx-0 ui:sm:w-full",
        className
      )}
      {...props}
    />
  );
}

function BaseToast({ className, ...props }: BaseToastPrimitive.Root.Props) {
  return (
    <BaseToastPrimitive.Root
      data-slot="toast"
      className={cn(
        "ui:group/toast ui:bg-popover ui:text-popover-foreground ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:pointer-events-auto ui:absolute ui:right-0 ui:bottom-0 ui:z-[calc(1000-var(--toast-index))] ui:w-full ui:origin-bottom ui:rounded-2xl ui:border ui:shadow-lg ui:will-change-transform ui:outline-none ui:select-none ui:focus-visible:ring-[3px]",
        "ui:[--gap:0.75rem] ui:[--height:var(--toast-frontmost-height,var(--toast-height))] ui:[--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] ui:[--peek:0.75rem] ui:[--scale:calc(max(0,1-(var(--toast-index)*0.1)))] ui:[--shrink:calc(1-var(--scale))]",
        "ui:h-(--height) ui:transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] ui:[transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms]",
        "ui:after:absolute ui:after:top-full ui:after:left-0 ui:after:h-[calc(var(--gap)+1px)] ui:after:w-full ui:after:content-['']",
        "ui:data-expanded:h-(--toast-height) ui:data-expanded:transform-[translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
        "ui:data-limited:opacity-0 ui:data-starting-style:transform-[translateY(150%)]",
        "ui:[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:transform-[translateY(150%)]",
        "ui:data-ending-style:data-[swipe-direction=down]:transform-[translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        "ui:data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
        "ui:data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
        "ui:data-ending-style:data-[swipe-direction=up]:transform-[translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        "ui:data-expanded:data-ending-style:data-[swipe-direction=down]:transform-[translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        "ui:data-expanded:data-ending-style:data-[swipe-direction=left]:transform-[translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))]",
        "ui:data-expanded:data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
        "ui:data-expanded:data-ending-style:data-[swipe-direction=up]:transform-[translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        className
      )}
      {...props}
    />
  );
}

function BaseToastContent({
  className,
  ...props
}: BaseToastPrimitive.Content.Props) {
  return (
    <BaseToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        "ui:flex ui:h-full ui:items-center ui:gap-3 ui:overflow-hidden ui:p-4 ui:transition-opacity ui:duration-250 ui:ease-[cubic-bezier(0.22,1,0.36,1)] ui:data-behind:opacity-0 ui:data-expanded:opacity-100",
        className
      )}
      {...props}
    />
  );
}

function BaseToastTitle({
  className,
  ...props
}: BaseToastPrimitive.Title.Props) {
  return (
    <BaseToastPrimitive.Title
      data-slot="toast-title"
      className={cn("ui:text-sm ui:font-medium", className)}
      {...props}
    />
  );
}

function BaseToastDescription({
  className,
  ...props
}: BaseToastPrimitive.Description.Props) {
  return (
    <BaseToastPrimitive.Description
      data-slot="toast-description"
      className={cn("ui:text-muted-foreground ui:text-sm", className)}
      {...props}
    />
  );
}

function BaseToastAction({
  className,
  render = <BaseButton variant="outline" size="sm" />,
  ...props
}: BaseToastPrimitive.Action.Props) {
  return (
    <BaseToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn("ui:shrink-0", className)}
      {...props}
    />
  );
}

function BaseToastClose({
  className,
  children,
  render = <BaseButton variant="ghost" size="icon-sm" />,
  ...props
}: BaseToastPrimitive.Close.Props) {
  return (
    <BaseToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close toast"
      render={render}
      className={cn(
        "ui:text-muted-foreground ui:hover:text-foreground ui:relative ui:shrink-0 ui:after:absolute ui:after:-inset-2 ui:after:content-['']",
        className
      )}
      {...props}>
      {children ?? <X aria-hidden="true" />}
    </BaseToastPrimitive.Close>
  );
}

function BaseToastIcon({ type }: { type: string | undefined }) {
  let icon: JSX.Element | null = null;

  if (type === "success") {
    icon = <CircleCheck aria-hidden="true" />;
  }

  if (type === "info") {
    icon = <Info aria-hidden="true" />;
  }

  if (type === "warning") {
    icon = <TriangleAlert aria-hidden="true" />;
  }

  if (type === "error") {
    icon = <OctagonX className="ui:text-destructive" aria-hidden="true" />;
  }

  if (type === "loading") {
    icon = <Loader className="ui:animate-spin" aria-hidden="true" />;
  }

  if (!icon) {
    return null;
  }

  return (
    <span
      data-slot="toast-icon"
      className="ui:shrink-0 ui:[&_svg]:pointer-events-none ui:[&_svg:not([class*='size-'])]:size-4">
      {icon}
    </span>
  );
}

function BaseToastList() {
  const { toasts } = BaseToastPrimitive.useToastManager();

  return toasts.map(toastItem => (
    <BaseToast key={toastItem.id} toast={toastItem}>
      <BaseToastContent>
        <BaseToastIcon type={toastItem.type} />
        <div className="ui:flex ui:min-w-0 ui:flex-1 ui:flex-col ui:gap-1">
          <BaseToastTitle />
          <BaseToastDescription />
        </div>
        <BaseToastAction />
        <BaseToastClose />
      </BaseToastContent>
    </BaseToast>
  ));
}

function BaseToaster({
  children,
  toastManager = toast,
  ...props
}: BaseToastPrimitive.Provider.Props) {
  return (
    <BaseToastProvider toastManager={toastManager} {...props}>
      {children}
      <BaseToastPortal>
        <BaseToastViewport>
          <BaseToastList />
        </BaseToastViewport>
      </BaseToastPortal>
    </BaseToastProvider>
  );
}

const createBaseToastManager = BaseToastPrimitive.createToastManager;
const useBaseToastManager = BaseToastPrimitive.useToastManager;

export {
  BaseToaster,
  BaseToast,
  BaseToastAction,
  BaseToastClose,
  BaseToastContent,
  BaseToastDescription,
  BaseToastPortal,
  BaseToastProvider,
  BaseToastTitle,
  BaseToastViewport,
  createBaseToastManager,
  toast,
  useBaseToastManager
};
