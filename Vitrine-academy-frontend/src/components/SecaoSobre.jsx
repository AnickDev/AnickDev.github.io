const tracos = [
  ["Teorias que", "Estudei"],
  ["Debates em", "Sala"],
  ["Conceitos na", "Prática"],
  ["Projetos que", "Construí"],
  ["Erros que me", "Ensinaram"],
  ["Pontes entre", "Disciplinas"],
  ["Escola para", "a Vida"],
];

const sobre = [
  { t: "Formação", d: "Ensino médio no SESI e curso técnico no SENAI, em paralelo." },
  { t: "Método", d: "Anotar, testar, errar, corrigir e documentar cada etapa." },
  { t: "Objetivo", d: "Transformar o que aprendi em projetos concretos e úteis." },
];

// Faixa cinza com o letreiro e os três textos "Um pouco mais".
export default function SecaoSobre() {
  return (
    <section className="surface-section">
      <div className="container surface-inner">
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <span key={k} className="marquee-group">
                {tracos.map(([a, b]) => (
                  <p key={a} className="trait">
                    {a}
                    <br />
                    {b}
                  </p>
                ))}
              </span>
            ))}
          </div>
        </div>

        <p className="eyebrow muted mt-14">Um pouco mais</p>
        <div className="about-grid">
          {sobre.map((item) => (
            <div key={item.t}>
              <h3 className="about-title">{item.t}</h3>
              <p className="about-text">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
