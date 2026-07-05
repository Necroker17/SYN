import Reveal from "./Reveal";

export default function Descubrimiento() {
  return (
    <section id="descubrimiento">
      <div className="wrap-n">
        <Reveal className="head">
          <div className="eyebrow">el descubrimiento</div>
          <h2>¿Y si nunca fue un problema de estrategia?</h2>
        </Reveal>

        <div className="discover-grid">
          <Reveal>
            <div className="discover-card">
              <h4>Lo que crees</h4>
              <p>
                Pruebas una estrategia. Después otra. Cambias de indicadores, de
                temporalidad, de mentor. Durante unos días parece funcionar — hasta
                que vuelves a mover el stop, entrar antes, salir demasiado pronto.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="discover-card hi">
              <h4>Lo que descubrimos hablando con traders reales</h4>
              <p>
                La mayoría sabía exactamente qué debía hacer. Lo difícil era
                hacerlo cuando había dinero en juego. El problema no aparecía
                antes de abrir la operación — aparecía exactamente en el momento
                de decidir.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <p className="bigq">
            Ya no necesitas aprender más.{" "}
            <em style={{ color: "var(--purple-2)", fontStyle: "normal" }}>
              Necesitas decidir mejor.
            </em>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
