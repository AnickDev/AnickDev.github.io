import { projetoTrabalhoModel, midiaModel } from "../models/index.js";
import { tratarErro } from "../utils/errorHandler.js";

export const cadastrarMidia = async (request, response) => {
  const { id_projeto } = request.body;

  if (!id_projeto || !request.file) {
    return response.status(400).json({
      message: "Preencha os campos corretamente!",
    });
  }

  const projetoId = Number(id_projeto);

  if (!Number.isInteger(projetoId) || projetoId <= 0) {
    return response.status(400).json({ message: "ID do projeto inválido!" });
  }

  try {
    const projetoExiste = await projetoTrabalhoModel.findOne({
      where: {
        id_projeto: projetoId,
        id_usuario: request.usuarioId,
      },
    });

    if (!projetoExiste) {
      return response.status(404).json({
        message: "Projeto não encontrado!",
      });
    }

    const dados = {
      id_projeto: projetoId,
      url_arquivo: `/uploads/projetos/${request.file.filename}`,
    };

    const midia = await midiaModel.create(dados);

    return response.status(201).json({
      message: "Mídia cadastrada com sucesso!",
      midia,
    });
  } catch (error) {
    return tratarErro(error, response);
  }
};
export const listarMidias = async (request, response) => {
  try {
    const projetos = await projetoTrabalhoModel.findAll({
      where: { id_usuario: request.usuarioId },
    });

    const midias = await midiaModel.findAll({
      where: {
        id_projeto: projetos.map((projeto) => projeto.id_projeto),
      },
    });

    return response.status(200).json(midias);
  } catch (error) {
    return tratarErro(error, response);
  }
};
export const listarMidiaPorId = async (request, response) => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ message: "ID inválido!" });
    }

    const midia = await midiaModel.findByPk(id);

    if (!midia) {
      return response.status(404).json({
        message: "Mídia não encontrada!",
      });
    }

    const projeto = await projetoTrabalhoModel.findOne({
      where: {
        id_projeto: midia.id_projeto,
        id_usuario: request.usuarioId,
      },
    });

    if (!projeto) {
      return response.status(404).json({
        message: "Mídia não encontrada!",
      });
    }

    return response.status(200).json(midia);
  } catch (error) {
    return tratarErro(error, response);
  }
};
export const atualizarMidia = async (request, response) => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ message: "ID inválido!" });
    }

    const midia = await midiaModel.findByPk(id);

    if (!midia) {
      return response.status(404).json({
        message: "Mídia não encontrada!",
      });
    }

    const projetoAtual = await projetoTrabalhoModel.findOne({
      where: {
        id_projeto: midia.id_projeto,
        id_usuario: request.usuarioId,
      },
    });

    if (!projetoAtual) {
      return response.status(404).json({
        message: "Mídia não encontrada!",
      });
    }

    const { id_projeto } = request.body;

    const projetoId = id_projeto !== undefined ? Number(id_projeto) : undefined;

    const midiaAtualizada = {
      id_projeto: projetoId,
      url_arquivo: request.file
        ? `/uploads/projetos/${request.file.filename}`
        : undefined,
    };

    Object.keys(midiaAtualizada).forEach((campo) => {
      if (midiaAtualizada[campo] === undefined) {
        delete midiaAtualizada[campo];
      }
    });

    if (projetoId !== undefined) {
      if (!Number.isInteger(projetoId) || projetoId <= 0) {
        return response.status(400).json({
          message: "ID do projeto inválido!",
        });
      }

      const projetoExiste = await projetoTrabalhoModel.findOne({
        where: {
          id_projeto: projetoId,
          id_usuario: request.usuarioId,
        },
      });

      if (!projetoExiste) {
        return response.status(404).json({
          message: "Projeto não encontrado!",
        });
      }
    }

    await midia.update(midiaAtualizada);

    return response.status(200).json({
      message: "Mídia atualizada com sucesso!",
      midia,
    });
  } catch (error) {
    return tratarErro(error, response);
  }
};
export const deletarMidia = async (request, response) => {
  try {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return response.status(400).json({ message: "ID inválido!" });
    }

    const midia = await midiaModel.findByPk(id);

    if (!midia) {
      return response.status(404).json({
        message: "Mídia não encontrada!",
      });
    }

    const projeto = await projetoTrabalhoModel.findOne({
      where: {
        id_projeto: midia.id_projeto,
        id_usuario: request.usuarioId,
      },
    });

    if (!projeto) {
      return response.status(404).json({
        message: "Mídia não encontrada!",
      });
    }

    await midia.destroy();

    return response.status(204).send();
  } catch (error) {
    return tratarErro(error, response);
  }
};
