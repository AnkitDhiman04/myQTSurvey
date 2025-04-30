import { createSlice } from '@reduxjs/toolkit';
import cookies from 'js-cookie';
import { signupThunk } from './signupThunk'; // Import the signupThunk

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  error: null,
};

const signupSlice = createSlice({
  name: 'signup',
  initialState,
  reducers: {
    resetSignup(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signupThunk.fulfilled, (state, action) => {
        // On successful signup and auto login, update state with token and user data
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(signupThunk.rejected, (state, action) => {
        // On failure, set the error
        state.error = action.payload;
      });
  },
});

export const { resetSignup } = signupSlice.actions;
export default signupSlice.reducer;
