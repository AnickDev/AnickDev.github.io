import { useState } from "react";

import { api } from "../services/api";
import { Alerta } from "./Avisos";
import Campo from "./Campo";
import { Modal } from "./Modal";

// Campos de texto de cada formulário (nomes iguais aos do backend).
export const camposArea = [{ name: "nome_area", label: "Nome da área", max: 255 }];

export const camposProjeto = [
  { name: "titulo", label: "Título do projeto", max: 255 },
  { name: "descricao_atividades", label: "Descrição das atividades", as: "textarea" },
];

export const camposDiario = [
  { name: "resumo_teorico", label: "Fundamentos teóricos (resumo teórico)", as: "textarea" },
  { name: "registro_atividades", label: "Participação em sala (registro de atividades)", as: "textarea", max: 255 },
  { name: "reflexao_pratica", label: "Reflexão prática", as: "textarea", max: 255 },
  { name: "autoavaliacao", label: "Autoavaliação", as: "textarea" },
];

export const camposReflexao = [
  { name: "aprendizado_academico", label: "Aprendizado acadêmico", as: "textarea", max: 255 },
  { name: "melhorias_necessarias", label: "Melhorias necessárias", as: "textarea", max: 255 },
  { name: "conexoes_interdisciplinares", label: "Conexões interdisciplinares", as: "textarea", max: 255 },
  { name: "escola_pra_vida", label: "Escola para a vida", as: "textarea", max: 255 },
];

// Formulário de área, projeto, diário ou reflexão. A área escolhida deve ser do aluno e da escola do registro.
// escolaFixa: a escola de uma área já cadastrada não pode ser trocada.
export function ModalFormulario({ titulo, sobretitulo, campos, areas, comArea = true, comBimestre = true, comEscola = false, escolaFixa = false, inicial, aoFechar, aoSalvar }) {
  const [v, setV] = useState(() => {
    const escolaInicial = inicial.escola ?? "SESI";
    const base = { id_area: String(inicial.id_area ?? areas.find((a) => !comEscola || a.escola === escolaInicial)?.id_area ?? "") };
    if (comBimestre) base.bimestre = String(inicial.bimestre ?? 1);
    if (comEscola) base.escola = escolaInicial;
    campos.forEach((c) => (base[c.name] = inicial[c.name] ?? ""));
    return base;
  });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState("");
  const [enviando, setEnviando] = useState(false);

  const mudar = (campo) => (e) => setV((atual) => ({ ...atual, [campo]: e.target.value }));

  // Com o seletor de escola, só aparecem as áreas daquela escola.
  const areasDaEscola = comEscola ? areas.filter((a) => a.escola === v.escola) : areas;

  const mudarEscola = (e) => {
    const escola = e.target.value;
    const primeira = areas.find((a) => a.escola === escola);
    setV((atual) => ({ ...atual, escola, id_area: primeira ? String(primeira.id_area) : "" }));
  };

  const enviar = async (e) => {
    e.preventDefault();
    const novos = {};
    if (comArea && !v.id_area) novos.id_area = "Selecione a área de conhecimento.";
    if (comBimestre && !["1", "2", "3", "4"].includes(v.bimestre)) novos.bimestre = "Selecione um bimestre de 1 a 4.";
    campos.forEach((c) => {
      const texto = v[c.name].trim();
      if (!texto) novos[c.name] = "Campo obrigatório.";
      else if (c.max && texto.length > c.max) novos[c.name] = `Use no máximo ${c.max} caracteres.`;
    });
    setErros(novos);
    setErroGeral("");
    if (Object.keys(novos).length) return;

    const dados = {};
    if (comArea) dados.id_area = Number(v.id_area);
    if (comBimestre) dados.bimestre = Number(v.bimestre);
    if (comEscola) dados.escola = v.escola;
    campos.forEach((c) => (dados[c.name] = v[c.name].trim()));

    setEnviando(true);
    try {
      await aoSalvar(dados);
    } catch (erro) {
      setErroGeral(erro.message);
      setEnviando(false);
    }
  };

  const colunas = (comArea ? 1 : 0) + (comBimestre ? 1 : 0) + (comEscola ? 1 : 0);
  const semArea = comArea && areasDaEscola.length === 0;

  return (
    <Modal aberto aoFechar={aoFechar} sobretitulo={sobretitulo} titulo={titulo} pequeno estreito>
      <form className="form" onSubmit={enviar} noValidate>
        <Alerta>{erroGeral}</Alerta>
        {semArea && <Alerta>Você ainda não tem área nesta escola. Cadastre uma na aba Áreas.</Alerta>}
        <div className={`form-row ${colunas === 3 ? "three" : colunas === 2 ? "two" : ""}`}>
          {comEscola && (
            <Campo rotulo="Escola" id="escola" as="select" value={v.escola} onChange={mudarEscola} disabled={escolaFixa}>
              <option value="SESI">SESI</option>
              <option value="SENAI">SENAI</option>
            </Campo>
          )}
          {comArea && (
          <Campo rotulo="Área do conhecimento" id="id_area" as="select" value={v.id_area} onChange={mudar("id_area")} erro={erros.id_area}>
            {areasDaEscola.map((a) => (
              <option key={a.id_area} value={a.id_area}>
                {a.nome_area}
              </option>
            ))}
          </Campo>
          )}
          {comBimestre && (
            <Campo rotulo="Bimestre" id="bimestre" as="select" value={v.bimestre} onChange={mudar("bimestre")} erro={erros.bimestre}>
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n}º Bimestre
                </option>
              ))}
            </Campo>
          )}
        </div>
        {campos.map((c) => (
          <Campo
            key={c.name}
            rotulo={c.label}
            id={c.name}
            as={c.as}
            value={v[c.name]}
            onChange={mudar(c.name)}
            erro={erros[c.name]}
            maxLength={c.max}
            dica={c.max ? `${v[c.name].length}/${c.max} caracteres` : undefined}
          />
        ))}
        <div className="form-actions">
          <button type="submit" className="btn" disabled={enviando || semArea}>
            {enviando ? "Salvando..." : "Salvar"}
          </button>
          <button type="button" className="btn btn-outline" onClick={aoFechar} disabled={enviando}>
            Cancelar
          </button>
        </div>
      </form>
    </Modal>
  );
}

