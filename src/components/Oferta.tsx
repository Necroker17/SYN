import Reveal from "./Reveal";

const PLANS = [
  { name: "Trimestral", price: "$119", per: "3 meses" },
  { name: "Semestral", price: "$197", per: "6 meses · $32.83/mes", hi: true },
  { name: "Anual", price: "$299", per: "+3 meses gratis · $24.94/mes" },
];

export default function Oferta() {
  return (
    <section id="inversion">
      <div className="wrap">
        <Reveal className="head center">
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            la inversión
          </div>
          <h2 className="center">La pregunta no es cuánto cuesta Synapse.</h2>
        </Reveal>

        <Reveal>
          <p className="frame-cost">
            La pregunta es cuánto te está costando seguir tomando decisiones
            impulsivas. Una entrada perseguida por FOMO, un stop movido por
            miedo — ninguna parece grave cuando ocurre. Todas dejan la misma
            factura: <b>capital, tiempo y confianza.</b>
          </p>
        </Reveal>

        <Reveal>
          <div className="offer-fee">
            <div>
              <h3>Performance Fee</h3>
              <p className="desc">
                Compartes el 50% del profit generado. Si no ganas, no pagas
                nada — ni a nosotros, ni de tu bolsillo.
              </p>
            </div>
            <div className="fee-figure">
              <div className="big">0 USD</div>
              <div className="small">costo de entrada</div>
            </div>
          </div>
        </Reveal>

        <div className="plans">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <div className={`plan${p.hi ? " hi" : ""}`}>
                {p.hi && <span className="tag">Más elegido</span>}
                <h5>{p.name}</h5>
                <div className="price">{p.price}</div>
                <div className="per">{p.per}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="plans-note">Te quedas con el 100% de lo que generes.</p>

        <div className="center-btn" style={{ display: "flex", justifyContent: "center", marginTop: 48 }}>
          <a className="btn" href="#faq">
            Empezar mi prueba de 7 días
          </a>
        </div>
        <p
          style={{
            textAlign: "center",
            marginTop: 30,
            fontSize: 13,
            color: "var(--faint)",
            maxWidth: 480,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Si después de leer todo esto aún no estás seguro, no te registres hoy.
          Guarda esta página. Vuelve cuando tenga sentido para ti.
        </p>
      </div>
    </section>
  );
}
