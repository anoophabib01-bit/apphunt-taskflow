'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Flag, Calendar, Loader2 } from 'lucide-react'

interface TaskFormProps {
  onAdd: (title: string, priority: string, deadline: string | null) => Promise<void>
  loading?: boolean
}

export default function TaskForm({ onAdd, loading }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [deadline, setDeadline] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    await onAdd(title.trim(), priority, deadline)
    setTitle('')
    setPriority('medium')
    setDeadline('')
    setIsExpanded(false)
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="glass-card rounded-2xl p-5 mb-6"
      layout
    >
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Plus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            onFocus={() => setIsExpanded(true)}
            className="input-field w-full pl-10"
          />
        </div>
        <motion.button
          type="submit"
          disabled={loading || !title.trim()}
          className="btn-primary flex items-center gap-2"
          whileHover={{ scale: loading || !title.trim() ? 1 : 1.03 }}
          whileTap={{ scale: loading || !title.trim() ? 1 : 0.97 }}
        >
          {loading ? (
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
              <Loader2 size={18} />
            </motion.div>
          ) : (
            <>
              <span className="hidden sm:inline">Add Task</span>
              <Plus size={18} />
            </>
          )}
        </motion.button>
      </div>

      {/* Expandable options */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-indigo-100 dark:border-indigo-900/40">
              {/* Priority selector */}
              <div className="flex items-center gap-2">
                <Flag size={16} className="text-gray-400" />
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="input-field !py-2 !px-3 text-sm"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              {/* Deadline input */}
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-gray-400" />
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="input-field !py-2 !px-3 text-sm"
                />
              </div>

              {/* Cancel button */}
              <button
                type="button"
                onClick={() => {
                  setIsExpanded(false)
                  setTitle('')
                }}
                className="ml-auto text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  )
}
