import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../api/axios';

export const fetchCompanies = createAsyncThunk('companies/fetchCompanies', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/user/images');
    const images = Array.isArray(response.data.images) ? response.data.images : [];
    return images.map((item, index) => ({
      id: item.imagePath || String(index),
      name: item.name,
      image: new URL(item.imagePath, api.defaults.baseURL).toString(),
    }));
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || 'Company images are unavailable. Check that the backend server is running.');
  }
});

const companiesSlice = createSlice({
  name: 'companies',
  initialState: { items: [], loading: false, error: '' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCompanies.pending, (state) => { state.loading = true; state.error = ''; })
      .addCase(fetchCompanies.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchCompanies.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export default companiesSlice.reducer;
