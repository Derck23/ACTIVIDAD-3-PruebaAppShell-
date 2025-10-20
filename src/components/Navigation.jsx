import React from "react";

function Navigation({ currentView, onNavigate, isOpen }) {
  const menuItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'products', label: 'Productos' },
    { id: 'news', label: 'Noticias' },
    { id: 'tasks', label: 'Tareas' }
  ]

  return (
    <nav className={`main-nav ${isOpen ? 'active' : ''}`}>
      <ul>
        {menuItems.map(item => (
          <li key={item.id}>
            <button
              className={`nav-link ${currentView === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation