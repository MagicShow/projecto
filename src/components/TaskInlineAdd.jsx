import { useState, useRef } from 'react'

export default function TaskInlineAdd({ onSubmit, onCancel }) {
  const [title, setTitle] = useState('')
  const inputRef = useRef(null)

  const handleSubmit = () => {
    if (title.trim()) {
      onSubmit(title.trim())
      setTitle('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit()
    if (e.key === 'Escape') onCancel()
  }

  return (
    <div className="task-inline-add">
      <input
        ref={inputRef}
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Task title… (Enter to save)"
        autoFocus
      />
    </div>
  )
}