// ─────────────────────────────────────────────────────────────
// Pivot Storage — localStorage abstraction
// All data access goes through here. Swap for API calls later.
// ─────────────────────────────────────────────────────────────

const PROJECTS_KEY = 'pivot_projects'
const TASKS_KEY = 'pivot_tasks'

const genId = () => Math.random().toString(36).slice(2) + Date.now().toString(36)

// ─── Projects ────────────────────────────────────────────────

export function getProjects() {
  try {
    return JSON.parse(localStorage.getItem(PROJECTS_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveProjects(projects) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects))
}

export function createProject(name, description = '') {
  const now = new Date().toISOString()
  const project = {
    id: genId(),
    name,
    description,
    createdAt: now,
    updatedAt: now,
  }
  const projects = getProjects()
  projects.push(project)
  saveProjects(projects)
  return project
}

export function deleteProject(id) {
  const projects = getProjects().filter(p => p.id !== id)
  saveProjects(projects)
  const tasks = getTasks().filter(t => t.projectId !== id)
  saveTasks(tasks)
}

export function updateProject(id, updates) {
  const projects = getProjects()
  const idx = projects.findIndex(p => p.id === id)
  if (idx === -1) return null
  projects[idx] = { ...projects[idx], ...updates, updatedAt: new Date().toISOString() }
  saveProjects(projects)
  return projects[idx]
}

// ─── Tasks ───────────────────────────────────────────────────

export function getTasks() {
  try {
    return JSON.parse(localStorage.getItem(TASKS_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}

export function getTasksByProject(projectId) {
  return getTasks().filter(t => t.projectId === projectId)
}

export function createTask(projectId, title, status = 'todo', priority = 'medium') {
  const now = new Date().toISOString()
  const task = {
    id: genId(),
    projectId,
    title,
    description: '',
    status,
    priority,
    dueDate: null,
    createdAt: now,
    updatedAt: now,
  }
  const tasks = getTasks()
  tasks.push(task)
  saveTasks(tasks)
  // Update project updatedAt
  updateProject(projectId, {})
  return task
}

export function updateTask(id, updates) {
  const tasks = getTasks()
  const idx = tasks.findIndex(t => t.id === id)
  if (idx === -1) return null
  tasks[idx] = { ...tasks[idx], ...updates, updatedAt: new Date().toISOString() }
  saveTasks(tasks)
  // Update project updatedAt
  if (updates.projectId) updateProject(updates.projectId, {})
  return tasks[idx]
}

export function deleteTask(id) {
  const tasks = getTasks()
  const task = tasks.find(t => t.id === id)
  saveTasks(tasks.filter(t => t.id !== id))
  if (task) updateProject(task.projectId, {})
}