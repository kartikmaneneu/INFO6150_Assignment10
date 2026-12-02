import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import adminReducer from './adminSlice';
import jobsReducer from './jobsSlice';
import companiesReducer from './companiesSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    admin: adminReducer,
    jobs: jobsReducer,
    companies: companiesReducer,
    ui: uiReducer,
  },
});
