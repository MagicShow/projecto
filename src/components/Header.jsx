import { Link } from 'react-router-dom'

export default function Header({ onNewProject }) {
  return (
    <header className="header">
      <Link to="/" className="header-logo" style={{ textDecoration: 'none' }}>
        Pivot
      </Link>
      <button className="btn-accent" onClick={onNewProject}>
        + New Project
      </button>
    </header>
  )
}