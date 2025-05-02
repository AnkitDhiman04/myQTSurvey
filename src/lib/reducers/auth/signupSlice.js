import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import cookies from 'js-cookie';
import { signup } from '../../api';

// Thunk that completes signup using both tempUser (email, password) and form values (firstName, lastName)
export const signupThunk = createAsyncThunk(
  'signup/signupThunk',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState().newUser;
      const { tempUser } = state;

      // Ensure that we have email, password, firstName, and lastName
      if (!tempUser || !tempUser.email || !tempUser.password || !tempUser.firstName || !tempUser.lastName) {
        return rejectWithValue('Missing required fields');
      }

      // Now make the API call with the provided data
      const { token, user } = await signup({
        email: tempUser.email,
        password: tempUser.password,
        firstName: tempUser.firstName,
        lastName: tempUser.lastName,
      });
      console.log(token);
      

      // If successful, save the token in cookies and return user data
      cookies.set('token', token, { expires: 7 });

      return { token, user };
    } catch (error) {
      return rejectWithValue(error.message || 'Signup failed');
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
    // Used after page 1 (store email + password)
    storeTempUser(state, action) {
      state.tempUser = action.payload;
    },
    // Called in page 2 when firstName + lastName are filled (before signupThunk)
    updateTempUserName(state, action) {
      state.tempUser = {
        ...state.tempUser,
        ...action.payload, // { firstName, lastName }
      };
    },
      
    resetSignup(state) {
      state.tempUser = null;
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.token = null;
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
  },
});

export const { storeTempUser, updateTempUserName, resetSignup } = signupSlice.actions;
export default signupSlice.reducer;
