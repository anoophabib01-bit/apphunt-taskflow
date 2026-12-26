'use client'

import { motion, type Transition } from 'framer-motion'

interface PageTransitionProps {
  children: React.ReactNode
  className?: string
  transition?: Transition
}

const defaultTransition: Transition = {
  duration: 0.5,
  ease: [0.25, 0.46, 0.45, 0.94],
}

export default function PageTransition({
  children,
  className = '',
  transition = defaultTransition,
}: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  )
}
