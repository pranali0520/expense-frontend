import React, { useState } from "react";
import apiRequest from "../utils/api";
import { useDispatch, useSelector } from "react-redux";
import { signup } from "../redux/authReducer";
import { Link, useNavigate } from "react-router-dom";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { toast } from "react-toastify";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [visible, setvisible] = useState(false);

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    const { value, name } = e.target;
    setSignupData({ ...signupData, [name]: value });
  };
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRequest("/auth/signup", "post", signupData);
      const { user, message } = data.data;
      dispatch(signup(user));
      navigate("/login");
      toast.success(message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div
        className=" m-auto mt-5 shadow p-3 rounded-3"
        style={{ width: "30rem" }}
      >
        <div className=" d-flex mb-3 justify-content-between align-items-center">
          <h3>Sign up</h3>
          <p>
            Already have an account?
            <Link to={"/login"}>Login</Link>
          </p>
        </div>
        <div className=" w-75 m-auto">
          <div class="mb-3">
            <label for="exampleInputEmail1" class="form-label text-start w-100">
              Username :
            </label>
            <input
              type="text"
              class="form-control"
              name="name"
              value={signupData.name}
              onChange={changeHandler}
              aria-describedby="emailHelp"
            />
          </div>
          <div class="mb-3">
            <label for="exampleInputEmail1" class="form-label text-start w-100">
              Email address :
            </label>
            <input
              type="email"
              name="email"
              class="form-control"
              required
              value={signupData.email}
              onChange={changeHandler}
              aria-describedby="emailHelp"
            />
          </div>
          <div class="mb-3">
            <label
              for="exampleInputPassword1"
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
                value={signupData.password}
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
            onClick={handleSignup}
            class="btn btn-primary w-100"
          >
            Signup
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
