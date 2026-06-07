
import { JSX, lazy, Suspense } from "react";
import { Loader } from "@/components/ui/loader/loader";
import { RouteObject } from "react-router-dom";


import ServerError from "@/pages/server-error/ServerError";
import { Home } from "@/components/pages/Home";


const Login = lazy(() => import("@/pages/login"));

const withLoader = (Component: JSX.Element) => (
  <Suspense
    fallback={
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "var(--bg-primary)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Loader />
      </div>
    }
  >
    {Component}
  </Suspense>
);

// const routes: RouteObject[] = [
//   { path: "/login", element: withLoader(<Login />) },
//   { path: "/", element: withLoader(<Dashboard />) },
//   { path: "/bildirimler", element: withLoader(<Bildirim />) },
//   { path: "/plansiz-kesintiler", element: withLoader(<UnplannedOutage />) },
//   { path: "/planli-kesintiler", element: withLoader(<PlannedOutage />) },
//   { path: "/harita", element: withLoader(<Harita />) },
//   { path: "/raporlar", element: withLoader(<Raporlar />) },
//   { path: "/yasam-dongusu", element: withLoader(<YasamDongusu />) },
//   { path: "/ayarlar", element: withLoader(<Ayarlar />) },
//   { path: "/kesinti-sebeke", element: withLoader(<KesintiSebeke />) },
//   { path: "/simulasyon", element: withLoader(<Simulasyon />) },
//   { path: "/ogss/kesintiler", element: withLoader(<OGSSOutages />) },
//   { path: "/ogss/simulasyon", element: withLoader(<OGSSSimulation />) },
//   {
//     path: "/ogss/tarihsel-sebeke",
//     element: withLoader(<OGSSHistoricalNetwork />),
//   },
//   {
//     path: "/signin-oidc",
//     element: <SigninOIDC />,
//   },
//   {
//     path: "/signout-callback-oidc",
//     element: <SignoutOIDC />,
//   },

//   // Small pages inline (no lazy to avoid extra requests)
//   { path: "/test", element: withLoader(<TestPage />) },
//   { path: "/unauthorized", element: <Unauthorized /> },
//   { path: "/not-found", element: <NotFound /> },
//   { path: "/server-error", element: <ServerError /> },

//   // Fallback for unknown routes
//   { path: "*", element: <NotFound /> },
// ];
// const routes: RouteObject[] = [
//   {
//     path: "/",
//     element: <ProtectedRoute />,
//     children: [
//       { path: "/", element: withLoader(<Dashboard />) },
//       { path: "/bildirimler", element: withLoader(<Bildirim />) },
//       { path: "/plansiz-kesintiler", element: withLoader(<UnplannedOutage />) },
//       { path: "/planli-kesintiler", element: withLoader(<PlannedOutage />) },
//       { path: "/harita", element: withLoader(<Harita />) },
//       { path: "/raporlar", element: withLoader(<Raporlar />) },
//       { path: "/yasam-dongusu", element: withLoader(<YasamDongusu />) },
//       { path: "/ayarlar", element: withLoader(<Ayarlar />) },
//       { path: "/kesinti-sebeke", element: withLoader(<KesintiSebeke />) },
//       { path: "/simulasyon", element: withLoader(<Simulasyon />) },
//       { path: "/ogss/kesintiler", element: withLoader(<OGSSOutages />) },
//       { path: "/ogss/simulasyon", element: withLoader(<OGSSSimulation />) },
//       {
//         path: "/ogss/tarihsel-sebeke",
//         element: withLoader(<OGSSHistoricalNetwork />),
//       },
//     ],
//   },
//   {
//     path: "/signin-oidc",
//     element: <SigninOIDC />,
//   },
//   {
//     path: "/signout-callback-oidc",
//     element: <SignoutOIDC />,
//   },

//   { path: "/test", element: withLoader(<TestPage />) },
//   { path: "/unauthorized", element: <Unauthorized /> },
//   { path: "/not-found", element: <NotFound /> },
//   { path: "/server-error", element: <ServerError /> },
//   { path: "/login", element: withLoader(<Login />) },

//   { path: "*", element: <NotFound /> },
// ];
const routes: RouteObject[] = [
  { path: "/login", element: withLoader(<Login />) },

  // Protected pages
  {
    path: "/",
    element: <>{withLoader(<Home />)}</>,
  },

  // DECORATIVE (NO AUTH)
  { path: "/server-error", element: <ServerError /> },

];

export default routes;
