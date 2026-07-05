import Reveal from "./Reveal";

const TIMELINE = [
  {
    time: "Minuto 1",
    title: "Un mensaje. Simple, directo.",
    body: "No un correo perdido entre promociones, no una plataforma complicada. Ya estás dentro.",
  },
  {
    time: "Antes de la primera señal",
    title: "Ves el historial real, sin filtrar",
    body: "Las operaciones buenas y las malas, antes de que llegue tu primera alerta. La confianza se construye antes de necesitarla, no después.",
  },
  {
    time: "Si gana",
    title: "El break-even ocurre solo",
    body: "No decides si proteger beneficios. No luchas contra la tentación de mover el stop. Simplemente ocurre.",
  },
  {
    time: "Si pierde",
    title: "Sin dramatizar, sin excusas",
    body: '"Era una posibilidad desde que se abrió. El riesgo ya estaba definido. No cambia nuestro proceso. Esperamos la siguiente oportunidad."',
  },
  {
    time: "24 horas",
    title: "Preguntamos por el proceso, no el resultado",
    body: "🟢 Claro · 🟡 Tengo dudas · 🔴 Necesito ayuda. Eso nos importa más que una operación individual.",
  },
];

export default function Honestidad() {
  return (
    <section className="honest" id="trial">
      <div className="wrap-n">
        <Reveal className="head center">
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            honestidad radical
          </div>
          <h2 className="center">¿Qué hace Synapse cuando pierde?</h2>
        </Reveal>

        <Reveal>
          <p className="qbig">
            Perder no es una posibilidad. Es una certeza. Toda estrategia seria
            pierde — la diferencia está en lo que ocurre después.
          </p>
        </Reveal>

        <div className="timeline-v">
          {TIMELINE.map((item, i) => (
            <Reveal key={item.time} delay={i * 0.06}>
              <div className="tl-item">
                <div className="tl-time">{item.time}</div>
                <div className="tl-body">
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="fallback-note">
            Si durante tus primeras horas no llega ninguna alerta en vivo, no la
            inventamos. Te mostramos operaciones reales recientes, paso a paso,
            como si estuvieran ocurriendo en ese momento.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
