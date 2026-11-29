// Rótulo + input/textarea/select + dica ou erro.
export default function Campo({ rotulo, id, erro, dica, as: Controle = "input", children, ...props }) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {rotulo}
      </label>
      <Controle id={id} name={id} className="input" aria-invalid={erro ? "true" : undefined} {...props}>
        {children}
      </Controle>
      {dica && !erro && <span className="field-hint">{dica}</span>}
      {erro && <span className="field-error">{erro}</span>}
    </div>
  );
}
