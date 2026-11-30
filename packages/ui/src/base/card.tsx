import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

function BaseCard({
  className,
  size = "default",
  ...props
}: ComponentPropsWithRef<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "ui:group/card ui:bg-card ui:text-card-foreground ui:ring-foreground/10 ui:flex ui:flex-col ui:gap-(--card-spacing) ui:overflow-hidden ui:rounded-xl ui:py-(--card-spacing) ui:text-sm ui:ring-1 ui:[--card-spacing:--spacing(4)] ui:has-data-[slot=card-footer]:pb-0 ui:has-[>img:first-child]:pt-0 ui:data-[size=sm]:[--card-spacing:--spacing(3)] ui:data-[size=sm]:has-data-[slot=card-footer]:pb-0 ui:*:[img:first-child]:rounded-t-xl ui:*:[img:last-child]:rounded-b-xl",
        className
      )}
      {...props}
    />
  );
}

function BaseCardHeader({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "ui:group/card-header ui:@container/card-header ui:grid ui:auto-rows-min ui:items-start ui:gap-1 ui:rounded-t-xl ui:px-(--card-spacing) ui:has-data-[slot=card-action]:grid-cols-[1fr_auto] ui:has-data-[slot=card-description]:grid-rows-[auto_auto] ui:[.border-b,[class~='ui:border-b']]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  );
}

function BaseCardTitle({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "cn-font-heading ui:text-base ui:leading-snug ui:font-medium ui:group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  );
}

function BaseCardDescription({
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

function BaseCardAction({ className, ...props }: ComponentPropsWithRef<"div">) {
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

function BaseCardContent({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("ui:px-(--card-spacing)", className)}
      {...props}
    />
  );
}

function BaseCardFooter({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "ui:bg-muted/50 ui:flex ui:items-center ui:rounded-b-xl ui:border-t ui:p-(--card-spacing)",
        className
      )}
      {...props}
    />
  );
}

export {
  BaseCard,
  BaseCardHeader,
  BaseCardFooter,
  BaseCardTitle,
  BaseCardAction,
  BaseCardDescription,
  BaseCardContent
};
