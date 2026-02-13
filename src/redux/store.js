import { configureStore } from "@reduxjs/toolkit";
import financeSlice from "./slice/finance.slice";

const store = configureStore({
  reducer: {
    finance: financeSlice,
  },
});

export default store;
