import { useState } from 'react'
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom'
import { currentUser } from './data/mockData'

const sidebarConfig = {
  estudiante: {
    label: 'Estudiante',
    sections: [
      {
        title: 'Principal',
        links: [
          { icon: '🏠', label: 'Dashboard', path: '/estudiante' },
          { icon: '📋', label: 'Mis solicitudes', path: '/estudiante' },
          { icon: '📝', label: 'Nueva solicitud', path: '/estudiante/nueva-solicitud' },
          { icon: '⚖️', label: 'Apelaciones', path: '/estudiante/apelaciones' },
        ],
      },
    ],
  },
  secretaria: {
    label: 'Secretaría',
    sections: [
      {
        title: 'Gestión',
        links: [
          { icon: '🏠', label: 'Dashboard', path: '/secretaria' },
          { icon: '📋', label: 'Solicitudes pendientes', path: '/secretaria' },
        ],
      },
    ],
  },
  docente: {
    label: 'Docente',
    sections: [
      {
        title: 'Gestión',
        links: [
          { icon: '🏠', label: 'Dashboard', path: '/docente' },
          { icon: '📅', label: 'Reprogramaciones', path: '/docente' },
        ],
      },
    ],
  },
  coordinacion: {
    label: 'Coordinación',
    sections: [
      {
        title: 'Auditoría',
        links: [
          { icon: '🏠', label: 'Dashboard', path: '/coordinacion' },
          { icon: '📊', label: 'Reportes', path: '/coordinacion' },
        ],
      },
    ],
  },
}

const rolePaths = {
  estudiante: '/estudiante',
  secretaria: '/secretaria',
  docente: '/docente',
  coordinacion: '/coordinacion',
}

const roleLabels = {
  estudiante: 'Estudiante',
  secretaria: 'Secretaría Académica',
  docente: 'Docente',
  coordinacion: 'Coordinación Académica',
}

const pageTitles = {
  '/estudiante': 'Dashboard Estudiante',
  '/estudiante/nueva-solicitud': 'Nueva Solicitud',
  '/estudiante/apelaciones': 'Apelaciones',
  '/estudiante/apelacion/nueva': 'Nueva Apelación',
  '/secretaria': 'Panel de Secretaría',
  '/docente': 'Panel Docente',
  '/coordinacion': 'Panel de Coordinación',
}

export default function Layout({ role }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const config = sidebarConfig[role]
  const user = currentUser[role]

  const handleRoleChange = (e) => {
    const newRole = e.target.value
    navigate(rolePaths[newRole])
    setSidebarOpen(false)
  }

  const isActive = (path) => {
    return location.pathname === path
  }

  const getPageTitle = () => {
    // Check exact match first
    if (pageTitles[location.pathname]) return pageTitles[location.pathname]
    // Check partial matches
    if (location.pathname.includes('/solicitud/')) return 'Detalle de Solicitud'
    if (location.pathname.includes('/revision/')) return 'Revisión de Solicitud'
    if (location.pathname.includes('/reprogramacion/')) return 'Reprogramación'
    return 'Justifia'
  }

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <h1>Justifia</h1>
          <span>Universidad Americana · UAM</span>
        </div>

        <nav className="sidebar-nav">
          {config.sections.map((section, idx) => (
            <div className="sidebar-section" key={idx}>
              <div className="sidebar-section-title">{section.title}</div>
              {section.links.map((link, linkIdx) => (
                <Link
                  key={linkIdx}
                  to={link.path}
                  className={`sidebar-link ${isActive(link.path) ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="icon">{link.icon}</span>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-role-switcher">
          <label>Cambiar rol (demo)</label>
          <select value={role} onChange={handleRoleChange}>
            <option value="estudiante">👨‍🎓 Estudiante</option>
            <option value="secretaria">🏛️ Secretaría</option>
            <option value="docente">👨‍🏫 Docente</option>
            <option value="coordinacion">📊 Coordinación</option>
          </select>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.3)',
            zIndex: 99,
          }}
        />
      )}

      {/* Main content */}
      <div className="main-content">
        <header className="header">
          <div className="header-left">
            <button
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              ☰
            </button>
            <h2>{getPageTitle()}</h2>
          </div>

          <div className="header-right">
            <div className="header-user">
              <div className="header-avatar">{user.iniciales}</div>
              <div className="header-user-info">
                <span className="header-user-name">
                  {user.nombre} {user.apellido}
                </span>
                <span className="header-user-role">{roleLabels[role]}</span>
              </div>
            </div>
            <button
              className="btn-logout"
              onClick={() => navigate('/login')}
            >
              Cerrar sesión
            </button>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
