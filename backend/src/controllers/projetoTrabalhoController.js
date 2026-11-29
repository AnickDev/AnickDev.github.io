
import {
  projetoTrabalhoModel,
} from "../models/index.js";
import { tratarErro } from "../utils/errorHandler.js";
import { areaDoUsuario } from "../utils/areas.js";
import { escolaValida } from "../utils/escola.js";

export const cadastrarProjeto = async (request, response) => {
  const { id_area, escola, bimestre, titulo, descricao_atividades } = request.body;

  if (!id_area || !escola || !bimestre || !titulo || !descricao_atividades) {
    return response.status(400).json({
      message: "Preencha os campos corretamente!",
    });
  }

  if (!escolaValida(escola)) {
    return response.status(400).json({
      message: "Informe uma escola válida (SESI ou SENAI)!",
    });
  }

  const usuarioId = request.usuarioId;
  const areaId = Number(id_area);
  const numeroBimestre = Number(bimestre);

  if (!Number.isInteger(areaId) || areaId <= 0) {
    return response.status(400).json({ message: "ID da área inválido!" });
  }

  if (
    !Number.isInteger(numeroBimestre) ||
    numeroBimestre < 1 ||
    numeroBimestre > 4
  ) {
    return response.status(400).json({
      message: "Informe um bimestre válido!",
    });
  }

  try {
    const areaExiste = await areaDoUsuario(areaId, usuarioId, escola);

    if (!areaExiste) {
      return response.status(404).json({
        message: "Área de conhecimento não encontrada para este usuário e escola!",
      });
    }

    const dados = {
      id_usuario: usuarioId,
      id_area: areaId,
      escola,
      bimestre: numeroBimestre,
      titulo: titulo.trim(),
      descricao_atividades: descricao_atividades.trim(),
    };

    const projetoCadastrado = await projetoTrabalhoModel.create(dados);

    return response.status(201).json({
      message: "Projeto cadastrado com sucesso!",
      Projeto: projetoCadastrado,
    });
  } catch (error) {
    return tratarErro(error, response);
  }
};

export const listarProjeto = async (request, response) => {
  try {
    const projetos = await projetoTrabalhoModel.findAll({
      where: { id_usuario: request.usuarioId },
    });

    return response.status(200).json(projetos);
  } catch (error) {
    return tratarErro(error, response);
  }
};

export const listarProjetoPorId = async (request, response) => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ message: "ID inválido!" });
    }

    const projeto = await projetoTrabalhoModel.findOne({
      where: {
        id_projeto: id,
        id_usuario: request.usuarioId,
      },
    });

    if (!projeto) {
      return response.status(404).json({
        message: "Projeto não encontrado!",
      });
    }

    return response.status(200).json(projeto);
  } catch (error) {
    return tratarErro(error, response);
  }
};

export const atualizarProjeto = async (request, response) => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ message: "ID inválido!" });
    }

    const projeto = await projetoTrabalhoModel.findOne({
      where: {
        id_projeto: id,
        id_usuario: request.usuarioId,
      },
    });

    if (!projeto) {
      return response.status(404).json({
        message: "Projeto não encontrado!",
      });
    }

    const { id_usuario, id_area, escola, bimestre, titulo, descricao_atividades } =
      request.body;

    if (id_usuario !== undefined) {
      return response.status(400).json({
        message: "Não é permitido alterar o usuário do projeto!",
      });
    }

    const areaId = id_area !== undefined ? Number(id_area) : undefined;
    const numeroBimestre =
      bimestre !== undefined ? Number(bimestre) : undefined;

    if (escola !== undefined && !escolaValida(escola)) {
      return response.status(400).json({
        message: "Informe uma escola válida (SESI ou SENAI)!",
      });
    }

    const projetoAtualizado = {
      id_area: areaId,
      escola,
      bimestre: numeroBimestre,
      titulo: typeof titulo === "string" ? titulo.trim() : titulo,
      descricao_atividades:
        typeof descricao_atividades === "string"
          ? descricao_atividades.trim()
          : descricao_atividades,
    };

    Object.keys(projetoAtualizado).forEach((campo) => {
      if (projetoAtualizado[campo] === undefined) {
        delete projetoAtualizado[campo];
      }
    });

    if (areaId !== undefined && (!Number.isInteger(areaId) || areaId <= 0)) {
      return response.status(400).json({ message: "ID da área inválido!" });
    }

    if (
      numeroBimestre !== undefined &&
      (!Number.isInteger(numeroBimestre) ||
        numeroBimestre < 1 ||
        numeroBimestre > 4)
    ) {
      return response.status(400).json({
        message: "Informe um bimestre válido!",
      });
    }

    if (
      (areaId !== undefined || escola !== undefined) &&
      !(await areaDoUsuario(
        areaId ?? projeto.id_area,
        request.usuarioId,
        escola ?? projeto.escola
      ))
    ) {
      return response.status(404).json({
        message: "Área de conhecimento não encontrada para este usuário e escola!",
      });
    }

    await projeto.update(projetoAtualizado);

    return response.status(200).json(projeto);
  } catch (error) {
    return tratarErro(error, response);
  }
};

export const deletarProjeto = async (request, response) => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ message: "ID inválido!" });
    }

    const projeto = await projetoTrabalhoModel.findOne({
      where: {
        id_projeto: id,
        id_usuario: request.usuarioId,
      },
    });

    if (!projeto) {
      return response.status(404).json({
        message: "Projeto não encontrado!",
      });
    }

    await projeto.destroy();

    return response.status(204).send();
  } catch (error) {
    return tratarErro(error, response);
  }
};
