import { ChevronDown, ClipboardList, Home, LogOut, Menu, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useParams } from "react-router-dom";

import { Carregando, Erro } from "../components/Avisos";
import { camposDiario, camposProjeto, camposReflexao, ModalFormulario, ModalMidia } from "../components/Formularios";
import ItemProjeto from "../components/ItemProjeto";
import { ModalConfirmar } from "../components/Modal";
import { useAuth } from "../context/AuthContext";
import { areaSummaries, bimestres, schoolList, schools, topicHints } from "../data/portfolio";
import { useDados } from "../hooks/useDados";
import { excluirRegistro, idDoRegistro, salvarRegistro, textosExclusao } from "../services/registros";
import NaoEncontrada from "./NaoEncontrada";

const reflexaoRotulos = [
  ["aprendizado_academico", "Aprendizado acadêmico"],
  ["melhorias_necessarias", "Melhorias necessárias"],
  ["conexoes_interdisciplinares", "Conexões interdisciplinares"],
  ["escola_pra_vida", "Escola para a vida"],
];

const formularios = {
  projeto: { campos: camposProjeto, bimestre: true, nome: "projeto" },
  diario: { campos: camposDiario, bimestre: true, nome: "diário" },
  reflexao: { campos: camposReflexao, bimestre: false, nome: "reflexão anual", novo: "Nova" },
};

