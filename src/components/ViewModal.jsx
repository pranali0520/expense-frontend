import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import apiRequest from "../utils/api";
import { useNavigate } from "react-router-dom";
import { updateExpense } from "../redux/expenseReducer";

const ViewModal = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { expDetails } = useSelector((state) => state.expense);
  const [details, setDetails] = useState({
    title: "",
    category: "",
    paymentMethod: "",
    amount: "",
    date: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (expDetails) {
      let formattedDate = "";
      if (expDetails?.date) {
        const date = new Date(expDetails?.date);
        if (!isNaN(date.getTime())) {
          formattedDate = date.toISOString().slice(0, 10);
        }
      }
      setDetails({
        title: expDetails.title || "",
        category: expDetails.category || "",
        paymentMethod: expDetails.paymentMethod || "",
        amount: expDetails.amount || "",
        date: formattedDate || "",
      });
      setIsEditing(false);
      // console.log(expDetails);
    }
  }, [expDetails]);

  const changeHandler = (e) => {
    const { value, name } = e.target;
    setDetails({ ...details, [name]: value });
  };

  const handleEditClick = async () => {
    if (isEditing) {
      try {
        const data = await apiRequest(
          `/expenses/${expDetails._id}`,
          "put",
          details,
          {
            Authorization: `Bearer ${token}`,
          }
        );
        dispatch(updateExpense(data.data));
        const modalElement = document.getElementById("staticBackdrop");
        const modalInstance = bootstrap.Modal.getInstance(modalElement);
        if (modalInstance) {
          modalInstance.hide();
        }
      } catch (error) {
        console.log(error);
      }
      //   console.log("Saving details:", details);
    }
    setIsEditing((prev) => !prev);
  };
  return (
    <div
      class="modal fade"
      id="staticBackdrop"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex="-1"
      aria-labelledby="staticBackdropLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="staticBackdropLabel">
              Expense Details
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <form
              class="row g-3 w-100 m-auto p-3"
              //   onSubmit={handleAddExpense}
            >
              <div class="col-md-6">
                <label class="form-label w-100 text-start">Title :</label>
                <input
                  type="text"
                  class="form-control"
                  name="title"
                  readOnly={!isEditing}
                  value={details.title}
                  onChange={changeHandler}
                />
              </div>
              <div class="col-md-6">
                <label class="form-label w-100 text-start">Category :</label>
                <input
                  type="text"
                  class="form-control"
                  name="category"
                  readOnly={!isEditing}
                  value={details.category}
                  onChange={changeHandler}
                />
              </div>

              <div class="col-md-6">
                <label class="form-label w-100 text-start">
                  Payment Method :{" "}
                </label>
                {!isEditing ? (
                  <input
                    type="text"
                    class="form-control "
                    name="paymentMethod"
                    readOnly
                    value={details.paymentMethod}
                    onChange={changeHandler}
                  />
                ) : (
                  <select
                    class="form-select"
                    name="paymentMethod"
                    value={details.paymentMethod}
                    onChange={changeHandler}
                  >
                    <option value={""}>Choose...</option>
                    <option value={"Cash"}>Cash</option>
                    <option value={"Card"}>Card</option>
                    <option value={"UPI"}>UPI</option>
                    <option value={"NetBanking"}>NetBanking</option>
                    <option value={"Other"}>Other</option>
                  </select>
                )}
              </div>
              <div class="col-md-6">
                <label class="form-label w-100 text-start">Amount :</label>
                <input
                  type="text"
                  class="form-control "
                  placeholder="₹"
                  name="amount"
                  readOnly={!isEditing}
                  value={details.amount}
                  onChange={changeHandler}
                />
              </div>
              <div class="col-md-6">
                <label class="form-label w-100 text-start">Date :</label>
                <input
                  type="date"
                  class="form-control "
                  name="date"
                  readOnly={!isEditing}
                  value={details.date}
                  onChange={changeHandler}
                />
              </div>

              <div class="modal-footer">
                <button
                  type="button"
                  class="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleEditClick}
                  class="btn btn-primary"
                >
                  {isEditing ? "Save" : "Edit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewModal;
