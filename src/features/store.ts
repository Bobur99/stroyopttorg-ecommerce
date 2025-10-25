import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "@/features/favoritesSlice";
import cartReducer from "./cartSlice";
import compareReducer from "./compareSlice";

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    cart: cartReducer,
    compare: compareReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
