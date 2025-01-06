import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ReduxStoreProvider } from "./providers/redux-store-provider.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import routes from "./routes.tsx";

const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ReduxStoreProvider>
      <RouterProvider router={router} />
    </ReduxStoreProvider>
  </StrictMode>
);
