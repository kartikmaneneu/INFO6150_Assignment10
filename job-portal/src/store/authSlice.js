import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../api/axios';

function loadSavedUser() {
  try {
    return JSON.parse(localStorage.getItem('jobPortalUser') || 'null');
  } catch {
    return null;
  }
}

const savedUser = loadSavedUser();

export const login = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const response = await api.post('/user/login', { email, password });
    return response.data.user;
  } catch (error) {
    if (!error.response) return rejectWithValue('Unable to reach the server. Make sure the backend is running.');
    return rejectWithValue(error.response.data?.error || 'Invalid email or password.');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: savedUser, loading: false, error: '' },
  reducers: {
    logout(state) {
      state.user = null;
      state.error = '';
      localStorage.removeItem('jobPortalUser');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        localStorage.setItem('jobPortalUser', JSON.stringify(action.payload));
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Unable to sign in.';
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
