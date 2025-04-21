// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import loginAndLogoutSlice from "../lib/features/auth/loginAndLogoutSlice"
import signupSlice from "../lib/features/auth/signupSlice"

export const store = configureStore({
  reducer: {
    user:loginAndLogoutSlice,
    newUser:signupSlice,
  },
});
