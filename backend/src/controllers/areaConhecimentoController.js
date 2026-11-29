import { UniqueConstraintError } from "sequelize";

import { areaConhecimentoModel } from "../models/index.js";
import { tratarErro } from "../utils/errorHandler.js";
import { escolaValida } from "../utils/escola.js";

// Cada usuário só enxerga e altera as próprias áreas (o dono vem sempre do token).
const buscarAreaDoUsuario = (id, usuarioId) =>
  areaConhecimentoModel.findOne({ where: { id_area: id, id_usuario: usuarioId } });

const tratarErroArea = (error, response) => {
  if (error instanceof UniqueConstraintError) {
    return response.status(409).json({
      message: "Você já possui uma área com esse nome nesta escola!",
    });
  }
  return tratarErro(error, response);
};

export const cadastrarArea = async (request, response) => {
  const { escola, nome_area } = request.body;

  if (!escolaValida(escola)) {
    return response.status(400).json({
      message: "Informe uma escola válida (SESI ou SENAI)!",
    });
  }

  if (typeof nome_area !== "string") {
    return response.status(400).json({
      message: "O nome da área deve ser um texto!",
    });
  }

  if (!nome_area.trim()) {
    return response.status(400).json({
      message: "Preencha o nome da área corretamente!",
    });
  }

  try {
    const areaCriada = await areaConhecimentoModel.create({
      id_usuario: request.usuarioId,
      escola,
      nome_area: nome_area.trim(),
    });

    return response
      .status(201)
      .json({ message: "Área cadastrada com sucesso!", area: areaCriada });
  } catch (error) {
    return tratarErroArea(error, response);
  }
};

export const listarArea = async (request, response) => {
  try {
    const areas = await areaConhecimentoModel.findAll({
      where: { id_usuario: request.usuarioId },
      order: [["id_area", "ASC"]],
    });

    return response.status(200).json(areas);
  } catch (error) {
    return tratarErro(error, response);
  }
};

export const listarAreaPorID = async (request, response) => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ message: "ID inválido!" });
    }

    const area = await buscarAreaDoUsuario(id, request.usuarioId);

    if (!area) {
      return response.status(404).json({
        message: "Área do conhecimento não encontrada!",
      });
    }

    return response.status(200).json(area);
  } catch (error) {
    return tratarErro(error, response);
  }
};

export const atualizarArea = async (request, response) => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ message: "ID inválido!" });
    }

    const area = await buscarAreaDoUsuario(id, request.usuarioId);

    if (!area) {
      return response.status(404).json({
        message: "Área do conhecimento não encontrada!",
      });
    }

    const { id_usuario, escola, nome_area } = request.body;

    // Trocar dono ou escola deixaria projetos, diários e reflexões inconsistentes.
    if (id_usuario !== undefined || (escola !== undefined && escola !== area.escola)) {
      return response.status(400).json({
        message: "Não é permitido alterar o usuário ou a escola da área!",
      });
    }

    if (nome_area !== undefined) {
      if (typeof nome_area !== "string" || !nome_area.trim()) {
        return response.status(400).json({
          message: "Nome da área inválido!",
        });
      }

      await area.update({ nome_area: nome_area.trim() });
    }

    return response.status(200).json({
      message: "Área atualizada com sucesso!",
      area,
    });
  } catch (error) {
    return tratarErroArea(error, response);
  }
};

export const deletarArea = async (request, response) => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ message: "ID inválido!" });
    }

    const area = await buscarAreaDoUsuario(id, request.usuarioId);

    if (!area) {
      return response.status(404).json({
        message: "Área do conhecimento não encontrada!",
      });
    }

    await area.destroy();

    return response.status(204).send();
  } catch (error) {
    return tratarErro(error, response);
  }
};
