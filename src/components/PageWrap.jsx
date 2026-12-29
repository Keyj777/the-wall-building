import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { isInitialHydration, markHydrated } from '../lib/hydration'

// Page-level enter/exit transition used by every route.
// Skips initial opacity:0/y:18 on first hydration mount so pre-rendered hero paints immediately with zero flash/CLS.
export default function PageWrap({ children, className = '' }) {
  useEffect(() => {
    markHydrated()
  }, [])

  return (
    <motion.div
      className={`page ${className}`.trim()}
      initial={isInitialHydration() ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
