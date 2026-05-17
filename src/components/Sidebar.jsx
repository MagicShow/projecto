import { useState } from 'react'
import { createProject, deleteProject, getTasksByProject } from '../lib/storage'

export default function Sidebar({ projects, activeProjectId, onSelectProject, onNewProject, onProjectsChange }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">Projects</div>
      <div className="sidebar-list">
        {projects.map(project => (
          <SidebarItem
            key={project.id}
            project={project}
            isActive={project.id === activeProjectId}
            onSelect={() => onSelectProject(project.id)}
            onDelete={() => onProjectsChange()}
          />
        ))}
        {projects.length === 0 && (
          <div className="sidebar-empty">No projects yet</div>
        )}
      </div>
      <div className="sidebar-footer">
        <button className="btn-new-project" onClick={onNewProject}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          New Project
        </button>
      </div>
    </aside>
  )
}

function SidebarItem({ project, isActive, onSelect, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const tasks = getTasksByProject(project.id)
  const activeCount = tasks.filter(t => t.status !== 'done').length


  const handleDelete = (e) => {
    e.stopPropagation()
    if (confirmDelete) {
      deleteProject(project.id)
      onDelete()
    } else {
      setConfirmDelete(true)
      setTimeout(() => setConfirmDelete(false), 3000)
    }
  }

  return (
    <div
      className={`sidebar-item ${isActive ? 'active' : ''}`}
      onClick={onSelect}
    >
      <span className="sidebar-item-name">{project.name}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {activeCount > 0 && (
          <span className="sidebar-item-count">{activeCount}</span>
        )}
        {isActive && (
          <button
            onClick={handleDelete}
            style={{
              fontSize: 11,
              color: confirmDelete ? 'var(--coral)' : 'var(--muted)',
              padding: '2px 4px',
              borderRadius: 4,
              background: confirmDelete ? 'rgba(255,107,74,0.15)' : 'transparent',
              transition: 'all 150ms ease',
            }}
            title={confirmDelete ? 'Click again to confirm' : 'Delete project'}
          >
            {confirmDelete ? '✕' : '···'}
          </button>
        )}
      </div>
    </div>
  )
}