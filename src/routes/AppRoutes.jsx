import React from "react";
import { Route, Routes } from "react-router-dom";
import Mainlayout from "../layouts/Mainlayout";
import Signup from "../pages/Signup";
import Home from "../pages/Home";
import About from "../pages/About";
import Login from "../pages/Login";
import AdminLayout from "../layouts/AdminLayout";
import ExpenseList from "../pages/ExpenseList";
import ProtectedRoute from "./ProtectedRoute";
import AddExpenses from "../pages/AddExpenses";
import ExpenseSummary from "../pages/ExpenseSummary";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Mainlayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="signup" element={<Signup />} />
        <Route path="login" element={<Login />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<AdminLayout />}>
          <Route path="expenseList" element={<ExpenseList />} />
          <Route path="addExpense" element={<AddExpenses />} />
          <Route path="summary" element={<ExpenseSummary />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
