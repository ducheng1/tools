import { useCallback, useEffect, useRef, useState } from 'react'

export function useClipboard() {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null)

  const copy = useCallback(async (text: string, timeout = 1500) => {
    try {
      if (!navigator?.clipboard) {
        throw new Error('Clipboard API is not supported in this environment')
      }

      await navigator.clipboard.writeText(text)
      setCopied(true)
      setError(null)

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = setTimeout(() => {
        setCopied(false)
      }, timeout)
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)))
      setCopied(false)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return { copied, copy, error }
}
