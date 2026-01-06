import { createSlice } from "@reduxjs/toolkit";

const CardSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      state.items.pop();
    },
    clearItem: (state, action) => {
      state.items.length = 0;
    },
  },
});

export const { addItem, removeItem, clearItem } = CardSlice.actions;
export default CardSlice.reducer;
