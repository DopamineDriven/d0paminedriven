"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/ui/copy-button";

export interface CodeBlockProps extends Omit<
  ComponentPropsWithRef<"pre">,
  "children"
> {
  children: ReactNode;
}

export function CodeBlock({ children, className, ...rest }: CodeBlockProps) {
  const codeRef = useRef<HTMLPreElement | null>(null);

  const getCode = () => {
    if (!codeRef.current) return "";
    const codeElement = codeRef.current.querySelector("code");
    return codeElement?.innerText ?? "";
  };

  return (
    <div className="ui:relative ui:m-0 ui:w-full ui:p-0">
      <pre
        ref={codeRef}
        className={cn(
          className,
          `ui:scrollbar-none ui:overflow-x-auto ui:overscroll-x-contain ui:p-0 ui:pt-8 ui:pr-12 ui:[-webkit-overflow-scrolling:touch] ui:[&::-webkit-scrollbar]:hidden`,
          `ui:mask-[linear-gradient(to_right,transparent,black_14px,black_calc(100%-52px),transparent)] ui:mask-size-[100%_100%] ui:mask-no-repeat ui:sm:mask-none`
        )}
        {...rest}>
        {children}
      </pre>
      <div className="ui:absolute ui:top-1.5 ui:right-1.5 ui:z-10 ui:cursor-pointer ui:sm:top-3 ui:sm:right-3">
        <CopyButton getCodeAction={getCode} />
      </div>
    </div>
  );
}
