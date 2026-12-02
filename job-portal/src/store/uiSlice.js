import { createSlice } from '@reduxjs/toolkit';

// Small UI flags that used to live in component state.
const uiSlice = createSlice({
  name: 'ui',
  initialState: { contactSent: false, logoutSuccess: false },
  reducers: {
    setContactSent(state, action) { state.contactSent = action.payload; },
    setLogoutSuccess(state, action) { state.logoutSuccess = action.payload; },
  },
});

export const { setContactSent, setLogoutSuccess } = uiSlice.actions;
export default uiSlice.reducer;
