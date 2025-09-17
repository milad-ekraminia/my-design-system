import { SvgProps } from "@/types/icons/types";
import { FilesSvg } from "@/assets/icons/files-svg";
import { InterfaceSvg } from "@/assets/icons/interface-svg";
import { BellSvg } from "@/assets/icons/bell-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { MapSvg } from "@/assets/icons/map-svg";
import { GearSvg } from "@/assets/icons/gear-svg";
import { RotateArrowSvg } from "@/assets/icons/rotate-arrow-svg";
import { OgssSvg } from "@/assets/icons/ogss-svg";
import { UnplannedOutageSvg } from "@/assets/icons/unplanned-outage-svg";
import { PlannedOutageSvg } from "@/assets/icons/planned-outage-svg";
import { OutageSvg } from "@/assets/icons/outage-svg";
import { SimulationSvg } from "@/assets/icons/simulation-svg";
import { NetworkHistorySvg } from "@/assets/icons/network-history-svg";
import { EmbeddedBiSvg } from "@/assets/icons/embedded-bi-svg";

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
        Icon: UnplannedOutageSvg,
        route: "/plansiz-kesintiler",
        id: 31,
      },
      {
        title: "Planlı Kesintiler",
        Icon: PlannedOutageSvg,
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
        Icon: OutageSvg,
        route: "/ogss/kesintiler",
        id: 81,
      },
      {
        title: "Simulasyon",
        Icon: SimulationSvg,
        route: "/ogss/simulasyon",
        id: 82,
      },
      {
        title: "Tarihsel Şebeke",
        Icon: NetworkHistorySvg,
        route: "/ogss/tarihsel-sebeke",
        id: 83,
      },
    ],
  },
  {
    title: "Embedded BI",
    Icon: EmbeddedBiSvg,
    route: "http://10.34.200.2/",
    id: 10,
    external: true,
  },
] as const;
