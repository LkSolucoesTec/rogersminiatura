import { useRef } from "react";
import ProductImage from "./ProductImage";
import { Link } from "../lib/router";
import { availabilityLabel, brl, categoryName, type Product } from "../lib/products";
import { ArrowIcon } from "./Icons";

const dot: Record<Product["availability"], string> = {
  available: "bg-emerald-400",
  inquire: "bg-amber-300",
  preorder: "bg-sky-300",
  soldout: "bg-[#f02b24]",
};

/** Cartão-vitrine: moldura metálica chanfrada, iluminação localizada que segue o cursor. */
export default function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <Link
      ref={ref}
      to={`/produto/${p.slug}`}
      onPointerMove={move}
      aria-label={`${p.name}, escala ${p.scale}. Ver detalhes`}
      className="group frame chamfer relative block transition-transform duration-500 hover:-translate-y-1.5 focus-visible:-translate-y-1.5"
      style={{ "--mx": "50%", "--my": "30%" } as React.CSSProperties}
    >
      <div className="inner chamfer relative flex h-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden">
          <ProductImage product={p} horizontal priority={priority} className="h-full w-full transition-transform duration-700 group-hover:scale-[1.06]" />
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(260px circle at var(--mx) var(--my), rgba(255,255,255,.2), transparent 60%)" }} aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] group-hover:translate-x-full" aria-hidden="true" />
          <span className="absolute left-3 top-3 font-tech text-[.62rem] font-semibold uppercase tracking-[.22em] text-white/80">{p.scale}</span>
          <div className="absolute right-3 top-3 flex gap-1.5">
            {p.isNew && <span className="bg-[#f02b24] px-2 py-0.5 font-tech text-[.6rem] font-bold uppercase tracking-[.2em] text-white">Novo</span>}
            {p.special && <span className="bg-white/90 px-2 py-0.5 font-tech text-[.6rem] font-bold uppercase tracking-[.2em] text-black">Edição</span>}
          </div>
        </div>
        <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
          <p className="font-tech text-[.68rem] uppercase tracking-[.24em] text-[#f02b24]">{p.make} · {categoryName(p.category)}</p>
          <h3 className="mt-1.5 font-tech text-lg font-bold uppercase leading-tight tracking-wide">{p.name}</h3>
          <p className="mt-1 text-[.8rem] text-[#9ea2a9]">Fabricante: {p.maker}</p>
          <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/10 pt-3">
            <div>
              <p className="font-tech text-base font-semibold">{p.price != null ? brl(p.price) : "Preço sob consulta"}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[.72rem] text-[#b8bcc2]">
                <span className={`inline-block h-1.5 w-1.5 rounded-full ${dot[p.availability]}`} aria-hidden="true" />
                {availabilityLabel[p.availability]}
              </p>
            </div>
            <span className="inline-flex h-10 items-center gap-2 border border-white/30 px-3 font-tech text-[.7rem] font-bold uppercase tracking-[.16em] transition group-hover:border-[#f02b24] group-hover:bg-[#f02b24]">
              Detalhes <ArrowIcon width={14} height={14} />
            </span>
          </div>
          {p.demo !== false && <p className="mt-3 font-tech text-[.68rem] uppercase tracking-[.15em] text-white/60">Item demonstrativo</p>}
        </div>
      </div>
    </Link>
  );
}
