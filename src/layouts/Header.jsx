import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../redux/authReducer";

const Header = () => {
  const dispatch = useDispatch();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">
          ExpenseTracker
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            {token && (
              <li class="nav-item">
                <Link class="nav-link" to="/expenseList">
                  Expense List
                </Link>
              </li>
            )}
          </ul>
          <form class="d-flex gap-2">
            {token ? (
              <Link
                to={"/login"}
                onClick={handleLogout}
                class="btn btn-outline-success btn-sm"
              >
                Logout
              </Link>
            ) : (
              <>
                <Link to={"/login"} class="btn btn-outline-success btn-sm">
                  Login
                </Link>
                <Link to="/signup" class="btn btn-outline-success btn-sm">
                  Signup
                </Link>
              </>
            )}
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Header;
