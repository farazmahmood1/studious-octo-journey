import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAuthenticated: false,
    userData: null,
    isRefreshing: false,
    lastRefreshAttempt: null,
  },
  reducers: {
    setAuthenticated: (state, action) => {
      state.isAuthenticated = true;
      state.userData = action.payload.userData;
      state.isRefreshing = false;
    },
    setUnAuthenticated: (state) => {
      state.isAuthenticated = false;
      state.userData = null;
      state.isRefreshing = false;
      state.lastRefreshAttempt = null;
    },
    setRefreshing: (state, action) => {
      state.isRefreshing = action.payload;
      if (action.payload) {
        state.lastRefreshAttempt = Date.now();
      }
    },
  },
});

export const { setAuthenticated, setUnAuthenticated, setRefreshing } =
  authSlice.actions;
export default authSlice.reducer;
