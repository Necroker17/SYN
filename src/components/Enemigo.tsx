"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./Reveal";
import Mark from "./Mark";

gsap.registerPlugin(ScrollTrigger);

const WORDS = [
  "TradingView", "Telegram", "YouTube", "Discord", "Twitter/X", "Noticias",
  "RSI", "MACD", "Otro grupo de señales", "Bollinger", "La operación anterior",
  "Otro mentor", "FOMO", "Overtrading",
];

const STATS = [
  { n: "39.4%", l: "Autosabotaje emocional — miedo, venganza, cerrar antes de tiempo" },
  { n: "27.3%", l: "Sobre-operativa — entrar por aburrimiento o necesidad" },
  { n: "21.2%", l: "Falta de tiempo para analizar los gráficos del día" },
];

export default function Enemigo() {
  const stageRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const finalRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const finalEl = finalRef.current;
    if (!stage || !finalEl) return;

    const ctx = gsap.context(() => {
      const chips = chipRefs.current.filter(Boolean) as HTMLSpanElement[];
      const w = stage.offsetWidth;
      const h = stage.offsetHeight;
      const spread = Math.min(w, h) * 0.42;

      const positions = chips.map((_, i) => {
        const angle = (i / chips.length) * Math.PI * 2 + Math.random() * 0.6;
        const radius = spread * (0.45 + Math.random() * 0.55);
        return {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          rot: (Math.random() - 0.5) * 30,
        };
      });

      gsap.set(chips, { x: 0, y: 0, opacity: 0, scale: 0.7, rotate: 0 });
      gsap.set(finalEl, { opacity: 0, scale: 0.85 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "+=2200",
          scrub: 0.8,
          pin: true,
        },
      });

      tl.to(chips, {
        opacity: 0.75,
        scale: 1,
        x: (i) => positions[i].x,
        y: (i) => positions[i].y,
        rotate: (i) => positions[i].rot,
        duration: 1,
        stagger: { each: 0.045, from: "random" },
        ease: "power2.out",
      })
        .to(chips, {
          x: (i) => positions[i].x + (Math.random() - 0.5) * 40,
          y: (i) => positions[i].y + (Math.random() - 0.5) * 40,
          rotate: (i) => positions[i].rot * 1.6,
          duration: 1.1,
          stagger: { each: 0.02, from: "random" },
          ease: "sine.inOut",
        })
        .to(
          chips,
          {
            opacity: 0,
            scale: 0.5,
            x: 0,
            y: 0,
            duration: 0.7,
            stagger: { each: 0.015, from: "center" },
            ease: "power2.in",
          }
        )
        .to(
          finalEl,
          { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
          "-=0.3"
        )
        .to(finalEl, { opacity: 1, duration: 0.4 });
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <section className="enemigo" id="enemigo">
      <div ref={stageRef} className="noise-stage">
        {WORDS.map((word, i) => (
          <span
            key={word}
            ref={(el) => {
              chipRefs.current[i] = el;
            }}
            className="noise-chip"
          >
            {word}
          </span>
        ))}
        <div ref={finalRef} className="noise-final">
          <Mark size={46} animate={false} />
          <h3>Synapse</h3>
          <p>Una sola alerta.</p>
        </div>
      </div>

      <div className="wrap">
        <Reveal className="head center" as="div">
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            el enemigo
          </div>
          <h2 className="center">El enemigo nunca fue el mercado.</h2>
          <p className="center">
            Fue el ruido. El gráfico. Telegram. YouTube. Discord. Las noticias. La
            operación anterior. El miedo de perder otra oportunidad. Todo compite
            por una sola cosa: tu atención.
          </p>
        </Reveal>

        <div className="stat-row">
          {STATS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="stat">
                <div className="n">{s.n}</div>
                <div className="l">{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="closer">
            Ninguno de 33 traders reales dijo <em>&ldquo;me faltan indicadores.&rdquo;</em>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
