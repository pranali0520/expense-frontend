import React from "react";
import { useDispatch, useSelector } from "react-redux";
import apiRequest from "../utils/api";
import { expenseDeatails, removeExpense } from "../redux/expenseReducer";
import ViewModal from "./ViewModal";

const ExpenseTable = () => {
  const { expenses } = useSelector((state) => state.expense);
  const token = localStorage.getItem("token");
  const dispatch = useDispatch();

  const handleDeleteExpense = async (id) => {
    try {
      const data = await apiRequest(
        `/expenses/${id}`,
        "delete",
        {},
        {
          Authorization: `Bearer ${token}`,
        }
      );
      dispatch(removeExpense(id));
      console.log(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleViewExpense = async (id) => {
    try {
      const data = await apiRequest(
        `/expenses/${id}`,
        "get",
        {},
        {
          Authorization: `Bearer ${token}`,
        }
      );
      dispatch(expenseDeatails(data.data));
      // console.log(data.data);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <table class="table  table-hover table-bordered">
      <thead style={{ borderBottom: "2px solid black" }}>
        <tr>
          <th scope="col ">#</th>
          <th scope="col">Title</th>
          <th scope="col">Category</th>

          <th scope="col">Payment Method</th>
          <th scope="col">Amount</th>
          <th scope="col">Actions</th>
        </tr>
      </thead>
      <tbody>
        {expenses?.map((elem, index) => (
          <tr key={elem?._id}>
            <th scope="row">{index + 1}</th>
            <td>{elem?.title}</td>
            <td>{elem?.category}</td>
            <td>{elem?.paymentMethod}</td>
            <td>{elem?.amount}</td>
            <td className=" d-flex gap-1 justify-content-center">
              <button
                onClick={() => handleDeleteExpense(elem._id)}
                className=" btn btn-primary btn-sm "
              >
                Delete
              </button>
              <button
                type="button"
                class="btn btn-primary"
                data-bs-toggle="modal"
                data-bs-target="#staticBackdrop"
                onClick={() => handleViewExpense(elem._id)}
              >
                View
              </button>
              <ViewModal />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ExpenseTable;
