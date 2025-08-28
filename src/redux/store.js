import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authReducer";
import expenseReducer from "./expenseReducer";
import summaryReducer from "./summaryReducer";

const store = configureStore({
  reducer: {
    auth: authReducer,
    expense: expenseReducer,
    summary: summaryReducer,
  },
});

export default store;
