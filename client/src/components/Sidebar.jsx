
import { useState } from 'react'

const navigationItems = [
  { id: 'overview', label: 'Overview', icon: '\u2302' },
  { id: 'inventory', label: 'Inventory', icon: '\u25C7' },
  { id: 'costing', label: 'Recipe costing', icon: '\u2637' },
]

export default function Sidebar({ activePage, onNavigate }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="sidebar-brand">
        <div className="brand-mark">
          <img
            src={`${import.meta.env.BASE_URL}bakedby912-logo.jpg`}
            alt="BakedBy912 logo"
            className="brand-logo"
          />
        </div>

        {!collapsed && (
          <div className="brand-text">
            <div className="brand-name">crumbcount</div>
            <div className="brand-subtitle">BAKEDBY912</div>
          </div>
        )}
      </div>

      <button
        type="button"
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-expanded={!collapsed}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? '\u276F' : '\u276E'}
      </button>

      <div className="sidebar-divider" />

      {!collapsed && <p className="sidebar-label">WORKSPACE</p>}

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            type="button"
            title={collapsed ? item.label : undefined}
            className={`nav-item ${
              activePage === item.id ? 'nav-item-active' : ''
            }`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon" aria-hidden="true">
              {item.icon}
            </span>

            {!collapsed && <span>{item.label}</span>}

            {!collapsed && activePage === item.id && (
              <span className="nav-indicator" aria-hidden="true">
                {'\u2022'}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-spacer" />

      {!collapsed && (
        <div className="batch-note">
          <p className="batch-note-label">
            {'\u2726'} SMALL BATCH NOTE
          </p>

          <p>
            Keep the numbers tidy, then get back to the good part.
          </p>
        </div>
      )}
    </aside>
  )
}
