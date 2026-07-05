"use client";

import dynamic from "next/dynamic";
import Reveal from "./Reveal";

const NeuronCore = dynamic(() => import("./NeuronCore"), { ssr: false });

export default function Cierre() {
  return (
    <section className="cierre" id="cierre">
      <div className="cierre-neuron" aria-hidden="true">
        <NeuronCore interactive={false} dim />
      </div>
      <div className="wrap-n inner">
        <Reveal>
          <p className="slogan">
            No es que acierte más.
            <br />
            <em>Es que decido distinto.</em>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="tag">
            El mercado seguirá siendo incierto. Eso nunca cambiará. Lo que sí
            puede cambiar es la forma en la que decides enfrentarte a él.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="center-btn">
            <a className="btn" href="#faq">
              Empieza tu prueba de 7 días
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="last">
            <b>Con matemática.</b> No con emociones.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
