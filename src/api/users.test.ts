import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { addExchangeProposalApi, fetchUserById, fetchUsers, loginUserApi, saveUser, toggleLikedUserApi, updateUserApi } from './users'
import type { User } from '@/shared/types'

const member: User = {
  id: '1', name: 'Maria', email: 'maria@example.com', password: 'maria2026',
  gender: 'female', birthDate: '1995-03-14', city: 'Moscow', about: '',
  avatarUrl: null, likesCount: 0, likedUserIds: [], learn: [], exchangeProposal: [],
  createdAt: '2026-12-01T10:00:00Z',
}

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [member] }))
})
afterEach(() => vi.unstubAllGlobals())

describe('local demo account persistence', () => {
  it('updates seeded accounts without duplicate cards and preserves other local accounts', async () => {
    saveUser({ ...member, id: 'local', email: 'other@example.com' })
    await loginUserApi(member.email, member.password)
    await toggleLikedUserApi('2')
    const users = await fetchUsers()
    expect(users.map((user) => user.id)).toEqual(['1', 'local'])
    expect((await fetchUserById('1'))?.likedUserIds).toEqual(['2'])
    await toggleLikedUserApi('2')
    expect((await fetchUserById('1'))?.likedUserIds).toEqual([])
  })

  it('saves a seeded profile without replacing its password with an empty form value', async () => {
    await loginUserApi(member.email, member.password)
    await updateUserApi({ name: 'Maria Updated', password: '' })
    expect((await fetchUserById('1'))?.name).toBe('Maria Updated')
    expect((await loginUserApi(member.email, member.password)).name).toBe('Maria Updated')
  })

  it('persists exchange requests once per member for seeded accounts', async () => {
    await loginUserApi(member.email, member.password)
    await addExchangeProposalApi('2')
    await addExchangeProposalApi('2')
    expect((await fetchUserById('1'))?.exchangeProposal).toEqual(['2'])
  })

  it('still loads demo users when local storage is malformed', async () => {
    localStorage.setItem('skillswap_created_users', '{invalid')
    expect(await fetchUsers()).toEqual([member])
  })

  it('rejects duplicate email changes', async () => {
    saveUser({ ...member, id: '2', email: 'taken@example.com' })
    await loginUserApi(member.email, member.password)
    await expect(updateUserApi({ email: 'TAKEN@example.com' })).rejects.toThrow('already in use')
  })
})
