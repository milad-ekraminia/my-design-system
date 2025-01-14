import { RouteObject } from "react-router-dom";
import Bildirim from "./pages/bildirim/Bildirim";
import Home from "./pages/Home";
import Kesinti from "./pages/kesinti/Kesinti";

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
];

export default routes;
