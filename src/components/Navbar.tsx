import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Logo from "./Logo";
import { CloseIcon, MenuIcon, SearchIcon, WhatsAppIcon, ArrowIcon } from "./Icons";
import { Link, SectionLink, navigate } from "../lib/router";
import { applyFilters, emptyFilters, products } from "../lib/products";
import { WhatsAppButton } from "../lib/commerce";
import { gsap, prefersReduced } from "../lib/motion";

const links = [
  { label: "Início", kind: "section", id: "inicio" },
  { label: "Catálogo", kind: "route", to: "/catalogo" },
  { label: "Coleções", kind: "section", id: "colecoes" },
  { label: "Blog", kind: "route", to: "/blog" },
  { label: "Sobre", kind: "section", id: "sobre" },
  { label: "Contato", kind: "section", id: "contato" },
] as const;

export default function Navbar({ solid }: { solid: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const nav = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(nav.current, { y: -30, opacity: 0, duration: 0.9, delay: 0.25, ease: "power3.out", clearProps: "transform,opacity" });
    }, nav);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const lock = menu || search;
    document.body.style.overflow = lock ? "hidden" : "";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenu(false); setSearch(false); }
      if (menu && e.key === "Tab" && menuRef.current) {
        const f = menuRef.current.querySelectorAll<HTMLElement>("a,button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", key);
    if (search) setTimeout(() => input.current?.focus(), 50);
    if (menu) setTimeout(() => menuRef.current?.querySelector<HTMLElement>("a,button")?.focus(), 50);
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [menu, search]);

  const results = useMemo(() => (q.trim() ? applyFilters(products, { ...emptyFilters, q }).slice(0, 5) : []), [q]);
  const compact = scrolled || solid;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(false);
    navigate(`/catalogo${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
  };

  const renderLink = (l: (typeof links)[number], cls: string, after?: () => void) =>
    l.kind === "route" ? (
      <Link key={l.label} to={l.to} className={cls} onClick={after}>{l.label}</Link>
    ) : (
      <SectionLink key={l.label} id={l.id} className={cls} onClick={after}>{l.label}</SectionLink>
    );

  return (
    <>
      <header
        ref={nav}
        className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,padding,border-color] duration-500 ${
          compact ? "border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md" : "border-b border-transparent bg-gradient-to-b from-black/40 to-transparent"
        }`}
      >
        <div className={`mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 transition-all duration-500 md:px-8 ${compact ? "py-1.5" : "py-3"}`}>
          <Link to="/" aria-label="Roger's Miniaturas — página inicial" className="shrink-0">
            <Logo className={`w-auto transition-all duration-500 drop-shadow-[0_6px_14px_rgba(0,0,0,.6)] ${compact ? "h-11 md:h-12" : "h-14 md:h-[72px]"}`} />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {links.map((l) =>
              renderLink(l, "relative px-4 py-3 font-tech text-[.8rem] font-semibold uppercase tracking-[.22em] text-white/90 transition-colors hover:text-white after:absolute after:inset-x-4 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-[#f02b24] after:transition-transform after:duration-300 hover:after:scale-x-100"),
            )}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <button type="button" onClick={() => setSearch(true)} aria-label="Buscar miniaturas" className="grid h-11 w-11 place-items-center border border-white/25 text-white transition hover:border-[#f02b24] hover:bg-[#f02b24]/20">
              <SearchIcon />
            </button>
            <WhatsAppButton className="btn-ghost hidden !min-h-[44px] !px-4 md:inline-flex">
              <WhatsAppIcon width={18} height={18} /> WhatsApp
            </WhatsAppButton>
            <button type="button" onClick={() => setMenu(true)} aria-label="Abrir menu" aria-expanded={menu} aria-controls="menu-mobile" className="grid h-11 w-11 place-items-center border border-white/25 text-white lg:hidden">
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* busca */}
      {search && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/85 px-4 pt-[14vh] backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Buscar miniaturas">
          <button className="absolute inset-0" tabIndex={-1} aria-label="Fechar busca" onClick={() => setSearch(false)} />
          <div className="relative w-full max-w-2xl page-in">
            <form onSubmit={submit} role="search" className="frame chamfer">
              <div className="inner chamfer flex items-center gap-3 px-5">
                <SearchIcon className="shrink-0 text-[#f02b24]" />
                <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Buscar por nome, montadora ou escala…" aria-label="Buscar miniaturas" className="h-16 w-full bg-transparent font-tech text-lg text-white outline-none placeholder:text-white/40" />
                <button type="button" onClick={() => setSearch(false)} aria-label="Fechar" className="grid h-10 w-10 shrink-0 place-items-center text-white/70 hover:text-white"><CloseIcon /></button>
              </div>
            </form>
            <ul className="mt-3 space-y-1.5" aria-live="polite">
              {results.map((p) => (
                <li key={p.id}>
                  <Link to={`/produto/${p.slug}`} onClick={() => setSearch(false)} className="flex items-center justify-between gap-3 border border-white/10 bg-white/[.03] px-4 py-3 transition hover:border-[#f02b24]/70 hover:bg-white/[.07]">
                    <span className="font-tech font-semibold">{p.name}</span>
                    <span className="font-tech text-xs tracking-widest text-[#b8bcc2]">{p.make} · {p.scale}</span>
                  </Link>
                </li>
              ))}
              {q.trim() && results.length === 0 && <li className="px-2 py-3 text-sm text-[#b8bcc2]">Nenhuma miniatura encontrada para “{q}”.</li>}
              {q.trim() && (
                <li>
                  <button onClick={submit} className="flex w-full items-center justify-between px-4 py-3 text-left font-tech text-sm uppercase tracking-[.2em] text-[#f02b24] hover:text-white">
                    Ver todos os resultados no catálogo <ArrowIcon width={16} />
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* menu mobile */}
      {menu && (
        <div ref={menuRef} id="menu-mobile" className="carbon fixed inset-0 z-[80] flex flex-col px-6 pb-8 pt-4" role="dialog" aria-modal="true" aria-label="Menu principal">
          <div className="absolute inset-0 -z-0 bg-[radial-gradient(80%_50%_at_50%_0%,rgba(240,43,36,.35),transparent)]" aria-hidden="true" />
          <div className="relative z-10 flex items-center justify-between">
            <Logo className="h-14 w-auto" />
            <button type="button" onClick={() => setMenu(false)} aria-label="Fechar menu" className="grid h-11 w-11 place-items-center border border-white/25"><CloseIcon /></button>
          </div>
          <nav aria-label="Menu principal" className="relative z-10 mt-8 flex flex-1 flex-col justify-center gap-1">
            {links.map((l, i) => (
              <div key={l.label} style={{ animation: `page-in .5s ${i * 0.06}s both` }} className="border-b border-white/10">
                {renderLink(l, "flex items-baseline justify-between py-4 font-display text-[2rem] uppercase leading-none text-white", () => setMenu(false))}
              </div>
            ))}
          </nav>
          <div className="relative z-10 grid gap-3">
            <WhatsAppButton className="btn-red w-full"><WhatsAppIcon width={18} height={18} /> Falar no WhatsApp</WhatsAppButton>
            <p className="text-center font-tech text-[.7rem] tracking-[.3em] text-[#b8bcc2]">COLECIONE • APAIXONE-SE • ACELERE</p>
          </div>
        </div>
      )}
    </>
  );
}
