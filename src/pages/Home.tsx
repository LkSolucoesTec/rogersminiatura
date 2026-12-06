import { useEffect, useRef } from "react";
import BrandBanner from "../components/BrandBanner";
import Hero from "../components/Hero";
import Differentials from "../components/Differentials";
import Categories from "../components/Categories";
import Brands from "../components/Brands";
import Showcase from "../components/Showcase";
import Scales from "../components/Scales";
import Special from "../components/Special";
import Universe from "../components/Universe";
import About from "../components/About";
import HowToBuy from "../components/HowToBuy";
import { useReveal } from "../lib/motion";

export default function Home({ search }: { search: string }) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  useEffect(() => {
    document.title = "Roger's Miniaturas — Grandes paixões. Pequenas escalas.";
    const s = new URLSearchParams(search).get("s");
    if (!s) return;
    const t = window.setTimeout(() => document.getElementById(s)?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    return () => window.clearTimeout(t);
  }, [search]);

  return (
    <main ref={ref} id="conteudo" tabIndex={-1}>
      <Hero />
      <Differentials />
      <Categories />
      <Brands />
      <Showcase />
      <Scales />
      <Special />
      <BrandBanner />
      <Universe />
      <About />
      <HowToBuy />
    </main>
  );
}
