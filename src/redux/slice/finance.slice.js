import { financeData } from "@/pages/finance/helper";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  prices: financeData,
};

const financeSlice = createSlice({
  name: "finance",
  initialState,
  reducers: {
    updateNewPrice: (state, action) => {
      const priceUpdates = action.payload;
      Object.entries(priceUpdates).forEach(([label, price]) => {
        const index = state.prices.findIndex((p) => p.label === label);
        if (index !== -1) {
          state.prices[index].price = price;
        } else {
          const newId = Math.max(...state.prices.map((p) => p.id)) + 1;
          state.prices.push({
            id: newId,
            price,
            label,
          });
        }
      });
    },
  },
});

export const { updateNewPrice } = financeSlice.actions;
export default financeSlice.reducer;
