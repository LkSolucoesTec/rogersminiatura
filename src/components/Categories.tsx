import { categories, products } from "../lib/products";
import { photo } from "../lib/photos";
import { Link } from "../lib/router";
import { ArrowIcon } from "./Icons";
import { SafeImg } from "./ProductImage";

const count = (id: string) => products.filter((p) => p.category === id).length;

export default function Categories() {
  return (
    <section id="colecoes" className="relative overflow-hidden px-4 py-20 md:px-8 md:py-28" aria-labelledby="t-colecoes">
      <span className="outline-text pointer-events-none absolute -right-6 top-6 select-none font-display text-[22vw] leading-none opacity-70 md:text-[16vw]" aria-hidden="true">GARAGEM</span>
      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-10 md:mb-14" data-reveal>
          <p className="kicker">03 — Coleções</p>
          <h2 id="t-colecoes" className="h-section mt-3 max-w-3xl">Escolha sua <span className="text-[#f02b24]">paixão</span></h2>
          <p className="mt-4 max-w-xl text-[#b8bcc2]">Seis universos automotivos em escala reduzida. Selecione uma categoria e entre direto no catálogo filtrado.</p>
        </div>

        {/* desktop: painéis expansíveis em paralelogramo */}
        <div className="hidden h-[580px] lg:flex" data-reveal="mask">
          {categories.map((c, i) => (
            <Link
              key={c.id}
              to={`/catalogo?categoria=${c.id}`}
              aria-label={`${c.name}: ver ${count(c.id)} miniaturas no catálogo`}
              className="group relative -ml-5 flex-1 overflow-hidden transition-[flex] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] first:ml-0 hover:flex-[3.6] focus-visible:flex-[3.6]"
              style={{ clipPath: "polygon(34px 0, 100% 0, calc(100% - 34px) 100%, 0 100%)", zIndex: 10 - i }}
            >
              <SafeImg src={photo(c.photo)} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover grayscale brightness-[.55] transition duration-700 group-hover:scale-100 group-hover:grayscale-0 group-hover:brightness-90 group-focus-visible:scale-100 group-focus-visible:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40" aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#b50909]/0 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:from-[#b50909]/60 group-hover:opacity-100" aria-hidden="true" />
              <span className="absolute left-12 top-6 font-wide text-sm text-white/70">{String(i + 1).padStart(2, "0")}</span>
              {/* estado recolhido */}
              <span className="absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-2xl uppercase tracking-wide text-white/90 transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180 group-hover:opacity-0 group-focus-visible:opacity-0">{c.name}</span>
              {/* estado expandido */}
              <div className="absolute inset-x-0 bottom-0 translate-y-4 p-10 opacity-0 transition-all delay-100 duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <h3 className="font-display text-4xl uppercase leading-none">{c.name}</h3>
                <p className="mt-3 max-w-xs text-sm text-white/80">{c.tagline}</p>
                <p className="mt-5 inline-flex items-center gap-3 font-tech text-xs font-bold uppercase tracking-[.22em]">
                  {count(c.id)} miniaturas · Ver no catálogo <ArrowIcon width={16} />
                </p>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#f02b24] transition-transform duration-700 group-hover:scale-x-100" aria-hidden="true" />
            </Link>
          ))}
        </div>

        {/* mobile / tablet */}
        <div className="grid grid-cols-2 gap-3 lg:hidden" data-stagger>
          {categories.map((c, i) => (
            <Link key={c.id} to={`/catalogo?categoria=${c.id}`} className="frame chamfer group relative block" aria-label={`${c.name}: ver miniaturas`}>
              <div className="chamfer relative h-44 overflow-hidden sm:h-56">
                <SafeImg src={photo(c.photo)} alt="" className="absolute inset-0 h-full w-full object-cover brightness-[.6] transition duration-500 group-active:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" aria-hidden="true" />
                <span className="absolute left-4 top-3 font-wide text-xs text-white/70">{String(i + 1).padStart(2, "0")}</span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-display text-lg uppercase leading-tight">{c.name}</h3>
                  <p className="mt-1 font-tech text-[.68rem] uppercase tracking-[.18em] text-[#f02b24]">{count(c.id)} miniaturas</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
