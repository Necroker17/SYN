import Reveal from "./Reveal";

export default function Manifiesto() {
  return (
    <section className="manifest" id="manifiesto">
      <div className="wrap-n">
        <Reveal>
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            en qué creemos
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <p>
            No competimos con otro indicador. Competimos con el ruido — el que
            te dice que abras un gráfico más, que sigas a un gurú más, que
            entres una vez más aunque ya sabías que no debías.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p>
            El mercado no te vence porque sea impredecible. Te vence porque te
            da más información de la que puedes procesar objetivamente en el
            momento exacto en que más presión sientes. Y cuando el contexto se
            pierde, lo que decide ya no es tu técnica: es el miedo, la venganza
            o el aburrimiento.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p>
            <b>
              No prometemos que vas a acertar siempre. Prometemos que vas a
              decidir con matemática, no con emociones.
            </b>
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="final">
            Con matemática. No con emociones.
            <br />
            Ese es Synapse.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
