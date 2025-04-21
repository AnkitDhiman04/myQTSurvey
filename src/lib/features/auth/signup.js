import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null,
};


const signUpSlice = createSlice({
  name: 'signup',
  initialState,
  reducers: {
  }
});

export const {  } = signUpSlice.actions;
export default signUpSlice.reducer;
