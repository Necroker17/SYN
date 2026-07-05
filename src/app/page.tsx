import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Enemigo from "@/components/Enemigo";
import Descubrimiento from "@/components/Descubrimiento";
import Mecanismo from "@/components/Mecanismo";
import DemoWow from "@/components/DemoWow";
import Honestidad from "@/components/Honestidad";
import PruebaSocial from "@/components/PruebaSocial";
import Founder from "@/components/Founder";
import Oferta from "@/components/Oferta";
import Faq from "@/components/Faq";
import Manifiesto from "@/components/Manifiesto";
import Cierre from "@/components/Cierre";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Enemigo />
        <Descubrimiento />
        <Mecanismo />
        <DemoWow />
        <Honestidad />
        <PruebaSocial />
        <Founder />
        <Oferta />
        <Faq />
        <Manifiesto />
        <Cierre />
      </main>
      <Footer />
    </>
  );
}
