export type SvgComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;
import DevLens from "../assets/images/logo-devlens.svg?react";
import StyleSpy from "../assets/images/logo-style-spy.svg?react";
import SpeedBoost from "../assets/images/logo-speed-boost.svg?react";
import JSONWizard from "../assets/images/logo-json-wizard.svg?react";
import TabMasterPro from "../assets/images/logo-tab-master-pro.svg?react";
import ViewportBuddy from "../assets/images/logo-viewport-buddy.svg?react";
import MarkupNotes from "../assets/images/logo-markup-notes.svg?react";
import GridGuides from "../assets/images/logo-grid-guides.svg?react";
import PalettePicker from "../assets/images/logo-palette-picker.svg?react";
import LinkChecker from "../assets/images/logo-link-checker.svg?react";
import DomSnapshot from "../assets/images/logo-dom-snapshot.svg?react";
import ConsolePlus from "../assets/images/logo-console-plus.svg?react";

interface ExtensionCardProps extends React.SVGProps<SVGSVGElement> {
  logo: SvgComponent;
  name: string;
  description: string;
  isActive: boolean;
}

export const extensionData: ExtensionCardProps[] = [
  {
    logo: DevLens,
    name: "DevLens",
    description:
      "Quickly inspect page layouts and visualize element boundaries.",
    isActive: true,
  },
  {
    logo: StyleSpy,
    name: "StyleSpy",
    description: "Instantly analyze and copy CSS from any webpage element.",
    isActive: true,
  },
  {
    logo: SpeedBoost,
    name: "SpeedBoost",
    description: "Optimizes browser resource usage to accelerate page loading.",
    isActive: false,
  },
  {
    logo: JSONWizard,
    name: "JSONWizard",
    description:
      "Formats, validates, and prettifies JSON responses in-browser.",
    isActive: true,
  },
  {
    logo: TabMasterPro,
    name: "TabMaster Pro",
    description: "Organizes browser tabs into groups and sessions.",
    isActive: true,
  },
  {
    logo: ViewportBuddy,
    name: "ViewportBuddy",
    description:
      "Simulates various screen resolutions directly within the browser.",
    isActive: false,
  },
  {
    logo: MarkupNotes,
    name: "Markup Notes",
    description:
      "Enables annotation and notes directly onto webpages for collaborative debugging.",
    isActive: true,
  },
  {
    logo: GridGuides,
    name: "GridGuides",
    description:
      "Overlay customizable grids and alignment guides on any webpage.",
    isActive: false,
  },
  {
    logo: PalettePicker,
    name: "Palette Picker",
    description: "Instantly extracts color palettes from any webpage.",
    isActive: true,
  },
  {
    logo: LinkChecker,
    name: "LinkChecker",
    description: "Scans and highlights broken links on any page.",
    isActive: true,
  },
  {
    logo: DomSnapshot,
    name: "DOM Snapshot",
    description: "Capture and export DOM structures quickly.",
    isActive: false,
  },
  {
    logo: ConsolePlus,
    name: "ConsolePlus",
    description:
      "Enhanced developer console with advanced filtering and logging.",
    isActive: true,
  },
];
