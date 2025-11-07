import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "@/features/favoritesSlice";
import cartReducer from "./cartSlice";
import compareReducer from "./compareSlice";
import { api } from "./apiSlice";

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    cart: cartReducer,
    compare: compareReducer,
    [api.reducerPath]: api.reducer,
  },

  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
