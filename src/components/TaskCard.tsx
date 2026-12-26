import { TaskRow } from '@/lib/db/schema'
import { CheckCircle2, Circle, Trash2 } from 'lucide-react'

interface TaskCardProps {
  task: TaskRow
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const priorityConfig = {
  high: 'bg-red-50 text-red-700 border-red-200',
  medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  low: 'bg-gray-50 text-gray-700 border-gray-200',
}

export default function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors">
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task.id)}
          className="mt-0.5 text-gray-400 hover:text-gray-900 transition-colors"
        >
          {task.status === 'completed' ? (
            <CheckCircle2 size={22} className="text-gray-900" />
          ) : (
            <Circle size={22} />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3
              className={`font-medium text-gray-900 ${
                task.status === 'completed' ? 'line-through text-gray-400' : ''
              }`}
            >
              {task.title}
            </h3>
            <span
              className={`px-2 py-0.5 rounded-full text-xs border ${
                priorityConfig[task.priority as keyof typeof priorityConfig] || priorityConfig.medium
              }`}
            >
              {task.priority}
            </span>
          </div>

          {task.description && (
            <p className="text-sm text-gray-500 mb-2">{task.description}</p>
          )}

          {task.deadline && (
            <p className="text-xs text-gray-400 mb-2">
              Due: {new Date(task.deadline).toLocaleDateString()}
            </p>
          )}

          {task.subtasks && task.subtasks.length > 0 && (
            <div className="mt-2 space-y-1">
              {task.subtasks.map((sub: any, i: number) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                  {sub.completed ? (
                    <CheckCircle2 size={14} className="text-gray-900" />
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border border-gray-300" />
                  )}
                  <span className={sub.completed ? 'line-through text-gray-400' : ''}>
                    {sub.title}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="text-gray-300 hover:text-red-500 transition-colors"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  )
}
