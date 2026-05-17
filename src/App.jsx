import { BrowserRouter, Routes, Route, useNavigate, useParams, Navigate } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import Board from './components/Board'
import Header from './components/Header'
import ProjectModal from './components/ProjectModal'
import TaskModal from './components/TaskModal'
import { getProjects } from './lib/storage'

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}

function AppInner() {
  const [projects, setProjects] = useState([])
  const [activeProjectId, setActiveProjectId] = useState(null)
  const [projectModalOpen, setProjectModalOpen] = useState(false)
  const [taskModalData, setTaskModalData] = useState(null)
  const navigate = useNavigate()
  const params = useParams()

  // Sync active project from URL
  useEffect(() => {
    if (params.projectId) {
      setActiveProjectId(params.projectId)
    }
  }, [params.projectId])

  const loadProjects = useCallback(() => {
    const p = getProjects()
    setProjects(p)
    if (!activeProjectId && p.length > 0) {
      setActiveProjectId(p[0].id)
      navigate(`/project/${p[0].id}`, { replace: true })
    }
  }, [activeProjectId, navigate])

  useEffect(() => {
    loadProjects()
  }, [loadProjects])

  const handleProjectsChange = () => {
    loadProjects()
  }

  const activeProject = projects.find(p => p.id === activeProjectId) || null

  return (
    <div className="app-shell">
      <Header onNewProject={() => setProjectModalOpen(true)} />
      <div className="app-body">
        <Sidebar
          projects={projects}
          activeProjectId={activeProjectId}
          onSelectProject={(id) => {
            setActiveProjectId(id)
            navigate(`/project/${id}`)
          }}
          onNewProject={() => setProjectModalOpen(true)}
          onProjectsChange={handleProjectsChange}
        />
        <Routes>
          <Route path="/project/:projectId" element={
            activeProject ? (
              <Board
                project={activeProject}
                onEditTask={(task) => setTaskModalData({ task })}
                onProjectsChange={handleProjectsChange}
              />
            ) : (
              <EmptyState onCreateProject={() => setProjectModalOpen(true)} />
            )
          } />
          <Route path="*" element={
            activeProject ? (
              <Navigate to={`/project/${activeProject.id}`} replace />
            ) : (
              <EmptyState onCreateProject={() => setProjectModalOpen(true)} />
            )
          } />
        </Routes>
      </div>

      {projectModalOpen && (
        <ProjectModal
          onClose={() => setProjectModalOpen(false)}
          onSave={() => {
            setProjectModalOpen(false)
            loadProjects()
          }}
          onProjectsChange={handleProjectsChange}
        />
      )}

      {taskModalData && (
        <TaskModal
          task={taskModalData.task}
          onClose={() => setTaskModalData(null)}
          onSave={() => {
            setTaskModalData(null)
            loadProjects()
          }}
          onProjectsChange={handleProjectsChange}
        />
      )}
    </div>
  )
}

function EmptyState({ onCreateProject }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="12" width="32" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
          <path d="M16 8V12M32 8V12M8 20H40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <rect x="14" y="26" width="8" height="8" rx="1" fill="currentColor" opacity="0.3" />
          <rect x="26" y="26" width="8" height="8" rx="1" fill="currentColor" opacity="0.3" />
        </svg>
      </div>
      <h2>No projects yet</h2>
      <p>Create your first project to start organizing your work.</p>
      <button className="btn-accent" onClick={onCreateProject}>
        + New Project
      </button>
    </div>
  )
}