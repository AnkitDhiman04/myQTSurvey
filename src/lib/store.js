// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import loginAndLogoutSlice from "../lib/features/auth/loginAndLogoutSlice"

export const store = configureStore({
  reducer: {
    user:loginAndLogoutSlice,
  },
});
