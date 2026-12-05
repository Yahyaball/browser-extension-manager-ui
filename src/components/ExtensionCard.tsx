import { useId } from "react";
import { Toggle } from "./Toggle";
import type { SvgComponent } from "../types";

interface ExtensionCardProps {
  logo: SvgComponent;
  name: string;
  numId: number;
  description: string;
  isActive: boolean;
  onToggle: (name: string) => void;
  onRemove: (id: number) => void;
}

export const ExtensionCard = ({
  logo: Logo,
  name,
  description,
  isActive,
  onToggle,
  onRemove,
  numId,
}: ExtensionCardProps) => {
  const headingId = useId();

  return (
    <li className="p-2.5 flex flex-col bg-neutral-0 rounded-[1.25rem] ring-1 ring-inset ring-neutral-200 shadow-[0_2px_2px_0_#C2CEE133,0_1px_5px_1px_#C2CEE138] h-25 justify-between dark:bg-neutral-800 dark:ring-neutral-600 dark:shadow-transparent">
      <div className="flex gap-2 items-start">
        <div className="size-7.5">
          <Logo />
        </div>
        <div className="flex gap-1 flex-col">
          <h2
            id={headingId}
            className="preset-2 text-neutral-900 dark:text-neutral-0"
          >
            {name}
          </h2>
          <p className="preset-5 text-neutral-600 dark:text-neutral-300">
            {description}
          </p>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <button
          type="button"
          className="py-1 px-2 rounded-full ring-1 ring-inset ring-neutral-300 text-neutral-900 cursor-pointer dark:ring-neutral-600 preset-6 hover:bg-red-700 hover:ring-transparent hover:text-neutral-0 focus-visible:shadow-[0_0_0_2px_var(--color-neutral-0),0_0_0_4px_var(--color-red-700)] outline-0 focus-visible:ring-neutral-0 focus-visible:bg-neutral-100 dark:text-neutral-0 dark:hover:bg-red-400 dark:hover:text-neutral-900 transition-colors dark:focus-visible:shadow-[0_0_0_2px_var(--color-neutral-900),0_0_0_4px_var(--color-red-400)] dark:focus-visible:bg-neutral-600 dark:focus-visible:ring-transparent"
          aria-label={`Remove ${name}`}
          onClick={() => onRemove(numId)}
        >
          Remove
        </button>
        <Toggle
          labelledBy={headingId}
          pressed={isActive}
          onToggle={() => onToggle(name)}
        />
      </div>
    </li>
  );
};
