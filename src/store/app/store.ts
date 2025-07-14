import { configureStore } from "@reduxjs/toolkit";
import drawerReducer from "./drawer-slice"; // Import drawer slice
import filterReducer from "./filter-slice";
import columnsReducer from "./columns-slice";

export const store = configureStore({
  reducer: {
    drawer: drawerReducer, // Add drawer to store
    tableFilters: filterReducer,
    tableColumns: columnsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
