"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const NODES = [
  { icon: "📈", label: "Mercado" },
  { icon: "🧠", label: "IA" },
  { icon: "🎯", label: "Filtro" },
  { icon: "💬", label: "WhatsApp" },
  { icon: "🛡", label: "Break-even" },
  { icon: "🙋", label: "Operador" },
];

const CT_ROWS = [
  ["¿Entro o espero?", "Punto de entrada definido"],
  ["¿Dónde pongo el stop?", "Stop definido"],
  ["¿Cuánto arriesgo?", "Riesgo calculado en USD"],
  ["¿Protejo beneficios?", "Break-even preparado"],
  ["¿Qué hago ahora?", "Ejecutar o dejar pasar"],
];

export default function Mecanismo() {
  return (
    <section className="mech" id="mecanismo">
      <div className="wrap-n">
        <Reveal className="head center">
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            cómo funciona
          </div>
          <h2 className="center">No construimos otro software de señales.</h2>
          <p className="center">
            Construimos un Sistema Operativo de Decisión. Uno intenta decirte qué
            comprar. El otro te devuelve la claridad para decidir con la cabeza
            fría.
          </p>
        </Reveal>

        <Reveal>
          <p className="pre-mech">
            No necesitas entender el algoritmo. Solo necesitas entender qué
            cambia en tu forma de decidir.
          </p>
        </Reveal>

        <div className="mech-diagram">
          {NODES.map((node, i) => (
            <div key={node.label} style={{ display: "contents" }}>
              <motion.div
                className="mech-node"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div className="dot">{node.icon}</div>
                <span>{node.label}</span>
              </motion.div>
              {i < NODES.length - 1 && (
                <motion.div
                  className="mech-connector"
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.12 + 0.08 }}
                />
              )}
            </div>
          ))}
        </div>

        <Reveal>
          <div className="compare-table">
            <div className="ct-row">
              <div className="ct-cell head">Sin Synapse</div>
              <div className="ct-cell head">Con Synapse</div>
            </div>
            {CT_ROWS.map((row) => (
              <div className="ct-row" key={row[0]}>
                <div className="ct-cell">{row[0]}</div>
                <div className="ct-cell">{row[1]}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <p className="refrain" style={{ marginTop: 36 }}>
            Cinco segundos. Cinco decisiones menos. <b>Con matemática. No con emociones.</b>
          </p>
        </Reveal>

        <div className="two-traders">
          <Reveal>
            <div className="tcard a">
              <h5>Trader 1 — misma estrategia</h5>
              <ol>
                <li>Abre cinco gráficos</li>
                <li>Busca confirmaciones</li>
                <li>Lee opiniones</li>
                <li>Entra tarde</li>
                <li>Mueve el stop</li>
                <li>Sale antes del objetivo</li>
              </ol>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="tcard b">
              <h5>Trader 2 — misma estrategia</h5>
              <ol>
                <li>Recibe una alerta</li>
                <li>Comprueba que coincide con su plan</li>
                <li>Ejecuta</li>
                <li>Continúa con su día</li>
              </ol>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <p className="closer">
            Ninguno tenía mejor estrategia. Lo único distinto fue{" "}
            <em>el número de decisiones que tuvo que tomar.</em>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
