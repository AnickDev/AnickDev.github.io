import { useEffect } from "react";
import { Link } from "react-router-dom";

import EfeitoBlur from "../components/EfeitoBlur";
import SecaoSobre from "../components/SecaoSobre";
import { FRASE, schools } from "../data/portfolio";

// Página inicial para quem ainda não entrou.
export default function Entrada() {
  useEffect(() => {
    document.title = "Vitrine Academy — Portfólio Escolar SESI & SENAI";
  }, []);

  return (
    <main className="page">
      <section className="container hero">
        <nav className="topbar" aria-label="Conta">
          <Link to="/login" className="pill">
            Entrar
          </Link>
          <Link to="/cadastro" className="pill pill-solid">
            Criar conta
          </Link>
        </nav>

        <EfeitoBlur>
          <div className="hero-grid">
            <div>
              <p className="eyebrow muted">Portfólio escolar · SESI & SENAI</p>
              <h1 className="display-xl hero-title marca">
                Vitrine
                <br />
                Academy
              </h1>
              <h2 className="hero-subtitle">{FRASE}</h2>
              <p className="hero-text">
                Reúna em um só lugar tudo o que você produz na escola / universidade: diários bimestrais, projetos com fotos e
                documentos e a reflexão do ano — teoria, prática e o que aprendeu em cada etapa.
              </p>
              <div className="hero-actions">
                <Link to="/login" className="btn">
                  Entrar
                </Link>
                <Link to="/cadastro" className="btn btn-outline">
                  Criar conta
                </Link>
              </div>
            </div>

            <div>
              <img
                src={schools.sesi.image}
                alt="Fachada da escola"
                width={912}
                height={1104}
                className="hero-portrait"
              />
              <span className="eyebrow eyebrow-block">Estudante · SESI • SENAI</span>
            </div>
          </div>
        </EfeitoBlur>
      </section>

      <SecaoSobre />

      <section className="cta-section">
        <div className="container cta-row">
          <Link to="/login" className="btn-glow cta-button">
            Entrar
          </Link>
          <div className="cta-marquee">
            <div className="marquee-track-reverse">
              {[0, 1].map((k) => (
                <span key={k} className="marquee-group">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span key={i} className="display-xl cta-word">
                      Meu portfólio <span>•</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
