import Reveal from "./Reveal";

const QUOTES = [
  {
    before:
      "Abría cinco gráficos antes de tomar una operación. Buscaba una confirmación más. Y otra. Cuando por fin entraba, el movimiento ya había empezado.",
    now: "Ahora recibo una alerta, reviso el contexto, ejecuto — y sigo con mi día.",
  },
  {
    before:
      "Cada vez que una operación iba unos puntos en contra, movía el stop. Siempre encontraba una razón. Terminaba perdiendo más de lo que había aceptado al entrar.",
    now: "Ahora el riesgo viene definido, y el break-even hace lo que yo antes intentaba hacer emocionalmente.",
  },
];

export default function PruebaSocial() {
  return (
    <section id="prueba-social">
      <div className="wrap">
        <Reveal className="head">
          <div className="eyebrow">el patrón</div>
          <h2>Lo más valioso que hemos escuchado nunca no fue &ldquo;gané dinero&rdquo;.</h2>
          <p>
            Fue &ldquo;volví a seguir mi plan&rdquo;. Encontramos este patrón hablando con
            traders reales antes de construir Synapse — no buscábamos validar una
            idea, buscábamos encontrar un problema.
          </p>
        </Reveal>

        <div className="quotes">
          {QUOTES.map((q, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="quote-card">
                <div className="before">antes</div>
                <p>{q.before}</p>
                <p className="now">{q.now}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="illustrative-note">
          Patrones reales de conversaciones con traders — en espera de casos
          verificados con nombre y autorización antes de publicarse como
          testimonios.
        </p>
      </div>
    </section>
  );
}
