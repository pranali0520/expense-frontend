import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  expenses: [],
  expDetails: null,
};
const expenseSlice = createSlice({
  name: "expense",
  initialState,
  reducers: {
    getExpenseList: (state, action) => {
      state.expenses = action.payload;
    },
    addExpense: (state, action) => {
      state.expenses = [...state.expenses, action.payload];
    },
    removeExpense: (state, action) => {
      state.expenses = state.expenses.filter(
        (elem) => elem._id !== action.payload
      );
    },
    expenseDeatails: (state, action) => {
      state.expDetails = action.payload;
    },
    updateExpense: (state, action) => {
      const update = action.payload;
      const index = state.expenses.findIndex((exp) => exp.id === update.id);
      if (index !== -1) {
        state.expenses[index] = update;
      }
      if (state.expDetails?.id === update.id) {
        state.expDetails = update;
      }
    },
  },
});

export const {
  getExpenseList,
  addExpense,
  removeExpense,
  expenseDeatails,
  updateExpense,
} = expenseSlice.actions;
const expenseReducer = expenseSlice.reducer;
export default expenseReducer;
