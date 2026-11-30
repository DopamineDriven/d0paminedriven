"use client";

import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

type AvatarProps<T extends "Root" | "Image" | "Fallback"> =
  ComponentPropsWithRef<(typeof AvatarPrimitive)[T]>;

function Avatar({ className, ...props }: AvatarProps<"Root">) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        "ui:relative ui:flex ui:size-8 ui:shrink-0 ui:overflow-hidden ui:rounded-full",
        className
      )}
      {...props}
    />
  );
}

function AvatarImage({ className, src, ...props }: AvatarProps<"Image">) {
  return (
    <AvatarPrimitive.Image
      src={src}
      data-slot="avatar-image"
      className={cn("ui:aspect-square ui:size-full", className)}
      {...props}
    />
  );
}

function AvatarFallback({ className, ...props }: AvatarProps<"Fallback">) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "ui:bg-muted ui:flex ui:size-full ui:items-center ui:justify-center ui:rounded-full",
        className
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback, type AvatarProps };