// Página SESI / SENAI: registros do aluno organizados por área e bimestre.
export default function Portfolio() {
  const { school: slug } = useParams();
  const school = schools[slug];
  const { sair } = useAuth();
  const { dados, erro, carregando, recarregar } = useDados();

  const [menuAberto, setMenuAberto] = useState(false);
  const [areaId, setAreaId] = useState(null);
  const [abertos, setAbertos] = useState({});
  const [form, setForm] = useState(null);
  const [confirmar, setConfirmar] = useState(null);
  const [midiaDlg, setMidiaDlg] = useState(null);

  useEffect(() => {
    document.title = `Portfólio ${school?.name ?? ""} — Portfólio Escolar`;
  }, [school]);

  if (!school) return <NaoEncontrada />;

  const areas = (dados?.areas ?? []).filter((a) => a.escola === school.escola);
  const area = areas.find((a) => a.id_area === areaId) ?? areas[0];

  const daEscolaEArea = (lista) => lista.filter((r) => r.escola === school.escola && area && r.id_area === area.id_area);
  const diarios = dados ? daEscolaEArea(dados.diarios) : [];
  const projetos = dados ? daEscolaEArea(dados.projetos) : [];
  const reflexoes = dados ? daEscolaEArea(dados.reflexoes) : [];
  const midiasDo = (id) => (dados?.midias ?? []).filter((m) => m.id_projeto === id);

  const alternar = (chave) => setAbertos((o) => ({ ...o, [chave]: !o[chave] }));

  const salvarForm = async (campos) => {
    const dadosEnvio = form.registro ? campos : { ...campos, escola: school.escola };
    await salvarRegistro(form.tipo, form.registro, dadosEnvio);
    await recarregar();
    setForm(null);
  };

  const confirmarExclusao = async () => {
    try {
      const { tipo, registro } = confirmar;
      await excluirRegistro(tipo, registro, tipo === "projeto" ? midiasDo(registro.id_projeto) : []);
    } catch (e) {
      await recarregar();
      throw e;
    }
    await recarregar();
    setConfirmar(null);
  };

  const formAtual = form ? formularios[form.tipo] : null;
  const chaveAnual = area ? `${area.id_area}-anual` : "";

  return (
    <div className="page">
      <header className="portfolio-header">
        <div className="portfolio-header-inner">
          <Link to="/" aria-label="Voltar ao início" className="pill pill-icon">
            <Home size={16} />
          </Link>

          <div className="school-tabs">
            {schoolList.map((s) => (
              <NavLink key={s.slug} to={`/portfolio/${s.slug}`} className={({ isActive }) => `school-tab${isActive ? " active" : ""}`}>
                {s.name}
              </NavLink>
            ))}
          </div>

          <div className="header-spacer">
            <button onClick={() => setMenuAberto(true)} aria-label="Abrir matérias" className="pill">
              <Menu size={16} />
              <span className="hide-sm">Áreas</span>
            </button>
            <Link to="/painel" aria-label="Meus registros" className="pill pill-icon">
              <ClipboardList size={16} />
            </Link>
            <Link to="/perfil" aria-label="Meu perfil" className="pill pill-icon">
              <User size={16} />
            </Link>
            <button onClick={sair} aria-label="Sair" className="pill pill-icon">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      {menuAberto && (
        <div className="drawer-root">
          <button aria-label="Fechar matérias" onClick={() => setMenuAberto(false)} className="fade-in drawer-back" />
          <aside className="fade-in drawer">
            <div className="drawer-head">
              <p className="eyebrow muted">{school.name} · matérias</p>
              <button onClick={() => setMenuAberto(false)} aria-label="Fechar" className="pill pill-icon">
                <X size={16} />
              </button>
            </div>
            <nav className="drawer-nav">
              {areas.length === 0 && <p className="empty-note">Nenhuma área cadastrada.</p>}
              {areas.map((a, i) => (
                <button
                  key={a.id_area}
                  onClick={() => {
                    setAreaId(a.id_area);
                    setMenuAberto(false);
                  }}
                  className={`drawer-item${a.id_area === area?.id_area ? "" : " inactive"}`}
                >
                  <span className="drawer-num">0{i + 1}</span>
                  {a.nome_area}
                </button>
              ))}
            </nav>
          </aside>
        </div>
      )}

      <section className="cover">
        <img src={school.image} alt="" width={1200} height={912} className="cover-img" />
        <div className="cover-overlay" />
        <div className="cover-content">
          <span className="eyebrow opacity-80">{school.tagline}</span>
          <h1 className="display-xl cover-title">{school.name}</h1>
        </div>
      </section>

      <main className="portfolio-main">
        <p className="school-intro">{school.intro}</p>

        {carregando && <Carregando>Carregando seu portfólio...</Carregando>}
        {!carregando && erro && !dados && <Erro mensagem={erro} aoTentar={recarregar} />}

        {dados && areas.length === 0 && (
          <div className="state-box">
            Você ainda não tem áreas no {school.name}. Cadastre em&nbsp;
            <Link to="/painel" className="texto-link">
              Meus registros
            </Link>
            .
          </div>
        )}

        {dados && area && (
          <div className="area-block">
            <span className="eyebrow muted">Área do conhecimento</span>
            <h2 className="display-xl area-title">{area.nome_area}</h2>
            {areaSummaries[area.nome_area] && <p className="area-summary">{areaSummaries[area.nome_area]}</p>}

            {erro && <p className="field-error">Não foi possível atualizar os dados: {erro}</p>}

            <div className="bimester-list">
              {bimestres.map((b) => {
                const chave = `${area.id_area}-b${b}`;
                const aberto = abertos[chave] ?? false;
                const dDiarios = diarios.filter((d) => d.bimestre === b);
                const dProjetos = projetos.filter((p) => p.bimestre === b);
                return (
                  <section key={chave} className="bimester">
                    <button onClick={() => alternar(chave)} aria-expanded={aberto} className="bimester-toggle">
                      <span className="bimester-title">{b}º Bimestre</span>
                      <ChevronDown className={`chevron${aberto ? " open" : ""}`} />
                    </button>
                    {aberto && (
                      <div className="fade-in bimester-body">
                        <div className="toolbar">
                          <button className="btn btn-small" onClick={() => setForm({ tipo: "diario", bimestre: b })}>
                            + Novo diário
                          </button>
                          <button className="btn btn-small btn-outline" onClick={() => setForm({ tipo: "projeto", bimestre: b })}>
                            + Novo projeto
                          </button>
                          {dDiarios.map((d, i) => (
                            <span key={d.id_diario} className="chip-group">
                              <span className="chip-label">Diário {i + 1}</span>
                              <button className="link-action" onClick={() => setForm({ tipo: "diario", registro: d })}>
                                Editar
                              </button>
                              <button className="link-action link-danger" onClick={() => setConfirmar({ tipo: "diario", registro: d })}>
                                Excluir
                              </button>
                            </span>
                          ))}
                        </div>

                        <div className="topic-grid">
                          <article className="topic-card">
                            <h3 className="topic-title">Fundamentos Teóricos</h3>
                            {dDiarios.length ? (
                              dDiarios.map((d) => (
                                <p key={d.id_diario} className="topic-text filled">
                                  {d.resumo_teorico}
                                </p>
                              ))
                            ) : (
                              <p className="topic-text">{topicHints.fundamentos}</p>
                            )}
                          </article>

                          <article className="topic-card">
                            <h3 className="topic-title">Participação em Sala</h3>
                            {dDiarios.length ? (
                              dDiarios.map((d) => (
                                <p key={d.id_diario} className="topic-text filled">
                                  {d.registro_atividades}
                                </p>
                              ))
                            ) : (
                              <p className="topic-text">{topicHints.participacao}</p>
                            )}
                          </article>

                          <article className="topic-card wide">
                            <h3 className="topic-title">Projetos e Trabalhos</h3>
                            {dProjetos.length ? (
                              <div className="project-list">
                                {dProjetos.map((p) => (
                                  <ItemProjeto
                                    key={p.id_projeto}
                                    projeto={p}
                                    midias={midiasDo(p.id_projeto)}
                                    aoEditar={() => setForm({ tipo: "projeto", registro: p })}
                                    aoExcluir={() => setConfirmar({ tipo: "projeto", registro: p })}
                                    aoAdicionarMidia={() => setMidiaDlg({ projeto: p })}
                                    aoTrocarMidia={(m) => setMidiaDlg({ projeto: p, midia: m })}
                                    aoExcluirMidia={(m) => setConfirmar({ tipo: "midia", registro: m })}
                                  />
                                ))}
                              </div>
                            ) : (
                              <p className="topic-text">{topicHints.projetos}</p>
                            )}
                          </article>

                          <article className="topic-card wide">
                            <h3 className="topic-title">Reflexão Crítica</h3>
                            {dDiarios.length ? (
                              dDiarios.map((d) => (
                                <div key={d.id_diario}>
                                  <p className="topic-text filled">{d.reflexao_pratica}</p>
                                  <p className="sub-label">Autoavaliação</p>
                                  <p className="topic-text filled">{d.autoavaliacao}</p>
                                </div>
                              ))
                            ) : (
                              <p className="topic-text">{topicHints.reflexao}</p>
                            )}
                          </article>
                        </div>
                      </div>
                    )}
                  </section>
                );
              })}

              <section className="bimester">
                <button onClick={() => alternar(chaveAnual)} aria-expanded={abertos[chaveAnual] ?? false} className="bimester-toggle">
                  <span className="bimester-title">Reflexão Anual</span>
                  <ChevronDown className={`chevron${abertos[chaveAnual] ? " open" : ""}`} />
                </button>
                {abertos[chaveAnual] && (
                  <div className="fade-in bimester-body">
                    <div className="toolbar">
                      <button className="btn btn-small" onClick={() => setForm({ tipo: "reflexao" })}>
                        + Nova reflexão
                      </button>
                    </div>
                    {reflexoes.length === 0 && (
                      <div className="topic-card">
                        <p className="topic-text">Ainda não há reflexão anual registrada para esta área.</p>
                      </div>
                    )}
                    {reflexoes.map((r, i) => (
                      <div key={r.id_reflexao} className={i > 0 ? "project-item" : ""}>
                        <div className="topic-grid">
                          {reflexaoRotulos.map(([campo, rotulo]) => (
                            <article key={campo} className="topic-card">
                              <h3 className="topic-title">{rotulo}</h3>
                              <p className="topic-text filled">{r[campo]}</p>
                            </article>
                          ))}
                        </div>
                        <div className="item-actions">
                          <button className="link-action" onClick={() => setForm({ tipo: "reflexao", registro: r })}>
                            Editar
                          </button>
                          <button className="link-action link-danger" onClick={() => setConfirmar({ tipo: "reflexao", registro: r })}>
                            Excluir
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        )}

        <div className="back-link">
          <Link to="/">← Voltar ao início</Link>
        </div>
      </main>

      {form && (
        <ModalFormulario
          key={`${form.tipo}-${form.registro ? idDoRegistro(form.tipo, form.registro) : "novo" + (form.bimestre ?? "")}`}
          sobretitulo={`${school.name} · ${area?.nome_area ?? ""}`}
          titulo={`${form.registro ? "Editar" : formAtual.novo ?? "Novo"} ${formAtual.nome}`}
          campos={formAtual.campos}
          comBimestre={formAtual.bimestre}
          areas={areas}
          inicial={form.registro ?? { id_area: area?.id_area, bimestre: form.bimestre }}
          aoFechar={() => setForm(null)}
          aoSalvar={salvarForm}
        />
      )}

      {midiaDlg && (
        <ModalMidia
          projeto={midiaDlg.projeto}
          midia={midiaDlg.midia}
          aoFechar={() => setMidiaDlg(null)}
          aoSalvar={async () => {
            await recarregar();
            setMidiaDlg(null);
          }}
        />
      )}

      <ModalConfirmar
        aberto={Boolean(confirmar)}
        titulo={confirmar ? textosExclusao[confirmar.tipo][0] : ""}
        mensagem={confirmar ? textosExclusao[confirmar.tipo][1] : ""}
        aoFechar={() => setConfirmar(null)}
        aoConfirmar={confirmarExclusao}
      />
    </div>
  );
}
