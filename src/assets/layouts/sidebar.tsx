import { useState } from "react";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <nav className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Toggle Button */}
      <button 
        className="sidebar-toggle"
        onClick={toggleSidebar}
        title={isCollapsed ? 'Expandir sidebar' : 'Contraer sidebar'}
      >
        <svg 
          className="toggle-icon" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor"
        >
          {isCollapsed ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          )}
        </svg>
      </button>

      {/* Logo */}
      <a href="#" className="logo-container">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3qyTW8s6UfaD4vVMLkLR7kgq7r3v_FOkjPg&s"
          alt="logo"
          className="logo-img"
        />
        {!isCollapsed && <span className="logo-text">Factus</span>}
      </a>

      {/* Navigation */}
      <div className="nav-section">
        {!isCollapsed && <h6 className="nav-title">Acciones</h6>}
        <ul className="nav-list">
          <li>
            <a href="/form" className="nav-link" title="Registrar nueva factura">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
              </svg>
              {!isCollapsed && <span>Registrar</span>}
            </a>
          </li>
          <li>
            <a href="/list" className="nav-link" title="Ver lista de facturas">
              <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
              </svg>
              {!isCollapsed && <span>Facturas</span>}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
