import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface ForwardNotificationOption {
  id: number;
  operationCenterName: string;
}

interface ForwardNotificationState {
  options: ForwardNotificationOption[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ForwardNotificationState = {
  options: [],
  isLoading: false,
  error: null,
};

const forwardNotificationSlice = createSlice({
  name: "forwardNotification",
  initialState,
  reducers: {
    setForwardNotificationOptions: (
      state,
      action: PayloadAction<ForwardNotificationOption[]>
    ) => {
      state.options = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setForwardNotificationLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setForwardNotificationError: (
      state,
      action: PayloadAction<string | null>
    ) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearForwardNotificationData: (state) => {
      state.options = [];
      state.error = null;
      state.isLoading = false;
    },
  },
});

export const {
  setForwardNotificationOptions,
  setForwardNotificationLoading,
  setForwardNotificationError,
  clearForwardNotificationData,
} = forwardNotificationSlice.actions;
export default forwardNotificationSlice.reducer;
