import { SvgProps } from "@/types/icons/types";
import { FilesSvg } from "@/assets/icons/files-svg";
import { InterfaceSvg } from "@/assets/icons/interface-svg";
import { BellSvg } from "@/assets/icons/bell-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { MapSvg } from "@/assets/icons/map-svg";
import { GearSvg } from "@/assets/icons/gear-svg";
import { RotateArrowSvg } from "@/assets/icons/rotate-arrow-svg";
// import { ChartAnalyticsSvg } from "@/assets/icons/chart-analytics-svg";

export interface ItemsProps {
  title: string;
  Icon: (props: SvgProps) => JSX.Element;
  route: string;
  id: number;
}

export const NAV_ITEMS = [
  {
    title: "Ana Sayfa",
    Icon: InterfaceSvg,
    route: "/",
    id: 1,
  },
  {
    title: "Bildirimler",
    Icon: BellSvg,
    route: "/bildirimler",
    id: 2,
  },
  {
    title: "Kesintiler",
    Icon: NetworkSvg,
    route: "/kesintiler",
    id: 3,
  },
  {
    title: "Harita",
    Icon: MapSvg,
    route: "/harita",
    id: 4,
  },
  {
    title: "Raporlar",
    Icon: FilesSvg,
    route: "/raporlar",
    id: 5,
  },
  {
    title: "Yaşam Döngüsü",
    Icon: RotateArrowSvg,
    route: "/yasam-dongusu",
    id: 6,
  },
  /*  {
    title: "Kesinti ve Şebeke Analizi",
    Icon: ChartAnalyticsSvg,
    route: "/kesinti-sebeke",
    id: 7,
  }, */
  {
    title: "Ayarlar",
    Icon: GearSvg,
    route: "/ayarlar",
    id: 7,
  },
] as const;
