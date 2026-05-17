import { useState, useRef } from 'react'
import { getTasksByProject, createTask, updateTask } from '../lib/storage'
import TaskCard from './TaskCard'
import TaskInlineAdd from './TaskInlineAdd'

const COLUMNS = [
  { id: 'todo', label: 'To Do' },
  { id: 'inprogress', label: 'In Progress' },
  { id: 'done', label: 'Done' },
]

export default function Board({ project, onEditTask, onProjectsChange }) {
  const [tasks, setTasks] = useState(() => getTasksByProject(project.id))

  const refresh = () => {
    setTasks(getTasksByProject(project.id))
    onProjectsChange()
  }

  const handleCreateTask = (title, status) => {
    createTask(project.id, title, status, 'medium')
    refresh()
  }

  const handleStatusChange = (taskId, newStatus) => {
    updateTask(taskId, { status: newStatus })
    refresh()
  }

  const sortedTasks = (status) => {
    return tasks
      .filter(t => t.status === status)
      .sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      })
  }

  return (
    <div className="board">
      {COLUMNS.map(col => (
        <Column
          key={col.id}
          column={col}
          tasks={sortedTasks(col.id)}
          onAddTask={handleCreateTask}
          onEditTask={onEditTask}
          onStatusChange={handleStatusChange}
        />
      ))}
    </div>
  )
}

function Column({ column, tasks, onAddTask, onEditTask, onStatusChange }) {
  const [showInlineAdd, setShowInlineAdd] = useState(false)
  const [draggedTask, setDraggedTask] = useState(null)
  const [dragOver, setDragOver] = useState(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    if (draggedTask) {
      onStatusChange(draggedTask.id, column.id)
      setDraggedTask(null)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => setDragOver(false)

  return (
    <div
      className={`column ${dragOver ? 'drag-over' : ''}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <div className="column-header">
        <span className="column-name">{column.label}</span>
        <span className="column-count">{tasks.length}</span>
      </div>

      <div className="column-cards">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDragStart={() => setDraggedTask(task)}
            onDragEnd={() => setDraggedTask(null)}
          />
        ))}
        {tasks.length === 0 && !showInlineAdd && (
          <div className="column-empty">No tasks yet</div>
        )}
      </div>

      <div className="column-footer">
        {showInlineAdd ? (
          <TaskInlineAdd
            onSubmit={(title) => {
              onAddTask(title, column.id)
              setShowInlineAdd(false)
            }}
            onCancel={() => setShowInlineAdd(false)}
          />
        ) : (
          <button className="btn-add-task" onClick={() => setShowInlineAdd(true)}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 2V12M2 7H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Add task
          </button>
        )}
      </div>
    </div>
  )
}