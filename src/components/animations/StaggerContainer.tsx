'use client'

import { motion, type Variants } from 'framer-motion'

interface StaggerContainerProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  as?: 'div' | 'ul' | 'section'
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

export default function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.08,
  as = 'div',
}: StaggerContainerProps) {
  const customVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.1,
      },
    },
  }

  const Component = motion[as]

  return (
    <Component
      variants={customVariants}
      initial="hidden"
      animate="show"
      className={className}
    >
      {children}
    </Component>
  )
}
