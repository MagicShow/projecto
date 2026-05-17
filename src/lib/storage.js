// ─────────────────────────────────────────────────────────────
// Pivot Storage — localStorage abstraction
// ─────────────────────────────────────────────────────────────

const PROJECTS_KEY = 'pivot_projects'
const TASKS_KEY = 'pivot_tasks'
const SEEDED_KEY = 'pivot_seeded'

const genId = () => Math.random().toString(36).slice(2) + Date.now().toString(36)

// ─── Seed data ────────────────────────────────────────────────

function seedInitialData() {
  if (localStorage.getItem(SEEDED_KEY)) return
  localStorage.setItem(SEEDED_KEY, '1')

  const now = new Date().toISOString()

  const projects = [
    { id: 'proj_famstory',   name: 'Family Story',     description: "Kickstarter children's book + digital platform for family stories", createdAt: now, updatedAt: now },
    { id: 'proj_hoodshades', name: 'Hood Shades',       description: 'Active sports eyewear brand', createdAt: now, updatedAt: now },
    { id: 'proj_nimblepath', name: 'Nimble Path',       description: 'Career discovery mobile app', createdAt: now, updatedAt: now },
    { id: 'proj_contractorhub', name: 'ContractorHub', description: 'AI estimator for contractors — mobile-first GPT-4o quote generation', createdAt: now, updatedAt: now },
    { id: 'proj_pivot',      name: 'Pivot PM',          description: 'This project management tool', createdAt: now, updatedAt: now },
  ]

  const tasks = [
    // Family Story
    { id: 't_f1', projectId: 'proj_famstory', title: 'Finish book illustrations',      status: 'inprogress', priority: 'high',   dueDate: null, description: 'GreatScotty is finishing the illustrations', createdAt: now, updatedAt: now },
    { id: 't_f2', projectId: 'proj_famstory', title: 'Launch Kickstarter campaign',   status: 'todo',      priority: 'high',   dueDate: null, description: '', createdAt: now, updatedAt: now },
    { id: 't_f3', projectId: 'proj_famstory', title: 'Set up analytics on landing page', status: 'todo', priority: 'medium', dueDate: null, description: '', createdAt: now, updatedAt: now },

    // Hood Shades
    { id: 't_h1', projectId: 'proj_hoodshades', title: 'Point DNS from GoDaddy to store', status: 'todo', priority: 'high',   dueDate: null, description: 'Registry lock is ON — domain is secure', createdAt: now, updatedAt: now },
    { id: 't_h2', projectId: 'proj_hoodshades', title: 'Choose and set up Shopify platform', status: 'todo', priority: 'high', dueDate: null, description: '', createdAt: now, updatedAt: now },
    { id: 't_h3', projectId: 'proj_hoodshades', title: 'Finalize supplier research',    status: 'todo',      priority: 'medium', dueDate: null, description: '', createdAt: now, updatedAt: now },

    // Nimble Path
    { id: 't_n1', projectId: 'proj_nimblepath', title: 'Submit to iOS App Store',      status: 'todo',      priority: 'high',   dueDate: null, description: '', createdAt: now, updatedAt: now },
    { id: 't_n2', projectId: 'proj_nimblepath', title: 'Submit to Android Play Store', status: 'todo',      priority: 'high',   dueDate: null, description: '', createdAt: now, updatedAt: now },
    { id: 't_n3', projectId: 'proj_nimblepath', title: 'Marketing push — social & paid ads', status: 'todo', priority: 'medium', dueDate: null, description: '', createdAt: now, updatedAt: now },

    // ContractorHub
    { id: 't_c1', projectId: 'proj_contractorhub', title: 'Phase 1: Wire frontend to backend API', status: 'todo', priority: 'high', dueDate: '2026-05-18', description: 'Swap mock setTimeout stubs for real GPT-4o + DALL-E 3 calls', createdAt: now, updatedAt: now },
    { id: 't_c2', projectId: 'proj_contractorhub', title: 'Add OPENAI_API_KEY env var', status: 'todo', priority: 'high', dueDate: '2026-05-18', description: '', createdAt: now, updatedAt: now },
    { id: 't_c3', projectId: 'proj_contractorhub', title: 'Wire quote generation to GPT-4o', status: 'todo', priority: 'high', dueDate: null, description: '', createdAt: now, updatedAt: now },
    { id: 't_c4', projectId: 'proj_contractorhub', title: 'Connect Resend for bid emails', status: 'todo', priority: 'medium', dueDate: null, description: '', createdAt: now, updatedAt: now },

    // Pivot PM
    { id: 't_p1', projectId: 'proj_pivot', title: 'Deploy to Vercel', status: 'inprogress', priority: 'high', dueDate: null, description: 'Get Pivot live', createdAt: now, updatedAt: now },
  ]

  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects))
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}

// ─── Init ─────────────────────────────────────────────────────

seedInitialData()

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
  const project = { id: genId(), name, description, createdAt: now, updatedAt: now }
  const projects = getProjects()
  projects.push(project)
  saveProjects(projects)
  return project
}

export function deleteProject(id) {
  saveProjects(getProjects().filter(p => p.id !== id))
  saveTasks(getTasks().filter(t => t.projectId !== id))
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
  const task = { id: genId(), projectId, title, description: '', status, priority, dueDate: null, createdAt: now, updatedAt: now }
  const tasks = getTasks()
  tasks.push(task)
  saveTasks(tasks)
  updateProject(projectId, {})
  return task
}

export function updateTask(id, updates) {
  const tasks = getTasks()
  const idx = tasks.findIndex(t => t.id === id)
  if (idx === -1) return null
  tasks[idx] = { ...tasks[idx], ...updates, updatedAt: new Date().toISOString() }
  saveTasks(tasks)
  if (updates.projectId) updateProject(updates.projectId, {})
  return tasks[idx]
}

export function deleteTask(id) {
  const tasks = getTasks()
  const task = tasks.find(t => t.id === id)
  saveTasks(tasks.filter(t => t.id !== id))
  if (task) updateProject(task.projectId, {})
}