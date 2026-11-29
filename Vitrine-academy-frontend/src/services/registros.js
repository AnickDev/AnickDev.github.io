import { api } from "./api";

const apis = { area: api.areas, projeto: api.projetos, diario: api.diarios, reflexao: api.reflexoes, midia: api.midias };
const chaves = { area: "id_area", projeto: "id_projeto", diario: "id_diario", reflexao: "id_reflexao", midia: "id_midia" };

// Identificador do registro (id_area, id_projeto, ...), usado como chave dos formulários.
export const idDoRegistro = (tipo, registro) => registro[chaves[tipo]];

// Cadastra (sem registro) ou atualiza (com registro) uma área, projeto, diário ou reflexão.
export function salvarRegistro(tipo, registro, dados) {
  if (registro) return apis[tipo].atualizar(registro[chaves[tipo]], dados);
  return apis[tipo].cadastrar(dados);
}

// Ao excluir um projeto, apaga antes as mídias dele.
export async function excluirRegistro(tipo, registro, midiasDoProjeto = []) {
  if (tipo === "projeto") {
    for (const m of midiasDoProjeto) await api.midias.excluir(m.id_midia);
  }
  await apis[tipo].excluir(registro[chaves[tipo]]);
}

export const textosExclusao = {
  area: ["Excluir área?", "A área e todos os diários, projetos (com as mídias) e reflexões ligados a ela serão removidos."],
  projeto: ["Excluir projeto?", "O projeto e todas as mídias anexadas a ele serão removidos."],
  diario: ["Excluir diário?", "Este diário bimestral será removido."],
  reflexao: ["Excluir reflexão?", "Esta reflexão anual será removida."],
  midia: ["Excluir arquivo?", "O arquivo será removido do projeto."],
};
