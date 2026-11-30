"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";
import { Command as CommandPrimitive } from "cmdk";
import {
  BaseDialog,
  BaseDialogContent,
  BaseDialogDescription,
  BaseDialogHeader,
  BaseDialogTitle
} from "@/base/dialog";
import { BaseInputGroup, BaseInputGroupAddon } from "@/base/input-group";
import { Check } from "@/icons/check";
import { Search } from "@/icons/search";
import { cn } from "@/lib/utils";

function BaseCommand({
  className,
  ...props
}: ComponentPropsWithRef<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "ui:bg-popover ui:text-popover-foreground ui:flex ui:size-full ui:flex-col ui:overflow-hidden ui:rounded-xl! ui:p-1",
        className
      )}
      {...props}
    />
  );
}

function BaseCommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  ...props
}: Omit<ComponentPropsWithRef<typeof BaseDialog>, "children"> & {
  title?: string;
  description?: string;
  className?: string;
  showCloseButton?: boolean;
  children: ReactNode;
}) {
  return (
    <BaseDialog {...props}>
      <BaseDialogHeader className="ui:sr-only">
        <BaseDialogTitle>{title}</BaseDialogTitle>
        <BaseDialogDescription>{description}</BaseDialogDescription>
      </BaseDialogHeader>
      <BaseDialogContent
        className={cn(
          "ui:top-1/3 ui:translate-y-0 ui:overflow-hidden ui:rounded-xl! ui:p-0",
          className
        )}
        showCloseButton={showCloseButton}>
        {children}
      </BaseDialogContent>
    </BaseDialog>
  );
}

function BaseCommandInput({
  className,
  ...props
}: ComponentPropsWithRef<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="ui:p-1 ui:pb-0">
      <BaseInputGroup className="ui:border-input/30 ui:bg-input/30 ui:h-8! ui:rounded-lg! ui:shadow-none! ui:*:data-[slot=input-group-addon]:pl-2!">
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            "ui:w-full ui:text-sm ui:outline-hidden ui:disabled:cursor-not-allowed ui:disabled:opacity-50",
            className
          )}
          {...props}
        />
        <BaseInputGroupAddon>
          <Search className="ui:size-4 ui:shrink-0 ui:opacity-50" />
        </BaseInputGroupAddon>
      </BaseInputGroup>
    </div>
  );
}

function BaseCommandList({
  className,
  ...props
}: ComponentPropsWithRef<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "ui:no-scrollbar ui:max-h-72 ui:scroll-py-1 ui:overflow-x-hidden ui:overflow-y-auto ui:outline-none",
        className
      )}
      {...props}
    />
  );
}

function BaseCommandEmpty({
  className,
  ...props
}: ComponentPropsWithRef<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("ui:py-6 ui:text-center ui:text-sm", className)}
      {...props}
    />
  );
}

function BaseCommandGroup({
  className,
  ...props
}: ComponentPropsWithRef<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "ui:text-foreground ui:**:[[cmdk-group-heading]]:text-muted-foreground ui:overflow-hidden ui:p-1 ui:**:[[cmdk-group-heading]]:px-2 ui:**:[[cmdk-group-heading]]:py-1.5 ui:**:[[cmdk-group-heading]]:text-xs ui:**:[[cmdk-group-heading]]:font-medium",
        className
      )}
      {...props}
    />
  );
}

function BaseCommandSeparator({
  className,
  ...props
}: ComponentPropsWithRef<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("ui:bg-border ui:-mx-1 ui:h-px", className)}
      {...props}
    />
  );
}

function BaseCommandItem({
  className,
  children,
  ...props
}: ComponentPropsWithRef<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "ui:group/command-item ui:data-selected:bg-muted ui:data-selected:text-foreground ui:data-selected:*:[svg]:text-foreground ui:relative ui:flex ui:cursor-default ui:items-center ui:gap-2 ui:rounded-sm ui:px-2 ui:py-1.5 ui:text-sm ui:outline-hidden ui:select-none ui:in-data-[slot=dialog-content]:rounded-lg! ui:data-[disabled=true]:pointer-events-none ui:data-[disabled=true]:opacity-50 ui:[&_svg]:pointer-events-none ui:[&_svg]:shrink-0 ui:[&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}>
      {children}
      <Check className="ui:ml-auto ui:opacity-0 ui:group-has-data-[slot=command-shortcut]/command-item:hidden ui:group-data-[checked=true]/command-item:opacity-100" />
    </CommandPrimitive.Item>
  );
}

function BaseCommandShortcut({
  className,
  ...props
}: ComponentPropsWithRef<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ui:text-muted-foreground ui:group-data-selected/command-item:text-foreground ui:ml-auto ui:text-xs ui:tracking-widest",
        className
      )}
      {...props}
    />
  );
}

export {
  BaseCommand,
  BaseCommandDialog,
  BaseCommandInput,
  BaseCommandList,
  BaseCommandEmpty,
  BaseCommandGroup,
  BaseCommandItem,
  BaseCommandShortcut,
  BaseCommandSeparator
};
