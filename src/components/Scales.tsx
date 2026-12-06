import { useState } from "react";
import mustangImage from "../assets/hero/ford-mustang-shelby-gt500.webp";
import { products, scaleLengthCm, scalesInCatalog } from "../lib/products";
import { Link } from "../lib/router";
import { ArrowIcon } from "./Icons";

const CM = 28; // comprimento da régua em cm

export default function Scales() {
  const scales = scalesInCatalog();
  const [sel, setSel] = useState(scales.includes("1:64") ? "1:64" : scales[0]);
  const list = products.filter((p) => p.scale === sel);
  const len = scaleLengthCm(sel);
  const w = (len / CM) * 100;

  return (
    <section id="escalas" className="relative overflow-hidden border-y border-white/10 bg-[#0c0c0d] px-4 py-20 md:px-8 md:py-28" aria-labelledby="t-escalas">
      <div className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "48px 48px" }} aria-hidden="true" />
      <div className="relative mx-auto max-w-[1300px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end" data-reveal>
          <div>
            <p className="kicker">06 — Explore por escala</p>
            <h2 id="t-escalas" className="h-section mt-3">Do palmo à <span className="text-[#f02b24]">polegada</span></h2>
            <p className="mt-4 max-w-xl text-[#b8bcc2]">Escolha uma escala e compare o comprimento proporcional da miniatura sobre a régua (representação ilustrativa, não em tamanho físico real). Referência: um carro de 4,5 metros de comprimento.</p>
          </div>
          <div className="text-left lg:text-right" aria-live="polite">
            <p className="font-wide text-[clamp(3rem,9vw,7rem)] leading-none metal-text">{sel}</p>
            <p className="mt-2 font-tech text-sm uppercase tracking-[.25em] text-[#b8bcc2]">≈ {len.toFixed(1).replace(".", ",")} cm de comprimento</p>
          </div>
        </div>

        {/* seletor de escalas */}
        <div role="radiogroup" aria-label="Escala" className="relative z-10 mt-10 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {scales.map((s) => {
            const n = products.filter((p) => p.scale === s).length;
            return (
              <button key={s} role="radio" aria-checked={sel === s} onClick={() => setSel(s)} className={`chamfer-sm relative min-h-[64px] px-3 py-3 text-left transition ${sel === s ? "bg-[#f02b24] text-white" : "border border-white/15 bg-white/[.03] text-[#d8dade] hover:border-white/50"}`}>
                <span className="block font-wide text-lg">{s}</span>
                <span className={`block font-tech text-[.62rem] uppercase tracking-[.2em] ${sel === s ? "text-white/85" : "text-[#7d8188]"}`}>{n} {n === 1 ? "item" : "itens"}</span>
              </button>
            );
          })}
        </div>

        {/* régua técnica */}
        <div className="relative mx-auto mt-14 w-full max-w-[560px]">
          <div className="relative isolate aspect-[2/1] overflow-hidden">
            <div className="pointer-events-none absolute bottom-0 left-0 will-change-[width] motion-reduce:!transition-none" style={{ width: `${w}%`, transition: "width .9s cubic-bezier(.2,.7,.2,1)" }}>
              <img src={mustangImage} className="block h-auto w-full object-contain" alt={`Mustang ilustrativo na escala ${sel}`} draggable={false} loading="lazy" />
            </div>
            <div className="pointer-events-none absolute bottom-0 h-full motion-reduce:!transition-none border-r border-dashed border-[#f02b24]/70" style={{ left: `${w}%`, transition: "left .9s cubic-bezier(.2,.7,.2,1)" }} aria-hidden="true">
              <span className="absolute top-0 right-0 whitespace-nowrap bg-[#f02b24] px-2 py-1 font-tech text-[.7rem] font-bold uppercase tracking-[.16em]">{len.toFixed(1).replace(".", ",")} cm</span>
            </div>
          </div>
          <svg viewBox={`0 0 ${CM * 10} 28`} preserveAspectRatio="none" className="h-7 w-full" aria-hidden="true">
            <line x1="0" x2={CM * 10} y1="1" y2="1" stroke="#b8bcc2" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            {Array.from({ length: CM * 10 + 1 }).map((_, i) => (
              <line key={i} x1={i} x2={i} y1="1" y2={i % 10 === 0 ? 26 : i % 5 === 0 ? 17 : 9} stroke={i % 10 === 0 ? "#f2f2f2" : "#8d9199"} strokeWidth="1" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <div className="relative h-6 font-tech text-[.68rem] text-[#9ea2a9]" aria-hidden="true">
            {Array.from({ length: Math.floor(CM / 5) + 1 }).map((_, i) => (
              <span key={i} className="absolute -translate-x-1/2" style={{ left: `${((i * 5) / CM) * 100}%`, transform: i === 0 ? "none" : undefined }}>{i * 5}{i === 0 ? " cm" : ""}</span>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6">
          <ul className="flex flex-wrap gap-2" aria-label={`Miniaturas na escala ${sel}`}>
            {list.slice(0, 4).map((p) => (
              <li key={p.id}>
                <Link to={`/produto/${p.slug}`} className="chamfer-sm inline-block border border-white/15 px-4 py-2.5 font-tech text-xs font-semibold uppercase tracking-[.14em] text-[#d8dade] transition hover:border-[#f02b24] hover:text-white">{p.name}</Link>
              </li>
            ))}
          </ul>
          <Link to={`/catalogo?escala=${encodeURIComponent(sel)}`} className="btn-red">Ver miniaturas {sel} ({list.length}) <ArrowIcon width={16} /></Link>
        </div>
      </div>
    </section>
  );
}
