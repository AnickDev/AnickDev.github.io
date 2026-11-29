import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { api, clearSession, getToken, getUsuarioId, saveSession, setUnauthorizedHandler } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(Boolean(getToken()));
  const [sessaoExpirada, setSessaoExpirada] = useState(false);

  const sair = useCallback(() => {
    clearSession();
    setUsuario(null);
  }, []);

  // Restaura a sessão ao abrir o site, se houver token salvo.
  useEffect(() => {
    const token = getToken();
    const id = getUsuarioId();
    if (!token || !id) {
      setCarregando(false);
      return;
    }
    api.usuarios
      .buscar(id)
      .then(setUsuario)
      .catch((erro) => {
        // 401/404: token inválido ou usuário inexistente. Outros erros mantêm o token salvo.
        if (erro.status === 401 || erro.status === 404) clearSession();
      })
      .finally(() => setCarregando(false));
  }, []);

  // Qualquer 401 em rota protegida encerra a sessão e leva ao login.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearSession();
      setUsuario(null);
      setSessaoExpirada(true);
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  const entrar = useCallback(async (email, senha) => {
    const { token, usuarioId } = await api.auth.login(email, senha);
    saveSession(token, usuarioId);
    const perfil = await api.usuarios.buscar(usuarioId);
    setSessaoExpirada(false);
    setUsuario(perfil);
    return perfil;
  }, []);

  const value = useMemo(
    () => ({ usuario, carregando, sessaoExpirada, entrar, sair, setUsuario }),
    [usuario, carregando, sessaoExpirada, entrar, sair],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
