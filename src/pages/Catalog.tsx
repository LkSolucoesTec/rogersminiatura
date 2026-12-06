import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import CarArt from "../components/CarArt";
import { CloseIcon, FilterIcon, SearchIcon } from "../components/Icons";
import { replaceQuery } from "../lib/router";
import { allMakers, allMakes, applyFilters, availabilityLabel, categories, categoryName, emptyFilters, products, scalesInCatalog, type Filters } from "../lib/products";

const PAGE = 12;
const keys: Record<keyof Filters, string> = { q: "q", category: "categoria", make: "montadora", maker: "fabricante", scale: "escala", availability: "disp", sort: "ord" };

const fromSearch = (search: string): Filters => {
  const sp = new URLSearchParams(search);
  const f = { ...emptyFilters };
  (Object.keys(keys) as (keyof Filters)[]).forEach((k) => {
    const v = sp.get(keys[k]);
    if (v) f[k] = v;
  });
  return f;
};

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`chamfer-sm min-h-[38px] px-3.5 font-tech text-xs font-semibold uppercase tracking-[.12em] transition ${active ? "bg-[#f02b24] text-white" : "border border-white/15 text-[#c6c9ce] hover:border-white/50"}`}>
      {children}
    </button>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-white/10 py-5 first:border-0 first:pt-0">
      <legend className="mb-3 font-tech text-[.7rem] font-bold uppercase tracking-[.3em] text-[#f02b24]">{title}</legend>
      {children}
    </fieldset>
  );
}

const selectCls = "h-11 w-full border border-white/20 bg-[#121214] px-3 font-tech text-sm text-white outline-none focus:border-[#f02b24]";

