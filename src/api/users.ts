import type { User, AuthUser } from '@/shared/types'

const BASE_URL = '/db'
const STORAGE_KEY = 'skillswap_created_users'
const AUTH_KEY = 'skillswap_auth_user'

function getCreatedUsers(): User[] {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export function saveUser(user: Partial<User>): void {
  const users = getCreatedUsers()
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...users.filter((item) => item.id !== user.id), user]),
  )
}

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${BASE_URL}/users.json`)
  if (!response.ok) throw new Error('Failed to fetch users')

  const users: User[] = await response.json()

  return [...new Map([...users, ...getCreatedUsers()].map((user) => [user.id, user])).values()]
}

export async function fetchUserById(id: string): Promise<User | undefined> {
  const users = await fetchUsers()
  return users.find((user) => user.id === id)
}

function checkSuccess<T>(data: T, success: boolean): T {
  if (!success) throw new Error('Operation failed')
  return data
}

export async function loginUserApi(email: string, password: string): Promise<AuthUser> {
  const users = await fetchUsers()
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password,
  )

  if (!user) {
    throw new Error('Incorrect email or password')
  }

  const authUser: AuthUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    token: `mock_token_${user.id}`,
  }

  localStorage.setItem(AUTH_KEY, JSON.stringify(authUser))

  return checkSuccess(authUser, true)
}

export async function registerUserApi(
  email: string,
  password: string,
  profile: Partial<User>,
): Promise<AuthUser> {

  const createdAt = new Date().toISOString()

  const newUser: Partial<User> = {
    id: profile.id ?? crypto.randomUUID(),
    name: profile.name ?? '',
    email,
    password,
    gender: profile.gender ?? 'male',
    birthDate: profile.birthDate ?? '',
    city: profile.city ?? '',
    about: profile.about ?? '',
    avatarUrl: profile.avatarUrl ?? null,
    likesCount: 0,
    likedUserIds: [],
    learn: profile.learn ?? [],
    exchangeProposal: [],
    createdAt,
  }

  saveUser(newUser)

  const authUser: AuthUser = {
    id: newUser.id || '',
    name: newUser.name || '',
    email: newUser.email || '',
    token: `mock_token_${newUser.id}`,
  }

  localStorage.setItem(AUTH_KEY, JSON.stringify(authUser))

  return checkSuccess(authUser, true);
}

export async function getUserApi(): Promise<AuthUser | null> {
  const raw = localStorage.getItem(AUTH_KEY)
  if (!raw) return null
  return JSON.parse(raw) as AuthUser
}

export async function logoutApi(): Promise<void> {
  localStorage.removeItem(AUTH_KEY)
}

export async function toggleLikedUserApi(userId: string): Promise<string[]> {
  const authUser = await getUserApi()
  if (!authUser) {
    throw new Error('Please log in to continue')
  }

  const me = await fetchUserById(authUser.id)
  if (!me) throw new Error('User not found')
  const likedUserIds = me.likedUserIds ?? []
  const updated = likedUserIds.includes(userId)
    ? likedUserIds.filter((id) => id !== userId)
    : [...likedUserIds, userId]
  saveUser({ ...me, likedUserIds: updated })
  return updated
}

export async function updateUserApi(updates: Partial<User>): Promise<User> {
  const authUser = await getUserApi()
  if (!authUser) {
    throw new Error('Please log in to continue')
  }

  const user = await fetchUserById(authUser.id)
  if (!user) throw new Error('User not found')
  const email = updates.email?.trim().toLowerCase() ?? user.email
  const allUsers = await fetchUsers()
  if (allUsers.some((item) => item.id !== user.id && item.email.toLowerCase() === email)) {
    throw new Error('This email is already in use')
  }
  const updatedUser = { ...user, ...updates, id: user.id, email, password: updates.password || user.password }
  saveUser(updatedUser)

  const updatedAuthUser: AuthUser = {
    ...authUser,
    name: updatedUser.name,
    email: updatedUser.email,
  }
  localStorage.setItem(AUTH_KEY, JSON.stringify(updatedAuthUser))

  return updatedUser
}

export async function addExchangeProposalApi(proposal: string): Promise<string[]> {
  const authUser = await getUserApi()
  if (!authUser) {
    throw new Error('Please log in to continue')
  }

  const me = await fetchUserById(authUser.id)
  if (!me) throw new Error('User not found')
  const existing = me.exchangeProposal ?? []
  if (existing.includes(proposal)) return existing
  const updated = [...existing, proposal]
  saveUser({ ...me, exchangeProposal: updated })
  return updated
}
