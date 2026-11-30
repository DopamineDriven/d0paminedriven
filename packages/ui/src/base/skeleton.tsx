import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

function BaseSkeleton({ className, ...props }: ComponentPropsWithRef<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("ui:bg-muted ui:animate-pulse ui:rounded-md", className)}
      {...props}
    />
  );
}

export { BaseSkeleton };
