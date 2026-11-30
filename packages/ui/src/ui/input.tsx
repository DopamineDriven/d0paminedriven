"use client";

import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends ComponentPropsWithRef<"input"> {}
function Input({ className, type = "search", ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        `ui:border-input ui:bg-background ui:ring-offset-background ui:placeholder:text-muted-foreground ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:file:text-foreground ui:selection:bg-primary ui:selection:text-primary-foreground ui:aria-invalid:ring-destructive/20 ui:dark:aria-invalid:ring-destructive/40 ui:aria-invalid:border-destructive ui:flex ui:h-10 ui:w-full ui:rounded-md ui:border ui:py-2 ui:text-base ui:file:inline-flex ui:file:h-7 ui:file:border-0 ui:file:bg-transparent ui:file:text-sm ui:file:font-medium ui:focus-visible:ring-[0.1875rem] ui:focus-visible:ring-offset-2 ui:focus-visible:outline-none ui:disabled:pointer-events-none ui:disabled:cursor-not-allowed ui:disabled:opacity-50 ui:md:text-sm`,
        className
      )}
      {...props}
    />
  );
}

export { Input, type InputProps };
