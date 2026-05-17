export default function TaskCard({ task, onEdit, onDragStart, onDragEnd }) {
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done'

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id)
    onDragStart?.()
  }

  return (
    <div
      className="task-card"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      onClick={() => onEdit(task)}
    >
      <div className="task-card-title">{task.title}</div>
      <div className="task-card-meta">
        <span className={`priority-dot ${task.priority}`} />
        <span className="priority-label" style={{ textTransform: 'capitalize' }}>
          {task.priority}
        </span>
        {task.dueDate && (
          <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>
    </div>
  )
}

function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (date.getTime() === today.getTime()) return 'Today'
  if (date.getTime() === tomorrow.getTime()) return 'Tomorrow'
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}