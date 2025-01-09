import { SvgProps } from "@/types/icons/types";
import { BuildingIcon } from "./building-svg";
import { CodeIcon } from "./code-svg";
import { EditTextIcon } from "./edit-text-svg";
import { FilesIcon } from "./files-svg";
import { InterfaceIcon } from "./interface-svg";
import { OfficeIcon } from "./office-svg";
import { ServersIcon } from "./servers-svg";
import { ServiceIcon } from "./service-svg";
import { UserIcon } from "./user-svg";

export interface IconsProps {
  Icon: (props: SvgProps) => JSX.Element;
  route: string;
  id: number;
  activeProps: { stroke: string };
}

export const NAV_ICONS = [
  {
    Icon: InterfaceIcon,
    route: "/",
    id: 1,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: OfficeIcon,
    route: "/office",
    id: 2,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: ServersIcon,
    route: "/server",
    id: 3,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: FilesIcon,
    route: "/files",
    id: 4,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: BuildingIcon,
    route: "/building",
    id: 5,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: ServiceIcon,
    route: "/service",
    id: 6,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: EditTextIcon,
    route: "/edit",
    id: 7,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: UserIcon,
    route: "/user",
    id: 8,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: CodeIcon,
    route: "/code",
    id: 9,
    activeProps: { stroke: "#1570EF" },
  },
];
