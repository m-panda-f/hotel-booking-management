import { configureStore } from "@reduxjs/toolkit";
import AuthSlice from "./Slice";

export const store = configureStore({
  reducer: {
    auth: AuthSlice,
  },
});
