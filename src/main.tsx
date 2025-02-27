import "./assets/styles/app.scss";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ReduxStoreProvider } from "./providers/redux-store-provider.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import i18next from "i18next";
import routes from "./routes/routes.tsx";

const router = createBrowserRouter(routes, {
  basename: "/ui",
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ReduxStoreProvider>
      <I18nextProvider i18n={i18next}>
        <RouterProvider router={router} />
      </I18nextProvider>
    </ReduxStoreProvider>
  </StrictMode>
);
