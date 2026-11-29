import { X } from "lucide-react";
import { useEffect, useState } from "react";

import { Alerta } from "./Avisos";

// Painel que sobe da parte de baixo da tela.
export function Modal({ aberto, aoFechar, sobretitulo, titulo, pequeno = false, estreito = false, children }) {
  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e) => e.key === "Escape" && aoFechar();
    window.addEventListener("keydown", aoTeclar);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = "";
    };
  }, [aberto, aoFechar]);

  if (!aberto) return null;

  return (
    <div className="overlay-root" role="dialog" aria-modal="true" aria-label={titulo}>
      <button aria-label="Fechar" onClick={aoFechar} className="fade-in overlay-back" />
      <div className="sheet sheet-rise">
        <div className={`sheet-inner${estreito ? " narrow" : ""}`}>
          <div className="sheet-handle" />
          <div className="sheet-head">
            <div>
              {sobretitulo && <p className="eyebrow muted">{sobretitulo}</p>}
              <h2 className={`display-xl sheet-title${pequeno ? " small" : ""}`}>{titulo}</h2>
            </div>
            <button onClick={aoFechar} aria-label="Fechar painel" className="pill pill-icon">
              <X size={20} />
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

// Confirmação de exclusão. aoConfirmar deve retornar uma Promise.
export function ModalConfirmar({ aberto, titulo, mensagem, aoFechar, aoConfirmar }) {
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  const confirmar = async () => {
    setEnviando(true);
    setErro("");
    try {
      await aoConfirmar();
    } catch (e) {
      setErro(e.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Modal aberto={aberto} aoFechar={aoFechar} sobretitulo="Confirmação" titulo={titulo} pequeno estreito>
      <div className="form">
        <p className="muted">{mensagem}</p>
        <Alerta>{erro}</Alerta>
        <div className="form-actions">
          <button type="button" className="btn btn-danger" onClick={confirmar} disabled={enviando}>
            {enviando ? "Excluindo..." : "Excluir"}
          </button>
          <button type="button" className="btn btn-outline" onClick={aoFechar} disabled={enviando}>
            Cancelar
          </button>
        </div>
      </div>
    </Modal>
  );
}
