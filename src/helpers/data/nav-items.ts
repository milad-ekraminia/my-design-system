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
    Icon: InterfaceSvg,
    route: "/",
    id: 1,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "İzleme ve Ölçüm",
    Icon: OfficeSvg,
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
    Icon: ServersSvg,
    route: "/server",
    id: 3,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "Raporlar",
    Icon: FilesSvg,
    route: "/files",
    id: 4,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "Envanter Yönetimi",
    Icon: BuildingSvg,
    route: "/building",
    id: 5,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "BYS",
    Icon: ServiceSvg,
    route: "/service",
    id: 6,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
  {
    title: "Tanımlamalar",
    Icon: EditTextSvg,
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
    Icon: CodeSvg,
    route: "/code",
    id: 9,
    activeProps: { stroke: "#1570EF" },
    subMenu: null,
  },
];
