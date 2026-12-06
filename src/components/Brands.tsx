import { useEffect, useRef, useState } from "react";
import { featuredMakers, featuredMakes, products } from "../lib/products";
import { Link } from "../lib/router";
import { gsap, prefersReduced } from "../lib/motion";

/**
 * Logotipos oficiais das montadoras não foram fornecidos/autorizados:
 * a galeria usa monogramas tipográficos neutros. Para usar logotipos autorizados,
 * adicione os arquivos em src/assets/brands/ e renderize-os no lugar do <Mono />.
 */
const brandAssets = import.meta.glob("../assets/brands/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const BrandMark = ({name}: {name:string}) => {
  const src = brandAssets[`../assets/brands/${name.toLowerCase()}.webp`];
  return src ? <img src={src} alt="" loading="lazy" className="h-16 w-24 object-contain mix-blend-screen" /> : <Mono name={name} />;
};
const Mono = ({ name }: { name: string }) => {
  const ini = name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <svg viewBox="0 0 56 64" className="h-12 w-11 transition-transform duration-500 group-hover:scale-110" aria-hidden="true">
      <path d="M28 2 52 14v30L28 62 4 44V14z" fill="#121214" stroke="#8d9199" strokeWidth="2" />
      <path d="M28 9 46 18v24L28 55 10 42V18z" fill="none" stroke="#f02b24" strokeWidth="1.4" className="opacity-60 transition-opacity group-hover:opacity-100" />
      <text x="28" y="39" textAnchor="middle" fontFamily="Russo One, sans-serif" fontSize="15" fill="#e6e8eb">{ini}</text>
    </svg>
  );
};

export default function Brands() {
  const [tab, setTab] = useState<"make" | "maker">("make");
  const grid = useRef<HTMLUListElement>(null);
  const list = tab === "make" ? featuredMakes : featuredMakers;
  const param = tab === "make" ? "montadora" : "fabricante";
  const count = (n: string) => products.filter((p) => (tab === "make" ? p.make : p.maker) === n).length;

  useEffect(() => {
    if (prefersReduced() || !grid.current) return;
    const ctx = gsap.context(() => gsap.fromTo(grid.current!.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: "power2.out", clearProps: "transform" }), grid);
    return () => ctx.revert();
  }, [tab]);

  return (
    <section id="marcas" className="relative px-4 py-16 md:px-8 md:py-24" aria-labelledby="t-marcas">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <h2 id="t-marcas" className="font-display text-3xl uppercase md:text-4xl">
            <span className="mr-4 inline-block h-8 w-1.5 -skew-x-12 bg-[#f02b24] align-middle" aria-hidden="true" />
            Encontre sua <span className="text-[#b8bcc2]">marca</span>
          </h2>
          <div role="tablist" aria-label="Tipo de marca" className="flex gap-1 font-tech text-xs font-bold uppercase tracking-[.18em]">
            {([["make", "Montadoras"], ["maker", "Fabricantes"]] as const).map(([id, label]) => (
              <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`chamfer-sm min-h-[40px] px-5 transition ${tab === id ? "bg-[#f02b24] text-white" : "text-[#b8bcc2] hover:text-white"}`}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm text-[#9ea2a9]" data-reveal>
          {tab === "make" ? "Montadora é a marca do veículo original (ex.: Ferrari, Ford)." : "Fabricante é quem produz a miniatura (ex.: Hot Wheels, Mini GT, Maisto)."}
        </p>

        <ul ref={grid} className="mt-10 grid grid-cols-2 border-l border-t border-white/10 md:grid-cols-4" data-reveal>
          {list.map((n) => (
            <li key={n} className="border-b border-r border-white/10">
              <Link to={`/catalogo?${param}=${encodeURIComponent(n)}`} className="group relative flex h-36 flex-col items-center justify-center gap-3 px-3 text-center transition-colors hover:bg-white/[.04] md:h-44" aria-label={`${n}: ${count(n)} miniaturas`}>
                <BrandMark name={n} />
                <span className="font-tech text-sm font-bold uppercase tracking-[.18em] text-[#d8dade]">{n}</span>
                <span className="font-tech text-[.62rem] uppercase tracking-[.22em] text-[#7d8188] transition group-hover:text-[#f02b24]">{count(n)} {count(n) === 1 ? "miniatura" : "miniaturas"}</span>
                <span className="absolute inset-x-6 bottom-0 h-px origin-center scale-x-0 bg-[#f02b24] transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 text-right">
          <Link to="/catalogo" className="font-tech text-xs font-bold uppercase tracking-[.22em] text-[#b8bcc2] underline-offset-8 hover:text-white hover:underline">Ver todas as marcas no catálogo →</Link>
        </div>
      </div>
      <div className="ruler mx-auto mt-14 max-w-[1500px] opacity-70" aria-hidden="true" />
    </section>
  );
}
