import { Route, Routes } from "react-router-dom";

import { Carregando } from "./components/Avisos";
import RotaPrivada from "./components/RotaPrivada";
import { useAuth } from "./context/AuthContext";
import Cadastro from "./pages/Cadastro";
import Entrada from "./pages/Entrada";
import Inicio from "./pages/Inicio";
import Login from "./pages/Login";
import NaoEncontrada from "./pages/NaoEncontrada";
import Painel from "./pages/Painel";
import Perfil from "./pages/Perfil";
import Portfolio from "./pages/Portfolio";

function Raiz() {
  const { usuario, carregando } = useAuth();
  if (carregando) {
    return (
      <div className="page">
        <Carregando />
      </div>
    );
  }
  return usuario ? <Inicio /> : <Entrada />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Raiz />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route element={<RotaPrivada />}>
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/painel" element={<Painel />} />
        <Route path="/portfolio/:school" element={<Portfolio />} />
      </Route>
      <Route path="*" element={<NaoEncontrada />} />
    </Routes>
  );
}
