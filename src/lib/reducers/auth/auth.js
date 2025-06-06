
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

// export const signUp = createAsyncThunk(
//   "auth/signUp",
//   async ({ email, password }, { rejectWithValue }) => {
//     try {
//       const response = await AxiosInstance.post(`/u1/auth/signup`, {
//         email,
//         password,
//       });

//       const { success, message, data: user } = response.data;

//       const userId = user.response._id;

//       if (success) {
//         toast.success(message);

//         // Use token received from backend in verification link
//         const verificationLink = `http://localhost:8585/api/u1/email/verify-email/${userId}`;
//         // const verificationLink = `http://localhost:8585/api/u1/email/verify-email/${user._id}`;
//         console.log("Verification Link:", verificationLink);

//         try {
//           const emailResponse = await AxiosInstance.post(
//             `http://localhost:8585/api/u1/email/send-verification`,
//             {
//               to: email,
//               link: verificationLink,
//             },
//             {
//               withCredentials: true, 
//             }
//           );



//           console.log("Verification email sent", emailResponse.data);

//           toast.info("Verification email sent. Please check your inbox.");

//           return response.data;
//         } catch (verificationError) {
//           toast.error("Signup successful, but verification email failed.");
//           console.error("Verification email error:", verificationError);
//         }

//         return response.data;
//       } else {
//         toast.error(message || "Signup failed");
//         return rejectWithValue(message || "Signup failed");
//       }
//     } catch (error) {
//       const errMsg = error.response?.data?.message || error.message;
//       toast.error(errMsg);
//       return rejectWithValue(errMsg);
//     }
//   }
// );


export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {

      const response = await AxiosInstance.post(`/u1/auth/login`, { email, password });

      const { success, message } = response.data;

      if (success) {
        toast.success(message)
        return response.data;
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
