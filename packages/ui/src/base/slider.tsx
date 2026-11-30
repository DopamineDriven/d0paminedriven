import { cn } from "@/lib/utils";
import { Slider as BaseSliderPrimitive } from "@base-ui/react/slider";

function BaseSlider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: BaseSliderPrimitive.Root.Props) {
  const _values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min, max];

  return (
    <BaseSliderPrimitive.Root
      className={cn("ui:data-horizontal:w-full ui:data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}>
      <BaseSliderPrimitive.Control className="ui:relative ui:flex ui:w-full ui:touch-none ui:items-center ui:select-none ui:data-disabled:opacity-50 ui:data-vertical:h-full ui:data-vertical:min-h-40 ui:data-vertical:w-auto ui:data-vertical:flex-col">
        <BaseSliderPrimitive.Track
          data-slot="slider-track"
          className="ui:bg-muted ui:relative ui:grow ui:overflow-hidden ui:rounded-full ui:select-none ui:data-horizontal:h-1 ui:data-horizontal:w-full ui:data-vertical:h-full ui:data-vertical:w-1">
          <BaseSliderPrimitive.Indicator
            data-slot="slider-range"
            className="ui:bg-primary ui:select-none ui:data-horizontal:h-full ui:data-vertical:w-full"
          />
        </BaseSliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <BaseSliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="ui:border-ring ui:ring-ring/50 ui:relative ui:block ui:size-3 ui:shrink-0 ui:rounded-full ui:border ui:bg-white ui:transition-[color,box-shadow] ui:select-none ui:after:absolute ui:after:-inset-2 ui:hover:ring-3 ui:focus-visible:ring-3 ui:focus-visible:outline-hidden ui:active:ring-3 ui:disabled:pointer-events-none ui:disabled:opacity-50"
          />
        ))}
      </BaseSliderPrimitive.Control>
    </BaseSliderPrimitive.Root>
  );
}

export { BaseSlider };
