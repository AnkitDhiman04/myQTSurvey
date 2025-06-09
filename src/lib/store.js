// redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from "./reducers/auth/auth"
import getUserReducer from "./reducers/users/userReducer"
import cpxReducer from "@/lib/reducers/cpx/cpx"

export const store = configureStore({
  reducer: {
    auth:authReducer,
    user:getUserReducer,
    cpx:cpxReducer,
  },
});

