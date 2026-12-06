import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";
import CarArt from "./CarArt";
import { heroPhoto } from "../lib/photos";
import { SafeImg } from "./ProductImage";
import { heroItems } from "../data/hero";
import { bySlug, type Product } from "../lib/products";
import { gsap, mod, prefersReduced, ScrollTrigger } from "../lib/motion";
import { Link } from "../lib/router";
import { MarketplaceButton } from "../lib/commerce";

const N = heroItems.length;
const STEP = 18; // graus por posição (360/18 = 20 posições = 4 voltas de 5 modelos)
const SLOTS = 360 / STEP;
const pad = (n: number) => String(n).padStart(2, "0");

const Chevron = ({ dir }: { dir: 1 | -1 }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const k = useRef(0);
  const ri = useRef(700);
  const inView = useRef(true);
  const introTl = useRef<gsap.core.Timeline | null>(null);
  const drag = useRef({ on: false, x0: 0, y0: 0, id: -1 });
  const [slot, setSlot] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReduced());
  const [dragging, setDragging] = useState(false);

  const items = useMemo(() => heroItems.map((h) => ({ ...h, p: bySlug(h.slug) as Product })).filter((h) => h.p), []);
  const active = mod(slot, N);
  const cur = items[active];

  /* ---------- geometria do painel semicircular ---------- */
  useLayoutEffect(() => {
    const el = root.current!;
    const measure = () => {
      const W = el.clientWidth, H = el.clientHeight;
      const band = Math.min(172, Math.max(124, H * 0.17));
      const R = W < 768 ? Math.max(300, W * 0.85) : Math.min(1100, Math.max(520, W * 0.62));
      ri.current = R;
      el.style.setProperty("--band", `${band}px`);
      el.style.setProperty("--ri", `${R}px`);
      el.style.setProperty("--cy", `${H - band - R}px`);
      el.style.setProperty("--ro", `${R + band * 1.6}px`);
      el.style.setProperty("--step", String(STEP));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---------- cena inicial + entrada cinematográfica ---------- */
  useLayoutEffect(() => {
    let off: (() => void) | null = null;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const names = q(".hero-name"), cars = q(".hero-car");
      const ring = q(".dial-ring")[0];
      const first = items[0];
      root.current!.style.setProperty("--c1", first.c1);
      root.current!.style.setProperty("--c2", first.c2);
      gsap.set(names[0], { visibility: "visible" });
      gsap.set(cars[0], { visibility: "visible" });
      gsap.set(".hero-spot", { xPercent: -50, yPercent: -50 });

      if (!prefersReduced()) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: () => gsap.set(".hero-plate", { clearProps: "transform" }) });
        introTl.current = tl;
        tl.from(".hero-bg", { opacity: 0, duration: 0.8 }, 0)
          .from(".hero-plate", { opacity: 0, scaleX: 0.8, duration: 1 }, 0.1)
          .from(".hero-spot", { opacity: 0, duration: 1.3 }, 0.1)
          .fromTo(names[0].querySelectorAll(".ch > span"), { yPercent: 120 }, { yPercent: 0, duration: 0.85, stagger: 0.05 }, 0.3)
          .fromTo(cars[0], { xPercent: -70, opacity: 0, skewX: 10, filter: "blur(8px)" }, { xPercent: 0, opacity: 1, skewX: 0, filter: "blur(0px)", duration: 1.15, ease: "power4.out", clearProps: "filter" }, 0.5)
          .from(".dial-base, .dial-core, .dial-wedge", { opacity: 0, duration: 0.9 }, 0.45)
          .fromTo(ring, { rotation: -STEP * 2.5, opacity: 0 }, { rotation: 0, opacity: 1, duration: 1.3, ease: "power3.out" }, 0.55)
          .from(".hero-center > *", { y: 26, opacity: 0, stagger: 0.08, duration: 0.7 }, 0.95)
          .from(".hero-rail, .hero-arrow, .hero-readout, .hero-tool", { opacity: 0, duration: 0.6, stagger: 0.05 }, 1.1);
      }

      // parallax suave do mouse (somente ponteiro fino) e da rolagem
      if (!prefersReduced()) {
        const carX = gsap.quickTo(".hero-car-layer", "x", { duration: 0.9, ease: "power3" });
        const carY = gsap.quickTo(".hero-car-layer", "y", { duration: 0.9, ease: "power3" });
        const nameX = gsap.quickTo(".hero-name-layer", "x", { duration: 1.1, ease: "power3" });
        const nameY = gsap.quickTo(".hero-name-layer", "y", { duration: 1.1, ease: "power3" });
        const move = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
          carX(nx * 22); carY(ny * 12); nameX(nx * -14); nameY(ny * -8);
        };
        root.current!.addEventListener("pointermove", move);
        gsap.to(".hero-name-layer", { yPercent: 22, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-car-layer", { yPercent: -10, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
        const el = root.current!;
        off = () => el.removeEventListener("pointermove", move);
      }
    }, root);
    ctxRef.current = ctx;
    return () => {
      off?.();
      ctx.revert();
      introTl.current = null;
    };
  }, [items]);

  /* ---------- troca de modelo ---------- */
  const goTo = useCallback(
    (target: number) => {
      const from = k.current;
      if (target === from) return;
      introTl.current?.progress(1);
      k.current = target;
      setSlot(mod(target, SLOTS));
      const fromIdx = mod(from, N), toIdx = mod(target, N);
      const reduced = prefersReduced();
      ctxRef.current?.add(() => {
        const q = gsap.utils.selector(root);
        const names = q(".hero-name"), cars = q(".hero-car");
        const ring = q(".dial-ring")[0];
        const dir = target > from ? 1 : -1;
        const jump = Math.min(2, Math.abs(target - from));
        gsap.to(ring, { rotation: target * STEP, duration: reduced ? 0.01 : 0.8 + jump * 0.12, ease: "power3.inOut", overwrite: "auto" });
        if (fromIdx === toIdx) return;
        const it = items[toIdx];
        gsap.to(root.current, { "--c1": it.c1, "--c2": it.c2, duration: reduced ? 0.01 : 1, ease: "power2.inOut", overwrite: "auto" });

        names.forEach((n, i) => {
          if (i !== fromIdx && i !== toIdx) {
            gsap.killTweensOf(n.querySelectorAll(".ch > span"));
            gsap.set(n, { visibility: "hidden" });
          }
        });
        cars.forEach((c, i) => {
          if (i !== fromIdx && i !== toIdx) {
            gsap.killTweensOf(c);
            gsap.set(c, { visibility: "hidden" });
          }
        });
        if (reduced) {
          gsap.set([names[fromIdx], cars[fromIdx]], { visibility: "hidden" });
          gsap.set([names[toIdx], cars[toIdx]], { visibility: "visible", opacity: 1, clearProps: "filter,clipPath,transform" });
          return;
        }
        const from_ = dir > 0 ? "start" : "end";
        const outL = names[fromIdx].querySelectorAll(".ch > span");
        const inL = names[toIdx].querySelectorAll(".ch > span");
        gsap.killTweensOf([outL, inL, cars[fromIdx], cars[toIdx]]);

        // saída: o carro acelera e deixa a cena; letras sobem sob máscara
        gsap.to(cars[fromIdx], { xPercent: 62 * dir, opacity: 0, skewX: -12 * dir, filter: "blur(7px)", duration: 0.6, ease: "power2.in", onComplete: () => { gsap.set(cars[fromIdx], { visibility: "hidden" }); } });
        gsap.to(outL, { yPercent: -125, duration: 0.45, ease: "power2.in", stagger: { each: 0.022, from: from_ }, onComplete: () => { gsap.set(names[fromIdx], { visibility: "hidden" }); } });

        // entrada: o novo carro chega freando, revelado por máscara lateral
        gsap.set(names[toIdx], { visibility: "visible" });
        gsap.fromTo(inL, { yPercent: 125 }, { yPercent: 0, duration: 0.8, ease: "power3.out", stagger: { each: 0.04, from: from_ }, delay: 0.32 });
        gsap.fromTo(
          cars[toIdx],
          { visibility: "visible", xPercent: -62 * dir, opacity: 0, skewX: 12 * dir, filter: "blur(8px)", clipPath: dir > 0 ? "inset(-30% 100% -30% -30%)" : "inset(-30% -30% -30% 100%)" },
          { xPercent: 0, opacity: 1, skewX: 0, filter: "blur(0px)", clipPath: "inset(-30% -30% -30% -30%)", duration: 1.05, ease: "power3.out", delay: 0.3, clearProps: "filter,clipPath" },
        );
        gsap.fromTo(".hero-spot", { scale: 0.86, opacity: 0.35 }, { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out", overwrite: "auto" });
      });
    },
    [items],
  );

  const stop = useCallback(() => setPlaying(false), []);
  const next = () => { stop(); goTo(k.current + 1); };
  const prev = () => { stop(); goTo(k.current - 1); };
  const pickItem = (i: number) => {
    stop();
    goTo(k.current + (mod(i - k.current + 2, N) - 2));
  };
  const pickSlot = (s: number) => {
    stop();
    goTo(k.current + (mod(s - k.current + SLOTS / 2, SLOTS) - SLOTS / 2));
  };

  /* ---------- autoplay (pausável, interrompido por interação) ---------- */
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      if (document.hidden || !inView.current) return;
      goTo(k.current + 1);
    }, 6500);
    return () => window.clearInterval(id);
  }, [playing, goTo]);

  useEffect(() => {
    const el = root.current!;
    const io = new IntersectionObserver(([e]) => (inView.current = e.intersectionRatio > 0.4), { threshold: [0, 0.4, 1] });
    io.observe(el);
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (document.querySelector('[aria-modal="true"]') || !root.current?.contains(t) || !inView.current || /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    };
    window.addEventListener("keydown", key);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", key);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goTo]);

  /* ---------- arrasto horizontal / toque ---------- */
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    drag.current = { on: false, x0: e.clientX, y0: e.clientY, id: e.pointerId };
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    if (!d.on) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - d.y0)) {
        d.on = true;
        dialRef.current?.setPointerCapture(e.pointerId);
        setDragging(true);
        stop();
        introTl.current?.progress(1);
      } else return;
    }
    const deg = ((dx / ri.current) * 180) / Math.PI;
    gsap.set(root.current!.querySelector(".dial-ring"), { rotation: k.current * STEP - deg });
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    d.id = -1;
    if (!d.on) return;
    d.on = false;
    setDragging(false);
    const deg = ((e.clientX - d.x0) / ri.current) * (180 / Math.PI);
    const target = k.current + Math.max(-2, Math.min(2, Math.round(-deg / STEP)));
    if (target === k.current) gsap.to(root.current!.querySelector(".dial-ring"), { rotation: k.current * STEP, duration: 0.5, ease: "power3.out" });
    else goTo(target);
  };

  const frac = Math.min(1, 18 / parseInt(cur.p.scale.split(":")[1], 10));

  return (
    <section ref={root} id="inicio" tabIndex={0} className="hero" aria-label="Garagem em destaque: seletor de miniaturas demonstrativas">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-spot" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-plate" aria-hidden="true" />

      {/* nome monumental */}
      <div className="hero-name-layer" aria-hidden="true">
        {items.map((h) => (
          <div key={h.slug} className="hero-name" style={{ "--len": h.big.length * 0.66 } as CSSProperties}>
            {h.big.split("").map((c, i) => (
              <span className="ch" key={i}>
                <span>{c === " " ? "\u00A0" : c}</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* miniaturas (vista superior) */}
      <div className="hero-car-layer">
        {items.map((h, i) => (
          <div key={h.slug} className="hero-car" data-i={i}>
            {heroPhoto(h.slug) ? <SafeImg src={heroPhoto(h.slug)} alt={h.p.name} className="hero-photo" priority={i === 0} /> : <CarArt horizontal body={h.p.art.body} color={h.p.art.color} stripes={h.p.art.stripes} label={`Miniatura demonstrativa: ${h.p.name}`} />}
          </div>
        ))}
      </div>

      {/* painel semicircular interativo */}
      <div
        ref={dialRef}
        className={`dial ${dragging ? "dragging" : ""}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => { drag.current.id = -1; drag.current.on = false; setDragging(false); gsap.to(root.current?.querySelector(".dial-ring") ?? [], { rotation: k.current * STEP, duration: .3 }); }}
      >
        <div className="dial-base" />
        <div className="dial-wedge" />
        <div className="dial-core" />
        <div className="dial-ring-clip">
          <div className="dial-ring" style={{ pointerEvents: "none" }}>
            <div className="dial-ticks" />
            <div className="dial-lines" />
            {Array.from({ length: SLOTS }).map((_, s) => {
              const h = items[s % N];
              return (
                <div key={s} className={`slot ${s === slot ? "on" : ""}`} style={{ "--i": s } as CSSProperties}>
                  <button type="button" tabIndex={-1} aria-hidden="true" style={{ pointerEvents: "auto" }} onClick={() => pickSlot(s)}>
                    <span className="num">{pad((s % N) + 1)}</span>
                    <span className="dot" />
                    <span className="lbl">
                      {heroPhoto(h.slug) ? <img src={heroPhoto(h.slug)} alt="" className="w-[72px] h-auto object-contain" /> : <CarArt lite horizontal body={h.p.art.body} color={h.p.art.color} stripes={h.p.art.stripes} />}
                      <b>{h.short}</b>
                      <i>{h.p.scale}</i>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* trilho lateral */}
      <div className="hero-rail hidden md:flex" style={{ left: "clamp(12px,2.5vw,40px)", top: "17svh" }} role="group" aria-label="Escolher miniatura">
        {items.map((h, i) => (
          <button key={h.slug} type="button" aria-label={`Selecionar ${pad(i + 1)}: ${h.p.name}`} aria-current={i === active} onClick={() => pickItem(i)} />
        ))}
      </div>
      <button
        type="button"
        className="hero-tool hero-rail !p-0 !h-11 !w-11 !rounded-full items-center justify-center text-white"
        style={{ right: "clamp(12px,2.5vw,40px)", top: "clamp(86px,17svh,170px)", display: "grid", placeItems: "center" }}
        onClick={() => setPlaying((v) => !v)}
        aria-pressed={playing}
        aria-label={playing ? "Pausar a troca automática" : "Retomar a troca automática"}
        title={playing ? "Pausar" : "Reproduzir"}
      >
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="3.6" height="12" rx="1" /><rect x="8.4" y="1" width="3.6" height="12" rx="1" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" /></svg>
        )}
      </button>

      <button type="button" className="hero-arrow l" onClick={prev} aria-label="Miniatura anterior"><Chevron dir={-1} /></button>
      <button type="button" className="hero-arrow r" onClick={next} aria-label="Próxima miniatura"><Chevron dir={1} /></button>

      {/* leituras técnicas (telas largas) */}
      <dl className="hero-readout hidden xl:block" style={{ left: "clamp(90px,7vw,140px)", top: "33svh" }} key={`l${active}`}>
        <div style={{ animation: "page-in .6s .3s both" }}>
          <dt>Montadora</dt><dd>{cur.p.make}</dd>
          <dt>Fabricante</dt><dd>{cur.p.maker}</dd>
        </div>
      </dl>
      <div className="hero-readout hidden xl:block text-right" style={{ right: "clamp(90px,7vw,140px)", top: "31svh" }} aria-hidden="true">
        <svg width="132" height="78" viewBox="0 0 120 70" className="ml-auto">
          <path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="5" strokeLinecap="round" />
          <path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray="157" strokeDashoffset={157 * (1 - frac)} style={{ transition: "stroke-dashoffset 1s cubic-bezier(.2,.7,.2,1)" }} />
          <text x="60" y="56" textAnchor="middle" fill="#fff" fontFamily="Michroma, sans-serif" fontSize="15">{cur.p.scale}</text>
        </svg>
        <p className="mt-1 text-[.62rem] uppercase tracking-[.28em] text-white/65" style={{ fontFamily: "var(--font-tech)" }}>Escala</p>
      </div>

      {/* mensagem principal + chamadas comerciais */}
      <div className="hero-center">
        <p className="hero-kicker" key={active} style={{ animation: "page-in .6s .3s both" }}>
          <span>{pad(active + 1)} / {pad(N)}</span>
          <span>{cur.p.name}</span>
          <span className="hidden sm:inline">Escala {cur.p.scale}</span>
          <span className="hidden sm:inline opacity-70">Modelo demonstrativo</span>
          <Link to={`/produto/${cur.p.slug}`}>Ver miniatura</Link>
        </p>
        <h1 className="hero-h1">
          Grandes paixões.
          <br />
          <em>Pequenas escalas.</em>
        </h1>
        <p className="hero-p">Descubra miniaturas que carregam a essência das máquinas mais desejadas do mundo.</p>
        <div className="hero-ctas">
          <Link to="/catalogo" className="btn-red">Explore nossa garagem</Link>
          <MarketplaceButton className="btn-ghost">Visite nossa loja</MarketplaceButton>
        </div>
        <p className="sr-only" aria-live="polite">Miniatura em destaque {active + 1} de {N}: {cur.p.name}, escala {cur.p.scale}.</p>
      </div>
    </section>
  );
}

// evita tree-shaking do plugin em builds
void ScrollTrigger;
