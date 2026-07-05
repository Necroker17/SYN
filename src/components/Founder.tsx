import Reveal from "./Reveal";

const COMMITMENTS = [
  "Nunca ocultaremos operaciones perdedoras.",
  "Nunca inflaremos estadísticas.",
  "Nunca inventaremos cupos.",
  "Nunca prometeremos rentabilidades garantizadas.",
  "Nunca usaremos la IA como argumento vacío.",
  "Nunca construiremos el producto para vender más a costa de decidir peor.",
];

export default function Founder() {
  return (
    <section id="founder">
      <div className="wrap-n">
        <Reveal>
          <div className="founder-card">
            <div className="eyebrow" style={{ justifyContent: "center" }}>
              founder access
            </div>
            <h2 style={{ marginBottom: 22 }}>
              El acceso limitado no existe para crear urgencia.
            </h2>
            <p className="why">
              Existe para proteger la experiencia. Cada trader que aceptamos
              recibe la misma señal, en el mismo segundo — si el grupo crece sin
              límite, esa ventaja de tiempo desaparece para todos. Si hoy ves
              cuatro plazas, es porque realmente quedan cuatro. Cuando sean dos,
              verás dos.
            </p>
            <div className="cupos">4 cupos Founder disponibles</div>
            <br />
            <a className="btn" href="#inversion">
              Ver planes y disponibilidad
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="letter">
            <h4>Nuestro compromiso de honestidad</h4>
            <p className="intro">
              Si algún día Synapse deja de cumplir cualquiera de estos
              principios, preferimos que canceles tu suscripción.
            </p>
            <ul>
              {COMMITMENTS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="close">
              Si algún día rompemos alguno de esos compromisos, Synapse habrá
              dejado de ser Synapse.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
