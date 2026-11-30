import type { ReactNode } from "react";

export function BreakoutWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="ui:w-full">
      <div className="ui:relative ui:w-full ui:sm:static ui:sm:mx-0 ui:sm:w-full ui:sm:max-w-full">
        {children}
      </div>
    </div>
  );
}
