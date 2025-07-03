import { configureStore } from "@reduxjs/toolkit";
import drawerReducer from "./drawer-slice"; // Import drawer slice
import filterReducer from "./filter-slice";

export const store = configureStore({
  reducer: {
    drawer: drawerReducer, // Add drawer to store
    tableFilters: filterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
