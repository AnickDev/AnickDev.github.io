import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { Carregando } from "./Avisos";

// Páginas internas: sem sessão válida, volta para o login.
export default function RotaPrivada() {
  const { usuario, carregando, sessaoExpirada } = useAuth();
  const location = useLocation();

  if (carregando) {
    return (
      <div className="page">
        <Carregando>Carregando sua sessão...</Carregando>
      </div>
    );
  }

  if (!usuario) {
    const message = sessaoExpirada ? "Sua sessão expirou. Entre novamente para continuar." : "";
    return <Navigate to="/login" replace state={{ from: location.pathname, message }} />;
  }

  return <Outlet />;
}
