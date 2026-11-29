import { DataTypes } from "sequelize";
import { conn } from "../config/conn.js";

export const areaConhecimentoModel = conn.define(
  "area_conhecimento",
  {
    id_area: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "usuario",
        key: "id",
      },
    },
    escola: {
      type: DataTypes.ENUM("SESI", "SENAI"),
      allowNull: false,
      validate: {
        isIn: {
          args: [["SESI", "SENAI"]],
          msg: "Informe uma escola válida (SESI ou SENAI)",
        },
      },
    },
    nome_area: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "O nome da área de conhecimento é obrigatório",
        },
      },
    },
  },
  {
    tableName: "area_conhecimento",
    timestamps: false,
    // Cada usuário não repete o nome de uma área dentro da mesma escola.
    indexes: [
      {
        unique: true,
        name: "area_usuario_escola_nome_unique",
        fields: ["id_usuario", "escola", "nome_area"],
      },
    ],
  }
);
