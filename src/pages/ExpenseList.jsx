import React, { useEffect } from "react";
import apiRequest from "../utils/api";
import { useDispatch } from "react-redux";
import { getExpenseList } from "../redux/expenseReducer";
import ExpenseTable from "../components/ExpenseTable";
import { Link } from "react-router-dom";

const ExpenseList = () => {
  const dispatch = useDispatch();
  const token = localStorage.getItem("token");
  useEffect(() => {
    const fetchExpenseList = async (e) => {
      try {
        const data = await apiRequest(
          "/expenses",
          "get",
          {},
          {
            Authorization: `Bearer ${token}`,
          }
        );
        dispatch(getExpenseList(data.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchExpenseList();
  }, []);

  return (
    <div className=" w-75 m-auto">
      <div className=" d-flex justify-content-between align-items-center">
        <h3 className=" my-3 text-start">Expenses List :</h3>
        <div className=" d-flex gap-2">
          <Link to="/summary" class="btn btn-success btn-sm">
            Summaray
          </Link>
          <Link to="/addExpense" class="btn btn-success btn-sm">
            New Expense
          </Link>
        </div>
      </div>

      <ExpenseTable />
    </div>
  );
};

export default ExpenseList;
