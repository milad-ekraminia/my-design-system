// store/highlighted-nodes-slice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type HighlightType =
  | "treeSearch"
  | "monitoringSystems"
  | "markedNotification"
  | "markedOutage"
  | "markedDevice"
  | "unMarkedDevice";

export interface HighlightedNodesState {
  treeSearch: string[];
  monitoringSystems: string[];
  markedNotification: string[];
  markedOutage: string[];
  markedDevice: string[];
  unMarkedDevice: string[];
}

const initialState: HighlightedNodesState = {
  treeSearch: [],
  monitoringSystems: [],
  markedNotification: [],
  markedOutage: [],
  markedDevice: [],
  unMarkedDevice: [],
};

const highlightedNodesSlice = createSlice({
  name: "highlightedNodes",
  initialState,
  reducers: {
    setHighlightedNodes: (
      state,
      action: PayloadAction<{ type: HighlightType; nodeNames: string[] }>
    ) => {
      const { type, nodeNames } = action.payload;
      (state as any)[type] = nodeNames; // ✅ Fix here with assertion
    },
    clearHighlightedNodes: (state, action: PayloadAction<HighlightType>) => {
      (state as any)[action.payload] = []; // ✅ Fix here as well
    },
  },
});

export const { setHighlightedNodes, clearHighlightedNodes } =
  highlightedNodesSlice.actions;

export default highlightedNodesSlice.reducer;
