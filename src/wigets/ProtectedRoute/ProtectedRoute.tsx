import { Navigate } from 'react-router-dom'
import { useAppSelector } from '@/store/hooks'
import { LOCAL_STORAGE_KEYS, ROUTES } from '@/shared/lib/constants'

interface ProtectedRouteProps {
  children: React.ReactNode
  registrationStep?: 2 | 3
}

function readDraft(key: string): Record<string, unknown> | null {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null')
    return value && typeof value === 'object' ? value : null
  } catch {
    return null
  }
}

export function ProtectedRoute({ children, registrationStep }: ProtectedRouteProps) {
  const { isAuth, isAuthInitialized } = useAppSelector((state) => state.user)

  if (registrationStep) {
    const credentials = readDraft(LOCAL_STORAGE_KEYS.REGISTRATION_DRAFT)
    if (!credentials?.email || !credentials.password) {
      return <Navigate to={ROUTES.REGISTER} replace />
    }
    if (registrationStep === 3) {
      const profile = readDraft('skillswap_register_step2')
      if (!profile?.name || !profile.birthDate || !profile.city) {
        return <Navigate to={ROUTES.REGISTER_STEP_2} replace />
      }
    }
    return <>{children}</>
  }

  if (!isAuthInitialized) return <p role="status">Loading...</p>
  if (!isAuth) return <Navigate to={ROUTES.LOGIN} replace />
  return <>{children}</>
}
