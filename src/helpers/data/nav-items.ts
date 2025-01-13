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
import { WarningSvg } from "@/assets/icons/warning-svg";
import { MapSvg } from "@/assets/icons/map-svg";
import { PieChartSvg } from "@/assets/icons/pie-chart-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";

export interface ItemsProps {
  title: string;
  Icon: (props: SvgProps) => JSX.Element;
  route: string;
  id: number;
  activeProps: { stroke: string };
  subMenu:
    | { title: string; Icon: (props: SvgProps) => JSX.Element; id: number }[]
    | null;
}

export const NAV_ITEMS = [
  {
    title: "Dashboard",
    Icon: InterfaceIcon,
    route: "/",
    id: 1,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "İzleme ve Ölçüm",
    Icon: OfficeIcon,
    route: "/office",
    id: 2,
    activeProps: { stroke: "#1570EF" },
    subMenu: [
      {
        title: "Organizasyon Takibi",
        Icon: NetworkSvg,
        id: 1,
      },
      {
        title: "Harita",
        Icon: MapSvg,
        id: 2,
      },
      {
        title: "Grafikler (Trend Analizi)",
        Icon: PieChartSvg,
        id: 3,
      },
      {
        title: "Alarmlar",
        Icon: WarningSvg,
        id: 4,
      },
    ],
  },
  {
    title: "Scada",
    Icon: ServersIcon,
    route: "/server",
    id: 3,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "Raporlar",
    Icon: FilesIcon,
    route: "/files",
    id: 4,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "Envanter Yönetimi",
    Icon: BuildingIcon,
    route: "/building",
    id: 5,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "BYS",
    Icon: ServiceIcon,
    route: "/service",
    id: 6,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "Tanımlamalar",
    Icon: EditTextIcon,
    route: "/edit",
    id: 7,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "Sistem Yönetimi",
    Icon: UserIcon,
    route: "/user",
    id: 8,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "Yazılım Versiyonları",
    Icon: CodeIcon,
    route: "/code",
    id: 9,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
];
