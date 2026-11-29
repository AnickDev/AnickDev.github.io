// Serviço central de API: todas as requisições HTTP do frontend passam por aqui.
const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:3333").replace(/\/+$/, "");

const TOKEN_KEY = "portfolio_token";
const USER_KEY = "portfolio_usuario_id";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const getUsuarioId = () => localStorage.getItem(USER_KEY);

export const saveSession = (token, usuarioId) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, String(usuarioId));
};

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

// O AuthContext registra aqui o que fazer quando a API responde 401 numa rota protegida.
let onUnauthorized = null;
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const mensagemPadrao = (status) => {
  if (status === 401) return "Sua sessão expirou. Entre novamente.";
  if (status === 404) return "Registro não encontrado.";
  if (status >= 500) return "Erro interno do servidor. Tente novamente em instantes.";
  return "Não foi possível concluir a operação.";
};

/* Requisição base */

async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = {};
  const token = getToken();
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  const options = { method, headers };
  if (body instanceof FormData) {
    // Não definir Content-Type: o navegador monta o boundary do multipart.
    options.body = body;
  } else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new ApiError("Não foi possível conectar ao servidor. Verifique se o backend está em execução.");
  }

  if (response.status === 204) return null;

  // Algumas falhas (ex.: erro do Multer) voltam como HTML, não JSON.
  let data = null;
  const text = await response.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status === 401 && auth && onUnauthorized) onUnauthorized();
    throw new ApiError(data?.message || mensagemPadrao(response.status), response.status);
  }

  return data;
}

/* Arquivos enviados */

// O banco guarda caminhos relativos (/uploads/...). A foto padrão já é uma URL completa.
export const fileUrl = (caminho) => {
  if (!caminho) return null;
  if (/^https?:\/\//i.test(caminho)) return caminho;
  return `${API_URL}${caminho}`;
};

/* Endpoints */

const crud = (base) => ({
  listar: () => request(base),
  buscar: (id) => request(`${base}/${id}`),
  cadastrar: (dados) => request(base, { method: "POST", body: dados }),
  atualizar: (id, dados) => request(`${base}/${id}`, { method: "PATCH", body: dados }),
  excluir: (id) => request(`${base}/${id}`, { method: "DELETE" }),
});

export const api = {
  auth: {
    login: (email, senha) => request("/auth/login", { method: "POST", body: { email, senha }, auth: false }),
  },
  usuarios: {
    cadastrar: (dados) => request("/usuarios", { method: "POST", body: dados, auth: false }),
    buscar: (id) => request(`/usuarios/${id}`),
    // dados pode ser um objeto (JSON) ou FormData (quando há foto_perfil).
    atualizar: (id, dados) => request(`/usuarios/${id}`, { method: "PATCH", body: dados }),
  },
  areas: crud("/area-conhecimento"),
  projetos: crud("/projeto-trabalho"),
  diarios: crud("/diario-bimestral"),
  reflexoes: crud("/reflexao-anual"),
  midias: crud("/midias"),
};
