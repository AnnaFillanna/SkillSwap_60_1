export type FilterMode = 'all' | 'wantToLearn' | 'canTeach'

export type FilterGender = 'Male' | 'Female'

export interface FilterParams {
  mode: FilterMode
  gender: FilterGender | null
  cityIds: string[]
  skillIds: string[]
}
