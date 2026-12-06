import { useEffect, useRef, useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "../lib/products";
import { Link } from "../lib/router";
import { gsap, prefersReduced } from "../lib/motion";
import { ArrowIcon } from "./Icons";

const tabs = [
  { id: "featured", label: "Destaques", pick: (p: (typeof products)[number]) => p.featured },
  { id: "new", label: "Novidades", pick: (p: (typeof products)[number]) => p.isNew },
  { id: "special", label: "Edições especiais", pick: (p: (typeof products)[number]) => p.special },
] as const;

export default function Showcase() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("featured");
  const grid = useRef<HTMLDivElement>(null);
  const list = products.filter(tabs.find((t) => t.id === tab)!.pick).slice(0, 6);

  useEffect(() => {
    const on = (e: Event) => setTab((e as CustomEvent<typeof tab>).detail);
    window.addEventListener("rm:showcase-tab", on);
    return () => window.removeEventListener("rm:showcase-tab", on);
  }, []);

  useEffect(() => {
    if (prefersReduced() || !grid.current) return;
    const ctx = gsap.context(() => gsap.fromTo(grid.current!.children, { opacity: 0, y: 40, rotateX: 8 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.7, stagger: 0.08, ease: "power3.out", clearProps: "transform" }), grid);
    return () => ctx.revert();
  }, [tab]);

  return (
    <section id="destaques" className="relative px-4 py-20 md:px-8 md:py-28" aria-labelledby="t-destaques">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(181,9,9,.22),transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1300px]">
        <div className="flex flex-wrap items-end justify-between gap-8" data-reveal>
          <div>
            <p className="kicker">05 — Destaques da garagem</p>
            <h2 id="t-destaques" className="h-section mt-3 max-w-3xl">Máquinas que merecem um lugar na sua <span className="text-[#f02b24]">coleção.</span></h2>
          </div>
          <div role="tablist" aria-label="Seleção de miniaturas" className="flex flex-wrap gap-1 font-tech text-xs font-bold uppercase tracking-[.18em]">
            {tabs.map((t) => (
              <button key={t.id} role="tab" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls="showcase-panel" onClick={() => setTab(t.id)} className={`chamfer-sm min-h-[44px] px-5 transition ${tab === t.id ? "bg-[#f02b24] text-white" : "border border-white/15 text-[#b8bcc2] hover:border-white/50 hover:text-white"}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div ref={grid} id="showcase-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1200 }}>
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        {list.length === 0 && <p className="mt-10 text-[#b8bcc2]">Nenhuma miniatura nesta seleção por enquanto.</p>}

        <div className="mt-14 flex flex-col items-center gap-3 text-center" data-reveal>
          <Link to="/catalogo" className="btn-red">Ver catálogo completo <ArrowIcon width={16} /></Link>
          <p className="font-tech text-[.68rem] uppercase tracking-[.22em] text-white/40">Catálogo demonstrativo · preços e disponibilidade ilustrativos</p>
        </div>
      </div>
    </section>
  );
}
