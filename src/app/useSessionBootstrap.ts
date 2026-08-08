import { useEffect } from 'react'
import { observeSession } from '@/services/firebase/auth'
import { toAppError } from '@/services/firebase/error'
import { sessionFailed, sessionResolved } from '@/store/authSlice'
import { useAppDispatch } from '@/store/hooks'

/** Restores the persisted Firebase session before private routes are resolved. */
export function useSessionBootstrap(): void {
  const dispatch = useAppDispatch()

  useEffect(
    () =>
      observeSession(
        (user) => dispatch(sessionResolved(user)),
        (error) => dispatch(sessionFailed(toAppError(error).message)),
      ),
    [dispatch],
  )
}
