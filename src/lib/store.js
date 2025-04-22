// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import loginAndLogoutSlice from "../lib/features/auth/loginAndLogoutSlice"
import signupSlice from "../lib/features/auth/signupSlice"
import loadUserSlice from "../lib/features/auth/loadUserSlice"

export const store = configureStore({
  reducer: {
    user:loginAndLogoutSlice,
    newUser:signupSlice,
    LoadUser:loadUserSlice,
  },
});

