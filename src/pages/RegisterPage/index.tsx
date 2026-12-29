import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RegisterForm } from '@/wigets/pages/RegisterForm'
import { fetchUsers } from '@/api/users'
import { LOCAL_STORAGE_KEYS, ROUTES } from '@/shared/lib/constants'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [serverError, setServerError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (data: {
    email: string
    password: string
  }) => {
    if (isSubmitting) return

    setEmailError('')
    setPasswordError('')
    setServerError('')

    const email = data.email.trim().toLowerCase()
    const password = data.password

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    const isPasswordValid = password.length >= 8

    if (!isEmailValid) {
      setEmailError('Enter a valid email address')
    }

    if (!isPasswordValid) {
      setPasswordError('Password must contain at least 8 characters')
    }

    if (!isEmailValid || !isPasswordValid) return

    setIsSubmitting(true)

    try {
      const users = await fetchUsers()

      const emailExists = users.some(
        (user) => user.email.trim().toLowerCase() === email,
      )

      if (emailExists) {
        setEmailError('This email is already in use')
        return
      }

      // Временное хранение данных для учебной mock-регистрации
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.REGISTRATION_DRAFT,
        JSON.stringify({ email, password }),
      )
      navigate(ROUTES.REGISTER_STEP_2)
    } catch {
      setServerError('Could not save your details. Please try again')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main>
      <RegisterForm
        onSubmit={handleSubmit}
        emailError={emailError}
        passwordError={passwordError}
        submitText={isSubmitting ? 'Checking...' : 'Next'}
      />

      {serverError && <p role="alert">{serverError}</p>}
    </main>
  )
}
