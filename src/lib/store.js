// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import loginAndLogoutSlice from "./reducers/auth/loginAndLogoutSlice"
import signupSlice from "./reducers/auth/signupSlice"
// import loadUserSlice from "./reducers/auth/loadUserSlice"

export const store = configureStore({
  reducer: {
    user:loginAndLogoutSlice,
    newUser:signupSlice,
    // LoadUser:loadUserSlice,
  },
});

