import { RouteObject } from "react-router-dom";
import Bildirim from "./pages/bildirim/Bildirim";
import Home from "./pages/Home";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/bildirim",
    element: <Bildirim />,
  },
];

export default routes;
