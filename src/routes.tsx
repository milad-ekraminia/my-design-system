import { RouteObject } from "react-router-dom";
import Bildirim from "./pages/bildirim/Bildirim";
import Kesinti from "./pages/kesinti/Kesinti";
import { Raporlar } from "./pages/raporlar/Raporlar";
import YasamDongusu from "./pages/yasam-dongusu/YasamDongusu";
import Dashboard from "./pages/dashboard/Dashboard";
import { Ayarlar } from "./pages/ayarlar/Ayarlar";
import Home from "./pages/Home";
import Harita from "./pages/harita/Harita";
import TreePage from "./pages/tree/TreePage";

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
    path: "/tree",
    element: <TreePage />,
  },
];

export default routes;
