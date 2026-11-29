import { Home, LogOut, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Carregando, Erro } from "../components/Avisos";
import { camposArea, camposDiario, camposProjeto, camposReflexao, ModalFormulario, ModalMidia } from "../components/Formularios";
import ItemProjeto from "../components/ItemProjeto";
import { ModalConfirmar } from "../components/Modal";
import { useAuth } from "../context/AuthContext";
import { useDados } from "../hooks/useDados";
import { excluirRegistro, idDoRegistro, salvarRegistro, textosExclusao } from "../services/registros";

const abas = [
  { id: "areas", nome: "Áreas" },
  { id: "diarios", nome: "Diários" },
  { id: "projetos", nome: "Projetos e mídias" },
  { id: "reflexoes", nome: "Reflexões" },
];

const formularios = {
  area: { campos: camposArea, bimestre: false, area: false, nome: "área", novo: "Nova" },
  diario: { campos: camposDiario, bimestre: true, nome: "diário bimestral" },
  projeto: { campos: camposProjeto, bimestre: true, nome: "projeto" },
  reflexao: { campos: camposReflexao, bimestre: false, nome: "reflexão anual", novo: "Nova" },
};

const camposDoDiario = [
  ["resumo_teorico", "Resumo teórico"],
  ["registro_atividades", "Registro de atividades"],
  ["reflexao_pratica", "Reflexão prática"],
  ["autoavaliacao", "Autoavaliação"],
];

const camposDaReflexao = [
  ["aprendizado_academico", "Aprendizado acadêmico"],
  ["melhorias_necessarias", "Melhorias necessárias"],
  ["conexoes_interdisciplinares", "Conexões interdisciplinares"],
  ["escola_pra_vida", "Escola para a vida"],
];

