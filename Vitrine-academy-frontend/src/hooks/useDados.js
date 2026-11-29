import { useCallback, useEffect, useState } from "react";

import { api } from "../services/api";

const lista = (x) => (Array.isArray(x) ? x : []);

// Carrega áreas, projetos, diários, reflexões e mídias do aluno logado.
export function useDados() {
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    try {
      const [areas, projetos, diarios, reflexoes, midias] = await Promise.all([
        api.areas.listar(),
        api.projetos.listar(),
        api.diarios.listar(),
        api.reflexoes.listar(),
        api.midias.listar(),
      ]);
      setDados({
        areas: lista(areas),
        projetos: lista(projetos),
        diarios: lista(diarios),
        reflexoes: lista(reflexoes),
        midias: lista(midias),
      });
      setErro("");
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  return { dados, erro, carregando, recarregar: carregar };
}
