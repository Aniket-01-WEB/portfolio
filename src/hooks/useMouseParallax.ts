import { useState, useEffect, useCallback } from 'react'

interface MouseParallax {
  x: number
  y: number
}

/**
 * Lightweight hook that tracks mouse position and returns
 * normalized offsets (-1 to 1) for parallax tilt effects.
 * Uses requestAnimationFrame for GPU-friendly updates.
 */
export function useMouseParallax(sensitivity = 0.08): MouseParallax {
  const [offset, setOffset] = useState<MouseParallax>({ x: 0, y: 0 })

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2 * sensitivity
      const y = (e.clientY / window.innerHeight - 0.5) * 2 * sensitivity
      requestAnimationFrame(() => {
        setOffset({ x, y })
      })
    },
    [sensitivity],
  )

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  return offset
}
