import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";
import { Input as InputPrimitive } from "@base-ui/react/input";

function BaseInput({
  className,
  type,
  ...props
}: ComponentPropsWithRef<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "ui:border-input ui:file:text-foreground ui:placeholder:text-muted-foreground ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:disabled:bg-input/50 ui:aria-invalid:border-destructive ui:aria-invalid:ring-destructive/20 ui:dark:bg-input/30 ui:dark:disabled:bg-input/80 ui:dark:aria-invalid:border-destructive/50 ui:dark:aria-invalid:ring-destructive/40 ui:h-8 ui:w-full ui:min-w-0 ui:rounded-lg ui:border ui:bg-transparent ui:px-2.5 ui:py-1 ui:text-base ui:transition-colors ui:outline-none ui:file:inline-flex ui:file:h-6 ui:file:border-0 ui:file:bg-transparent ui:file:text-sm ui:file:font-medium ui:focus-visible:ring-3 ui:disabled:pointer-events-none ui:disabled:cursor-not-allowed ui:disabled:opacity-50 ui:aria-invalid:ring-3 ui:md:text-sm",
        className
      )}
      {...props}
    />
  );
}

export { BaseInput };
