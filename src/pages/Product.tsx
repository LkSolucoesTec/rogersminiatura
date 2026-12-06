import { useEffect, useMemo, useState } from "react";
import ProductImage, { shotsFor } from "../components/ProductImage";
import ProductCard from "../components/ProductCard";
import Lightbox from "../components/Lightbox";
import { Link } from "../lib/router";
import { availabilityLabel, brl, bySlug, categoryName, products } from "../lib/products";
import { MarketplaceButton, WhatsAppButton, productMessage } from "../lib/commerce";
import { WhatsAppIcon } from "../components/Icons";

export default function ProductPage({ slug }: { slug: string }) {
  const p = bySlug(slug);
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    setI(0);
    if (p) document.title = `${p.name} ${p.scale} — Roger's Miniaturas`;
  }, [p]);

  const related = useMemo(() => {
    if (!p) return [];
    const score = (o: typeof p) => (o.category === p.category ? 2 : 0) + (o.make === p.make ? 2 : 0) + (o.maker === p.maker ? 1 : 0) + (o.scale === p.scale ? 1 : 0);
    return products.filter((o) => o.id !== p.id).sort((a, b) => score(b) - score(a)).slice(0, 4);
  }, [p]);

  if (!p)
    return (
      <main className="grid min-h-[70svh] place-items-center px-6 pt-32 text-center page-in" id="conteudo" tabIndex={-1}>
        <div>
          <p className="kicker">Erro 404</p>
          <h1 className="mt-3 font-display text-4xl uppercase">Miniatura não encontrada</h1>
          <p className="mt-3 text-[#9ea2a9]">Esse modelo saiu da garagem ou o endereço está incorreto.</p>
          <Link to="/catalogo" className="btn-red mt-8">Voltar ao catálogo</Link>
        </div>
      </main>
    );

  const shots = shotsFor(p);
  const rows: [string, string | null][] = [
    ["Montadora", p.make],
    ["Fabricante da miniatura", p.maker],
    ["Escala", p.scale],
    ["Cor", p.color],
    ["Ano do modelo real", p.year ? String(p.year) : null],
    ["Categoria", categoryName(p.category)],
    ["Material", p.material],
    ["Embalagem", p.packaging],
    ["Disponibilidade", availabilityLabel[p.availability]],
  ];
  const msg = productMessage(p.name, p.scale);

  return (
    <main id="conteudo" tabIndex={-1} className="page-in">
      <div className="carbon relative overflow-hidden pb-16 pt-28 md:pt-36">
        <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_30%_10%,rgba(240,43,36,.35),transparent)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1400px] px-4 md:px-8">
          <nav aria-label="Trilha de navegação" className="mb-6 font-tech text-xs uppercase tracking-[.2em] text-[#9ea2a9]">
            <Link to="/" className="hover:text-white">Início</Link> / <Link to="/catalogo" className="hover:text-white">Catálogo</Link> / <Link to={`/catalogo?categoria=${p.category}`} className="hover:text-white">{categoryName(p.category)}</Link> / <span className="text-white">{p.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
            {/* galeria */}
            <div>
              <div className="frame chamfer relative">
                <button type="button" onClick={() => setZoom(true)} className="inner chamfer relative block aspect-[4/3] w-full overflow-hidden text-left" aria-label="Ampliar imagem">
                  <span className="outline-text pointer-events-none absolute inset-x-0 top-[6%] z-0 text-center font-display text-[clamp(3rem,11vw,8.5rem)] uppercase leading-none" aria-hidden="true">{p.make}</span>
                  <ProductImage key={i} product={p} shot={shots[i]} horizontal priority className="relative z-10 h-full w-full" />
                  <span className="absolute bottom-3 right-3 z-20 bg-black/70 px-3 py-1.5 font-tech text-[.65rem] uppercase tracking-[.2em]">Clique para ampliar</span>
                </button>
              </div>
              <ul className="mt-3 grid grid-cols-4 gap-2" aria-label="Galeria de imagens">
                {shots.map((s, n) => (
                  <li key={n}>
                    <button type="button" onClick={() => setI(n)} aria-label={`Ver imagem ${n + 1} de ${shots.length}`} aria-current={i === n} className={`block aspect-[4/3] w-full overflow-hidden border transition ${i === n ? "border-[#f02b24]" : "border-white/15 opacity-70 hover:opacity-100"}`}>
                      <ProductImage product={p} shot={s} horizontal className="h-full w-full" />
                    </button>
                  </li>
                ))}
              </ul>
              {!p.images?.length && <p className="mt-3 text-xs text-white/60">Imagens ilustrativas, não representam o produto real.</p>}
            </div>

            {/* informações */}
            <div>
              <p className="kicker">{p.make} · {categoryName(p.category)}</p>
              <h1 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.6rem)] uppercase leading-[1]">{p.name}</h1>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="border border-white/25 px-3 py-1 font-tech text-xs font-bold uppercase tracking-[.18em]">Escala {p.scale}</span>
                {p.isNew && <span className="bg-[#f02b24] px-3 py-1 font-tech text-xs font-bold uppercase tracking-[.18em]">Novidade</span>}
                {p.special && <span className="bg-white px-3 py-1 font-tech text-xs font-bold uppercase tracking-[.18em] text-black">Edição especial</span>}
              </div>
              <p className="mt-6 text-[1.02rem] leading-relaxed text-[#c6c9ce]">{p.description}</p>

              <div className="mt-7 flex items-end justify-between gap-4 border-y border-white/10 py-5">
                <div>
                  <p className="font-tech text-[.68rem] uppercase tracking-[.3em] text-[#9ea2a9]">Preço</p>
                  <p className="font-wide text-2xl">{p.price != null ? brl(p.price) : "Sob consulta"}</p>
                </div>
                <p className="text-right font-tech text-sm text-[#d8dade]">{availabilityLabel[p.availability]}</p>
              </div>

              <div className="mt-6 grid gap-3">
                <MarketplaceButton url={p.mercadoLivreUrl} className="btn-red w-full">Comprar no Mercado Livre</MarketplaceButton>
                <WhatsAppButton message={msg} className="btn-ghost w-full"><WhatsAppIcon width={18} height={18} /> Consultar pelo WhatsApp</WhatsAppButton>
              </div>
              <details className="mt-4 text-sm text-[#9ea2a9]">
                <summary className="cursor-pointer py-1 font-tech text-xs uppercase tracking-[.2em]">Mensagem que será enviada</summary>
                <p className="mt-2 border-l-2 border-[#f02b24] pl-3 leading-relaxed">{msg}</p>
              </details>

              <dl className="mt-8 divide-y divide-white/10 border-t border-white/10">
                {rows.filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[1fr_1.4fr] gap-4 py-3 text-sm">
                    <dt className="font-tech text-xs uppercase tracking-[.2em] text-[#8e9298]">{k}</dt>
                    <dd className="font-medium text-[#f2f2f2]">{v}</dd>
                  </div>
                ))}
              </dl>
              {p.demo !== false && <p className="mt-6 border border-white/10 bg-black/40 p-3 text-xs leading-relaxed text-white/70">Item demonstrativo. Estoque e especificações ainda não confirmados.</p>}
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-[1400px] px-4 py-20 md:px-8" aria-labelledby="t-rel">
        <p className="kicker">Continue explorando</p>
        <h2 id="t-rel" className="h-section mt-3">Produtos relacionados</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => <ProductCard key={r.id} p={r} />)}
        </div>
      </section>

      {zoom && (
        <Lightbox
          count={shots.length}
          index={i}
          onChange={setI}
          onClose={() => setZoom(false)}
          caption={() => `${p.name}${p.images?.length ? "" : " · imagem demonstrativa"}`}
          render={(n) => <ProductImage product={p} shot={shots[n]} horizontal className="h-full w-full" />}
        />
      )}
    </main>
  );
}
