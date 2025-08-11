import  { lazy, Suspense } from "react";

import { Ayarlar } from "@/pages/ayarlar/Ayarlar";
import Bildirim from "@/pages/bildirim/Bildirim";
import Dashboard from "@/pages/dashboard/Dashboard";
const Harita = lazy(() => import("@/pages/harita/Harita"));
import KesintiSebeke from "@/pages/kesinti-sebeke/KesintiSebeke";
import Login from "@/pages/login";
import { NotFound } from "@/pages/not-found/NotFound";
import { OGSSHistoricalNetwork } from "@/pages/ogss/historical-network";
import { OGSSOutages } from "@/pages/ogss/outages";
import { OGSSSimulation } from "@/pages/ogss/simulation";
import PlannedOutage from "@/pages/planned-outages/PlannedOutages";
import { Raporlar } from "@/pages/raporlar/Raporlar";
import { ServerError } from "@/pages/server-error/ServerError";
import Simulasyon from "@/pages/simulasyon/Simulasyon";
import { Unauthorized } from "@/pages/unauthorized/Unauthorized";
import UnplannedOutage from "@/pages/unplanned-outages/UnPlannedOutages";
import YasamDongusu from "@/pages/yasam-dongusu/YasamDongusu";
import { RouteObject } from "react-router-dom";
import { Loader } from "@/components/ui/loader/loader";

const routes: RouteObject[] = [
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/bildirimler",
    element: <Bildirim />,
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
    element: (
      <Suspense fallback={<Loader />}>
        <Harita />
      </Suspense>
    ),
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
    path: "unauthorized",
    element: <Unauthorized />,
  },
  {
    path: "/not-found",
    element: <NotFound />,
  },
  {
    path: "/server-error",
    element: <ServerError />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
