import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import EfeitoBlur from "../components/EfeitoBlur";
import { Modal } from "../components/Modal";
import SecaoSobre from "../components/SecaoSobre";
import portrait from "../assets/portrait.jpg";
import { useAuth } from "../context/AuthContext";
import { schoolList } from "../data/portfolio";
import { fileUrl } from "../services/api";

// Página inicial do aluno logado, com os dados do perfil.
export default function Inicio() {
  const { usuario, sair } = useAuth();
  const [explorando, setExplorando] = useState(false);

  useEffect(() => {
    document.title = `${usuario.nome} — Portfólio Escolar`;
  }, [usuario.nome]);

  const partes = usuario.nome.trim().split(/\s+/);
  const primeiroNome = partes[0];
  const sobrenome = partes.length > 1 ? partes[partes.length - 1] : "";
  const foto = usuario.foto_perfil ? fileUrl(usuario.foto_perfil) : portrait;

  return (
    <main className="page">
      <section className="container hero">
        <nav className="topbar" aria-label="Conta">
          <Link to="/painel" className="pill">
            Meus registros
          </Link>
          <Link to="/perfil" className="pill">
            Meu perfil
          </Link>
          <button type="button" className="pill" onClick={sair}>
            Sair
          </button>
        </nav>

        <EfeitoBlur>
          <div className="hero-grid">
            <div>
              <h1 className="display-xl hero-title">
                {primeiroNome}
                <br />
                {sobrenome}
              </h1>
              <h2 className="hero-subtitle">
                {usuario.serie_turma} · {usuario.itinerario}
              </h2>
              <p className="hero-text">{usuario.expectativas_pessoais}</p>
              <div className="hero-actions">
                <Link to="/painel" className="btn">
                  Meus registros
                </Link>
                <button className="btn btn-outline" onClick={() => setExplorando(true)}>
                  Ver portfólio
                </button>
              </div>
            </div>

            <div>
              <img
                src={foto}
                alt={`Foto de ${usuario.nome}`}
                width={912}
                height={1104}
                className="hero-portrait"
              />
              <span className="eyebrow eyebrow-block">
                Estudante · SESI • SENAI · {usuario.ano_letivo}
              </span>
            </div>
          </div>
        </EfeitoBlur>
      </section>

      <SecaoSobre />

      <section className="cta-section">
        <div className="container cta-row">
          <button onClick={() => setExplorando(true)} className="btn-glow cta-button">
            Explorar
          </button>
          <div className="cta-marquee">
            <div className="marquee-track-reverse">
              {[0, 1].map((k) => (
                <span key={k} className="marquee-group">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span key={i} className="display-xl cta-word">
                      Explorar <span>•</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Modal aberto={explorando} aoFechar={() => setExplorando(false)} sobretitulo="Selecione" titulo="Escolha o portfólio">
        <div className="school-grid">
          {schoolList.map((school) => (
            <Link key={school.slug} to={`/portfolio/${school.slug}`} className="school-card">
              <img src={school.image} alt="" loading="lazy" width={1200} height={912} className="cover-img" />
              <div className="cover-shade" />
              <div className="cover-text">
                <span className="eyebrow opacity-80">{school.tagline}</span>
                <span className="display-xl cover-name">{school.name}</span>
                <span className="cover-intro">{school.intro}</span>
              </div>
            </Link>
          ))}
        </div>
      </Modal>
    </main>
  );
}
