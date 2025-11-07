import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.example.com" }),
  endpoints: (builder) => ({
    searchProducts: builder.query<any, string>({
      query: (q) => `/products?search=${encodeURIComponent(q)}`, // адаптируй путь
    }),
  }),
});

export const { useSearchProductsQuery } = api;
