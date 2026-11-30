"use client";

import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";
import { Avatar as BaseAvatarPrimitive } from "@base-ui/react/avatar";

function BaseAvatar({
  className,
  size = "default",
  ...props
}: BaseAvatarPrimitive.Root.Props & {
  size?: "default" | "sm" | "lg";
}) {
  return (
    <BaseAvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "ui:group/avatar ui:after:border-border ui:relative ui:flex ui:size-8 ui:shrink-0 ui:rounded-full ui:select-none ui:after:absolute ui:after:inset-0 ui:after:rounded-full ui:after:border ui:after:mix-blend-darken ui:data-[size=lg]:size-10 ui:data-[size=sm]:size-6 ui:dark:after:mix-blend-lighten",
        className
      )}
      {...props}
    />
  );
}

function BaseAvatarImage({
  className,
  ...props
}: BaseAvatarPrimitive.Image.Props) {
  return (
    <BaseAvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "ui:aspect-square ui:size-full ui:rounded-full ui:object-cover",
        className
      )}
      {...props}
    />
  );
}

function BaseAvatarFallback({
  className,
  ...props
}: BaseAvatarPrimitive.Fallback.Props) {
  return (
    <BaseAvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "ui:bg-muted ui:text-muted-foreground ui:flex ui:size-full ui:items-center ui:justify-center ui:rounded-full ui:text-sm ui:group-data-[size=sm]/avatar:text-xs",
        className
      )}
      {...props}
    />
  );
}

function BaseAvatarBadge({
  className,
  ...props
}: ComponentPropsWithRef<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "ui:bg-primary ui:text-primary-foreground ui:ring-background ui:absolute ui:right-0 ui:bottom-0 ui:z-10 ui:inline-flex ui:items-center ui:justify-center ui:rounded-full ui:bg-blend-color ui:ring-2 ui:select-none",
        "ui:group-data-[size=sm]/avatar:size-2 ui:group-data-[size=sm]/avatar:[&>svg]:hidden",
        "ui:group-data-[size=default]/avatar:size-2.5 ui:group-data-[size=default]/avatar:[&>svg]:size-2",
        "ui:group-data-[size=lg]/avatar:size-3 ui:group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      )}
      {...props}
    />
  );
}

function BaseAvatarGroup({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "ui:group/avatar-group ui:*:data-[slot=avatar]:ring-background ui:flex ui:-space-x-2 ui:*:data-[slot=avatar]:ring-2",
        className
      )}
      {...props}
    />
  );
}

function BaseAvatarGroupCount({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "ui:bg-muted ui:text-muted-foreground ui:ring-background ui:relative ui:flex ui:size-8 ui:shrink-0 ui:items-center ui:justify-center ui:rounded-full ui:text-sm ui:ring-2 ui:group-has-data-[size=lg]/avatar-group:size-10 ui:group-has-data-[size=sm]/avatar-group:size-6 ui:[&>svg]:size-4 ui:group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 ui:group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      )}
      {...props}
    />
  );
}

export {
  BaseAvatar,
  BaseAvatarImage,
  BaseAvatarFallback,
  BaseAvatarGroup,
  BaseAvatarGroupCount,
  BaseAvatarBadge
};
