export const emailValido = (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);

// Validação dos dados pessoais (cadastro e edição de perfil).
export function validarPerfil(v) {
  const e = {};
  const nome = v.nome.trim();
  if (nome.length < 2 || nome.length > 100) e.nome = "O nome deve ter de 2 a 100 caracteres.";
  if (!emailValido(v.email.trim())) e.email = "Informe um e-mail válido.";
  const ano = Number(v.ano_letivo);
  if (!Number.isInteger(ano) || ano < 2000 || ano > 2100) e.ano_letivo = "Informe um ano letivo válido.";
  if (!v.serie_turma.trim()) e.serie_turma = "Informe a série/turma.";
  if (!v.itinerario.trim()) e.itinerario = "Informe o itinerário.";
  if (!v.expectativas_pessoais.trim()) e.expectativas_pessoais = "Conte suas expectativas pessoais.";
  return e;
}
