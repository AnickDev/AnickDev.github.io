import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";

import { Alerta } from "../components/Avisos";
import Campo from "../components/Campo";
import { useAuth } from "../context/AuthContext";
import { FRASE } from "../data/portfolio";
import { emailValido } from "../services/validacao";

export default function Login() {
  const { usuario, entrar } = useAuth();
  const navigate = useNavigate();
  const estado = useLocation().state || {};

  const [email, setEmail] = useState(estado.email || "");
  const [senha, setSenha] = useState("");
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    document.title = "Entrar — Portfólio Escolar";
  }, []);

  if (usuario) return <Navigate to={estado.from || "/"} replace />;

  const enviar = async (e) => {
    e.preventDefault();
    const novos = {};
    if (!emailValido(email.trim())) novos.email = "Informe um e-mail válido.";
    if (!senha) novos.senha = "Informe a senha.";
    setErros(novos);
    setErroGeral("");
    if (Object.keys(novos).length) return;

    setEnviando(true);
    try {
      await entrar(email.trim(), senha);
      navigate(estado.from || "/", { replace: true });
    } catch (erro) {
      setErroGeral(erro.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="page auth-page">
      <div className="auth-wrap">
        <Link to="/" className="link-action muted">
          ← Início
        </Link>
        <p className="eyebrow muted eyebrow-block">Vitrine Academy · Área do estudante</p>
        <h1 className="display-xl auth-title">Entrar</h1>
        <h2 className="auth-frase">{FRASE}</h2>

        <div className="auth-card">
          <form className="form" onSubmit={enviar} noValidate>
            <Alerta tipo="sucesso">{estado.message && !erroGeral ? estado.message : ""}</Alerta>
            <Alerta>{erroGeral}</Alerta>
            <Campo rotulo="E-mail" id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} erro={erros.email} />
            <Campo rotulo="Senha" id="senha" type="password" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} erro={erros.senha} />
            <div className="form-actions">
              <button type="submit" className="btn" disabled={enviando}>
                {enviando ? "Entrando..." : "Entrar"}
              </button>
            </div>
          </form>
        </div>

        <p className="auth-switch">
          Ainda não tem conta? <Link to="/cadastro">Criar conta</Link>
        </p>
      </div>
    </main>
  );
}
