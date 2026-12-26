export interface TaskRow {
  id: string
  user_id: string
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  deadline: string | null
  status: 'pending' | 'completed'
  subtasks: any[]
  category: string
  created_at: string
  updated_at: string
}

export interface Subtask {
  id: string
  title: string
  completed: boolean
}

export interface Task extends TaskRow {}
