import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import cookies from 'js-cookie';
import { signup } from '../../api'; 


export const signupThunk = createAsyncThunk(
  'signup/signupThunk',
  async ({ firstName, lastName, email, password }, { rejectWithValue }) => {
    try {
     
      const existingToken = cookies.get('access_token');
      
      if (existingToken) {
        return rejectWithValue('User is already authenticated');
      }
      
    
      const { user } = await signup({ firstName, lastName, email, password });
      
      const token = cookies.get('access_token');
      console.log(token);
      
      cookies.set('access_token', token, { expires: 7 });  

      return { token, user }; 
    } catch (error) {
      return rejectWithValue(error.message);  
    }
  }
);

const initialState = {
  tempUser: null,  
  user: null,      
  token: null,     
  isAuthenticated: false,  
  error: null,          
};

const signupSlice = createSlice({
  name: 'signup',
  initialState,
  reducers: {
    storeTempUser(state, action) {
      state.tempUser = action.payload;  
    },
    completeSignup(state, action) {
      state.user = { ...state.tempUser, ...action.payload }; 
      state.tempUser = null;
      state.isAuthenticated = true;
    },
    resetSignup(state) {
      state.tempUser = null;
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signupThunk.fulfilled, (state, action) => {
       
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.error = null;
        state.tempUser = null;
      })
      .addCase(signupThunk.rejected, (state, action) => {
       
        state.error = action.payload;
      });
  }
});

export const { storeTempUser, completeSignup, resetSignup } = signupSlice.actions;
export default signupSlice.reducer;
