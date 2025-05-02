// src/lib/reducers/auth/loadUserSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import cookies from 'js-cookie';

// Thunk to load user using token from cookie
export const getUser = createAsyncThunk(
  'auth/loadUser',
  async (_, { rejectWithValue }) => {
    try {
      const token = cookies.get('token'); 

      if (!token) {
        throw new Error('Token not found');
      }

      const response = await axios.get(`http://localhost:8585/api/u1/auth/loaduser`, {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      });

      const user = response.data?.data || null;

      return { token, user };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const getUserSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: true,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      cookies.remove('token'); 
    },
    resetUser(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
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
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      });
  },
});

export const { logout, resetUser } = getUserSlice.actions;
export default getUserSlice.reducer;
