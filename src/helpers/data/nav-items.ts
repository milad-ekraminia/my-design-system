import { SvgProps } from "@/types/icons/types";
import { FilesSvg } from "@/assets/icons/files-svg";
import { InterfaceSvg } from "@/assets/icons/interface-svg";
import { BellSvg } from "@/assets/icons/bell-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { MapSvg } from "@/assets/icons/map-svg";
import { GearSvg } from "@/assets/icons/gear-svg";
import { RotateArrowSvg } from "@/assets/icons/rotate-arrow-svg";
import { OgssSvg } from "@/assets/icons/ogss-svg";

export interface ItemsProps {
  title: string;
  Icon: (props: SvgProps) => any;
  route?: string;
  id: number;
  children?: ItemsProps[];
}

export const NAV_ITEMS = [
  {
    title: "Ana Sayfa",
    Icon: InterfaceSvg,
    route: "/",
    id: 1,
  },
  {
    title: "Bildirim",
    Icon: BellSvg,
    route: "/bildirimler",
    id: 2,
  },
  {
    title: "Kesinti",
    Icon: NetworkSvg,
    id: 3,
    children: [
      {
        title: "Plansız Kesintiler",
        Icon: BellSvg,
        route: "/plansiz-kesintiler",
        id: 31,
      },
      {
        title: "Planlı Kesintiler",
        Icon: BellSvg,
        route: "/planli-kesintiler",
        id: 32,
      },
    ],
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
  {
    title: "OGSS",
    Icon: OgssSvg,
    id: 8,
    children: [
      {
        title: "Kesintiler",
        Icon: BellSvg,
        route: "/ogss/kesintiler",
        id: 81,
      },
      {
        title: "Simulasyon",
        Icon: BellSvg,
        route: "/ogss/simulasyon",
        id: 82,
      },
      {
        title: "Tarihsel Şebeke",
        Icon: BellSvg,
        route: "/ogss/tarihsel-sebeke",
        id: 83,
      },
    ],
  },
] as const;
