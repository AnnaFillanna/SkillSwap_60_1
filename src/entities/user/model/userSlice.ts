import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchUserById, fetchUsers, loginUserApi, registerUserApi, toggleLikedUserApi, getUserApi, logoutApi, updateUserApi, addExchangeProposalApi } from '@/api/users'
import type { User, AuthUser } from './types'

const STORAGE_KEY = 'skillswap_auth_user'

export interface UserState {
  currentUser: User | null
  authUser: AuthUser | null
  users: User[]
  isAuthInitialized: boolean
  isAuth: boolean
  isLoading: boolean
  error: string | null
  likedUsersIds: string[]
  learn: string[]
  exchangeProposal: string[]
}

const initialState: UserState = {
  currentUser: null,
  authUser: null,
  users: [],
  isAuthInitialized: false,
  isAuth: false,
  isLoading: false,
  error: null,
  likedUsersIds:[],
  learn:[],
  exchangeProposal:[]
}

// Получение данных пользователя по ID
export const fetchUser = createAsyncThunk(
  'user/fetchUser',
  async (id: string, { rejectWithValue }) => {
    try {
      const user = await fetchUserById(id)
      if (!user) {
        return rejectWithValue('User not found')
      }
      return user
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Could not load user',
      )
    }
  },
)

// Получение списка всех пользователей
export const fetchAllUsers = createAsyncThunk(
  'user/fetchAllUsers',
  async (_, { rejectWithValue }) => {
    try {
      return await fetchUsers()
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Could not load users',
      )
    }
  },
)

export const restoreAuth = createAsyncThunk(
  'user/restoreAuth',
  async (_, { rejectWithValue }) => {
    try {
      const authUser = await getUserApi()
      if (!authUser) return null
      const user = await fetchUserById(authUser.id)
      if (user) {
        return { authUser, user }
      } else {
        return rejectWithValue('Could not log in')
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
      return rejectWithValue('Could not restore your session')
    }
  },
)

export const loginAsync = createAsyncThunk(
  'user/loginAsync',
  async (credentials: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const authUser = await loginUserApi(credentials.email, credentials.password)
      const user = await fetchUserById(authUser.id)
      if (user) {
        return { authUser, user }
      } else {
        return rejectWithValue('Could not log in')
      }
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Could not log in')
    }
  },
)

export const registerAsync = createAsyncThunk(
  'user/registerAsync',
  async (data: { email: string; password: string; profile: Partial<User> }, { rejectWithValue }) => {
    try {
      const authUser = await registerUserApi(data.email, data.password, data.profile)
      const user = await fetchUserById(authUser.id)
      if (user) {
        return { authUser, user }
      } else {
        return rejectWithValue('Could not log in')
      }
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Could not sign up')
    }
  },
)

export const toggleLikedUserAsync = createAsyncThunk(
  'user/toggleLikedUserAsync',
  async (userId: string, { rejectWithValue }) => {
    try {
      const likedUsersIds = await toggleLikedUserApi(userId)
      return likedUsersIds
    } catch {
      return rejectWithValue('Could not update favorites')
    }
  },
)

export const addExchangeProposalAsync = createAsyncThunk(
  'user/addExchangeProposalAsync',
  async (proposal: string, { rejectWithValue }) => {
    try {
      const updated = await addExchangeProposalApi(proposal)
      return updated
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Could not send exchange request')
    }
  },
)

export const logoutAsync = createAsyncThunk(
  'user/logoutAsync',
  async (_, { rejectWithValue }) => {
    try {
      await logoutApi()
      return true
    } catch {
      return rejectWithValue('Could not log out')
    }
  },
)

export const updateUserAsync = createAsyncThunk(
  'user/updateUserAsync',
  async (data: Partial<User>, { rejectWithValue }) => {
    try {
      const updatedUser = await updateUserApi(data)
      return updatedUser
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Could not update profile')
    }
  },
)

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentUser = action.payload
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'An unexpected error occurred'
      })
      .addCase(fetchAllUsers.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchAllUsers.fulfilled, (state, action) => {
        state.isLoading = false
        state.users = action.payload
      })
      .addCase(fetchAllUsers.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'An unexpected error occurred'
      })
      .addCase(restoreAuth.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(restoreAuth.fulfilled, (state, action) => {
        state.isAuthInitialized = true
        state.authUser = action.payload?.authUser ?? null
        state.isLoading = false
        if (action.payload?.authUser) {
          state.isAuth = true
          state.currentUser = action.payload?.user ?? null
          state.likedUsersIds = state.currentUser?.likedUserIds ?? []
          state.exchangeProposal = state.currentUser?.exchangeProposal ?? []
        } else {
          state.isAuth = false
          state.currentUser =  null
          state.exchangeProposal = []
          state.likedUsersIds = []
        }
        
      })
      .addCase(restoreAuth.rejected, (state) => {
        state.isAuthInitialized = true
        state.isLoading = false
        state.exchangeProposal = []
        state.likedUsersIds = []
        state.authUser = null
        state.isAuth = false
        state.currentUser = null
      })

      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthInitialized = true
        state.exchangeProposal = action.payload.user.exchangeProposal ?? []
        const { authUser, user } = action.payload
        state.authUser = authUser
        state.currentUser = user
        state.isAuth = true
        state.error = null
        state.likedUsersIds = user.likedUserIds ?? []
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser))
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Could not log in'
      })

      .addCase(registerAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthInitialized = true
        state.exchangeProposal = action.payload.user.exchangeProposal ?? []
        const { authUser, user } = action.payload
        state.authUser = authUser
        state.currentUser = user
        state.users.push(user)
        state.isAuth = true
        state.error = null
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser))
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Could not sign up'
      })

      .addCase(toggleLikedUserAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(toggleLikedUserAsync.fulfilled, (state, action) => {
        state.isLoading = false
        if (state.currentUser) state.currentUser.likedUserIds = action.payload
        state.likedUsersIds = action.payload
      })
      .addCase(toggleLikedUserAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Could not update favorites'
      })

      .addCase(logoutAsync.pending, (state) => {
        state.isLoading = true
      })
      .addCase(logoutAsync.fulfilled, (state) => {
        state.authUser = null
        state.currentUser = null
        state.isAuth = false
        state.exchangeProposal = []
        state.likedUsersIds = []
        state.isLoading = false
        state.error = null
      })
      .addCase(logoutAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Could not log out'
      })
      .addCase(updateUserAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(updateUserAsync.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentUser = action.payload
        if (state.authUser) {
          state.authUser.name = action.payload.name
          state.authUser.email = action.payload.email
        }
        state.users = state.users.map((user) => user.id === action.payload.id ? action.payload : user)
      })
      .addCase(updateUserAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Could not update profile'
      })
      .addCase(addExchangeProposalAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(addExchangeProposalAsync.fulfilled, (state, action) => {
        state.isLoading = false
        state.exchangeProposal = action.payload
        if (state.currentUser) {
          state.currentUser.exchangeProposal = action.payload
        }
      })
      .addCase(addExchangeProposalAsync.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'Could not send exchange request'
      })
  },
})

export default userSlice.reducer
