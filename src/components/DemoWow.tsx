"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import PhoneMockup from "./PhoneMockup";
import WhatsAppNotification from "./WhatsAppNotification";

function MiniRow({ label, value, accent }: { label: string; value: string; accent?: "success" }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        color: "var(--dim)",
        padding: "7px 2px",
        borderTop: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <span>{label}</span>
      <b style={{ color: accent === "success" ? "var(--success)" : "#fff", fontWeight: 500 }}>{value}</b>
    </div>
  );
}

const STEPS = [
  {
    content: (
      <div style={{ marginTop: 8 }}>
        <WhatsAppNotification preview="XAUUSD · COMPRA" />
      </div>
    ),
  },
  {
    content: (
      <div style={{ marginTop: 10 }}>
        <MiniRow label="Entrada" value="3358.40" />
        <MiniRow label="Stop" value="3354.90" />
        <MiniRow label="Riesgo" value="$3.50" />
      </div>
    ),
    glow: false,
  },
  {
    content: (
      <div style={{ marginTop: 10 }}>
        <MiniRow label="TP1 alcanzado" value="✓" accent="success" />
        <MiniRow label="Stop movido a" value="entrada" accent="success" />
        <MiniRow label="Riesgo actual" value="$0" accent="success" />
      </div>
    ),
    on: true,
  },
];

export default function DemoWow() {
  return (
    <section id="wow">
      <div className="wrap-n">
        <Reveal className="head center">
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            así se ve
          </div>
          <h2 className="center">No se explica. Se vive.</h2>
        </Reveal>

        <div className="wow-seq">
          {STEPS.flatMap((step, i) => {
            const nodes = [
              <motion.div
                key={`phone-${i}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.3 }}
              >
                <PhoneMockup size="small">{step.content}</PhoneMockup>
              </motion.div>,
            ];
            if (i < STEPS.length - 1) {
              nodes.push(
                <motion.span
                  key={`arrow-${i}`}
                  className="seq-arrow"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.3 + 0.2 }}
                >
                  →
                </motion.span>
              );
            }
            return nodes;
          })}
        </div>

        <Reveal>
          <p className="wow-line">Ya no había nada que decidir.</p>
        </Reveal>
      </div>
    </section>
  );
}
