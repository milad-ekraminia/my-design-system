import { SvgProps } from "@/types/icons/types";
import { BuildingSvg } from "@/assets/icons/building-svg";
import { FilesSvg } from "@/assets/icons/files-svg";
import { InterfaceSvg } from "@/assets/icons/interface-svg";
import { OfficeSvg } from "@/assets/icons/office-svg";
import { ServersSvg } from "@/assets/icons/servers-svg";
import { ServiceSvg } from "@/assets/icons/service-svg";
import { BellSvg } from "@/assets/icons/bell-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { MapSvg } from "@/assets/icons/map-svg";
import { GearSvg } from "@/assets/icons/gear-svg";

export interface ItemsProps {
  title: string;
  Icon: (props: SvgProps) => JSX.Element;
  route: string;
  id: number;
  activeProps: { stroke: string };
}

export const NAV_ITEMS = [
  {
    title: "Bildirimler",
    Icon: InterfaceSvg,
    route: "/bildirimler",
    id: 1,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Kesintiler",
    Icon: BellSvg,
    route: "/kesintiler",
    id: 2,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Harita",
    Icon: NetworkSvg,
    route: "/harita",
    id: 3,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Raporlar",
    Icon: MapSvg,
    route: "/raporlar",
    id: 4,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Yaşam Döngüsü",
    Icon: FilesSvg,
    route: "/yasam-dongusu",
    id: 5,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Ayarlar",
    Icon: GearSvg,
    route: "/ayarlar",
    id: 6,
    activeProps: { stroke: "#1570EF" },
  },
];
