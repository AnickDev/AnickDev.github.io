import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { Alerta } from "../components/Avisos";
import Campo from "../components/Campo";
import { useAuth } from "../context/AuthContext";
import { FRASE } from "../data/portfolio";
import { api } from "../services/api";
import { validarPerfil } from "../services/validacao";

const inicial = {
  nome: "",
  email: "",
  senha: "",
  validarSenha: "",
  ano_letivo: String(new Date().getFullYear()),
  serie_turma: "",
  itinerario: "",
  expectativas_pessoais: "",
};

export default function Cadastro() {
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [v, setV] = useState(inicial);
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    document.title = "Criar conta — Portfólio Escolar";
  }, []);

  if (usuario) return <Navigate to="/" replace />;

  const mudar = (campo) => (e) => setV((atual) => ({ ...atual, [campo]: e.target.value }));

  const enviar = async (e) => {
    e.preventDefault();
    const novos = validarPerfil(v);
    if (v.senha.length < 8 || v.senha.length > 100) novos.senha = "A senha deve ter entre 8 e 100 caracteres.";
    if (v.senha !== v.validarSenha) novos.validarSenha = "As senhas não coincidem.";
    setErros(novos);
    setErroGeral("");
    if (Object.keys(novos).length) return;

    setEnviando(true);
    try {
      await api.usuarios.cadastrar({
        nome: v.nome.trim(),
        email: v.email.trim(),
        senha: v.senha,
        validarSenha: v.validarSenha,
        ano_letivo: Number(v.ano_letivo),
        serie_turma: v.serie_turma.trim(),
        itinerario: v.itinerario.trim(),
        expectativas_pessoais: v.expectativas_pessoais.trim(),
      });
      // O cadastro não devolve token: segue para o login.
      navigate("/login", {
        replace: true,
        state: { email: v.email.trim(), message: "Cadastro feito com sucesso! Entre com seu e-mail e senha." },
      });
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
        <p className="eyebrow muted eyebrow-block">Vitrine Academy · Novo estudante</p>
        <h1 className="display-xl auth-title">Criar conta</h1>
        <h2 className="auth-frase">{FRASE}</h2>

        <div className="auth-card">
          <form className="form" onSubmit={enviar} noValidate>
            <Alerta>{erroGeral}</Alerta>
            <Campo rotulo="Nome completo" id="nome" value={v.nome} onChange={mudar("nome")} erro={erros.nome} maxLength={100} autoComplete="name" />
            <Campo rotulo="E-mail" id="email" type="email" value={v.email} onChange={mudar("email")} erro={erros.email} autoComplete="email" />
            <div className="form-row two">
              <Campo rotulo="Senha" id="senha" type="password" value={v.senha} onChange={mudar("senha")} erro={erros.senha} dica="Mínimo de 8 caracteres." autoComplete="new-password" />
              <Campo rotulo="Confirmar senha" id="validarSenha" type="password" value={v.validarSenha} onChange={mudar("validarSenha")} erro={erros.validarSenha} autoComplete="new-password" />
            </div>
            <div className="form-row two">
              <Campo rotulo="Ano letivo" id="ano_letivo" type="number" value={v.ano_letivo} onChange={mudar("ano_letivo")} erro={erros.ano_letivo} />
              <Campo rotulo="Série / turma" id="serie_turma" value={v.serie_turma} onChange={mudar("serie_turma")} erro={erros.serie_turma} placeholder="Ex.: 2º ano B" />
            </div>
            <Campo rotulo="Itinerário" id="itinerario" value={v.itinerario} onChange={mudar("itinerario")} erro={erros.itinerario} placeholder="Ex.: Desenvolvimento de Sistemas" />
            <Campo
              rotulo="Expectativas pessoais"
              id="expectativas_pessoais"
              as="textarea"
              value={v.expectativas_pessoais}
              onChange={mudar("expectativas_pessoais")}
              erro={erros.expectativas_pessoais}
              maxLength={255}
              dica={`${v.expectativas_pessoais.length}/255 caracteres`}
            />
            <div className="form-actions">
              <button type="submit" className="btn" disabled={enviando}>
                {enviando ? "Cadastrando..." : "Cadastrar"}
              </button>
            </div>
          </form>
        </div>

        <p className="auth-switch">
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </div>
    </main>
  );
}
