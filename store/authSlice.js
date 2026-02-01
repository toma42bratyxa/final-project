import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import $api from '../api';

export const login = createAsyncThunk('auth/login', async (credentials) => {
  const response = await $api.post('/auth/sign_in', credentials);
  localStorage.setItem('token', response.data.data.token);
  return response.data.data;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { isAuth: !!localStorage.getItem('token'), user: null, status: 'idle' },
  reducers: {
    logout: (state) => {
      localStorage.removeItem('token');
      state.isAuth = false;
      state.user = null;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action) => {
      state.isAuth = true;
      state.user = action.payload.user;
    });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;