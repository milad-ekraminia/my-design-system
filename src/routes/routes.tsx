import { Ayarlar } from "@/pages/ayarlar/Ayarlar";
import Bildirim from "@/pages/bildirim/Bildirim";
import Dashboard from "@/pages/dashboard/Dashboard";
import Harita from "@/pages/harita/Harita";
import Home from "@/pages/Home";
import KesintiSebeke from "@/pages/kesinti-sebeke/KesintiSebeke";
import Kesinti from "@/pages/kesinti/Kesinti";
import PlannedOutage from "@/pages/planned-outages/PlannedOutages";
import { Raporlar } from "@/pages/raporlar/Raporlar";
import Simulasyon from "@/pages/simulasyon/Simulasyon";
import UnplannedOutage from "@/pages/unplanned-outages/UnPlannedOutages";
import YasamDongusu from "@/pages/yasam-dongusu/YasamDongusu";
import { RouteObject } from "react-router-dom";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/bildirimler",
    element: <Bildirim />,
  },
  {
    path: "/kesintiler",
    element: <Kesinti />,
  },
  {
    path: "/plansiz-kesintiler",
    element: <UnplannedOutage />,
  },
  {
    path: "/planli-kesintiler",
    element: <PlannedOutage />,
  },

  {
    path: "/harita",
    element: <Harita />,
  },
  {
    path: "/raporlar",
    element: <Raporlar />,
  },
  {
    path: "/yasam-dongusu",
    element: <YasamDongusu />,
  },
  {
    path: "/ayarlar",
    element: <Ayarlar />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/kesinti-sebeke",
    element: <KesintiSebeke />,
  },
  {
    path: "/simulasyon",
    element: <Simulasyon />,
  },
];

export default routes;
