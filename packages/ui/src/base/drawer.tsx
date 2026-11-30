"use client";

import type { ComponentPropsWithRef } from "react";
import { createContext, useContext, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Drawer as BaseDrawerPrimitive } from "@base-ui/react/drawer";

type BaseDrawerContextProps = {
  hasSnapPoints: boolean;
  modal: BaseDrawerPrimitive.Root.Props["modal"];
  showSwipeHandle: boolean;
  swipeDirection: NonNullable<BaseDrawerPrimitive.Root.Props["swipeDirection"]>;
};

const BaseDrawerContext = createContext<BaseDrawerContextProps | null>(null);

function useBaseDrawer() {
  const context = useContext(BaseDrawerContext);

  if (!context) {
    throw new Error("useBaseDrawer must be used within a BaseDrawer.");
  }

  return context;
}

function BaseDrawer({
  modal = true,
  showSwipeHandle = false,
  snapPoints,
  swipeDirection = "down",
  ...props
}: BaseDrawerPrimitive.Root.Props & {
  showSwipeHandle?: boolean;
}) {
  const hasSnapPoints = snapPoints != null && snapPoints.length > 0;
  const contextValue = useMemo(
    () => ({ hasSnapPoints, modal, showSwipeHandle, swipeDirection }),
    [hasSnapPoints, modal, showSwipeHandle, swipeDirection]
  );

  return (
    <BaseDrawerContext.Provider value={contextValue}>
      <BaseDrawerPrimitive.Root
        data-slot="drawer"
        modal={modal}
        snapPoints={snapPoints}
        swipeDirection={swipeDirection}
        {...props}
      />
    </BaseDrawerContext.Provider>
  );
}

