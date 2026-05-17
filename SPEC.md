# Pivot — Project Management Tool

> Your projects, organized. No bloat. No learning curve. Just get things done.

---

## 1. Concept & Vision

Pivot is a focused project management tool for people who are *idea-rich, time-poor*. It sits between a notepad and a full enterprise PM suite — structured enough to actually organize work, simple enough to actually open it.

**Core loop:** Projects contain Tasks. Tasks move left → right: To Do → In Progress → Done. That's it.

Built dark, fast, and distraction-free. No kanban theatre. No Gantt charts. No 14-day free trial.

---

## 2. Design Language

**Aesthetic:** Dark productivity — dark background, high-contrast text, electric lime accent. Think Raycast meets Linear.

### Color Palette
| Role | Value | Notes |
|------|-------|-------|
| Background | `#0D0D0D` | Page bg |
| Surface | `#141414` | Cards, sidebars |
| Surface Elevated | `#1C1C1C` | Modals, dropdowns |
| Border | `#2A2A2A` | Dividers, outlines |
| Text Primary | `#F5F5F5` | Headlines |
| Text Secondary | `#888888` | Labels, meta |
| Accent | `#CCFF00` | Electric lime — primary action |
| Accent Dim | `#9BB200` | Hover state |
| Coral | `#FF6B4A` | High priority |
| Blue | `#5AC8FA` | Medium priority |
| Muted | `#555555` | Low priority / Done state |

### Typography
- **Font:** `Inter` (Google Fonts) — clean, modern, readable at small sizes
- **Scale:** 32px display / 20px h1 / 16px body / 13px caption / 11px micro
- **Weight:** 700 display / 600 headings / 400 body

### Spatial System
- Base unit: 8px
- Card padding: 16px
- Column gap: 16px
- Max content width: 1400px
- Sidebar width: 240px (collapsible)

### Motion
- Transitions: 200ms ease-out
- Card hover: subtle lift (`translateY(-2px)` + shadow)
- Column hover: border glow on accent color
- New task: fade-in + slide from top

---

## 3. Layout & Structure

```
┌──────────────────────────────────────────────────────┐
│  HEADER: "Pivot" logo + [+ New Project] button        │
├──────────┬───────────────────────────────────────────┤
│ SIDEBAR  │  MAIN AREA                               │
│          │  ┌─────────┐ ┌─────────┐ ┌─────────┐      │
│ Projects │  │ TO DO   │ │IN PROG  │ │  DONE   │      │
│ list     │  │         │ │         │ │         │      │
│          │  │ [Card]  │ │ [Card]  │ │ [Card]  │      │
│          │  │ [Card]  │ │         │ │ [Card]  │      │
│          │  │         │ │         │ │         │      │
│          │  │ [+ Add]  │ │ [+ Add]  │ │         │      │
│          │  └─────────┘ └─────────┘ └─────────┘      │
└──────────┴───────────────────────────────────────────┘
```

- **Sidebar:** Project list, active project highlighted, click to switch
- **Main area:** 3-column kanban for active project
- **Responsive:** On mobile, sidebar becomes hamburger menu; columns stack vertically

---

## 4. Features & Interactions

### Projects
- Create project: name + optional description
- Projects listed in sidebar, sorted by last activity
- Click to activate — main area shows that project's board
- Delete project (with confirmation)

### Tasks
- **Create:** Click "+ Add task" at bottom of any column → inline input appears → type + Enter (or click away to cancel)
- **Edit:** Click task card → modal opens with: title, description (textarea), priority (Low/Medium/High), due date (optional date input)
- **Move:** Drag card between columns OR click the status dropdown in edit modal
- **Delete:** In edit modal, "Delete task" button (red, with confirmation)
- **Persistence:** All data saved to `localStorage` — survives page refresh

### Task Card (compact view)
- Title (truncated at 2 lines)
- Priority dot: 🟠 High (coral) / 🔵 Medium (blue) / ⚪ Low (muted)
- Due date if set (shown below title, red if overdue)
- Hover: lift effect

### Priority System
- **High** — coral dot, shown first in To Do
- **Medium** — blue dot, shown second
- **Low** — muted dot, shown last
- Default for new tasks: Medium

### Empty States
- No projects: centered message "No projects yet. Create one to get started." + CTA button
- Project with no tasks: each column shows "No tasks yet" in muted text

### Keyboard Shortcuts
- `N` — new task in active column (when not in input)
- `Esc` — close modal

---

## 5. Component Inventory

### Header
- Left: "Pivot" wordmark in accent color, bold
- Right: "+ New Project" button (accent bg, dark text)

### Sidebar
- Project list items: name + task count badge
- Active item: accent left border + slightly elevated bg
- Hover: subtle bg shift
- "+ New Project" at bottom of list

### Kanban Column
- Header: column name + task count (muted)
- Scrollable card area
- "+ Add task" button at bottom (ghost style, full width)
- Drag-over state: accent border glow

### Task Card
- Surface bg, 12px radius, 1px border
- Padding: 12px 14px
- Title: 14px, 600 weight, 2-line clamp
- Priority dot + label: 12px, muted
- Due date: 12px, secondary color (red if past due)
- Hover: `translateY(-2px)`, subtle shadow

### Task Modal
- Overlay: semi-transparent dark backdrop
- Card: elevated surface, max-width 520px, centered
- Fields: title input, description textarea, priority selector (3 chips), due date input
- Footer: "Delete" (left, red ghost) + "Save" (right, accent filled)
- Close on overlay click or Esc

### Priority Chips
- 3 horizontal chips: Low / Medium / High
- Selected: filled with respective priority color
- Unselected: outlined, muted text

---

## 6. Technical Approach

### Stack
- **React 18 + Vite** (same as contractor-estimator)
- **react-router-dom** for routing (single page but future-proof)
- **Plain CSS** — no framework, matching contractor-estimator style
- **localStorage** for persistence — no backend, no accounts

### Data Model
```js
// Stored in localStorage as JSON

Project {
  id: string,           // uuid
  name: string,
  description: string,
  createdAt: string,    // ISO timestamp
  updatedAt: string,
}

Task {
  id: string,           // uuid
  projectId: string,
  title: string,
  description: string,
  status: 'todo' | 'inprogress' | 'done',
  priority: 'low' | 'medium' | 'high',
  dueDate: string | null,  // ISO date string
  createdAt: string,
  updatedAt: string,
}
```

### localStorage Keys
- `pivot_projects` — array of Project
- `pivot_tasks` — array of Task

### No-backend / Future-backend
- API structure is designed so a backend could be swapped in later
- All data access goes through `src/lib/storage.js` — single file to change
- Endpoints would map 1:1 to current storage calls

### Routing
- `/` — redirects to last active project or empty state
- `/project/:id` — project board view
- All other routes — redirect to `/`

---

_Last updated: 2026-05-17_