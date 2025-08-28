import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import apiRequest from "../utils/api";
import { login } from "../redux/authReducer";
import { data, Link, useNavigate } from "react-router-dom";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [visible, setvisible] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    const { value, name } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleLogin = async (e) => {
    // console.log(loginData);
    try {
      const data = await apiRequest("/auth/login", "post", loginData);
      // if (data?.message) {
      //   throw data?.message;
      // }
      const { user, token } = data.data;
      dispatch(login({ user, token }));
      navigate("/expenseList", { replace: true });
      toast.success("Login successfully...");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <h1>Login</h1>
      <div className=" w-25 m-auto mt-5 shadow p-3 rounded-3">
        <div class="mb-3">
          <label class="form-label text-start w-100">Email address :</label>
          <input
            type="email"
            class="form-control"
            name="email"
            required
            value={loginData.email}
            onChange={changeHandler}
            aria-describedby="emailHelp"
          />
        </div>
        <div class="mb-3">
          <label
            htmlFor="exampleInputPassword1"
            class="form-label text-start w-100"
          >
            Password :
          </label>
          <div class="form-control p-0 d-flex justify-content-between align-items-center">
            <input
              className=" border-0 w-100 p-2"
              style={{ outline: "none" }}
              type={visible ? "text" : "password"}
              name="password"
              required
              value={loginData.password}
              onChange={changeHandler}
            />
            <button
              onClick={() => setvisible(!visible)}
              className=" border-0 bg-light"
            >
              {!visible ? <RemoveRedEyeIcon /> : <VisibilityOffIcon />}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogin}
          class="btn btn-primary w-100"
        >
          Login
        </button>
        <p className=" mt-3 text-end">
          New to Expense?
          <Link to={"/signup"}>Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
