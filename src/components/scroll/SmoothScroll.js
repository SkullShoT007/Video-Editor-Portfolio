import { useEffect } from 'react'

// Lightweight smooth scrolling for mouse wheel
// Note: This intercepts wheel events to animate scroll with smooth behavior.
export const SmoothScroll = () => {
  useEffect(() => {
    // Smooth scrolling disabled
    return () => {}
  }, [])

  return null
}
