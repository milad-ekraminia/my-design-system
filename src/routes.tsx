import { RouteObject } from "react-router-dom";

const routes: RouteObject[] = [
    {
        path: "/",
        element: <Login />, // This is for the root ("/") route
      },
      {
        path: "/login",
        element: <Login />, // Separate route for "/login"
      },    
]

export default routes