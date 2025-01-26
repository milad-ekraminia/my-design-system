import { RouteObject } from "react-router-dom";
import Bildirim from "./pages/bildirim/Bildirim";
import Home from "./pages/Home";
import Kesinti from "./pages/kesinti/Kesinti";
import { Raporlar } from "./pages/raporlar/Raporlar";
import YasamDongusu from "./pages/yasam-dongusu/YasamDongusu";
import { Ayarlar } from "./pages/ayarlar/Ayarlar";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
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
];

export default routes;
