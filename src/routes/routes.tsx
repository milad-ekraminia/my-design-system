import SigninOIDC from "@/pages/auth/SigninOIDC";
import SignoutOIDC from "@/pages/auth/SignoutOIDC";
import { Ayarlar } from "@/pages/ayarlar/Ayarlar";
import Bildirim from "@/pages/bildirim/Bildirim";
import Dashboard from "@/pages/dashboard/Dashboard";
import Harita from "@/pages/harita/Harita";
import KesintiSebeke from "@/pages/kesinti-sebeke/KesintiSebeke";
import Kesinti from "@/pages/kesinti/Kesinti";
import { OGSSHistoricalNetwork } from "@/pages/ogss/historical-network";
import { OGSSOutages } from "@/pages/ogss/outages";
import { OGSSSimulation } from "@/pages/ogss/simulation";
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
    path: "/kesinti-sebeke",
    element: <KesintiSebeke />,
  },
  {
    path: "/simulasyon",
    element: <Simulasyon />,
  },
  {
    path: "/ogss/kesintiler",
    element: <OGSSOutages />,
  },
  {
    path: "/ogss/simulasyon",
    element: <OGSSSimulation />,
  },
  {
    path: "/ogss/tarihsel-sebeke",
    element: <OGSSHistoricalNetwork />,
  },
  {
    path: "/signin-oidc",
    element: <SigninOIDC />,
  },
  {
    path: "/signout-callback-oidc",
    element: <SignoutOIDC />,
  },
];

export default routes;
