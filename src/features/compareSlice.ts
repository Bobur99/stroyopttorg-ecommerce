import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/types/home";

interface CompareState {
  items: Product[];
}

const initialState: CompareState = {
  items: JSON.parse(localStorage.getItem("compare") || "[]"),
};

const compareSlice = createSlice({
  name: "compare",
  initialState,
  reducers: {
    addToCompare(state, action: PayloadAction<Product>) {
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
        localStorage.setItem("compare", JSON.stringify(state.items));
      }
    },
    removeFromCompare(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("compare", JSON.stringify(state.items));
    },
    clearCompare(state) {
      state.items = [];
      localStorage.removeItem("compare");
    },
  },
});

export const { addToCompare, removeFromCompare, clearCompare } =
  compareSlice.actions;
export default compareSlice.reducer;
