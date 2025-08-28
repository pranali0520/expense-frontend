import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import apiRequest from "../utils/api";
import { getSummary, selectMonth } from "../redux/summaryReducer";
import FilterTable from "../components/FilterTable";
import FilterByPayment from "../components/FilterByPayment";
import axios from "axios";

const ExpenseSummary = () => {
  const dispatch = useDispatch();
  const token = localStorage.getItem("token");
  const { summary, month } = useSelector((state) => state.summary);
  useEffect(() => {
    const fetchExpensesummary = async (e) => {
      try {
        const data = await apiRequest(
          `/expenses/summary?month=${month}`,
          "get",
          {},
          {
            Authorization: `Bearer ${token}`,
          }
        );
        dispatch(getSummary(data.data));
        // console.log(data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchExpensesummary();
  }, [dispatch, month]);

  const handleDownload = async () => {
    const config = {
      method: "get",
      url: `http://localhost:5000/api/expenses/export/excel?month=${month}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      responseType: "blob",
    };
    try {
      const res = await axios(config);
      console.log(res.data, window, "res.data");
      // dispatch(getSummary(data.data));
      const blob = new Blob([res.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      console.log(blob);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className=" w-75 m-auto">
      <div className=" d-flex justify-content-between align-items-center">
        <h3 className=" my-3 text-start">Expenses Summary :</h3>
        <div className=" d-flex gap-2 align-items-center">
          <label class="form-label fw-bold ">Select Month :</label>
          <input
            type="month"
            name="month"
            value={summary?.month || ""}
            onChange={(e) => dispatch(selectMonth(e.target.value))}
          />
        </div>
      </div>
      <hr />

      <div className=" d-flex flex-column align-items-start">
        <div className=" d-flex justify-content-between w-100 align-items-center">
          <div>
            <h4>Month : {summary?.month}</h4>
            <h6 className=" text-start">Total Amount : {summary?.total} </h6>
          </div>
          <button className=" btn btn-success" onClick={handleDownload}>
            Download
          </button>
        </div>

        <div className=" d-flex justify-content-between w-100 mt-3  ">
          {summary.byCategory?.length > 0 && (
            <div>
              <h6 className=" text-start">By Category : </h6>
              <FilterTable
                category={summary.byCategory}
                headers={["ID", "Category", "Amount"]}
              />
            </div>
          )}
          {summary.byPaymentMethod?.length > 0 && (
            <div>
              <h6 className=" text-start">By Payment Method : </h6>
              <FilterByPayment
                category={summary.byPaymentMethod}
                headers={["ID", "paymentMethod", "Amount"]}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseSummary;
