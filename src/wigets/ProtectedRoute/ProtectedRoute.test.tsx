import { afterEach, beforeEach, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './ProtectedRoute'
import userReducer from '@/entities/user/model/userSlice'
import { restoreAuth } from '@/entities/user'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

function renderRoute(step?: 2 | 3, initialized = true) {
  const store = configureStore({ reducer: { user: userReducer } })
  if (initialized) store.dispatch(restoreAuth.fulfilled(null, 'test', undefined))
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/target']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/target" element={<ProtectedRoute registrationStep={step}><h1>Target page</h1></ProtectedRoute>} />
          <Route path="/register" element={<h1>Credentials</h1>} />
          <Route path="/register/step-2" element={<h1>Profile details</h1>} />
          <Route path="/login" element={<h1>Log in</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>,
  )
}

it('allows unauthenticated registration step 2 after credentials', () => {
  localStorage.setItem('skillswap_registration_draft', JSON.stringify({ email: 'test@example.com', password: 'test12345' }))
  renderRoute(2)
  expect(screen.getByText('Target page')).toBeInTheDocument()
})
it('allows step 3 after profile details', () => {
  localStorage.setItem('skillswap_registration_draft', JSON.stringify({ email: 'test@example.com', password: 'test12345' }))
  localStorage.setItem('skillswap_register_step2', JSON.stringify({ name: 'Test', birthDate: '01.01.2000', city: 'Moscow' }))
  renderRoute(3)
  expect(screen.getByText('Target page')).toBeInTheDocument()
})
it('redirects incomplete step 3 to profile details', () => {
  localStorage.setItem('skillswap_registration_draft', JSON.stringify({ email: 'test@example.com', password: 'test12345' }))
  renderRoute(3)
  expect(screen.getByText('Profile details')).toBeInTheDocument()
})
it('does not grant profile access to registration drafts', () => {
  localStorage.setItem('skillswap_registration_draft', JSON.stringify({ email: 'test@example.com', password: 'test12345' }))
  renderRoute()
  expect(screen.getByText('Log in')).toBeInTheDocument()
})
it('waits for session restoration instead of redirecting on refresh', () => {
  renderRoute(undefined, false)
  expect(screen.getByRole('status')).toHaveTextContent('Loading...')
})
