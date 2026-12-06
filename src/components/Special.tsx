import { useEffect, useRef } from "react";
import { photo } from "../lib/photos";
import { products } from "../lib/products";
import { Link, goSection } from "../lib/router";
import { gsap, prefersReduced, ScrollTrigger } from "../lib/motion";
import { ArrowIcon } from "./Icons";
import { SafeImg } from "./ProductImage";

export default function Special() {
  const sec = useRef<HTMLElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const featured = products.find((p) => p.special) ?? products[0];

  useEffect(() => {
    if (prefersReduced() || !sec.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(img.current, { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1.4, ease: "power4.out", scrollTrigger: { trigger: sec.current, start: "top 70%", once: true } });
      gsap.fromTo(".sp-img", { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: "none", scrollTrigger: { trigger: sec.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".sp-line", { yPercent: 110, duration: 1, stagger: 0.12, ease: "power4.out", scrollTrigger: { trigger: sec.current, start: "top 65%", once: true } });
    }, sec);
    return () => ctx.revert();
  }, []);
  void ScrollTrigger;

  const showSpecial = () => {
    window.dispatchEvent(new CustomEvent("rm:showcase-tab", { detail: "special" }));
    goSection("destaques");
  };

  return (
    <section ref={sec} id="edicoes" className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-black" aria-labelledby="t-edicoes">
      <div ref={img} className="absolute inset-y-0 right-0 -z-10 w-full md:w-[78%]">
        <div className="sp-img absolute inset-0">
          <SafeImg src={photo("special")} alt="Fotografia ilustrativa de uma miniatura de supercarro vermelho sobre o asfalto" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-black/10" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" aria-hidden="true" />
      </div>
      <div className="absolute inset-y-0 left-[8%] -z-10 hidden w-24 -skew-x-[18deg] bg-gradient-to-b from-[#f02b24] to-[#7d0606] opacity-80 md:block" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-[1400px] gap-12 px-4 py-24 md:px-8 lg:grid-cols-[1.35fr_.65fr] lg:items-end">
        <div>
          <p className="kicker" data-reveal>07 — Edições especiais</p>
          <h2 id="t-edicoes" className="mt-5 font-display text-[clamp(2rem,4.5vw,4.6rem)] uppercase leading-[.94] tracking-[-.005em]">
            {["Nem toda máquina", "foi feita para", "passar", "despercebida."].map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[.08em]">
                <span className={`sp-line block ${i === 3 ? "text-[#f02b24]" : i === 2 ? "metal-text" : ""}`}>{l}</span>
              </span>
            ))}
          </h2>
          <div className="mt-9 flex flex-wrap gap-3" data-reveal>
            <button onClick={showSpecial} className="btn-red">Ver edições especiais <ArrowIcon width={16} /></button>
            <Link to="/catalogo?ord=new" className="btn-ghost">Lançamentos no catálogo</Link>
          </div>
        </div>

        <aside className="frame chamfer max-w-md lg:ml-auto" data-reveal="right" aria-label="Miniatura em destaque">
          <div className="inner chamfer bg-black/60 p-6 backdrop-blur-sm">
            <p className="font-tech text-[.68rem] uppercase tracking-[.3em] text-[#f02b24]">Em destaque · demonstrativo</p>
            <h3 className="mt-2 font-tech text-2xl font-bold uppercase leading-tight">{featured.name}</h3>
            <p className="mt-1 font-tech text-xs uppercase tracking-[.2em] text-[#b8bcc2]">{featured.maker} · Escala {featured.scale}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#b8bcc2]">{featured.description}</p>
            <Link to={`/produto/${featured.slug}`} className="btn-ghost mt-5 w-full">Ver detalhes</Link>
            <p className="mt-4 text-[.7rem] leading-snug text-white/40">Peças marcadas como edição especial são demonstrativas. Raridade, tiragem e disponibilidade serão confirmadas pela loja.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
