import React from "react";
import Alunos from "./Alunos";

function App() {
  return (
    <div>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand mb-0 h1">Cadastro de Alunos</span>
        </div>
      </nav>
      <Alunos />
    </div>
  );
}

export default App;
