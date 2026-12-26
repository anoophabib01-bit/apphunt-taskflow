'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Trash2, Flag, Calendar, Clock, ChevronDown, ChevronUp } from 'lucide-react'
import type { TaskRow } from '@/lib/db/schema'
import LoadingSpinner from './animations/LoadingSpinner'

const priorityConfig = {
  high: { color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-200 dark:border-red-800' },
  medium: { color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-800' },
  low: { color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-800' },
}

interface TaskListProps {
  tasks: TaskRow[]
  loading: boolean
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export default function TaskList({ tasks, loading, onToggle, onDelete }: TaskListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton-shimmer rounded-2xl h-20 w-full" />
        ))}
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center py-16"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-indigo-50 dark:bg-indigo-900/20 mb-6">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-indigo-400">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          No tasks yet
        </h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          Start by adding your first task above. Break down your goals into actionable steps.
        </p>
      </motion.div>
    )
  }

  const completedCount = tasks.filter((t) => t.status === 'completed').length

  return (
    <div>
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Progress
          </span>
          <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
            {completedCount} / {tasks.length} completed
          </span>
        </div>
        <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Task list */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => {
            const config = priorityConfig[task.priority] || priorityConfig.medium
            const isExpanded = expandedId === task.id
            const subtasks = (task.subtasks as any[]) || []

            return (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, y: -10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97, transition: { duration: 0.2 } }}
                transition={{ duration: 0.3 }}
                className={`glass-card rounded-2xl overflow-hidden ${
                  task.status === 'completed' ? 'opacity-60' : ''
                }`}
              >
                <div className="p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    {/* Checkbox */}
                    <motion.button
                      onClick={() => onToggle(task.id)}
                      className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-colors ${
                        task.status === 'completed'
                          ? 'bg-indigo-500 border-indigo-500'
                          : 'border-gray-300 dark:border-gray-600 hover:border-indigo-400'
                      }`}
                      whileTap={{ scale: 0.85 }}
                    >
                      {task.status === 'completed' && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', bounce: 0.4 }}
                        >
                          <Check size={12} className="text-white" />
                        </motion.div>
                      )}
                    </motion.button>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm sm:text-base font-medium leading-snug ${
                        task.status === 'completed'
                          ? 'text-gray-400 dark:text-gray-500 line-through'
                          : 'text-gray-900 dark:text-white'
                      }`}>
                        {task.title}
                      </p>

                      {/* Meta row */}
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium ${config.bg} ${config.color} ${config.border} border`}>
                          <Flag size={10} />
                          {task.priority}
                        </span>

                        {task.deadline && (
                          <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                            <Calendar size={10} />
                            {new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                          <Clock size={10} />
                          {new Date(task.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                      </div>

                      {/* Expanded subtasks */}
                      {isExpanded && subtasks.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800"
                        >
                          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Subtasks</p>
                          <div className="space-y-1.5">
                            {subtasks.map((sub: any, i: number) => (
                              <div key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <div className={`w-3.5 h-3.5 rounded border-2 flex-shrink-0 ${sub.completed ? 'bg-indigo-500 border-indigo-500' : 'border-gray-300 dark:border-gray-600'}`}>
                                  {sub.completed && <Check size={8} className="text-white" />}
                                </div>
                                <span className={sub.completed ? 'line-through opacity-60' : ''}>{sub.title}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      {subtasks.length > 0 && (
                        <motion.button
                          onClick={() => setExpandedId(expandedId === task.id ? null : task.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                          whileTap={{ scale: 0.9 }}
                        >
                          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </motion.button>
                      )}
                      <motion.button
                        onClick={() => onDelete(task.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        whileTap={{ scale: 0.9 }}
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
