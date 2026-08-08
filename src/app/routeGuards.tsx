import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Loader } from '@/shared/ui/Feedback'
import { useAppSelector } from '@/store/hooks'
import { selectAuthReady, selectUser } from '@/store/selectors'
import type { UserRole } from '@/types/models'

interface GuardProps {
  role?: UserRole
  redirectTo: string
  children: ReactNode
}

/** Blocks a route until a session with the required role exists. */
export function PrivateRoute({ role, redirectTo, children }: GuardProps) {
  const ready = useAppSelector(selectAuthReady)
  const user = useAppSelector(selectUser)
  const location = useLocation()

  if (!ready) {
    return <Loader label="Checking your session…" />
  }

  if (!user || (role && user.role !== role)) {
    return <Navigate to={redirectTo} replace state={{ from: location.pathname }} />
  }

  return children
}

/** Keeps a signed-in user out of the login and register pages. */
export function PublicOnlyRoute({
  redirectTo,
  children,
}: {
  redirectTo: string
  children: ReactNode
}) {
  const ready = useAppSelector(selectAuthReady)
  const user = useAppSelector(selectUser)

  if (!ready) {
    return <Loader label="Checking your session…" />
  }

  if (user) {
    return <Navigate to={user.role === 'vendor' ? '/dashboard' : redirectTo} replace />
  }

  return children
}
