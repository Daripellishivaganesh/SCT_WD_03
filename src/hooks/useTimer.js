import { useEffect, useRef, useState } from 'react'

export function useTimer(endAt, enabled = true, onExpire) {
  const [secondsLeft, setSecondsLeft] = useState(() => {
    if (!endAt) return 0
    return Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
  })
  const callbackRef = useRef(onExpire)

  useEffect(() => {
    callbackRef.current = onExpire
  }, [onExpire])

  useEffect(() => {
    if (!enabled || !endAt) {
      setSecondsLeft(0)
      return undefined
    }

    const update = () => {
      const remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
      setSecondsLeft(remaining)
      if (remaining === 0) {
        callbackRef.current?.()
      }
    }

    update()
    const timerId = window.setInterval(update, 1000)
    return () => window.clearInterval(timerId)
  }, [enabled, endAt])

  return { secondsLeft, setSecondsLeft }
}
