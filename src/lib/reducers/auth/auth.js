// src/lib/reducers/auth/loadUserSlice.js

import { AxiosInstance } from "@/utils/interceptor";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import Cookies from 'js-cookie';

// Thunk to load user using token from cookie
// export const signUp = createAsyncThunk(
//   "auth/signUp",
//   async ({ firstName, lastName, email, password }, { rejectWithValue }) => {
//     try {
//       const response = await AxiosInstance.post(`/u1/auth/signup`, {
//         email,
//         password,
//         firstName,
//         lastName,
//       });
//       const { success, data,message,token } = response.data;
//       Cookies.set("token",token)
//       if (success) {
//         toast.success(message)
//         // return data;
//         return { token, user };
//       }
//     } catch (error) {
//       toast.error(error.response.data.message)
//       return rejectWithValue(error.response?.data?.message || error.message);
//     }
//   }
// );

export const signUp = createAsyncThunk(
  "auth/signUp",
  async (userData, { rejectWithValue, getState }) => {
    try {
      // Getting tempUser from state
      const { tempUser } = getState().auth;

      // Merge tempUser with the rest of the data from the second step (firstName, lastName)
      const finalUserData = { ...tempUser, ...userData };

      const response = await AxiosInstance.post(`/u1/auth/signup`, finalUserData);

      const { success, data: user, message, token } = response.data;

      Cookies.set("token", token);

      if (success) {
        toast.success(message);
        return { token, user }; 
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async ({email,password}, { rejectWithValue }) => {
    try {

      const response = await AxiosInstance.post(`/u1/auth/login`,{email,password});      
      
      const { success, data:user, message, token } = response.data;

      // console.log(token);

      Cookies.set("token",token)
      
      if (success) {
        toast.success(message)
        // return data;
        return { token, user };
      }
    } catch (error) {
      toast.error(error.response.data.message)
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: true,
    error: null,
  },
  reducers: {
 // Used after page 1 (store email + password)
 storeTempUser(state, action) {
  state.tempUser = action.payload;
},
// Called in page 2 when firstName + lastName are filled (before signupThunk)
updateTempUserName(state, action) {
  state.tempUser = {
    ...state.tempUser,
    ...action.payload, // { firstName, lastName }
  }
},
addAboutMeAnswers(state, action) {
  state.tempUser = {
    ...state.tempUser,
    answers: action.payload.answers,
  };
},

  },
  extraReducers: (builder) => {
    builder
      .addCase(signUp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signUp.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })
      .addCase(signUp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {

        state.loading = false;
        state.error = action.payload;
      })
      ;
  },
});

export const { storeTempUser, updateTempUserName,addAboutMeAnswers } = authSlice.actions;
export default authSlice.reducer;
