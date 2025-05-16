
import { AxiosInstance } from "@/utils/interceptor";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

export const signUp = createAsyncThunk(
  "auth/signUp",
  async ({email,password}, { rejectWithValue }) => {
    try {
      const response = await AxiosInstance.post(`/u1/auth/signup`, {email,password});

      const { success,message} = response.data;

      if (success) {
        toast.success(message);
        return response.data; 
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const welcome = createAsyncThunk(
  "auth/welcomeUpdate",
  async ({ firstName, lastName }, { rejectWithValue }) => {
    try {
      const response = await AxiosInstance.post(
        "/u1/auth/welcome",
        { firstName, lastName }
      );

      console.log("response from welcome", response);
      
      
      const { success, message, data } = response.data;
      
      if (success) {
        toast.success(message);
        return data.user; 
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
      
      const { success,message} = response.data;
      
      if (success) {
        toast.success(message)
        return  response.data;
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
    loading: false,
    error: null,
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(signUp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signUp.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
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
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      ;
  },
});

export default authSlice.reducer;