const TIPOS_MIDIA = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const LIMITE_MIDIA = 20 * 1024 * 1024;

// Envia um arquivo para o projeto (POST /midias) ou troca o arquivo de uma mídia (PATCH /midias/:id).
export function ModalMidia({ projeto, midia, aoFechar, aoSalvar }) {
  const [arquivo, setArquivo] = useState(null);
  const [erro, setErro] = useState("");
  const [erroGeral, setErroGeral] = useState("");
  const [enviando, setEnviando] = useState(false);

  const escolher = (e) => {
    const f = e.target.files?.[0] || null;
    setErro("");
    setArquivo(null);
    if (!f) return;
    if (!TIPOS_MIDIA.includes(f.type)) {
      setErro("Use JPEG, PNG, WEBP ou PDF.");
      e.target.value = "";
      return;
    }
    if (f.size > LIMITE_MIDIA) {
      setErro("O arquivo deve ter no máximo 20 MB.");
      e.target.value = "";
      return;
    }
    setArquivo(f);
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (!arquivo) {
      setErro("Selecione um arquivo.");
      return;
    }
    const form = new FormData();
    form.append("arquivo", arquivo);
    setEnviando(true);
    setErroGeral("");
    try {
      if (midia) {
        await api.midias.atualizar(midia.id_midia, form);
      } else {
        form.append("id_projeto", projeto.id_projeto);
        await api.midias.cadastrar(form);
      }
      await aoSalvar();
    } catch (err) {
      setErroGeral(err.message);
      setEnviando(false);
    }
  };

  return (
    <Modal aberto aoFechar={aoFechar} sobretitulo={projeto.titulo} titulo={midia ? "Substituir arquivo" : "Adicionar arquivo"} pequeno estreito>
      <form className="form" onSubmit={enviar} noValidate>
        <Alerta>{erroGeral}</Alerta>
        <Campo
          rotulo="Arquivo"
          id="arquivo"
          type="file"
          accept="image/jpeg,image/png,image/webp,application/pdf"
          onChange={escolher}
          erro={erro}
          dica="Imagem (JPEG, PNG, WEBP) ou PDF, até 20 MB."
        />
        <div className="form-actions">
          <button type="submit" className="btn" disabled={enviando}>
            {enviando ? "Enviando..." : "Enviar"}
          </button>
          <button type="button" className="btn btn-outline" onClick={aoFechar} disabled={enviando}>
            Cancelar
          </button>
        </div>
      </form>
    </Modal>
  );
}
