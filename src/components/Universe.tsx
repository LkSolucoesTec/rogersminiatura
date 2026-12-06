import { Link } from "../lib/router";
import { articles } from "../data/articles";
import { useState } from "react";
import { photo } from "../lib/photos";
import { InstagramLink } from "../lib/commerce";
import { InstagramIcon } from "./Icons";
import Lightbox from "./Lightbox";
import { SafeImg } from "./ProductImage";

const tiles = [
  { key: "col-store", title: "Prateleiras", sub: "O prazer de ver tudo em ordem", cls: "col-span-2 row-span-2 md:col-span-7 md:row-span-2" },
  { key: "col-diorama", title: "Dioramas", sub: "Cenário, oficina e atmosfera", cls: "col-span-1 row-span-2 md:col-span-5 md:row-span-3" },
  { key: "col-shelf", title: "Coleções em exposição", sub: "Escalas lado a lado", cls: "col-span-1 row-span-2 md:col-span-7 md:row-span-1" },
  { key: "col-vw", title: "Nostalgia", sub: "Clássicos em fila indiana", cls: "col-span-1 row-span-2 md:col-span-4 md:row-span-2" },
  { key: "col-display", title: "Vitrines", sub: "Pilotos, rodas e números", cls: "col-span-1 row-span-2 md:col-span-4 md:row-span-2" },
  { key: "col-unbox", title: "Bastidores", sub: "Unboxing e curadoria", cls: "col-span-2 row-span-2 md:col-span-4 md:row-span-2" },
];

export default function Universe() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="universo" className="relative px-4 py-20 md:px-8 md:py-28" aria-labelledby="t-universo">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[1fr_auto] md:items-end" data-reveal>
          <div>
            <p className="kicker">08 — Universo do colecionador</p>
            <h2 id="t-universo" className="h-section mt-3">Onde a escala <br className="hidden md:block" />vira <span className="text-[#f02b24]">obsessão</span></h2>
          </div>
          <p className="max-w-sm text-sm text-[#9ea2a9]">Cada miniatura guarda uma história: um carro de infância, uma lenda das pistas ou o sonho de uma garagem perfeita. Descubra maneiras de montar, cuidar e valorizar sua coleção.</p>
        </div>

        <ul className="grid auto-rows-[88px] grid-cols-2 gap-2 sm:auto-rows-[120px] md:auto-rows-[190px] md:grid-cols-12 md:gap-3" data-stagger>
          {tiles.map((t, i) => (
            <li key={t.key} className={t.cls}>
              <button onClick={() => setOpen(i)} className="group relative block h-full w-full overflow-hidden text-left" aria-label={`Ampliar: ${t.title}`}>
                <SafeImg src={photo(t.key)} alt={`${t.title} — fotografia ilustrativa de coleção de miniaturas`} className="h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent transition-opacity group-hover:from-[#b50909]/70" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 p-4 md:p-5">
                  <p className="font-display text-base uppercase leading-tight md:text-xl">{t.title}</p>
                  <p className="mt-0.5 hidden font-tech text-[.68rem] uppercase tracking-[.2em] text-white/70 sm:block">{t.sub}</p>
                </div>
                <span className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-white/0 transition-all duration-500 group-hover:h-10 group-hover:w-10 group-hover:border-white/80" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-6 md:grid-cols-3" data-stagger>
          {articles.slice(0,3).map(t => <article key={t.slug} className="border border-white/10 bg-[#151515] overflow-hidden"><SafeImg src={photo(t.image)} alt="Inspiração ilustrativa de coleção" className="h-48 w-full object-cover"/><div className="p-6"><p className="kicker">{t.category}</p><h3 className="mt-3 font-display text-xl uppercase">{t.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#b8bcc2]">{t.intro}</p><Link to={`/blog/${t.slug}`} className="mt-5 inline-block text-[#f02b24]">Ler artigo →</Link></div></article>)}
        </div>
        <Link to="/blog" className="btn-ghost mt-6">Ver todos os artigos →</Link>
        <p className="mt-4 text-xs text-[#9ea2a9]">Galeria de inspiração — imagens ilustrativas.</p>
        <div className="frame chamfer mt-8" data-reveal>
          <div className="inner chamfer flex flex-wrap items-center justify-between gap-5 px-6 py-6 md:px-10">
            <div>
              <h3 className="font-display text-xl uppercase md:text-2xl">Vídeos, unboxing e bastidores</h3>
              <p className="mt-1 text-sm text-[#9ea2a9]">Acompanhe as novidades da garagem no Instagram.</p>
            </div>
            <InstagramLink className="btn-ghost"><InstagramIcon width={18} height={18} /> Seguir no Instagram</InstagramLink>
          </div>
        </div>
      </div>

      {open !== null && (
        <Lightbox
          count={tiles.length}
          index={open}
          onChange={setOpen}
          onClose={() => setOpen(null)}
          caption={(i) => `${tiles[i].title} · foto ilustrativa`}
          render={(i) => <SafeImg src={photo(tiles[i].key)} alt={tiles[i].title} className="h-full w-full object-contain" />}
        />
      )}
    </section>
  );
}
