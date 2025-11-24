import SigninOIDC from "@/pages/auth/SigninOIDC";
import SignoutOIDC from "@/pages/auth/SignoutOIDC";
import { JSX, lazy, Suspense } from "react";
import { Loader } from "@/components/ui/loader/loader";
import { RouteObject } from "react-router-dom";

// Inline small, lightweight pages
import Unauthorized from "@/pages/unauthorized/Unauthorized";
import NotFound from "@/pages/not-found/NotFound";
import ServerError from "@/pages/server-error/ServerError";
import TestPage from "@/components/ui/dummy-table/test";

// Lazy-load heavy or feature pages
const Dashboard = lazy(() => import("@/pages/dashboard/Dashboard"));
const Bildirim = lazy(() => import("@/pages/bildirim/Bildirim"));
const UnplannedOutage = lazy(
  () => import("@/pages/unplanned-outages/UnPlannedOutages")
);
const PlannedOutage = lazy(
  () => import("@/pages/planned-outages/PlannedOutages")
);
const Harita = lazy(() => import("@/pages/harita/Harita"));
const Raporlar = lazy(() => import("@/pages/raporlar/Raporlar"));
const YasamDongusu = lazy(() => import("@/pages/yasam-dongusu/YasamDongusu"));
const Ayarlar = lazy(() => import("@/pages/ayarlar/Ayarlar"));
const KesintiSebeke = lazy(
  () => import("@/pages/kesinti-sebeke/KesintiSebeke")
);
const Simulasyon = lazy(() => import("@/pages/simulasyon/Simulasyon"));
const OGSSOutages = lazy(() => import("@/pages/ogss/outages"));
const OGSSSimulation = lazy(() => import("@/pages/ogss/simulation"));
const OGSSHistoricalNetwork = lazy(
  () => import("@/pages/ogss/historical-network")
);
const Login = lazy(() => import("@/pages/login"));

const withLoader = (Component: JSX.Element) => (
  <Suspense fallback={<Loader />}>{Component}</Suspense>
);

const routes: RouteObject[] = [
  { path: "/login", element: withLoader(<Login />) },
  { path: "/", element: withLoader(<Dashboard />) },
  { path: "/bildirimler", element: withLoader(<Bildirim />) },
  { path: "/plansiz-kesintiler", element: withLoader(<UnplannedOutage />) },
  { path: "/planli-kesintiler", element: withLoader(<PlannedOutage />) },
  { path: "/harita", element: withLoader(<Harita />) },
  { path: "/raporlar", element: withLoader(<Raporlar />) },
  { path: "/yasam-dongusu", element: withLoader(<YasamDongusu />) },
  { path: "/ayarlar", element: withLoader(<Ayarlar />) },
  { path: "/kesinti-sebeke", element: withLoader(<KesintiSebeke />) },
  { path: "/simulasyon", element: withLoader(<Simulasyon />) },
  { path: "/ogss/kesintiler", element: withLoader(<OGSSOutages />) },
  { path: "/ogss/simulasyon", element: withLoader(<OGSSSimulation />) },
  {
    path: "/ogss/tarihsel-sebeke",
    element: withLoader(<OGSSHistoricalNetwork />),
  },
  {
    path: "/signin-oidc",
    element: <SigninOIDC />,
  },
  {
    path: "/signout-callback-oidc",
    element: <SignoutOIDC />,
  },

  // Small pages inline (no lazy to avoid extra requests)
  { path: "/test", element: withLoader(<TestPage />) },
  { path: "/unauthorized", element: <Unauthorized /> },
  { path: "/not-found", element: <NotFound /> },
  { path: "/server-error", element: <ServerError /> },

  // Fallback for unknown routes
  { path: "*", element: <NotFound /> },
];

export default routes;
