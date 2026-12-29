import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchSkills, fetchSkillById } from '@/api/skills'
import type { Skill } from './types'

export interface SkillsState {
  items: Skill[]
  currentSkill: Skill | null
  isLoading: boolean
  error: string | null
}

const initialState: SkillsState = {
  items: [],
  currentSkill: null,
  isLoading: false,
  error: null,
}

// Получение всех навыков с сервера
export const getSkills = createAsyncThunk('skills/getSkills', async (_, { rejectWithValue }) => {
  try {
    return await fetchSkills()
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : 'Could not load skills')
  }
})

// Получение одного навыка по ID
export const getSkillById = createAsyncThunk(
  'skills/getSkillById',
  async (id: string, { rejectWithValue }) => {
    try {
      const skill = await fetchSkillById(id)
      if (!skill) {
        return rejectWithValue('Skill not found')
      }
      return skill
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Could not load this skill')
    }
  },
)

export const addSkillAsync = createAsyncThunk(
  'skills/addSkillAsync',
  async (skill: Skill, { rejectWithValue }) => {
    try {
      // Сохраняем на "сервер"
      const { saveSkill } = await import('@/api/skills')
      saveSkill(skill)
      return skill
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Could not add skill')
    }
  },
)

const skillsSlice = createSlice({
  name: 'skills',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSkills.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getSkills.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload
      })
      .addCase(getSkills.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'An unexpected error occurred'
      })
      .addCase(getSkillById.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(getSkillById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentSkill = action.payload
      })
      .addCase(getSkillById.rejected, (state, action) => {
        state.isLoading = false
        state.error = (action.payload as string) || 'An unexpected error occurred'
      })
      .addCase(addSkillAsync.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(addSkillAsync.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
        state.isLoading = false
      })
      .addCase(addSkillAsync.rejected, (state, action) => {
        state.error = (action.payload as string) || 'An unexpected error occurred'
        state.isLoading = false
      })
  },
})

export default skillsSlice.reducer
