'use client'

import { useState, useEffect } from 'react'
import { Sparkles, Mic, Image as ImageIcon, RefreshCw } from 'lucide-react'
import TaskCard from './TaskCard'
import { getSupabaseBrowser } from '@/lib/supabase-browser'
import type { TaskRow } from '@/lib/db/schema'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [tasks, setTasks] = useState<TaskRow[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sb = getSupabaseBrowser()

  useEffect(() => {
    sb.auth.getUser().then(({ data }) => {
      if (data.user) setUser(data.user)
    })
  }, [sb])

  const loadTasks = async () => {
    if (!user) return
    const { data } = await sb
      .from('tasks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    if (data) setTasks(data as TaskRow[])
  }

  useEffect(() => {
    loadTasks()
  }, [user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || !user) return
    setLoading(true)
    const { data } = await sb
      .from('tasks')
      .insert({
        user_id: user.id,
        title: input,
        description: '',
        priority: 'medium',
        status: 'pending',
        subtasks: [],
        category: 'general',
      })
      .select()
    if (data) setTasks((data as TaskRow[]) || [])
    setInput('')
    setLoading(false)
  }

  const toggleTask = async (id: string) => {
    const task = tasks.find(t => t.id === id)
    if (!task) return
    await sb
      .from('tasks')
      .update({ status: task.status === 'completed' ? 'pending' : 'completed' })
      .eq('id', id)
    loadTasks()
  }

  const deleteTask = async (id: string) => {
    await sb.from('tasks').delete().eq('id', id)
    loadTasks()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="text-gray-900" size={24} />
            <span className="text-lg font-semibold">Taskflow AI</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              {user?.email}
            </span>
            <button
              onClick={() => sb.auth.signOut()}
              className="text-sm text-gray-500 hover:text-gray-900"
            >
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Your Tasks
          </h1>
          <p className="text-gray-500">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''} • {tasks.filter(t => t.status === 'completed').length} completed
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 text-gray-900 placeholder-gray-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors"
            >
              {loading ? 'Adding...' : 'Add Task'}
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <p className="mb-2">No tasks yet.</p>
              <p className="text-sm">Add one above to get started.</p>
            </div>
          ) : (
            tasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