function BaseDrawerTrigger({ ...props }: BaseDrawerPrimitive.Trigger.Props) {
  return <BaseDrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

function BaseDrawerPortal({ ...props }: BaseDrawerPrimitive.Portal.Props) {
  return <BaseDrawerPrimitive.Portal data-slot="drawer-portal" {...props} />;
}

function BaseDrawerClose({ ...props }: BaseDrawerPrimitive.Close.Props) {
  return <BaseDrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

function BaseDrawerOverlay({
  className,
  ...props
}: BaseDrawerPrimitive.Backdrop.Props) {
  return (
    <BaseDrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      className={cn(
        "ui:fixed ui:inset-0 ui:z-50 ui:min-h-dvh ui:bg-black/30 ui:opacity-[max(var(--drawer-overlay-min-opacity,0),calc(1-var(--drawer-swipe-progress)))] ui:transition-opacity ui:duration-450 ui:ease-[cubic-bezier(0.32,0.72,0,1)] ui:select-none ui:data-ending-style:pointer-events-none ui:data-ending-style:opacity-0 ui:data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] ui:data-snap-points:[--drawer-overlay-min-opacity:0.5] ui:data-starting-style:opacity-0 ui:data-swiping:duration-0 ui:supports-backdrop-filter:backdrop-blur-sm ui:supports-[-webkit-touch-callout:none]:absolute",
        className
      )}
      {...props}
    />
  );
}

function BaseDrawerSwipeHandle({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="drawer-swipe-handle"
      aria-hidden="true"
      className={cn(
        "ui:after:bg-muted ui:relative ui:z-10 ui:flex ui:shrink-0 ui:cursor-grab ui:transition-opacity ui:duration-200 ui:group-data-nested-drawer-open/drawer-popup:opacity-0 ui:group-data-nested-drawer-swiping/drawer-popup:opacity-100 ui:group-data-[swipe-axis=x]/drawer-popup:h-full ui:group-data-[swipe-axis=x]/drawer-popup:w-3 ui:group-data-[swipe-axis=x]/drawer-popup:items-center ui:group-data-[swipe-axis=y]/drawer-popup:h-3 ui:group-data-[swipe-axis=y]/drawer-popup:w-full ui:group-data-[swipe-axis=y]/drawer-popup:justify-center ui:group-data-[swipe-direction=down]/drawer-popup:items-end ui:group-data-[swipe-direction=left]/drawer-popup:order-last ui:group-data-[swipe-direction=left]/drawer-popup:justify-start ui:group-data-[swipe-direction=right]/drawer-popup:justify-end ui:group-data-[swipe-direction=up]/drawer-popup:order-last ui:group-data-[swipe-direction=up]/drawer-popup:items-start ui:after:block ui:after:shrink-0 ui:after:rounded-full ui:group-data-[swipe-axis=x]/drawer-popup:after:h-25 ui:group-data-[swipe-axis=x]/drawer-popup:after:w-1.5 ui:group-data-[swipe-axis=y]/drawer-popup:after:h-1.5 ui:group-data-[swipe-axis=y]/drawer-popup:after:w-25 ui:active:cursor-grabbing",
        className
      )}
      {...props}
    />
  );
}

function BaseDrawerContent({
  className,
  children,
  ...props
}: BaseDrawerPrimitive.Popup.Props) {
  const { hasSnapPoints, modal, showSwipeHandle, swipeDirection } =
    useBaseDrawer();
  const swipeAxis =
    swipeDirection === "down" || swipeDirection === "up" ? "y" : "x";

  return (
    <BaseDrawerPortal data-slot="drawer-portal">
      {modal === true && (
        <BaseDrawerOverlay data-snap-points={hasSnapPoints ? "" : undefined} />
      )}
      <BaseDrawerPrimitive.Viewport
        data-slot="drawer-viewport"
        data-modal={modal}
        className="ui:pointer-events-none ui:fixed ui:inset-0 ui:z-50 ui:select-none ui:data-[modal=true]:pointer-events-auto">
        <BaseDrawerPrimitive.Popup
          data-slot="drawer-popup"
          data-swipe-axis={swipeAxis}
          data-snap-points={hasSnapPoints ? "" : undefined}
          className={cn(
            // Base.
            "ui:group/drawer-popup ui:border-popover ui:bg-popover ui:text-popover-foreground ui:dark:border-border ui:pointer-events-auto ui:fixed ui:z-50 ui:m-(--drawer-inset,0px) ui:flex ui:h-(--drawer-content-height) ui:max-h-(--drawer-content-max-height,none) ui:min-h-0 ui:w-(--drawer-content-width,auto) ui:transform-[translate3d(var(--translate-x,0px),var(--translate-y,0px),0)_scale(var(--stack-scale))] ui:flex-col ui:rounded-[min(var(--radius-4xl),24px)] ui:border ui:text-sm ui:shadow-xl ui:transition-[transform,height,opacity,filter] ui:duration-450 ui:ease-[cubic-bezier(0.22,1,0.36,1)] ui:will-change-transform ui:outline-none ui:select-none ui:[--drawer-bleed-background:transparent] ui:[--drawer-inset:--spacing(2)] ui:[--drawer-stacked-shadow:0_-20px_25px_-5px_rgb(0_0_0/0.1),0_-8px_10px_-6px_rgb(0_0_0/0.1)] ui:[interpolate-size:allow-keywords] ui:data-[swipe-direction=down]:data-nested-drawer-open:shadow-(--drawer-stacked-shadow)",
            // Nested.
            "ui:data-nested-drawer-open:overflow-hidden ui:data-nested-drawer-open:brightness-95",
            // Bleed.
            "ui:after:pointer-events-none ui:after:absolute ui:after:bg-(--drawer-bleed-background,var(--color-popover)) ui:data-[swipe-axis=x]:after:inset-y-0 ui:data-[swipe-axis=x]:after:w-(--bleed) ui:data-[swipe-axis=y]:after:inset-x-0 ui:data-[swipe-axis=y]:after:h-(--bleed) ui:data-[swipe-direction=down]:after:top-full ui:data-[swipe-direction=left]:after:right-full ui:data-[swipe-direction=right]:after:left-full ui:data-[swipe-direction=up]:after:bottom-full",
            // Sizing.
            "ui:[--drawer-content-height:var(--drawer-height,auto)] ui:data-[swipe-axis=x]:[--drawer-content-width:75%] ui:data-[swipe-axis=y]:[--drawer-content-max-height:calc(100dvh-6rem)] ui:data-[swipe-axis=y]:data-snap-points:[--drawer-content-height:100dvh] ui:data-[swipe-axis=x]:sm:[--drawer-content-width:24rem]",
            // Stack.
            "ui:[--bleed:3rem] ui:[--peek:1rem] ui:[--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))] ui:[--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] ui:[--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] ui:[--stack-scale-base:max(0,calc(1-(var(--nested-drawers)*var(--stack-step))))] ui:[--stack-scale:clamp(0,calc(var(--stack-scale-base)+(var(--stack-step)*var(--stack-progress))),1)] ui:[--stack-shrink:calc(1-var(--stack-scale))] ui:[--stack-step:0.05]",
            // Transitions.
            "ui:data-ending-style:transform-(--closed-transform) ui:data-ending-style:opacity-[0.9999] ui:data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] ui:data-nested-drawer-swiping:duration-0 ui:data-ending-style:data-nested-drawer-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)] ui:data-starting-style:transform-(--closed-transform) ui:data-swiping:duration-0 ui:data-ending-style:data-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)]",
            // Axis: y.
            "ui:data-[swipe-axis=y]:inset-x-0 ui:data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height)",
            // Axis: x.
            "ui:data-[swipe-axis=x]:inset-y-0 ui:data-[swipe-axis=x]:flex-row",
            // Direction: down.
            "ui:data-[swipe-direction=down]:bottom-0 ui:data-[swipe-direction=down]:origin-bottom ui:data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)] ui:data-[swipe-direction=down]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height)))]",
            // Direction: up.
            "ui:data-[swipe-direction=up]:top-0 ui:data-[swipe-direction=up]:origin-top ui:data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)] ui:data-[swipe-direction=up]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height)))]",
            // Direction: left.
            "ui:data-[swipe-direction=left]:left-0 ui:data-[swipe-direction=left]:origin-left ui:data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)] ui:data-[swipe-direction=left]:[--translate-x:calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--stack-shrink)*100%))]",
            // Direction: right.
            "ui:data-[swipe-direction=right]:right-0 ui:data-[swipe-direction=right]:origin-right ui:data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)] ui:data-[swipe-direction=right]:[--translate-x:calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--stack-shrink)*100%))]",
            className
          )}
          {...props}>
          {showSwipeHandle && <BaseDrawerSwipeHandle />}
          <BaseDrawerPrimitive.Content
            data-slot="drawer-content"
            className={cn(
              "ui:flex ui:min-h-0 ui:flex-1 ui:flex-col ui:overflow-hidden ui:overscroll-contain ui:rounded-[inherit] ui:transition-opacity ui:duration-300 ui:ease-[cubic-bezier(0.45,1.005,0,1.005)] ui:select-text ui:group-data-nested-drawer-open/drawer-popup:opacity-0 ui:group-data-nested-drawer-swiping/drawer-popup:opacity-100 ui:group-data-swiping/drawer-popup:select-none"
            )}>
            {children}
          </BaseDrawerPrimitive.Content>
        </BaseDrawerPrimitive.Popup>
      </BaseDrawerPrimitive.Viewport>
    </BaseDrawerPortal>
  );
}

function BaseDrawerHeader({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "ui:flex ui:shrink-0 ui:flex-col ui:gap-0.5 ui:p-4 ui:pb-0 ui:group-data-[swipe-axis=y]/drawer-popup:text-center ui:md:gap-1.5 ui:md:text-left",
        className
      )}
      {...props}
    />
  );
}

function BaseDrawerFooter({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("ui:mt-auto ui:flex ui:shrink-0 ui:flex-col ui:gap-2 ui:p-4 ui:pt-0", className)}
      {...props}
    />
  );
}

function BaseDrawerTitle({
  className,
  ...props
}: BaseDrawerPrimitive.Title.Props) {
  return (
    <BaseDrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn(
        "cn-font-heading ui:text-foreground ui:text-base ui:font-medium",
        className
      )}
      {...props}
    />
  );
}

function BaseDrawerDescription({
  className,
  ...props
}: BaseDrawerPrimitive.Description.Props) {
  return (
    <BaseDrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("ui:text-muted-foreground ui:text-sm ui:text-balance", className)}
      {...props}
    />
  );
}
export type { BaseDrawerContextProps };
export {
  BaseDrawer,
  BaseDrawerPortal,
  BaseDrawerOverlay,
  BaseDrawerSwipeHandle,
  BaseDrawerTrigger,
  BaseDrawerClose,
  BaseDrawerContent,
  BaseDrawerHeader,
  BaseDrawerFooter,
  BaseDrawerTitle,
  BaseDrawerDescription
};
