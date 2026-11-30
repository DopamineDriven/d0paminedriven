"use client";

import type { ComponentPropsWithRef } from "react";
import { useState } from "react";
import { Check } from "@/icons/check";
import { Copy } from "@/icons/copy";
import { cn } from "@/lib/utils";

export interface CopyButtonProps extends Omit<
  ComponentPropsWithRef<"button">,
  "aria-label" | "onClick"
> {
  getCodeAction: () => string;
}

export function CopyButton({
  getCodeAction,
  className,
  ...rest
}: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);

  const copy = async () => {
    if (!navigator?.clipboard) {
      console.warn("Clipboard not supported");
      return;
    }

    try {
      const code = getCodeAction();
      await navigator.clipboard.writeText(code);
      setIsCopied(true);

      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch (error) {
      console.warn("Copy failed", error);
      setIsCopied(false);
    }
  };

  return (
    <button
      {...rest}
      onClick={copy}
      className={cn(
        "ui:border/10 ui:z-10 ui:flex ui:size-4 ui:cursor-pointer ui:items-center ui:rounded-md ui:bg-gray-700/10 ui:p-0.5 ui:text-xs ui:text-gray-200 ui:outline-none ui:hover:bg-gray-600/20 ui:focus:outline-none ui:sm:size-8 ui:sm:p-1",
        className
      )}
      aria-label={isCopied ? "Copied!" : "Copy to Clipboard"}>
      {isCopied ? (
        <Check className="ui:size-5 ui:sm:size-6" />
      ) : (
        <Copy className="ui:size-5 ui:sm:size-6" />
      )}
    </button>
  );
}
