import { useAutoAnimate } from "@formkit/auto-animate/react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useEffect } from "react";

interface ToggleProps {
  pressed: boolean;
  disabled?: boolean;
  labelledBy: string;
  onToggle: () => void;
}

export const Toggle = ({
  pressed,
  disabled,
  onToggle,
  labelledBy,
}: ToggleProps) => {
  const reducedMotion = usePrefersReducedMotion();
  const [animationToggle, setAnimationEnabled] = useAutoAnimate({
    duration: 200,
  });

  useEffect(() => {
    setAnimationEnabled(!reducedMotion);
  }, [reducedMotion, setAnimationEnabled]);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={pressed}
      disabled={disabled}
      className="enabled:cursor-pointer w-4.5 h-2.5 p-0.25 rounded-full bg-neutral-300 focus-visible:shadow-[0_0_0_2px_var(--color-neutral-0),0_0_0_4px_var(--color-red-400)] outline-0 disabled:bg-neutral-100 group flex aria-checked:enabled:bg-red-700 aria-checked:enabled:hover:bg-red-500 transition-colors dark:bg-neutral-600 dark:aria-checked:enabled:bg-red-400 dark:focus-visible:shadow-[0_0_0_2px_var(--color-neutral-800),0_0_0_4px_var(--color-red-400)]"
      onClick={onToggle}
      ref={animationToggle}
      aria-labelledby={labelledBy}
    >
      {pressed && <span key="spacer" className="flex-1" />}
      <div
        key="thumb"
        className="size-2 shrink-0 rounded-full bg-neutral-0 shadow-[0_1px_3px_0_#0A0D1226,0_1px_2px_-1px_#0A0D1226] group-disabled:bg-[#FAFAFA]"
      />
    </button>
  );
};
