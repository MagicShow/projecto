import { useState, useEffect } from 'react'
import { updateTask, deleteTask } from '../lib/storage'

const PRIORITIES = ['high', 'medium', 'low']
const STATUSES = [
  { id: 'todo', label: 'To Do' },
  { id: 'inprogress', label: 'In Progress' },
  { id: 'done', label: 'Done' },
]

export default function TaskModal({ task, onClose, onSave, onProjectsChange }) {
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)
  const [priority, setPriority] = useState(task.priority)
  const [status, setStatus] = useState(task.status)
  const [dueDate, setDueDate] = useState(task.dueDate || '')
  const [confirmDelete, setConfirmDelete] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    updateTask(task.id, {
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      dueDate: dueDate || null,
    })
    onProjectsChange()
    onSave()
  }

  const handleDelete = () => {
    if (confirmDelete) {
      deleteTask(task.id)
      onProjectsChange()
      onClose()
    } else {
      setConfirmDelete(true)
      setTimeout(() => setConfirmDelete(false), 3000)
    }
  }

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">Edit Task</span>
          <button className="btn-close" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Title</label>
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Task title"
                autoFocus
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Add details, notes, links…"
                rows={3}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <div className="status-select">
                {STATUSES.map(s => (
                  <button
                    key={s.id}
                    type="button"
                    className={`status-chip ${s.id} ${status === s.id ? 'selected' : ''}`}
                    onClick={() => setStatus(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Priority</label>
              <div className="priority-chips">
                {PRIORITIES.map(p => (
                  <button
                    key={p}
                    type="button"
                    className={`chip ${p} ${priority === p ? 'selected' : ''}`}
                    onClick={() => setPriority(p)}
                    style={{ textTransform: 'capitalize' }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Due Date (optional)</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <div className="modal-footer-left">
              <button
                type="button"
                className="btn-danger"
                onClick={handleDelete}
                style={{
                  background: confirmDelete ? 'rgba(255,107,74,0.2)' : 'transparent',
                  color: confirmDelete ? 'var(--coral)' : 'var(--coral)',
                }}
              >
                {confirmDelete ? 'Confirm delete' : 'Delete task'}
              </button>
            </div>
            <button type="submit" className="btn-accent" disabled={!title.trim()}>
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}