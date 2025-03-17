import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DrawerState {
  isOpen: boolean;
  title?: string;
  type?: "outage" | "notification" | string;
}

const initialState: DrawerState = {
  isOpen: false,
  title: undefined,
  type: undefined,
};

const drawerSlice = createSlice({
  name: "drawer",
  initialState,
  reducers: {
    openDrawer: (
      state,
      action: PayloadAction<{ title: string; type?: string }>
    ) => {
        console.log("openDrawer action dispatched!", action.payload);
      state.isOpen = true;
      state.title = action.payload.title;
      state.type = action.payload.type;
    },
    closeDrawer: (state) => {
      state.isOpen = false;
      state.title = undefined;
      state.type = undefined;
    },
  },
});

export const { openDrawer, closeDrawer } = drawerSlice.actions;
export default drawerSlice.reducer;