export default function Catalog({ route }: { route: { path: string; search: string } }) {
  const [f, setF] = useState<Filters>(() => fromSearch(route.search));
  const [shown, setShown] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    document.title = "Catálogo de miniaturas — Roger's Miniaturas";
  }, []);
  // sincroniza quando a navegação externa muda a URL (ex.: clique em categoria/montadora)
  useEffect(() => {
    setF(fromSearch(route.search));
    setShown(PAGE);
  }, [route]);

  const set = (patch: Partial<Filters>) => {
    const next = { ...f, ...patch };
    const params: Record<string, string> = {};
    (Object.keys(keys) as (keyof Filters)[]).forEach((k) => {
      const v = next[k];
      if (v && !(k === "sort" && v === "relevance")) params[keys[k]] = v;
    });
    replaceQuery("/catalogo", params);
    setF(next);
    setShown(PAGE);
  };
  const clear = () => set({ ...emptyFilters });

  useEffect(() => {
    const lock = drawer;
    document.body.style.overflow = lock ? "hidden" : "";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const results = useMemo(() => applyFilters(products, f), [f]);
  const active = (["category", "make", "maker", "scale", "availability", "q"] as const).filter((k) => f[k]);
  const label = (k: (typeof active)[number]) => (k === "category" ? categoryName(f.category) : k === "availability" ? availabilityLabel[f.availability as keyof typeof availabilityLabel] ?? f.availability : k === "q" ? `“${f.q}”` : k === "scale" ? `Escala ${f.scale}` : f[k]);

  const panel = (
    <div>
      <Group title="Buscar">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8e9298]" width={18} />
          <input type="search" value={f.q} onChange={(e) => set({ q: e.target.value })} placeholder="Nome, montadora, escala…" aria-label="Buscar por nome" className={`${selectCls} pl-10`} />
        </div>
      </Group>
      <Group title="Categoria">
        <div className="flex flex-wrap gap-2">
          <Chip active={!f.category} onClick={() => set({ category: "" })}>Todas</Chip>
          {categories.map((c) => <Chip key={c.id} active={f.category === c.id} onClick={() => set({ category: f.category === c.id ? "" : c.id })}>{c.name}</Chip>)}
        </div>
      </Group>
      <Group title="Montadora">
        <select aria-label="Montadora" value={f.make} onChange={(e) => set({ make: e.target.value })} className={selectCls}>
          <option value="">Todas as montadoras</option>
          {allMakes().map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </Group>
      <Group title="Fabricante da miniatura">
        <select aria-label="Fabricante da miniatura" value={f.maker} onChange={(e) => set({ maker: e.target.value })} className={selectCls}>
          <option value="">Todos os fabricantes</option>
          {allMakers().map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </Group>
      <Group title="Escala">
        <div className="flex flex-wrap gap-2">
          <Chip active={!f.scale} onClick={() => set({ scale: "" })}>Todas</Chip>
          {scalesInCatalog().map((s) => <Chip key={s} active={f.scale === s} onClick={() => set({ scale: f.scale === s ? "" : s })}>{s}</Chip>)}
        </div>
      </Group>
      <Group title="Disponibilidade">
        <div className="flex flex-wrap gap-2">
          <Chip active={!f.availability} onClick={() => set({ availability: "" })}>Todas</Chip>
          {Object.entries(availabilityLabel).map(([id, l]) => <Chip key={id} active={f.availability === id} onClick={() => set({ availability: f.availability === id ? "" : id })}>{l}</Chip>)}
        </div>
      </Group>
      <button type="button" onClick={clear} disabled={active.length === 0} className="btn-ghost mt-2 w-full disabled:opacity-40">Limpar filtros</button>
    </div>
  );

  return (
    <main id="conteudo" tabIndex={-1} className="page-in">
      <header className="carbon relative overflow-hidden border-b border-white/10 pb-12 pt-36 md:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(70%_120%_at_50%_-20%,rgba(240,43,36,.5),transparent)]" aria-hidden="true" />
        <span className="outline-text pointer-events-none absolute -bottom-6 right-0 select-none font-display text-[18vw] leading-none opacity-60" aria-hidden="true">GARAGEM</span>
        <div className="relative mx-auto max-w-[1400px] px-4 md:px-8">
          <p className="kicker">Catálogo completo</p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,8vw,6.5rem)] uppercase leading-[.95]"><span className="metal-text">Encontre</span> sua<br />próxima <span className="text-[#f02b24]">máquina</span></h1>
          <p className="mt-5 max-w-xl text-[#b8bcc2]">Filtre por categoria, montadora, fabricante, escala e disponibilidade. As compras são finalizadas pelo Mercado Livre ou consultadas pelo WhatsApp.</p>
          <p className="mt-4 inline-block border border-white/15 bg-black/40 px-3 py-1.5 font-tech text-[.68rem] uppercase tracking-[.2em] text-white/60">Catálogo demonstrativo · dados ilustrativos</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-10 md:px-8 lg:grid-cols-[300px_1fr]">
        <aside className="hidden lg:block" aria-label="Filtros">
          <div className="frame chamfer sticky top-24"><div className="inner chamfer max-h-[calc(100svh-7rem)] overflow-y-auto p-6">{panel}</div></div>
        </aside>

        <section aria-label="Resultados">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <p className="font-tech text-sm uppercase tracking-[.18em] text-[#b8bcc2]" aria-live="polite">
              <b className="text-white">{results.length}</b> {results.length === 1 ? "miniatura" : "miniaturas"}
            </p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setDrawer(true)} className="btn-ghost !min-h-[44px] lg:hidden"><FilterIcon width={16} /> Filtros{active.length ? ` (${active.length})` : ""}</button>
              <label className="sr-only" htmlFor="sort">Ordenar por</label>
              <select id="sort" value={f.sort} onChange={(e) => set({ sort: e.target.value })} className={`${selectCls} !w-auto min-w-[200px]`}>
                <option value="relevance">Relevância</option>
                <option value="new">Novidades</option>
                <option value="name">Nome (A–Z)</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
              </select>
            </div>
          </div>

          {active.length > 0 && (
            <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label="Filtros ativos">
              {active.map((k) => (
                <li key={k}>
                  <button type="button" onClick={() => set({ [k]: "" } as Partial<Filters>)} className="chamfer-sm inline-flex min-h-[36px] items-center gap-2 bg-white/10 px-3 font-tech text-xs font-semibold uppercase tracking-[.1em] hover:bg-[#f02b24]" aria-label={`Remover filtro ${label(k)}`}>
                    {label(k)} <CloseIcon width={13} height={13} />
                  </button>
                </li>
              ))}
              <li><button type="button" onClick={clear} className="px-2 font-tech text-xs font-bold uppercase tracking-[.18em] text-[#f02b24] underline underline-offset-4">Limpar tudo</button></li>
            </ul>
          )}

          {results.length === 0 ? (
            <div className="mt-12 grid place-items-center border border-dashed border-white/20 px-6 py-20 text-center">
              <CarArt body="gt" color="#3a3d44" className="h-36 w-auto opacity-70" />
              <h2 className="mt-6 font-display text-2xl uppercase">Nenhuma miniatura nesta curva</h2>
              <p className="mt-2 max-w-md text-sm text-[#9ea2a9]">Não encontramos itens com essa combinação de filtros. Remova alguns critérios ou volte à garagem completa.</p>
              <button type="button" onClick={clear} className="btn-red mt-6">Limpar filtros</button>
            </div>
          ) : (
            <>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.slice(0, shown).map((p, i) => (
                  <div key={p.id} style={{ animation: "page-in .5s both", animationDelay: `${(i % PAGE) * 45}ms` }}>
                    <ProductCard p={p} priority={i < 3} />
                  </div>
                ))}
              </div>
              <div className="mt-12 flex flex-col items-center gap-3">
                <p className="font-tech text-xs uppercase tracking-[.2em] text-[#8e9298]">Exibindo {Math.min(shown, results.length)} de {results.length}</p>
                <div className="h-0.5 w-48 bg-white/10"><div className="h-full bg-[#f02b24] transition-all duration-500" style={{ width: `${(Math.min(shown, results.length) / results.length) * 100}%` }} /></div>
                {shown < results.length && <button type="button" className="btn-ghost mt-2" onClick={() => setShown((s) => s + PAGE)}>Carregar mais miniaturas</button>}
              </div>
            </>
          )}
        </section>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-[75] flex lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <button className="absolute inset-0 bg-black/80" aria-label="Fechar filtros" tabIndex={-1} onClick={() => setDrawer(false)} />
          <div className="carbon relative ml-auto flex h-full w-[min(92vw,380px)] flex-col border-l border-white/15" style={{ animation: "page-in .35s both" }}>
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h2 className="font-display text-lg uppercase">Filtros</h2>
              <button onClick={() => setDrawer(false)} aria-label="Fechar filtros" className="grid h-11 w-11 place-items-center border border-white/25"><CloseIcon /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{panel}</div>
            <div className="border-t border-white/10 p-4"><button className="btn-red w-full" onClick={() => setDrawer(false)}>Ver {results.length} {results.length === 1 ? "resultado" : "resultados"}</button></div>
          </div>
        </div>
      )}
    </main>
  );
}
