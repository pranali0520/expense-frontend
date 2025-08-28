import React, { useState } from "react";
import apiRequest from "../utils/api";
import { useDispatch } from "react-redux";
import { addExpense } from "../redux/expenseReducer";
import { useNavigate } from "react-router-dom";

const AddExpenses = () => {
  const token = localStorage.getItem("token");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [newExpense, setNewExpense] = useState({
    title: "",
    category: "",
    paymentMethod: "",
    amount: "",
    date: "",
    // note: "string",
  });

  const changeHandler = (e) => {
    const { value, name } = e.target;
    setNewExpense({ ...newExpense, [name]: value });
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    // setNewExpense({ title: "", category: "", paymentMethod: "", amount: "" });
    try {
      const data = await apiRequest("/expenses", "post", newExpense, {
        Authorization: `Bearer ${token}`,
      });
      dispatch(addExpense(data.data));
      navigate("/expenseList");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <form
      class="row g-3 w-50 m-auto mt-4 shadow rounded-3 p-3"
      onSubmit={handleAddExpense}
    >
      <h4 className=" text-start">Add New Expenses : </h4>
      <div class="col-md-6">
        <label class="form-label w-100 text-start">Title :</label>
        <input
          type="text"
          class="form-control"
          name="title"
          required
          value={newExpense.title}
          onChange={changeHandler}
        />
      </div>
      <div class="col-md-6">
        <label class="form-label w-100 text-start">Category :</label>
        <input
          type="text"
          class="form-control"
          name="category"
          required
          value={newExpense.category}
          onChange={changeHandler}
        />
      </div>

      <div class="col-md-6">
        <label class="form-label w-100 text-start">Payment Method : </label>
        <select
          class="form-select"
          name="paymentMethod"
          required
          value={newExpense.paymentMethod}
          onChange={changeHandler}
        >
          <option value={""}>Choose...</option>
          <option value={"Cash"}>Cash</option>
          <option value={"Card"}>Card</option>
          <option value={"UPI"}>UPI</option>
          <option value={"NetBanking"}>NetBanking</option>
          <option value={"Other"}>Other</option>
        </select>
      </div>
      <div class="col-md-6">
        <label class="form-label w-100 text-start">Amount :</label>
        <input
          type="text"
          class="form-control "
          placeholder="₹"
          name="amount"
          required
          value={newExpense.amount}
          onChange={changeHandler}
        />
      </div>
      <div class="col-md-6">
        <label class="form-label w-100 text-start">Date :</label>
        <input
          type="date"
          class="form-control "
          name="date"
          required
          value={newExpense.date}
          onChange={changeHandler}
        />
      </div>

      <div class="col-12">
        <button type="submit" class="btn btn-primary w-100">
          Add Expense
        </button>
      </div>
    </form>
  );
};

export default AddExpenses;
