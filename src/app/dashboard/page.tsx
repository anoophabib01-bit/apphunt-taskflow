'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, TrendingUp, Flame, Target, ArrowRight } from 'lucide-react'
import { supabase } from '@/lib/supabase-browser'
import type { TaskRow } from '@/lib/db/schema'
import PageTransition from '@/components/animations/PageTransition'
import StaggerContainer from '@/components/animations/StaggerContainer'
import LoadingSpinner from '@/components/animations/LoadingSpinner'
import SkeletonCard from '@/components/animations/SkeletonCard'
import TaskForm from '@/components/TaskForm'
import TaskList from '@/components/TaskList'

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
}

function StatCard({ icon: Icon, label, value, subtext, color, index }: any) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="glass-card rounded-2xl p-5 sm:p-6 card-hover-lift"
      whileHover={{ y: -4 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={20} />
        </div>
      </div>
      <motion.p
        className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.1 + 0.3, type: 'spring', bounce: 0.4 }}
      >
        {value}
      </motion.p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      {subtext && (
        <p className="text-xs text-indigo-500 dark:text-indigo-400 mt-1">{subtext}</p>
      )}
    </motion.div>
  )
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [tasks, setTasks] = useState<TaskRow[]>([])
  const [loading, setLoading] = useState(true)
  const [taskLoading, setTaskLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadTasks = useCallback(async () => {
    try {
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      if (!currentUser) {
        window.location.href = '/login'
        return
      }
      setUser(currentUser)

      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', currentUser.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setTasks(data || [])
    } catch (err: any) {
      setError(err.message || 'Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  const handleAddTask = async (title: string, priority: string, deadline: string | null) => {
    setTaskLoading(true)
    try {
      const { error } = await supabase.from('tasks').insert({
        user_id: user.id,
        title,
        priority,
        deadline,
        description: '',
        status: 'pending',
        subtasks: [],
        category: 'general',
      })
      if (error) throw error
      await loadTasks()
    } catch (err: any) {
      setError(err.message || 'Failed to add task')
    } finally {
      setTaskLoading(false)
    }
  }

  const handleToggleTask = async (id: string) => {
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    await supabase
      .from('tasks')
      .update({ status: task.status === 'completed' ? 'pending' : 'completed' })
      .eq('id', id)
    await loadTasks()
  }

  const handleDeleteTask = async (id: string) => {
    await supabase.from('tasks').delete().eq('id', id)
    await loadTasks()
  }

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((t) => t.status === 'completed').length
  const pendingTasks = tasks.filter((t) => t.status === 'pending').length
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  const highPriorityCount = tasks.filter((t) => t.priority === 'high' && t.status === 'pending').length

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50/30 dark:from-indigo-950/20 dark:via-gray-950 dark:to-indigo-950/40">
        {/* Dashboard Header */}
        <div className="relative overflow-hidden bg-gradient-hero text-white">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-violet-400 blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-indigo-400 blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <Sparkles size={20} className="text-white" />
                </div>
                <span className="text-lg font-bold">Taskflow AI</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'},{' '}
                {user?.user_metadata?.name?.split(' ')[0] || 'there'} 👋
              </h1>
              <p className="text-indigo-100 text-sm sm:text-base max-w-xl">
                Here&apos;s your productivity overview. Stay focused and get things done.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 pb-16">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Stats Grid */}
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.1 } },
              }}
              initial="hidden"
              animate="show"
            >
              <StatCard
                icon={Target}
                label="Total Tasks"
                value={totalTasks}
                color="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400"
                index={0}
              />
              <StatCard
                icon={TrendingUp}
                label="Completed"
                value={completedTasks}
                subtext={`${completionRate}% completion rate`}
                color="bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400"
                index={1}
              />
              <StatCard
                icon={Flame}
                label="Pending"
                value={pendingTasks}
                subtext={highPriorityCount > 0 ? `${highPriorityCount} high priority` : undefined}
                color="bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400"
                index={2}
              />
              <StatCard
                icon={Sparkles}
                label="Progress"
                value={`${completionRate}%`}
                subtext="Keep it up!"
                color="bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400"
                index={3}
              />
            </motion.div>
          )}

          {/* Main content */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Task column */}
            <div className="lg:col-span-2">
              <StaggerContainer staggerDelay={0.05}>
                <motion.div
                  className="flex items-center justify-between mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                    Your Tasks
                  </h2>
                  {tasks.length > 0 && (
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {completedTasks} of {totalTasks} done
                    </span>
                  )}
                </motion.div>

                <TaskForm onAdd={handleAddTask} loading={taskLoading} />
                <TaskList
                  tasks={tasks}
                  loading={loading}
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                />
              </StaggerContainer>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick stats card */}
              <motion.div
                className="glass-card rounded-2xl p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
                  Priority Breakdown
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'High', count: tasks.filter((t) => t.priority === 'high').length, color: 'bg-red-500' },
                    { label: 'Medium', count: tasks.filter((t) => t.priority === 'medium').length, color: 'bg-amber-500' },
                    { label: 'Low', count: tasks.filter((t) => t.priority === 'low').length, color: 'bg-emerald-500' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{item.label}</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.count}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Upgrade CTA */}
              <motion.div
                className="rounded-2xl p-6 bg-gradient-to-br from-indigo-500 to-violet-600 text-white"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                <h3 className="font-bold text-lg mb-2">Upgrade to Pro</h3>
                <p className="text-indigo-100 text-sm mb-4">
                  Get AI-powered task breakdown, voice input, and unlimited projects.
                </p>
                <a
                  href="/pricing"
                  className="inline-flex items-center gap-2 bg-white text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-indigo-50 transition-colors"
                >
                  View Plans
                  <ArrowRight size={14} />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
