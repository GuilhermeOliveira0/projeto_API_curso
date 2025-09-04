import React from "react";
import Alunos from "./Alunos";

function App() {
  return (
    <div>
      <nav className="modern-navbar">
        <div className="container">
          <div className="navbar-content">
            <div className="navbar-brand">
              <span className="brand-icon">🎓</span>
              <span className="brand-text">EduManager</span>
              <span className="brand-subtitle">Sistema de Gestão Acadêmica</span>
            </div>
            <div className="navbar-actions">
              <div className="status-indicator">
                <span className="status-dot"></span>
                <span className="status-text">Online</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <Alunos />
    </div>
  );
}

export default App;
