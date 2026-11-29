import { FileText } from "lucide-react";

import { fileUrl } from "../services/api";

// Um projeto com as mídias dele e as ações de editar/excluir/anexar.
export default function ItemProjeto({ projeto, midias, legenda, aoEditar, aoExcluir, aoAdicionarMidia, aoTrocarMidia, aoExcluirMidia }) {
  return (
    <div className="project-item">
      {legenda && <p className="eyebrow muted">{legenda}</p>}
      <h4 className="project-name">{projeto.titulo}</h4>
      <p className="topic-text filled">{projeto.descricao_atividades}</p>

      {midias.length > 0 && (
        <div className="media-grid">
          {midias.map((m) => {
            const url = fileUrl(m.url_arquivo);
            const pdf = /\.pdf$/i.test(m.url_arquivo);
            return (
              <div key={m.id_midia} className="media-item">
                <a href={url} target="_blank" rel="noreferrer" aria-label={pdf ? "Abrir PDF" : "Abrir imagem"}>
                  {pdf ? (
                    <div className="media-thumb">
                      <FileText size={28} />
                      PDF
                    </div>
                  ) : (
                    <img className="media-thumb" src={url} alt="Mídia do projeto" loading="lazy" />
                  )}
                </a>
                <div className="media-actions">
                  <button type="button" className="link-action" onClick={() => aoTrocarMidia(m)}>
                    Trocar
                  </button>
                  <button type="button" className="link-action link-danger" onClick={() => aoExcluirMidia(m)}>
                    Excluir
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="item-actions">
        <button type="button" className="link-action" onClick={aoAdicionarMidia}>
          + Adicionar arquivo
        </button>
        <button type="button" className="link-action" onClick={aoEditar}>
          Editar
        </button>
        <button type="button" className="link-action link-danger" onClick={aoExcluir}>
          Excluir
        </button>
      </div>
    </div>
  );
}
