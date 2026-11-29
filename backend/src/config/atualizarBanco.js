import { DataTypes } from "sequelize";

import { conn } from "./conn.js";

// Registros antigos (sem escola) ficam como SESI.
const colunaEscola = () => ({ type: DataTypes.ENUM("SESI", "SENAI"), allowNull: false, defaultValue: "SESI" });

// Colunas adicionadas depois da criação inicial das tabelas.
// Para uma nova alteração de estrutura no futuro, basta acrescentar um item aqui.
const colunasNovas = [
  { tabela: "projeto_trabalho", coluna: "escola", definicao: colunaEscola() },
  { tabela: "diario_bimestral", coluna: "escola", definicao: colunaEscola() },
  { tabela: "reflexao_anual", coluna: "escola", definicao: colunaEscola() },
];

// Áreas passaram a pertencer a um usuário e a uma escola.
// No formato antigo elas eram globais (sem dono), então não há como migrá-las:
// as áreas antigas e o que dependia delas (projetos, diários, reflexões, mídias) são removidos uma única vez.
async function migrarAreas() {
  const interface_ = conn.getQueryInterface();
  const tabelas = await interface_.showAllTables();
  if (!tabelas.includes("area_conhecimento")) return; // banco novo: o sync() cria já no formato certo

  const colunas = await interface_.describeTable("area_conhecimento");
  if (colunas.id_usuario) return;

  console.log("Banco atualizado: áreas agora pertencem a cada usuário e escola (áreas e registros antigos removidos).");

  await conn.query("DELETE FROM area_conhecimento");
  await interface_.addColumn("area_conhecimento", "id_usuario", {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: "usuario", key: "id" },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  await interface_.addColumn("area_conhecimento", "escola", colunaEscola());

  // O nome da área deixa de ser único no sistema inteiro.
  for (const indice of await interface_.showIndex("area_conhecimento")) {
    const soNome = indice.fields.length === 1 && indice.fields[0].attribute === "nome_area";
    if (indice.unique && !indice.primary && soNome) {
      await interface_.removeIndex("area_conhecimento", indice.name);
    }
  }
  await interface_.addIndex("area_conhecimento", ["id_usuario", "escola", "nome_area"], {
    unique: true,
    name: "area_usuario_escola_nome_unique",
  });
}

// Roda ao iniciar o servidor. Pode rodar quantas vezes for preciso: só cria o que falta.
export async function atualizarBanco() {
  // 1. Áreas por usuário e escola (precisa vir antes do sync, que cria o índice novo).
  await migrarAreas();

  // 2. Cria tabelas que ainda não existem (não altera nem apaga as existentes).
  await conn.sync();

  // 3. Adiciona colunas que faltam, sem mexer nas linhas já cadastradas.
  const interface_ = conn.getQueryInterface();
  for (const { tabela, coluna, definicao } of colunasNovas) {
    const colunas = await interface_.describeTable(tabela);
    if (!colunas[coluna]) {
      await interface_.addColumn(tabela, coluna, definicao);
      console.log(`Banco atualizado: coluna "${coluna}" adicionada em "${tabela}".`);
    }
  }
}
