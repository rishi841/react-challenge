import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    currentUser: JSON.parse(localStorage.getItem("currentUser")) || null
  },
  reducers: {
    addUser: (state, action) => {
      state.currentUser = action.payload;
      localStorage.setItem("currentUser", JSON.stringify(action.payload));
    },
    removeUser: (state) => {
      state.currentUser = null;
      localStorage.removeItem("currentUser");
    }
  }
});

export const { addUser, removeUser } = authSlice.actions;
export default authSlice.reducer;
