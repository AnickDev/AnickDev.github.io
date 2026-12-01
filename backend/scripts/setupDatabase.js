import "dotenv/config";
import mysql from "mysql2/promise";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const DB_NAME = process.env.DB_NAME;

const iniciarBanco = async () => {
  let conexao;

  try {
    if (!DB_NAME || !process.env.DB_USER || !process.env.DB_HOST) {
      throw new Error("Configure as variáveis do MySQL no arquivo .env.");
    }

    conexao = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      multipleStatements: true,
    });

    await conexao.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    await conexao.changeUser({ database: DB_NAME });

    const [tabelas] = await conexao.query("SHOW TABLES");

    if (tabelas.length > 0) {
      throw new Error(
        "O banco já possui tabelas. A importação foi cancelada para proteger os dados.",
      );
    }

    const pastaAtual = dirname(fileURLToPath(import.meta.url));
    const caminhoSQL = resolve(pastaAtual, "../../banco.sql");
    let sql = await readFile(caminhoSQL, "utf8");

    // O banco já foi criado e selecionado pelo script.
    sql = sql.replace(/^CREATE DATABASE.*;\s*$/gim, "");
    sql = sql.replace(/^USE\s+`?[^;]+`?;\s*$/gim, "");

    await conexao.query(sql);

    console.log(
      "Banco de dados e dados presentes importados com sucesso!",
    );
  } catch (error) {
    console.error("Erro na configuração do banco:", error.message);
    process.exitCode = 1;
  } finally {
    if (conexao) await conexao.end();
  }
};

await iniciarBanco();
