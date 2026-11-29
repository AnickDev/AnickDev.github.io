import { useEffect, useRef } from "react";

// Desfoca levemente o bloco conforme ele sai da tela ao rolar (efeito do protótipo).
export default function EfeitoBlur({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const atualizar = () => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / (r.height * 0.8)));
      el.style.filter = p > 0.01 ? `blur(${p * 3}px)` : "none";
      el.style.opacity = String(1 - p * 0.35);
    };
    const aoRolar = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} style={{ willChange: "filter, opacity" }}>
      {children}
    </div>
  );
}
