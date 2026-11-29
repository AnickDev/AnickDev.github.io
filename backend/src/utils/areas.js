import { areaConhecimentoModel } from "../models/index.js";

// Só devolve a área se ela for do usuário logado e da escola informada.
export const areaDoUsuario = (id_area, id_usuario, escola) => {
  return areaConhecimentoModel.findOne({ where: { id_area, id_usuario, escola } });
};
