import { useCallback, useEffect, useState } from 'react'
import { toAppError } from '@/services/firebase/error'

interface AsyncState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

/**
 * Runs a request whenever `deps` change and exposes its state. The rejection
 * message is kept verbatim so the UI can show what actually failed.
 */
export function useAsync<T>(
  request: () => Promise<T>,
  deps: readonly unknown[],
): AsyncState<T> & { reload: () => void } {
  const [state, setState] = useState<AsyncState<T>>({ data: null, loading: true, error: null })
  const [nonce, setNonce] = useState(0)

  const reload = useCallback(() => setNonce((value) => value + 1), [])

  useEffect(() => {
    let active = true
    setState((previous) => ({ ...previous, loading: true, error: null }))

    request().then(
      (data) => {
        if (active) {
          setState({ data, loading: false, error: null })
        }
      },
      (error: unknown) => {
        if (active) {
          setState({ data: null, loading: false, error: toAppError(error).message })
        }
      },
    )

    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, nonce])

  return { ...state, reload }
}
