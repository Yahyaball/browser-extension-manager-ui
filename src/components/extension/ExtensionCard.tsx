import { Toggle } from "../toggle/Toggle";

export type SvgComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

interface ExtensionCardProps {
  logo: SvgComponent;
  name: string;
  idNum: number;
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
  idNum,
}: ExtensionCardProps) => {
  return (
    <section className="p-2.5 flex flex-col bg-neutral-0 rounded-[1.25rem] ring-1 ring-inset ring-neutral-200 shadow-[0_2px_2px_0_#C2CEE133,0_1px_5px_1px_#C2CEE138] h-25 justify-between">
      <div className="flex gap-2 items-start">
        <div className="size-7.5">
          <Logo />
        </div>
        <div className="flex gap-1 flex-col">
          <h2 className="preset-2 text-neutral-900">{name}</h2>
          <p className="preset-5 text-neutral-600">{description}</p>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <button
          type="button"
          className="py-1 px-2 rounded-full ring-1 ring-inset ring-neutral-300 text-neutral-900 cursor-pointer"
          onClick={() => onRemove(idNum)}
        >
          Remove
        </button>
        <Toggle pressed={isActive} onToggle={() => onToggle(name)} />
      </div>
    </section>
  );
};
