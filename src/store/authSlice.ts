import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as authApi from '@/services/firebase/auth'
import { toAppError, type AppError } from '@/services/firebase/error'
import type { AppUser, UserRole } from '@/types/models'

interface AuthState {
  user: AppUser | null
  /** False until the persisted Firebase session has been resolved. */
  ready: boolean
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: null,
  ready: false,
  loading: false,
  error: null,
}

function rejectWith(error: unknown): AppError {
  return toAppError(error)
}

export const registerUser = createAsyncThunk<
  AppUser,
  authApi.RegisterPayload,
  { rejectValue: AppError }
>('auth/register', async (payload, { rejectWithValue }) => {
  try {
    return await authApi.register(payload)
  } catch (error) {
    return rejectWithValue(rejectWith(error))
  }
})

export const loginUser = createAsyncThunk<
  AppUser,
  { email: string; password: string; role: UserRole },
  { rejectValue: AppError }
>('auth/login', async ({ email, password, role }, { rejectWithValue }) => {
  try {
    return await authApi.loginWithRole(email, password, role)
  } catch (error) {
    return rejectWithValue(rejectWith(error))
  }
})

export const logoutUser = createAsyncThunk<void, void, { rejectValue: AppError }>(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authApi.logout()
    } catch (error) {
      return rejectWithValue(rejectWith(error))
    }
  },
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    sessionResolved(state, action: { payload: AppUser | null }) {
      state.user = action.payload
      state.ready = true
      state.loading = false
    },
    sessionFailed(state, action: { payload: string }) {
      state.user = null
      state.ready = true
      state.loading = false
      state.error = action.payload
    },
    clearAuthError(state) {
      state.error = null
    },
  },
  extraReducers(builder) {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.ready = true
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message ?? 'Registration failed.'
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
        state.ready = true
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload?.message ?? 'Login failed.'
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.error = action.payload?.message ?? 'Logout failed.'
      })
  },
})

export const { sessionResolved, sessionFailed, clearAuthError } = authSlice.actions
export default authSlice.reducer
