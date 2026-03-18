import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Node } from "@/types";

interface GraphState {
  filterType: string;
  hoveredNode: {
    node: Node | null;
    x: number;
    y: number;
  };
}

const initialState: GraphState = {
  filterType: "all",
  hoveredNode: {
    node: null,
    x: 0,
    y: 0,
  },
};

const graphSlice = createSlice({
  name: "graph",
  initialState,
  reducers: {
    setFilterType: (state, action: PayloadAction<string>) => {
      state.filterType = action.payload;
    },
    setHoveredNode: (state, action: PayloadAction<{ node: Node | null; x: number; y: number }>) => {
      state.hoveredNode = action.payload;
    },
  },
});

export const { setFilterType, setHoveredNode } = graphSlice.actions;
export default graphSlice.reducer;
