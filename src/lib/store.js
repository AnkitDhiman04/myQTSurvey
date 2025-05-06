// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from "./reducers/auth/auth"
import getUserReducer from "./reducers/users/userReducer"

export const store = configureStore({
  reducer: {
    auth:authReducer,
    LoadUser:getUserReducer,
  },
});

