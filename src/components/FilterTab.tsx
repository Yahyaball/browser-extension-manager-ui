interface FilterTabProps<T extends string> {
  active?: boolean;
  text?: string;
  filterValue: T;
  onSelectFilter: (filter: T) => void;
}

export const FilterTab = <T extends string>({
  active,
  text,
  filterValue,
  onSelectFilter,
}: FilterTabProps<T>) => {
  return (
    <button
      type="button"
      aria-pressed={active}
      className="outline-0 cursor-pointer pt-1 pb-1.25 px-2.5 rounded-full ring-1 ring-inset preset-3 aria-pressed:preset-4 transition-[opacity,background-color,color] bg-neutral-0 ring-neutral-200 not-aria-pressed:hover:opacity-70 shadow-xs not-focus-visible:shadow-[#B8C4D7]/40 focus-visible:shadow-[0_0_0_2px_var(--color-neutral-200),0_0_0_4px_var(--color-red-400)] aria-pressed:bg-red-700 aria-pressed:text-neutral-0 aria-pressed:ring-transparent aria-pressed:not-focus-visible:shadow-transparent aria-pressed:hover:bg-red-500 dark:bg-neutral-700 dark:ring-neutral-600 dark:text-neutral-0 dark:hover:bg-neutral-600 dark:not-aria-pressed:hover:opacity-100 dark:focus-visible:shadow-[0_0_0_2px_var(--color-neutral-900),0_0_0_4px_var(--color-red-400)] dark:aria-pressed:bg-red-400 dark:aria-pressed:text-neutral-900 dark:aria-pressed:hover:bg-red-500 dark:shadow-none"
      onClick={() => onSelectFilter(filterValue)}
    >
      {text}
    </button>
  );
};
