import React from "react";

function Header({ onMenuToggle }) {
  return (
    <header className="header">
      <h1>Mi PWA React</h1>
      <button 
        className="menu-toggle" 
        onClick={onMenuToggle}
        aria-label="Toggle menu"
      >
        ☰
      </button>
    </header>
  )
}

export default Header