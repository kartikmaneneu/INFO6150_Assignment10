import { createSlice } from '@reduxjs/toolkit';

const emptyLoginForm = { email: '', password: '' };

// UI and form state shared by the layout, login and contact pages.
const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    loginForm: emptyLoginForm,
    contactSent: false,
    logoutSuccess: false,
    logoutDialogOpen: false,
    navMenuOpen: false,
  },
  reducers: {
    updateLoginField(state, action) {
      const { field, value } = action.payload;
      state.loginForm[field] = value;
    },
    resetLoginForm(state) { state.loginForm = emptyLoginForm; },
    setContactSent(state, action) { state.contactSent = action.payload; },
    setLogoutSuccess(state, action) { state.logoutSuccess = action.payload; },
    setLogoutDialogOpen(state, action) { state.logoutDialogOpen = action.payload; },
    setNavMenuOpen(state, action) { state.navMenuOpen = action.payload; },
  },
});

export const {
  updateLoginField,
  resetLoginForm,
  setContactSent,
  setLogoutSuccess,
  setLogoutDialogOpen,
  setNavMenuOpen,
} = uiSlice.actions;
export default uiSlice.reducer;
