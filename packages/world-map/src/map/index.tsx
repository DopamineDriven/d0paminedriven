import type { CountryId } from "@/map/mapped";
import type { ComponentPropsWithoutRef, MouseEvent } from "react";
import { countries, viewBox } from "@/map/mapped";

export type WorldMapProps = Omit<
  ComponentPropsWithoutRef<"svg">,
  "children" | "onSelect"
> & {
  selected?: CountryId;
  onSelect?: (id: CountryId) => void;
};

export function WorldMap({ selected, onSelect, ...svg }: WorldMapProps) {
  const handleClick = (e: MouseEvent<SVGSVGElement, globalThis.MouseEvent>) => {
    const id = (e.target as Element).closest<SVGPathElement>("path[data-id]")
      ?.dataset.id;
    if (id) onSelect?.(id as CountryId);
  };

  return (
    // oxlint-disable-next-line
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      role="img"
      onClick={handleClick}
      {...svg}>
      {countries.map(({ id, title, d }) => (
        <path
          key={id}
          d={d}
          data-id={id}
          data-selected={id === selected || undefined}>
          <title>{title}</title>
        </path>
      ))}
    </svg>
  );
}
