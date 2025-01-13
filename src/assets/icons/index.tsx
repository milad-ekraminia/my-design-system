import { SvgProps } from "@/types/icons/types";
import { BuildingSvg } from "./building-svg";
import { CodeSvg } from "./code-svg";
import { EditTextSvg } from "./edit-text-svg";
import { FilesSvg } from "./files-svg";
import { InterfaceSvg } from "./interface-svg";
import { OfficeSvg } from "./office-svg";
import { ServersSvg } from "./servers-svg";
import { ServiceSvg } from "./service-svg";
import { UserIcon } from "./user-svg";

export interface IconsProps {
  Icon: (props: SvgProps) => JSX.Element;
  route: string;
  id: number;
  activeProps: { stroke: string };
}

export const NAV_ICONS = [
  {
    Icon: InterfaceSvg,
    route: "/",
    id: 1,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: OfficeSvg,
    route: "/office",
    id: 2,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: ServersSvg,
    route: "/server",
    id: 3,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: FilesSvg,
    route: "/files",
    id: 4,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: BuildingSvg,
    route: "/building",
    id: 5,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: ServiceSvg,
    route: "/service",
    id: 6,
    activeProps: { stroke: "#1570EF" },
  },
  {
    Icon: EditTextSvg,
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
    Icon: CodeSvg,
    route: "/code",
    id: 9,
    activeProps: { stroke: "#1570EF" },
  },
];
