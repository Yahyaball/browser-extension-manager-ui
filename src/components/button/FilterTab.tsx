interface FilterTabProps<T extends string> {
  active: boolean;
  text: string;
  mode: "light" | "dark";
  filterValue: T;
  onSelectFilter: (filter: T) => void;
}

const themeStyles = {
  light:
    "bg-neutral-0 ring-neutral-200 not-aria-pressed:hover:opacity-70 shadow-xs not-focus-visible:shadow-[#B8C4D7]/40 focus-visible:shadow-[0_0_0_2px_var(--color-neutral-200),0_0_0_4px_var(--color-red-400)] aria-pressed:bg-red-700 aria-pressed:text-neutral-0 aria-pressed:ring-transparent aria-pressed:not-focus-visible:shadow-transparent aria-pressed:hover:bg-red-500",
  dark: "bg-neutral-700 ring-neutral-600 text-neutral-0 hover:bg-neutral-600 focus-visible:shadow-[0_0_0_2px_var(--color-neutral-900),0_0_0_4px_var(--color-red-400)] focus-visible:ring-transparent aria-pressed:bg-red-400 aria-pressed:text-neutral-900 aria-pressed:ring-transparent aria-pressed:hover:bg-red-500",
};

export const FilterTab = <T extends string>({
  active,
  text,
  mode = "light",
  filterValue,
  onSelectFilter,
}: FilterTabProps<T>) => {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`outline-0 cursor-pointer pt-1 pb-1.25 px-2.5 rounded-full ring-1 ring-inset preset-3 transition-[opacity,background-color,color] ${themeStyles[mode]}`}
      onClick={() => onSelectFilter(filterValue)}
    >
      {text}
    </button>
  );
};
