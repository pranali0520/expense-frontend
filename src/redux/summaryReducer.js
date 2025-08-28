import { createSlice } from "@reduxjs/toolkit";
const date = new Date();
const month = date.getMonth() + 1;
const year = date.getFullYear();
const initialState = {
  summary: {},
  month: `${year}-0${month}`,
};
const summarySlice = createSlice({
  name: "summary",
  initialState,
  reducers: {
    getSummary: (state, action) => {
      state.summary = action.payload;
    },
    selectMonth: (state, action) => {
      console.log(action.payload, "monttt");
      //   state.summary = { ...state.summary, month: action.payload };
      state.month = action.payload;
    },
  },
});

export const { getSummary, selectMonth } = summarySlice.actions;
const summaryReducer = summarySlice.reducer;
export default summaryReducer;
