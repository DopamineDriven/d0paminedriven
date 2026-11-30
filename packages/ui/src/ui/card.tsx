"use client";

import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

function Card({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "ui:bg-card ui:text-card-foreground ui:flex ui:flex-col ui:gap-6 ui:rounded-xl ui:border ui:py-3 ui:shadow-sm",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "ui:@container/card-header ui:grid ui:auto-rows-min ui:grid-rows-[auto_auto] ui:items-start ui:gap-1.5 ui:px-6 ui:has-data-[slot=card-action]:grid-cols-[1fr_auto] ui:[.border-b,[class~='ui:border-b']]:pb-6",
        className
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("ui:leading-none ui:font-semibold", className)}
      {...props}
    />
  );
}

function CardDescription({
  className,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("ui:text-muted-foreground ui:text-sm", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "ui:col-start-2 ui:row-span-2 ui:row-start-1 ui:self-start ui:justify-self-end",
        className
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("ui:px-6", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("ui:flex ui:items-center ui:px-6 ui:[.border-t,[class~='ui:border-t']]:pt-6", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardAction,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent
};
