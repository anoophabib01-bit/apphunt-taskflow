import { getSupabase } from '../supabase'
import type { TaskRow } from './schema'

async function sb() {
  return getSupabase() as any
}

export async function getTasks(userId: string): Promise<TaskRow[]> {
  const { data } = await (await sb()).from('tasks').select('*').eq('user_id', userId).order('created_at', { ascending: false })
  return (data || []) as TaskRow[]
}

export async function createTasks(userId: string, tasks: any[]): Promise<TaskRow[]> {
  const rows = tasks.map((t: any) => ({
    user_id: userId,
    title: t.title,
    description: t.description,
    priority: t.priority || 'medium',
    deadline: t.deadline || null,
    status: 'pending',
    subtasks: (t.subtasks || []).map((st: any) => ({ title: st.title || st, completed: false })),
    category: 'general',
  }))
  const { data } = await (await sb()).from('tasks').insert(rows).select()
  return (data || []) as TaskRow[]
}

export async function updateTask(id: string, updates: any): Promise<TaskRow> {
  const { data } = await (await sb()).from('tasks').update(updates).eq('id', id).select().single()
  return data as TaskRow
}

export async function deleteTask(id: string): Promise<void> {
  await (await sb()).from('tasks').delete().eq('id', id)
}
