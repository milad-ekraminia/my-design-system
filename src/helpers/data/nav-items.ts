import { SvgProps } from "@/types/icons/types";
import { BuildingSvg } from "@/assets/icons/building-svg";
import { CodeSvg } from "@/assets/icons/code-svg";
import { EditTextSvg } from "@/assets/icons/edit-text-svg";
import { FilesSvg } from "@/assets/icons/files-svg";
import { InterfaceSvg } from "@/assets/icons/interface-svg";
import { OfficeSvg } from "@/assets/icons/office-svg";
import { ServersSvg } from "@/assets/icons/servers-svg";
import { ServiceSvg } from "@/assets/icons/service-svg";
import { UserIcon } from "@/assets/icons/user-svg";

export interface ItemsProps {
  title: string;
  Icon: (props: SvgProps) => JSX.Element;
  route: string;
  id: number;
  activeProps: { stroke: string };
}

export const NAV_ITEMS = [
  {
    title: "Dashboard",
    Icon: InterfaceSvg,
    route: "/",
    id: 1,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "İzleme ve Ölçüm",
    Icon: OfficeSvg,
    route: "/office",
    id: 2,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Scada",
    Icon: ServersSvg,
    route: "/server",
    id: 3,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Raporlar",
    Icon: FilesSvg,
    route: "/files",
    id: 4,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Envanter Yönetimi",
    Icon: BuildingSvg,
    route: "/building",
    id: 5,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "BYS",
    Icon: ServiceSvg,
    route: "/service",
    id: 6,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Tanımlamalar",
    Icon: EditTextSvg,
    route: "/edit",
    id: 7,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Sistem Yönetimi",
    Icon: UserIcon,
    route: "/user",
    id: 8,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Yazılım Versiyonları",
    Icon: CodeSvg,
    route: "/code",
    id: 9,
    activeProps: { stroke: "#1570EF" },
  },
];
