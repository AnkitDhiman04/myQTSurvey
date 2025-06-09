
import { AxiosInstance } from "@/utils/interceptor";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// export const fetchSurveys = createAsyncThunk(
//     'cpx/fetchSurveys',
//     async (_, { rejectWithValue }) => {
//         try {
//             const response = await AxiosInstance.get('/u1/cpx/getSurveysByUserId');
//             console.log("Response from fetchSurveys:", response.data);

//             const { success } = response.data;

//             if (success) {
//                 return response.data;
//                 // return surveys || []; 
//             }
//         } catch (error) {
//             return rejectWithValue(error.response?.data?.message || error.message);
//         }
//     }
// );
export const fetchSurveys = createAsyncThunk(
  'cpx/fetchSurveys',
  async (_, { rejectWithValue }) => {
    try {
      const response = await AxiosInstance.get('/u1/cpx/getSurveysByUserId');
      console.log("Response from fetchSurveys:", response.data);

      const { status, surveys } = response.data;

      if (status === 'success') {
        return surveys || []; // ✅ always return an array
      } else {
        return rejectWithValue('Survey fetch failed');
      }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);


const authSlice = createSlice({
    name: "cpx",
    initialState: {
        surveys: [],
        loading: false,
        error: null,
    },
    reducers: {
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSurveys.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSurveys.fulfilled, (state, action) => {
                state.loading = false;
                state.surveys = action.payload;
            })
            .addCase(fetchSurveys.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Error fetching surveys';
            });
    },
});

export default authSlice.reducer;
