'use client'

import { motion } from 'framer-motion'

interface SkeletonCardProps {
  className?: string
}

export default function SkeletonCard({ className = '' }: SkeletonCardProps) {
  return (
    <motion.div
      className={`rounded-2xl border border-indigo-100 bg-white p-5 dark:border-indigo-900/40 dark:bg-indigo-950/30 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Title skeleton */}
      <div className="flex items-center gap-3 mb-4">
        <div className="skeleton-shimmer h-5 w-5 rounded-md flex-shrink-0" />
        <div className="skeleton-shimmer h-4 flex-1 rounded-lg" />
      </div>

      {/* Description skeleton */}
      <div className="skeleton-shimmer h-3 w-3/4 rounded-lg mb-2" />
      <div className="skeleton-shimmer h-3 w-1/2 rounded-lg mb-4" />

      {/* Footer skeleton */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
        <div className="skeleton-shimmer h-3 w-20 rounded-lg" />
        <div className="skeleton-shimmer h-6 w-16 rounded-full" />
      </div>
    </motion.div>
  )
}
