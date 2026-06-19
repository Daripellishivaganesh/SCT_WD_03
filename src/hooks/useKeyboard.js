import { useEffect } from 'react'

const ignoredTags = new Set(['INPUT', 'TEXTAREA', 'SELECT'])

export function useKeyboard(bindings, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined

    const handleKeyDown = (event) => {
      const target = event.target
      if (target && (ignoredTags.has(target.tagName) || target.isContentEditable)) {
        return
      }

      const handler = bindings[event.key]
      if (handler) {
        handler(event)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [bindings, enabled])
}
