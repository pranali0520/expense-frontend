import React from "react";

const FilterByPayment = ({ category, headers }) => {
  return (
    <table class="table table-bordered mt-4 ">
      <thead style={{ borderBottom: "1px solid black" }}>
        <tr>
          {headers?.map((elem, i) => (
            <th key={i} scope="col">
              {elem}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {category?.map((elem, i) => (
          <tr key={i}>
            <th scope="row">{i + 1} </th>
            <td>{elem.paymentMethod}</td>
            <td>{elem.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default FilterByPayment;
