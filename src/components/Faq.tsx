"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";

const FAQS: [string, string][] = [
  [
    "¿Y si la primera operación pierde?",
    "Puede pasar, y tarde o temprano pasará — ningún sistema serio gana todas las operaciones. La diferencia es que aquí no lo escondemos. Juzgamos el proceso por su consistencia a lo largo del tiempo, no por una sola entrada.",
  ],
  [
    "¿Necesito experiencia para usar Synapse?",
    "No. Necesitas entender cómo ejecutar una operación, nada más. Si estás empezando, puedes vivir todo el trial en cuenta demo — no queremos que aprendas bajo presión.",
  ],
  [
    "¿Tengo que operar todas las señales?",
    "No, nunca. Synapse informa, no obliga. Si una operación no encaja con tu plan, la dejas pasar — operar menos también es buena gestión.",
  ],
  [
    "¿Y si no llega ninguna alerta durante mi trial?",
    "Puede ocurrir — el mercado no genera oportunidades porque alguien empezó una prueba, y nosotros no las inventamos. Te mostramos operaciones reales recientes, explicadas paso a paso.",
  ],
  [
    "¿Por qué no muestran solo las operaciones ganadoras?",
    "Porque dejaríamos de ser Synapse. Las operaciones positivas y negativas forman parte del mismo sistema — ocultar unas para mostrar otras rompería exactamente lo que intentamos construir.",
  ],
  [
    "¿Quién verifica estas métricas?",
    "Estamos incorporando verificación externa del historial completo. Hoy puedes revisar el registro operación por operación directamente en el grupo, sin resumen editado.",
  ],
  [
    "¿Es lo mismo que otro “Synapse AI” que vi en internet?",
    "No. No hay relación con otras plataformas que usan un nombre similar. Nuestro diferencial es el mecanismo concreto: alerta con riesgo calculado y break-even automático, no una promesa genérica de “IA”.",
  ],
  [
    "¿Qué hace diferente a Synapse?",
    "No es la IA, ni WhatsApp, ni el break-even por separado — todo eso puede copiarse. Lo difícil de copiar es la filosofía: mientras otros dan más información, nosotros quitamos la que sobra.",
  ],
  [
    "¿Synapse garantiza resultados?",
    "No — y cualquiera que los garantice debería hacerte desconfiar. Lo que sí hacemos es proteger el capital, reducir el ruido y ayudarte a operar con un proceso consistente.",
  ],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq">
      <div className="wrap-n">
        <Reveal className="head">
          <div className="eyebrow">preguntas que ya te hiciste</div>
          <h2>Lo que probablemente estás pensando ahora.</h2>
        </Reveal>

        <Reveal>
          <div>
            {FAQS.map(([q, a], i) => {
              const isOpen = open === i;
              return (
                <div className="faq-item" key={q}>
                  <button
                    className="faq-q"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span>{q}</span>
                    <motion.span
                      className="x"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq-a"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                      >
                        <p>{a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
