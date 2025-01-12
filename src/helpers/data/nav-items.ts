import { SvgProps } from "@/types/icons/types";
import { BuildingIcon } from "@/assets/icons/building-svg";
import { CodeIcon } from "@/assets/icons/code-svg";
import { EditTextIcon } from "@/assets/icons/edit-text-svg";
import { FilesIcon } from "@/assets/icons/files-svg";
import { InterfaceIcon } from "@/assets/icons/interface-svg";
import { OfficeIcon } from "@/assets/icons/office-svg";
import { ServersIcon } from "@/assets/icons/servers-svg";
import { ServiceIcon } from "@/assets/icons/service-svg";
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
    Icon: InterfaceIcon,
    route: "/",
    id: 1,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "İzleme ve Ölçüm",
    Icon: OfficeIcon,
    route: "/office",
    id: 2,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Scada",
    Icon: ServersIcon,
    route: "/server",
    id: 3,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Raporlar",
    Icon: FilesIcon,
    route: "/files",
    id: 4,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Envanter Yönetimi",
    Icon: BuildingIcon,
    route: "/building",
    id: 5,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "BYS",
    Icon: ServiceIcon,
    route: "/service",
    id: 6,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Tanımlamalar",
    Icon: EditTextIcon,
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
    Icon: CodeIcon,
    route: "/code",
    id: 9,
    activeProps: { stroke: "#1570EF" },
  },
];
