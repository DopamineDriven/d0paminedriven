import { ChevronDown } from "@/icons/chevron-down";
import { ChevronUp } from "@/icons/chevron-up";
import { cn } from "@/lib/utils";
import { Accordion as BaseAccordionPrimitive } from "@base-ui/react/accordion";

function BaseAccordion({
  className,
  ...props
}: BaseAccordionPrimitive.Root.Props) {
  return (
    <BaseAccordionPrimitive.Root
      data-slot="accordion"
      className={cn("ui:flex ui:w-full ui:flex-col", className)}
      {...props}
    />
  );
}

function BaseAccordionItem({
  className,
  ...props
}: BaseAccordionPrimitive.Item.Props) {
  return (
    <BaseAccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("ui:not-last:border-b", className)}
      {...props}
    />
  );
}

function BaseAccordionTrigger({
  className,
  children,
  ...props
}: BaseAccordionPrimitive.Trigger.Props) {
  return (
    <BaseAccordionPrimitive.Header className="ui:flex">
      <BaseAccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "ui:group/accordion-trigger ui:focus-visible:border-ring ui:focus-visible:ring-ring/50 ui:focus-visible:after:border-ring ui:**:data-[slot=accordion-trigger-icon]:text-muted-foreground ui:relative ui:flex ui:flex-1 ui:items-start ui:justify-between ui:rounded-lg ui:border ui:border-transparent ui:py-2.5 ui:text-left ui:text-sm ui:font-medium ui:transition-all ui:outline-none ui:hover:underline ui:focus-visible:ring-3 ui:aria-disabled:pointer-events-none ui:aria-disabled:opacity-50 ui:**:data-[slot=accordion-trigger-icon]:ml-auto ui:**:data-[slot=accordion-trigger-icon]:size-4",
          className
        )}
        {...props}>
        {children}
        <ChevronDown
          data-slot="accordion-trigger-icon"
          className="ui:pointer-events-none ui:shrink-0 ui:group-aria-expanded/accordion-trigger:hidden"
        />
        <ChevronUp
          data-slot="accordion-trigger-icon"
          className="ui:pointer-events-none ui:hidden ui:shrink-0 ui:group-aria-expanded/accordion-trigger:inline"
        />
      </BaseAccordionPrimitive.Trigger>
    </BaseAccordionPrimitive.Header>
  );
}

function BaseAccordionContent({
  className,
  children,
  ...props
}: BaseAccordionPrimitive.Panel.Props) {
  return (
    <BaseAccordionPrimitive.Panel
      data-slot="accordion-content"
      className="ui:data-open:animate-accordion-down ui:data-closed:animate-accordion-up ui:overflow-hidden ui:text-sm"
      {...props}>
      <div
        className={cn(
          "ui:[&_a]:hover:text-foreground ui:h-(--accordion-panel-height) ui:pt-0 ui:pb-2.5 ui:data-ending-style:h-0 ui:data-starting-style:h-0 ui:[&_a]:underline ui:[&_a]:underline-offset-3 ui:[&_p:not(:last-child)]:mb-4",
          className
        )}>
        {children}
      </div>
    </BaseAccordionPrimitive.Panel>
  );
}

export {
  BaseAccordion,
  BaseAccordionItem,
  BaseAccordionTrigger,
  BaseAccordionContent
};
