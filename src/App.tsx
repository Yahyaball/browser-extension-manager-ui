import Logo from "./assets/images/logo.svg?react";
import Moon from "./assets/images/icon-moon.svg?react";
import { FilterTab } from "./components/button/FilterTab";
import { useMemo, useState } from "react";
import { ExtensionCard } from "./components/extension/ExtensionCard";
import { extensionData } from "./store/extensions";

type FilterTypes = "all" | "active" | "inactive";

const App = () => {
  const [filter, setFilter] = useState<FilterTypes>("all");
  const [extensions, setExtensions] = useState(extensionData);

  const handleToggle = (name: string) => {
    setExtensions((prev) =>
      prev.map((e) => (e.name === name ? { ...e, isActive: !e.isActive } : e)),
    );
  };

  const visible = useMemo(() => {
    if (filter === "all") return extensions;
    return extensions.filter((e) =>
      filter === "active" ? e.isActive : !e.isActive,
    );
  }, [extensions, filter]);

  const handleRemove = (id: number) => {
    setExtensions((prev) => prev.filter((_, i) => i !== id));
  };

  return (
    <div className="flex flex-col gap-5 pt-2.5 pb-8 px-2">
      <header className="flex flex-col gap-5">
        <nav className="flex items-center py-1 px-1.5 rounded-[0.625rem] justify-between bg-neutral-0 ring-1 ring-inset ring-neutral-200 shadow-[0_2px_3px_0_#D9E5F4]">
          <Logo aria-label="Extensions" />
          <button
            type="button"
            aria-label="Toggle dark mode"
            className="size-6.25 bg-neutral-100 rounded-xl flex items-center justify-center cursor-pointer"
          >
            <Moon />
          </button>
        </nav>
        <div className="flex flex-col gap-3 text-center items-center">
          <h1 className="preset-1">Extensions List</h1>
          <div className="flex gap-1.5">
            <FilterTab<FilterTypes>
              active={filter === "all"}
              text="All"
              mode="light"
              filterValue="all"
              onSelectFilter={setFilter}
            />
            <FilterTab<FilterTypes>
              active={filter === "active"}
              text="Active"
              mode="light"
              filterValue="active"
              onSelectFilter={setFilter}
            />
            <FilterTab<FilterTypes>
              active={filter === "inactive"}
              text="Inactive"
              mode="light"
              filterValue="inactive"
              onSelectFilter={setFilter}
            />
          </div>
        </div>
      </header>
      <main className="flex flex-col gap-1.5">
        {visible.map((e, i) => {
          return (
            <ExtensionCard
              logo={e.logo}
              name={e.name}
              description={e.description}
              isActive={e.isActive}
              key={e.name}
              onToggle={handleToggle}
              onRemove={handleRemove}
              idNum={i}
            />
          );
        })}
      </main>
    </div>
  );
};

export default App;
