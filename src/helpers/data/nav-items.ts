import { SvgProps } from "@/types/icons/types";
import { FilesSvg } from "@/assets/icons/files-svg";
import { InterfaceSvg } from "@/assets/icons/interface-svg";
import { BellSvg } from "@/assets/icons/bell-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { MapSvg } from "@/assets/icons/map-svg";
import { GearSvg } from "@/assets/icons/gear-svg";
import { RotateArrowSvg } from "@/assets/icons/rotate-arrow-svg";

export interface ItemsProps {
  title: string;
  Icon: (props: SvgProps) => JSX.Element;
  route: string;
  id: number;
  activeProps: { stroke: string };
}

export const NAV_ITEMS = [
  {
    title: "Ana Sayfa",
    Icon: InterfaceSvg,
    route: "/",
    id: 1,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Bildirimler",
    Icon: BellSvg,
    route: "/bildirimler",
    id: 2,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Kesintiler",
    Icon: NetworkSvg,
    route: "/kesintiler",
    id: 3,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Harita",
    Icon: MapSvg,
    route: "/harita",
    id: 4,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Raporlar",
    Icon: FilesSvg,
    route: "/raporlar",
    id: 5,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Yaşam Döngüsü",
    Icon: RotateArrowSvg,
    route: "/yasam-dongusu",
    id: 6,
    activeProps: { stroke: "#1570EF" },
  },
  {
    title: "Ayarlar",
    Icon: GearSvg,
    route: "/ayarlar",
    id: 7,
    activeProps: { stroke: "#1570EF" },
  },
];
