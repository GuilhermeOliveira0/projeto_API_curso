import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Alunos() {
  const API_URL = "http://localhost:5000/api/alunos";

  const [alunos, setAlunos] = useState([]);
  const [form, setForm] = useState({ id: 0, nome: "", email: "", idade: "" });
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadAlunos();
  }, []);

  const loadAlunos = () => {
    setLoading(true);
    setError(null);
    axios.get(API_URL)
      .then(res => setAlunos(res.data))
      .catch(() => setError("Erro ao carregar os alunos."))
      .finally(() => setLoading(false));
  };

  const validateForm = () => {
    const idade = Number(form.idade);
    if (!form.nome || !form.email || isNaN(idade) || idade <= 0) {
      alert("Preencha todos os campos corretamente.");
      return false;
    }
    return true;
  };

  const saveAluno = () => {
    if (!validateForm()) return;

    const alunoData = {
      nome: form.nome,
      email: form.email,
      idade: Number(form.idade)
    };

    if (editMode) {
      axios.put(`${API_URL}/${form.id}`, { ...alunoData, id: form.id })
        .then(() => {
          alert("Aluno atualizado com sucesso!");
          loadAlunos();
          resetForm();
        })
        .catch(() => alert("Erro ao atualizar aluno."));
    } else {
      axios.post(API_URL, alunoData)
        .then(() => {
          alert("Aluno adicionado com sucesso!");
          loadAlunos();
          resetForm();
        })
        .catch(() => alert("Erro ao adicionar aluno."));
    }
  };

  const editAluno = (aluno) => {
    setForm({
      id: aluno.id,
      nome: aluno.nome,
      email: aluno.email,
      idade: aluno.idade.toString(),
    });
    setEditMode(true);
  };

  const deleteAluno = (id) => {
    if (!window.confirm("Deseja realmente excluir este aluno?")) return;

    axios.delete(`${API_URL}/${id}`)
      .then(() => {
        alert("Aluno excluído com sucesso.");
        loadAlunos();
      })
      .catch(() => alert("Erro ao excluir aluno."));
  };

  const resetForm = () => {
    setForm({ id: 0, nome: "", email: "", idade: "" });
    setEditMode(false);
  };

  return (
    <div className="App">
      <div className="container">
        <h1 className="main-title fade-in-up">📚 Painel de Controle Acadêmico</h1>

        {loading && (
          <div className="alert alert-info fade-in-up">
            <span className="loading-spinner"></span>
            Carregando alunos...
          </div>
        )}
        {error && <div className="alert alert-danger fade-in-up">{error}</div>}

        {/* Lista de Alunos */}
        <div className="modern-card table-container fade-in-up">
          <div className="card-header-modern">
            <h2 className="card-title-modern">
              <span className="title-icon">👥</span>
              Alunos Cadastrados
              <span className="student-count">{alunos.length}</span>
            </h2>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>👤 Nome</th>
                <th>📧 Email</th>
                <th>🎂 Idade</th>
                <th style={{textAlign: 'center'}}>⚙️ Ações</th>
              </tr>
            </thead>
            <tbody>
              {alunos.length === 0 && !loading ? (
                <tr>
                  <td colSpan="4" style={{textAlign: 'center', padding: '3rem', color: '#6c757d'}}>
                    <div className="empty-state">
                      <div className="empty-icon">📚</div>
                      <div className="empty-title">Nenhum aluno cadastrado</div>
                      <div className="empty-subtitle">Comece adicionando seu primeiro aluno abaixo!</div>
                    </div>
                  </td>
                </tr>
              ) : (
                alunos.map((a, index) => (
                  <tr key={a.id} className="interactive table-row-modern" style={{animationDelay: `${index * 0.1}s`}}>
                    <td>
                      <div className="student-info">
                        <div className="student-avatar">{a.nome.charAt(0).toUpperCase()}</div>
                        <strong>{a.nome}</strong>
                      </div>
                    </td>
                    <td className="email-cell">{a.email}</td>
                    <td>
                      <span className="age-badge">{a.idade} anos</span>
                    </td>
                    <td style={{textAlign: 'center'}}>
                      <button 
                        className="btn btn-warning btn-sm me-2" 
                        onClick={() => editAluno(a)}
                        title="Editar aluno"
                      >
                        ✏️ Editar
                      </button>
                      <button 
                        className="btn btn-danger btn-sm" 
                        onClick={() => deleteAluno(a.id)}
                        title="Excluir aluno"
                      >
                        🗑️ Excluir
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Formulário */}
        <div className="modern-card form-container fade-in-up">
          <div className="card-header-modern">
            <h3 className="card-title-modern">
              <span className="title-icon">{editMode ? "✏️" : "➕"}</span>
              {editMode ? "Editar Aluno" : "Adicionar Novo Aluno"}
            </h3>
          </div>
          <div className="card-body-modern">
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'end'}}>
            <div>
              <input
                type="text"
                className="form-control"
                placeholder="Digite o nome completo"
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
              />
            </div>
            <div>
              <input
                type="email"
                className="form-control"
                placeholder="Digite o email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <input
                type="number"
                className="form-control"
                placeholder="Idade"
                min="1"
                max="120"
                value={form.idade}
                onChange={(e) => setForm({ ...form, idade: e.target.value })}
              />
            </div>
            <div>
              <button 
                className="btn btn-success" 
                onClick={saveAluno}
                style={{width: '100%'}}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="loading-spinner"></span>
                    Salvando...
                  </>
                ) : (
                  editMode ? "💾 Atualizar" : "➕ Adicionar"
                )}
              </button>
            </div>
          </div>

          {editMode && (
            <div style={{marginTop: '1.5rem', textAlign: 'center'}}>
              <button className="btn btn-secondary" onClick={resetForm}>
                ❌ Cancelar Edição
              </button>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
