export function Carregando({ children = "Carregando..." }) {
  return (
    <div className="state-box" role="status">
      <span className="spinner" aria-hidden="true" />
      {children}
    </div>
  );
}

export function Erro({ mensagem, aoTentar }) {
  return (
    <div className="state-box column" role="alert">
      <p>{mensagem}</p>
      {aoTentar && (
        <button type="button" className="btn btn-outline btn-small" onClick={aoTentar}>
          Tentar novamente
        </button>
      )}
    </div>
  );
}

// tipo: "erro" ou "sucesso"
export function Alerta({ tipo = "erro", children }) {
  if (!children) return null;
  return (
    <div className={`alert ${tipo === "sucesso" ? "alert-success" : "alert-error"}`} role={tipo === "erro" ? "alert" : "status"}>
      {children}
    </div>
  );
}
