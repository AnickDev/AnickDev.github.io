import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NaoEncontrada() {
  useEffect(() => {
    document.title = "Página não encontrada — Portfólio Escolar";
  }, []);

  return (
    <div className="notfound">
      <div>
        <h1>404</h1>
        <h2>Página não encontrada</h2>
        <p>A página que você procura não existe ou foi movida.</p>
        <Link to="/" className="btn">
          Ir para o início
        </Link>
      </div>
    </div>
  );
}