// Painel "Meus registros": cadastro e gerenciamento de tudo que o aluno produz.
export default function Painel() {
  const { sair } = useAuth();
  const { dados, erro, carregando, recarregar } = useDados();
  const [aba, setAba] = useState("areas");
  const [escola, setEscola] = useState("TODAS");
  const [form, setForm] = useState(null); 
  const [confirmar, setConfirmar] = useState(null);
  const [midiaDlg, setMidiaDlg] = useState(null);

  useEffect(() => {
    document.title = "Meus registros — Portfólio Escolar";
  }, []);

  const todasAreas = dados?.areas ?? [];
  const nomeArea = (id) => todasAreas.find((a) => a.id_area === id)?.nome_area ?? "Área";
  const filtrar = (lista) => (lista ?? []).filter((r) => escola === "TODAS" || r.escola === escola);
  const areas = filtrar(todasAreas);
  const diarios = filtrar(dados?.diarios);
  const projetos = filtrar(dados?.projetos);
  const reflexoes = filtrar(dados?.reflexoes);
  const midiasDo = (id) => (dados?.midias ?? []).filter((m) => m.id_projeto === id);
  const legenda = (r) => `${r.escola} · ${nomeArea(r.id_area)}${r.bimestre ? ` · ${r.bimestre}º bimestre` : ""}`;

  const salvarForm = async (campos) => {
    await salvarRegistro(form.tipo, form.registro, campos);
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
  const contagem = { diarios: diarios.length, projetos: projetos.length, reflexoes: reflexoes.length, areas: areas.length };
  const botaoNovo = { areas: ["area", "+ Nova área"], diarios: ["diario", "+ Novo diário"], projetos: ["projeto", "+ Novo projeto"], reflexoes: ["reflexao", "+ Nova reflexão"] }[aba];
  const semAreas = dados && areas.length === 0 && aba !== "areas";

  return (
    <div className="page">
      <header className="portfolio-header">
        <div className="portfolio-header-inner">
          <Link to="/" aria-label="Voltar ao início" className="pill pill-icon">
            <Home size={16} />
          </Link>
          <p className="eyebrow">Meus registros</p>
          <div className="header-spacer">
            <Link to="/perfil" aria-label="Meu perfil" className="pill pill-icon">
              <User size={16} />
            </Link>
            <button onClick={sair} aria-label="Sair" className="pill pill-icon">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      <main className="portfolio-main">
        <span className="eyebrow muted">Cadastro e gerenciamento</span>
        <h1 className="display-xl area-title">Meus registros</h1>
        <p className="area-summary">
          Cadastre aqui suas áreas, diários bimestrais, projetos com mídias e reflexões anuais. Tudo aparece organizado no
          seu portfólio do{" "}
          <Link to="/portfolio/sesi" className="texto-link">
            SESI
          </Link>{" "}
          e do{" "}
          <Link to="/portfolio/senai" className="texto-link">
            SENAI
          </Link>
          .
        </p>

        <div className="painel-barra">
          <div className="school-tabs rolavel" role="tablist">
            {abas.map((a) => (
              <button key={a.id} role="tab" aria-selected={aba === a.id} className={`school-tab${aba === a.id ? " active" : ""}`} onClick={() => setAba(a.id)}>
                {a.nome} ({contagem[a.id]})
              </button>
            ))}
          </div>
          {(
            <div className="school-tabs" aria-label="Filtrar por escola">
              {["TODAS", "SESI", "SENAI"].map((e) => (
                <button key={e} className={`school-tab${escola === e ? " active" : ""}`} onClick={() => setEscola(e)}>
                  {e === "TODAS" ? "Todas" : e}
                </button>
              ))}
            </div>
          )}
        </div>

        {carregando && <Carregando>Carregando seus registros...</Carregando>}
        {!carregando && erro && !dados && <Erro mensagem={erro} aoTentar={recarregar} />}
        {semAreas && (
          <div className="state-box">Você ainda não tem áreas nesta escola. Cadastre uma na aba Áreas para criar registros.</div>
        )}

        {dados && (
          <section className="painel-lista">
            {botaoNovo && (!semAreas || aba === "areas") && (
              <div className="toolbar">
                <button className="btn btn-small" onClick={() => setForm({ tipo: botaoNovo[0] })}>
                  {botaoNovo[1]}
                </button>
              </div>
            )}

            {aba === "diarios" && (
              <>
                {diarios.length === 0 && <p className="empty-note">Nenhum diário bimestral cadastrado.</p>}
                {diarios.map((d) => (
                  <article key={d.id_diario} className="registro">
                    <p className="eyebrow muted">{legenda(d)}</p>
                    {camposDoDiario.map(([campo, rotulo]) => (
                      <div key={campo}>
                        <p className="sub-label">{rotulo}</p>
                        <p className="topic-text filled">{d[campo]}</p>
                      </div>
                    ))}
                    <div className="item-actions">
                      <button className="link-action" onClick={() => setForm({ tipo: "diario", registro: d })}>
                        Editar
                      </button>
                      <button className="link-action link-danger" onClick={() => setConfirmar({ tipo: "diario", registro: d })}>
                        Excluir
                      </button>
                    </div>
                  </article>
                ))}
              </>
            )}

            {aba === "projetos" && (
              <>
                {projetos.length === 0 && <p className="empty-note">Nenhum projeto cadastrado.</p>}
                {projetos.map((p) => (
                  <article key={p.id_projeto} className="registro">
                    <ItemProjeto
                      projeto={p}
                      legenda={legenda(p)}
                      midias={midiasDo(p.id_projeto)}
                      aoEditar={() => setForm({ tipo: "projeto", registro: p })}
                      aoExcluir={() => setConfirmar({ tipo: "projeto", registro: p })}
                      aoAdicionarMidia={() => setMidiaDlg({ projeto: p })}
                      aoTrocarMidia={(m) => setMidiaDlg({ projeto: p, midia: m })}
                      aoExcluirMidia={(m) => setConfirmar({ tipo: "midia", registro: m })}
                    />
                  </article>
                ))}
              </>
            )}

            {aba === "reflexoes" && (
              <>
                {reflexoes.length === 0 && <p className="empty-note">Nenhuma reflexão anual cadastrada.</p>}
                {reflexoes.map((r) => (
                  <article key={r.id_reflexao} className="registro">
                    <p className="eyebrow muted">{legenda(r)}</p>
                    {camposDaReflexao.map(([campo, rotulo]) => (
                      <div key={campo}>
                        <p className="sub-label">{rotulo}</p>
                        <p className="topic-text filled">{r[campo]}</p>
                      </div>
                    ))}
                    <div className="item-actions">
                      <button className="link-action" onClick={() => setForm({ tipo: "reflexao", registro: r })}>
                        Editar
                      </button>
                      <button className="link-action link-danger" onClick={() => setConfirmar({ tipo: "reflexao", registro: r })}>
                        Excluir
                      </button>
                    </div>
                  </article>
                ))}
              </>
            )}

            {aba === "areas" && (
              <>
                {areas.length === 0 && <p className="empty-note">Nenhuma área cadastrada.</p>}
                {areas.map((a) => {
                  const usos = [
                    [dados.diarios, "diários"],
                    [dados.projetos, "projetos"],
                    [dados.reflexoes, "reflexões"],
                  ].map(([lista, nome]) => `${lista.filter((r) => r.id_area === a.id_area).length} ${nome}`);
                  return (
                    <article key={a.id_area} className="registro">
                      <p className="eyebrow muted">{a.escola}</p>
                      <h3 className="project-name">{a.nome_area}</h3>
                      <p className="sub-label">{usos.join(" · ")}</p>
                      <div className="item-actions">
                        <button className="link-action" onClick={() => setForm({ tipo: "area", registro: a })}>
                          Editar
                        </button>
                        <button className="link-action link-danger" onClick={() => setConfirmar({ tipo: "area", registro: a })}>
                          Excluir
                        </button>
                      </div>
                    </article>
                  );
                })}
              </>
            )}
          </section>
        )}
      </main>

      {form && (
        <ModalFormulario
          key={`${form.tipo}-${form.registro ? idDoRegistro(form.tipo, form.registro) : "novo"}`}
          sobretitulo="Meus registros"
          titulo={`${form.registro ? "Editar" : formAtual.novo ?? "Novo"} ${formAtual.nome}`}
          campos={formAtual.campos}
          comArea={formAtual.area !== false}
          comBimestre={formAtual.bimestre}
          comEscola
          escolaFixa={form.tipo === "area" && Boolean(form.registro)}
          areas={todasAreas}
          inicial={form.registro ?? { escola: escola === "TODAS" ? "SESI" : escola }}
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
