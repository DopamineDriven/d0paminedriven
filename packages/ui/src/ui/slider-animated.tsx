"use client";

import { useEffect, useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import { AnimateNumber } from "motion-plus/react";
import { useMotionValue, useSpring, useVelocity } from "motion/react";

interface ImageGenCostSliderProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  costPerImage?: number;
}

export function ImageGenCostSlider({
  value: initialValue,
  min = 1,
  max = 10,
  costPerImage = 0.04
}: ImageGenCostSliderProps) {
  const [value, setValue] = useState([initialValue]);
  const scaled = useMotionValue(scale(value?.[0] ?? initialValue));

  const velocity = useVelocity(scaled);
  const rotate = useSpring(velocity);

  useEffect(() => {
    if (!value?.[0]) return;
    console.log(value);

    scaled.set(scale(value[0]));
  }, [value, scaled]);

  return (
    <div className="ui:space-y-2">
      <Slider.Root
        className="ui:relative ui:flex ui:h-5 ui:w-full ui:touch-none ui:items-center ui:select-none"
        onValueChange={setValue}
        value={value}
        defaultValue={[1]}
        min={min}
        max={max}
        step={1}>
        <Slider.Track className="ui:bg-muted-foreground ui:relative ui:h-0.75 ui:grow ui:rounded-full">
          <Slider.Range className="ui:bg-primary ui:absolute ui:h-full ui:rounded-full" />
        </Slider.Track>
        <Slider.Thumb
          className="ui:bg-primary ui:hover:bg-primary/90 ui:focus:ring-primary ui:focus:ring-offset-background ui:block ui:h-5 ui:w-5 ui:rounded-full ui:focus:ring-2 ui:focus:ring-offset-2 ui:focus:outline-none"
          aria-label="Image count">
          <div className="ui:absolute ui:top-[calc(-100%-12px)] ui:left-1/2 ui:flex ui:w-px ui:-translate-x-1/2 ui:items-center ui:justify-center">
            <AnimateNumber
              transition={{ duration: 0.2, ease: "easeOut" }}
              locales="en-US"
              className="ui:bg-background ui:text-foreground ui:block ui:size-5 ui:rounded ui:px-2 ui:py-1 ui:text-sm ui:font-medium ui:focus:[box-shadow:0_0_0_2px_#9911ff] ui:focus:outline-none"
              style={{ originX: 0.5, originY: 1.5, rotate: rotate.get() }}>
              {value as any}
            </AnimateNumber>
          </div>
        </Slider.Thumb>
      </Slider.Root>
      <div className="ui:text-muted-foreground ui:flex ui:items-center ui:justify-between ui:text-sm">
        <span className="ui:sr-only">Number of images</span>
        <AnimateNumber
          format={{
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
            currency: "USD",
            style: "currency"
          }}
          className={`ui:font-mono ui:font-[530] ui:tracking-[-0.04em] ui:tabular-nums ui:[font-variation-settings:"opsz"_30,"wght"_530]`}
          locales="en-US"
          transition={{
            visualDuration: 0.6,
            type: "spring",
            bounce: 0.25,
            opacity: { duration: 0.2, ease: "linear" }
          }}>
          {value?.[0] ? value[0] * costPerImage : costPerImage}
        </AnimateNumber>
      </div>
    </div>
  );
}

function scale(value: number, scaleBy = -0.1) {
  return value * scaleBy;
}
