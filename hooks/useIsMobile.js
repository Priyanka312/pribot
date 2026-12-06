'use client'
import { useEffect, useState } from 'react'

// Starts as desktop on the server, then checks the real width in the browser.
export default function useIsMobile(bp = 768) {
  const [m, setM] = useState(false)
  useEffect(() => {
    const h = () => setM(window.innerWidth < bp)
    h()
    window.addEventListener('resize', h, { passive: true })
    return () => window.removeEventListener('resize', h)
  }, [bp])
  return m
}
