"use client";

import { cn } from "@/lib/utils";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";

function BaseProgress({
  className,
  children,
  value,
  ...props
}: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={cn("ui:flex ui:flex-wrap ui:gap-3", className)}
      {...props}>
      {children}
      <BaseProgressTrack>
        <BaseProgressIndicator />
      </BaseProgressTrack>
    </ProgressPrimitive.Root>
  );
}

function BaseProgressTrack({
  className,
  ...props
}: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={cn(
        "ui:bg-muted ui:relative ui:flex ui:h-1 ui:w-full ui:items-center ui:overflow-x-hidden ui:rounded-full",
        className
      )}
      data-slot="progress-track"
      {...props}
    />
  );
}

function BaseProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn("ui:bg-primary ui:h-full ui:transition-all", className)}
      {...props}
    />
  );
}

function BaseProgressLabel({
  className,
  ...props
}: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn("ui:text-sm ui:font-medium", className)}
      data-slot="progress-label"
      {...props}
    />
  );
}

function BaseProgressValue({
  className,
  ...props
}: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn(
        "ui:text-muted-foreground ui:ml-auto ui:text-sm ui:tabular-nums",
        className
      )}
      data-slot="progress-value"
      {...props}
    />
  );
}

export {
  BaseProgress,
  BaseProgressTrack,
  BaseProgressIndicator,
  BaseProgressLabel,
  BaseProgressValue
};
