// store.ts
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage

import drawerReducer from "./drawer-slice";
import filterReducer from "./filter-slice";
import columnsReducer from "./columns-slice";
import outageTabsReducer from "./outage-tabs-slice";
import highlightedNodesReducer from "./highlighted-nodes-slice";
import refreshReducer from "./refresh-slice";
import ogssLayoutReducer from "./ogss-layout-slice";

const rootReducer = combineReducers({
  drawer: drawerReducer,
  tableFilters: filterReducer,
  columns: columnsReducer,
  outageTabs: outageTabsReducer,
  highlightedNodes: highlightedNodesReducer,
  refresh: refreshReducer,
  ogssLayout: ogssLayoutReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["columns", "tableFilters", "outageTabs", "refresh"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/PAUSE",
          "persist/FLUSH",
          "persist/PURGE",
          "persist/REGISTER",
        ],
      },
    }),
});

export const persistor = persistStore(store);
