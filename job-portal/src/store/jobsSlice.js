import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../api/axios';

export const JOBS_PER_PAGE = 4;

export const fetchJobs = createAsyncThunk('jobs/fetchJobs', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/jobs');
    return response.data.jobs || [];
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Unable to fetch jobs.');
  }
});

const jobsSlice = createSlice({
  name: 'jobs',
  initialState: { items: [], loading: false, error: '', page: 1 },
  reducers: {
    setPage(state, action) { state.page = action.payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => { state.loading = true; state.error = ''; })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        const pageCount = Math.max(1, Math.ceil(action.payload.length / JOBS_PER_PAGE));
        if (state.page > pageCount) state.page = pageCount;
      })
      .addCase(fetchJobs.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export const { setPage } = jobsSlice.actions;
export default jobsSlice.reducer;
