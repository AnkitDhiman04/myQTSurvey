import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tempUser: null,         // Step 1: temporarily store email/password
  user: null,             // Final user with name
  isAuthenticated: false,
  error: null,
};

const signupSlice = createSlice({
  name: 'signup',
  initialState,
  reducers: {
    storeTempUser(state, action) {
      state.tempUser = action.payload; // { email, password }
    },
    completeSignup(state, action) {
      state.user = { ...state.tempUser, ...action.payload }; // Merge names
      state.tempUser = null;
      state.isAuthenticated = true;
    },
    setSignupError(state, action) {
      state.error = action.payload;    // ✅ Store error
    },
    resetSignup(state) {
      state.tempUser = null;
      state.user = null;
      state.isAuthenticated = false;
    }
  },
});

export const { storeTempUser, completeSignup, resetSignup, setSignupError } = signupSlice.actions;
export default signupSlice.reducer;
