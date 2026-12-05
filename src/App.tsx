import Logo from "./assets/images/logo.svg?react";
import Moon from "./assets/images/icon-moon.svg?react";
import Sun from "./assets/images/icon-sun.svg?react";
import { FilterTab } from "./components/FilterTab";
import { useEffect, useMemo, useState } from "react";
import { ExtensionCard } from "./components/ExtensionCard";
import { extensionData } from "./data/extensions";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { useTheme } from "./hooks/useTheme";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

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
    setExtensions((prev) => prev.filter((e) => e.id !== id));
  };

  const { theme, setTheme } = useTheme();

  const reducedMotion = usePrefersReducedMotion();
  const [animationExtension, setAnimationEnabled] = useAutoAnimate({
    duration: 200,
  });

  useEffect(() => {
    setAnimationEnabled(!reducedMotion);
  }, [reducedMotion, setAnimationEnabled]);

  return (
    <div className="light-gradient bg-cover dark:dark-gradient min-h-dvh flex justify-center pt-[clamp(1.25rem,1.011rem+1.018vw,1.5rem)] pb-8 px-[clamp(1rem,0.046rem+4.071vw,2rem)] lg:pt-5">
      <div className="flex flex-col gap-5 max-w-146.25 lg:gap-8 w-full">
        <header className="flex flex-col gap-5 lg:gap-8">
          <nav className="flex items-center py-1 px-1.5 rounded-[0.625rem] justify-between bg-neutral-0 ring-1 ring-inset ring-neutral-200 shadow-[0_2px_3px_0_#D9E5F4] dark:bg-neutral-800 dark:ring-transparent dark:shadow-transparent">
            <Logo
              aria-label="Extensions"
              role="img"
              className="dark:[--logo-color:var(--color-red-400)] dark:[--text-logo-color:#ffffff]"
            />
            <button
              type="button"
              aria-label="Toggle dark theme"
              aria-pressed={theme === "dark"}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="size-6.25 bg-neutral-100 rounded-xl flex items-center justify-center cursor-pointer hover:bg-neutral-300 focus-visible:shadow-[0_0_0_2px_var(--color-neutral-0),0_0_0_4px_var(--color-red-400)] outline-0 dark:bg-neutral-700 dark:hover:bg-neutral-600 transition-colors dark:focus-visible:shadow-[0_0_0_2px_var(--color-neutral-800),0_0_0_4px_var(--color-red-400)]"
            >
              {theme === "light" ? (
                <Moon aria-hidden="true" />
              ) : (
                <Sun aria-hidden="true" />
              )}
            </button>
          </nav>
          <div className="flex flex-col gap-3 text-center items-center md:flex-row md:justify-between">
            <h1 className="preset-1 text-neutral-900 dark:text-neutral-0">
              Extensions List
            </h1>
            <div
              role="group"
              aria-label="Filter extensions"
              className="flex gap-1.5"
            >
              <FilterTab<FilterTypes>
                active={filter === "all"}
                text="All"
                filterValue="all"
                onSelectFilter={setFilter}
              />
              <FilterTab<FilterTypes>
                active={filter === "active"}
                text="Active"
                filterValue="active"
                onSelectFilter={setFilter}
              />
              <FilterTab<FilterTypes>
                active={filter === "inactive"}
                text="Inactive"
                filterValue="inactive"
                onSelectFilter={setFilter}
              />
            </div>
          </div>
        </header>
        <main>
          <ul
            ref={animationExtension}
            className="grid grid-cols-1 gap-1.5 md:grid-cols-2 lg:grid-cols-3 md:-mt-1 lg:-mt-4"
            role="list"
          >
            {visible.map((e) => {
              return (
                <ExtensionCard
                  logo={e.logo}
                  name={e.name}
                  description={e.description}
                  isActive={e.isActive}
                  key={e.id}
                  onToggle={handleToggle}
                  onRemove={handleRemove}
                  numId={e.id}
                />
              );
            })}
          </ul>
        </main>
      </div>
    </div>
  );
};

export default App;
