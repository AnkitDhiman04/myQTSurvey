// lib/features/auth/loadUserSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { loadUser } from '../../api'; 
import cookies from 'js-cookie';


export const loadUserThunk = createAsyncThunk(
  'auth/loadUser',
  async (_, { rejectWithValue }) => {
    try {
      const token = cookies.get('access_token'); 
      
      if (!token) {
        throw new Error('Token not found');
      }
    
      const { user } = await loadUser();
       
      return { token, user };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const loadUserSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
    resetUser(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.token = cookies.get('access_token'); 
      })
      .addCase(loadUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loadUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      });
  },
});

export const { logout, resetUser } = loadUserSlice.actions;
export default loadUserSlice.reducer;
