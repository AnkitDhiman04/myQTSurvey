import { AxiosInstance } from "@/utils/interceptor";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { toast } from "react-toastify";

// Thunk to get user using token from cookie
export const getUser = createAsyncThunk(
  "auth/getUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await AxiosInstance.get(`/u1/users/getUserData`);
      const { success } = response.data;
      if (success) {
        return response.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// updateName thunk
export const updateName = createAsyncThunk(
  "user/updateName",
  async ({ firstName, lastName }, { rejectWithValue }) => {
    try {
      const response = await AxiosInstance.put(`/u1/users/welcome`, {
        firstName,
        lastName,
      });

      // return response.data.data.user;
      const { success } = response.data;
      if (success) {
        return response.data;
      }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update name"
      );
    }
  }
);

// updateAnswers thunk
export const updateAnswers = createAsyncThunk(
  "user/updateAnswers",
  async ({ aboutMeAnswers }, { rejectWithValue }) => {
    try {
      const response = await AxiosInstance.put(`/u1/users/question`, {
        aboutMeAnswers,
      });

      // return response.data.data.user;
      const { success } = response.data;
      if (success) {
        return response.data;
      }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update answers"
      );
    }
  }
);

// update Profile thunk
export const updateProfile = createAsyncThunk(
  "user/updateProfile",
  async (formData , { rejectWithValue }) => {
    try {
      const response = await AxiosInstance.put(`/u1/users/update/me`,formData);

      // return response.data.data.user;
      const { success } = response.data;
      if (success) {
        return response.data;
      }
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update answers"
      );
    }
  }
);


const getUserSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    loading: false,
    error: null,
    message: null,
  },
  reducers: {
    resetUser: (state) => {
      state.user = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // updateName
      .addCase(updateName.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateName.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateName.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // updateAnswers
      .addCase(updateAnswers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAnswers.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateAnswers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // updateProfile
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.message = action.payload.message || "Profile updated successfully";
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetUser } = getUserSlice.actions;
export default getUserSlice.reducer;
