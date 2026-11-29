import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { Alerta } from "../components/Avisos";
import Campo from "../components/Campo";
import { useAuth } from "../context/AuthContext";
import { api, fileUrl } from "../services/api";
import { validarPerfil } from "../services/validacao";

const TIPOS_FOTO = ["image/jpeg", "image/png", "image/webp"];
const LIMITE_FOTO = 5 * 1024 * 1024;

const doUsuario = (u) => ({
  nome: u.nome || "",
  email: u.email || "",
  ano_letivo: String(u.ano_letivo ?? ""),
  serie_turma: u.serie_turma || "",
  itinerario: u.itinerario || "",
  expectativas_pessoais: u.expectativas_pessoais || "",
});

export default function Perfil() {
  const { usuario, setUsuario } = useAuth();
  const [v, setV] = useState(() => doUsuario(usuario));
  const [foto, setFoto] = useState(null);
  const [previa, setPrevia] = useState(null);
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    document.title = "Meu perfil — Portfólio Escolar";
  }, []);

  // Libera a URL temporária da prévia quando ela muda.
  useEffect(() => () => previa && URL.revokeObjectURL(previa), [previa]);

  const mudar = (campo) => (e) => setV((atual) => ({ ...atual, [campo]: e.target.value }));

  const escolherFoto = (e) => {
    const arquivo = e.target.files?.[0];
    setErros((atual) => ({ ...atual, foto: undefined }));
    if (!arquivo) {
      setFoto(null);
      setPrevia(null);
      return;
    }
    if (!TIPOS_FOTO.includes(arquivo.type)) {
      setErros((atual) => ({ ...atual, foto: "Use uma imagem JPEG, PNG ou WEBP." }));
      e.target.value = "";
      return;
    }
    if (arquivo.size > LIMITE_FOTO) {
      setErros((atual) => ({ ...atual, foto: "A foto deve ter no máximo 5 MB." }));
      e.target.value = "";
      return;
    }
    setFoto(arquivo);
    setPrevia(URL.createObjectURL(arquivo));
  };

  const salvar = async (e) => {
    e.preventDefault();
    const novos = validarPerfil(v);
    setErros(novos);
    setErroGeral("");
    setSucesso("");
    if (Object.keys(novos).length) return;

    const dados = {
      nome: v.nome.trim(),
      email: v.email.trim(),
      ano_letivo: Number(v.ano_letivo),
      serie_turma: v.serie_turma.trim(),
      itinerario: v.itinerario.trim(),
      expectativas_pessoais: v.expectativas_pessoais.trim(),
    };

    // Com foto, envia multipart/form-data (campo "foto_perfil"); sem foto, JSON.
    let corpo = dados;
    if (foto) {
      corpo = new FormData();
      Object.entries(dados).forEach(([chave, valor]) => corpo.append(chave, valor));
      corpo.append("foto_perfil", foto);
    }

    setEnviando(true);
    try {
      const atualizado = await api.usuarios.atualizar(usuario.id, corpo);
      setUsuario(atualizado);
      setV(doUsuario(atualizado));
      setFoto(null);
      setPrevia(null);
      setSucesso("Perfil atualizado com sucesso!");
    } catch (erro) {
      setErroGeral(erro.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="page">
      <div className="container hero">
        <Link to="/" className="link-action muted">
          ← Início
        </Link>
        <p className="eyebrow muted eyebrow-block">Estudante · {usuario.itinerario}</p>
        <h1 className="display-xl auth-title">Meu perfil</h1>

        <div className="profile-grid">
          <div className="avatar-col">
            <img src={previa || fileUrl(usuario.foto_perfil)} alt={`Foto de ${usuario.nome}`} className="avatar" />
            <Campo
              rotulo="Foto de perfil"
              id="foto_perfil"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={escolherFoto}
              erro={erros.foto}
              dica="JPEG, PNG ou WEBP, até 5 MB. Salva ao clicar em “Salvar alterações”."
            />
          </div>

          <div className="auth-card">
            <form className="form" onSubmit={salvar} noValidate>
              <Alerta tipo="sucesso">{sucesso}</Alerta>
              <Alerta>{erroGeral}</Alerta>
              <Campo rotulo="Nome completo" id="nome" value={v.nome} onChange={mudar("nome")} erro={erros.nome} maxLength={100} />
              <Campo rotulo="E-mail" id="email" type="email" value={v.email} onChange={mudar("email")} erro={erros.email} />
              <div className="form-row two">
                <Campo rotulo="Ano letivo" id="ano_letivo" type="number" value={v.ano_letivo} onChange={mudar("ano_letivo")} erro={erros.ano_letivo} />
                <Campo rotulo="Série / turma" id="serie_turma" value={v.serie_turma} onChange={mudar("serie_turma")} erro={erros.serie_turma} />
              </div>
              <Campo rotulo="Itinerário" id="itinerario" value={v.itinerario} onChange={mudar("itinerario")} erro={erros.itinerario} />
              <Campo
                rotulo="Expectativas pessoais"
                id="expectativas_pessoais"
                as="textarea"
                value={v.expectativas_pessoais}
                onChange={mudar("expectativas_pessoais")}
                erro={erros.expectativas_pessoais}
                maxLength={255}
                dica={`${v.expectativas_pessoais.length}/255 caracteres`}
              />
              <div className="form-actions">
                <button type="submit" className="btn" disabled={enviando}>
                  {enviando ? "Salvando..." : "Salvar alterações"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
