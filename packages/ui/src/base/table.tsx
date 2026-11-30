"use client";

import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

function BaseTable({ className, ...props }: ComponentPropsWithRef<"table">) {
  return (
    <div
      data-slot="table-container"
      className="ui:relative ui:w-full ui:overflow-x-auto">
      <table
        data-slot="table"
        className={cn("ui:w-full ui:caption-bottom ui:text-sm", className)}
        {...props}
      />
    </div>
  );
}

function BaseTableHeader({
  className,
  ...props
}: ComponentPropsWithRef<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("ui:[&_tr]:border-b", className)}
      {...props}
    />
  );
}

function BaseTableBody({
  className,
  ...props
}: ComponentPropsWithRef<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("ui:[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

function BaseTableFooter({
  className,
  ...props
}: ComponentPropsWithRef<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "ui:bg-muted/50 ui:border-t ui:font-medium ui:[&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  );
}

function BaseTableRow({ className, ...props }: ComponentPropsWithRef<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "ui:hover:bg-muted/50 ui:has-aria-expanded:bg-muted/50 ui:data-[state=selected]:bg-muted ui:border-b ui:transition-colors",
        className
      )}
      {...props}
    />
  );
}

function BaseTableHead({ className, ...props }: ComponentPropsWithRef<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "ui:text-foreground ui:h-10 ui:px-2 ui:text-left ui:align-middle ui:font-medium ui:whitespace-nowrap ui:has-[[role=checkbox]]:pr-0",
        className
      )}
      {...props}
    />
  );
}

function BaseTableCell({ className, ...props }: ComponentPropsWithRef<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "ui:p-2 ui:align-middle ui:whitespace-nowrap ui:has-[[role=checkbox]]:pr-0",
        className
      )}
      {...props}
    />
  );
}

function BaseTableCaption({
  className,
  ...props
}: ComponentPropsWithRef<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("ui:text-muted-foreground ui:mt-4 ui:text-sm", className)}
      {...props}
    />
  );
}

export {
  BaseTable,
  BaseTableHeader,
  BaseTableBody,
  BaseTableFooter,
  BaseTableHead,
  BaseTableRow,
  BaseTableCell,
  BaseTableCaption
};
