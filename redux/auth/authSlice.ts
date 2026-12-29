import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '@/types/auth';
import type { Notice } from '@/types/notices';

type AuthState = {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
  // Distinguishes a voluntary logout (goes to Home) from a lost session
  // (goes to Login) for RouteGuard.
  hasLoggedOut: boolean;
};

const initialState: AuthState = {
  user: null,
  token: null,
  isLoggedIn: false,
  hasLoggedOut: false,
};

type CredentialsPayload = {
  user: User;
  token: string;
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<CredentialsPayload>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isLoggedIn = true;
      state.hasLoggedOut = false;
    },

    updateUser(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },

    addFavorite(state, action: PayloadAction<Notice>) {
      if (!state.user) {
        return;
      }

      const favorites = state.user.noticesFavorites ?? [];

      if (!favorites.some((notice) => notice._id === action.payload._id)) {
        state.user.noticesFavorites = [...favorites, action.payload];
      }
    },

    removeFavorite(state, action: PayloadAction<string>) {
      if (state.user) {
        state.user.noticesFavorites = (
          state.user.noticesFavorites ?? []
        ).filter((notice) => notice._id !== action.payload);
      }
    },

    addViewed(state, action: PayloadAction<Notice>) {
      if (!state.user) {
        return;
      }

      const viewed = state.user.noticesViewed ?? [];

      if (!viewed.some((notice) => notice._id === action.payload._id)) {
        state.user.noticesViewed = [...viewed, action.payload];
      }
    },

    logOut() {
      return { ...initialState, hasLoggedOut: true };
    },

    expireSession() {
      return initialState;
    },
  },
});

export const {
  setCredentials,
  updateUser,
  addFavorite,
  removeFavorite,
  addViewed,
  logOut,
  expireSession,
} = authSlice.actions;

export const authReducer = authSlice.reducer;
