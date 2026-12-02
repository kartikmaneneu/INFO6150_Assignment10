import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../api/axios';

export const fetchUsers = createAsyncThunk('admin/fetchUsers', async (_, { rejectWithValue }) => {
  try {
    const usersResponse = await api.get('/users');
    return usersResponse.data.users || [];
  } catch (requestError) {
    return rejectWithValue(requestError.response?.data?.error || 'Unable to fetch users.');
  }
});

export const createJob = createAsyncThunk('admin/createJob', async (jobDetails, { rejectWithValue }) => {
  try {
    await api.post('/create/job', jobDetails);
    return 'Job added successfully.';
  } catch (requestError) {
    return rejectWithValue(requestError.response?.data?.error || 'Unable to add job.');
  }
});

export const emptyJobForm = { companyName: '', jobTitle: '', description: '', salary: '' };

const adminSlice = createSlice({
  name: 'admin',
  initialState: { users: [], usersLoading: false, jobForm: emptyJobForm, jobLoading: false, error: '', success: '' },
  reducers: {
    clearAdminStatus(state) {
      state.error = '';
      state.success = '';
    },
    updateJobField(state, action) {
      const { field, value } = action.payload;
      state.jobForm[field] = value;
    },
    resetJobForm(state) {
      state.jobForm = emptyJobForm;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.usersLoading = true; state.error = ''; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.usersLoading = false; state.users = action.payload; })
      .addCase(fetchUsers.rejected, (state, action) => { state.usersLoading = false; state.error = action.payload; })
      .addCase(createJob.pending, (state) => { state.jobLoading = true; state.error = ''; state.success = ''; })
      .addCase(createJob.fulfilled, (state, action) => { state.jobLoading = false; state.success = action.payload; state.jobForm = emptyJobForm; })
      .addCase(createJob.rejected, (state, action) => { state.jobLoading = false; state.error = action.payload; });
  },
});

export const { clearAdminStatus, updateJobField, resetJobForm } = adminSlice.actions;
export default adminSlice.reducer;
