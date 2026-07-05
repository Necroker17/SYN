"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ease } from "@/lib/tokens";
import PhoneMockup from "./PhoneMockup";
import WhatsAppNotification from "./WhatsAppNotification";
import TradeCard from "./TradeCard";

const NeuronCore = dynamic(() => import("./NeuronCore"), { ssr: false });

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="aurora" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="kicker"
      >
        No necesitas otro indicador.
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: ease.out }}
      >
        Necesitas un sistema operativo <em>para decidir.</em>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="neuron-stage"
      >
        <NeuronCore className="w-full h-full" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.9, ease: ease.out }}
      >
        <PhoneMockup size="small">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            <WhatsAppNotification preview="XAUUSD · Compra · Riesgo $3.50" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2 }}
          >
            <TradeCard
              pair="XAU/USD"
              rows={[
                { label: "Entrada", value: "3358.40" },
                { label: "Stop Loss", value: "3354.90" },
                { label: "Riesgo (0.01 lote)", value: "$3.50" },
                { label: "TP1", value: "3364.20", accent: "success" },
              ]}
              note="⚙ Break-even automático al alcanzar TP1"
            />
          </motion.div>
        </PhoneMockup>
      </motion.div>

      <motion.p
        className="decide"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 2.4 }}
      >
        ¿La ejecuto o no? <span>Cinco segundos. No cinco horas.</span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 2.6 }}
        style={{ marginTop: 36 }}
      >
        <a className="btn" href="#inversion">
          Empezar mi prueba de 7 días
        </a>
      </motion.div>

      <div className="principles">
        <span>Sin configuración compleja</span>
        <span>Sin tarjeta</span>
        <span>Sin compromiso</span>
      </div>

      <div className="scroll-cue">
        <span>Scroll</span>
        <span className="line" />
      </div>
    </section>
  );
}
