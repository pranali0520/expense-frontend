import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: null,
  token: null,
};
const authSliice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      state.users = action.payload;
    },
    login: (state, action) => {
      state.users = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem("token", state.token);
    },
    logout(state) {
      state.users = null;
      localStorage.removeItem("token");
    },
  },
});

export const { signup, login, logout } = authSliice.actions;
const authReducer = authSliice.reducer;
export default authReducer;
