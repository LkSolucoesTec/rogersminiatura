import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowIcon, CloseIcon } from "./Icons";

/** Visualizador ampliado com navegação por teclado e zoom (clique alterna, mouse move o foco). */
export default function Lightbox({ count, index, onChange, onClose, render, caption }: { count: number; index: number; onChange: (i: number) => void; onClose: () => void; render: (i: number) => ReactNode; caption?: (i: number) => string }) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      prev?.focus?.();
    };
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const nodes = dialog.current?.querySelectorAll<HTMLElement>("button, [tabindex='0']");
        if (nodes?.length) {
          const first = nodes[0], last = nodes[nodes.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
      if (e.key === "ArrowRight") { setZoom(false); onChange((index + 1) % count); }
      if (e.key === "ArrowLeft") { setZoom(false); onChange((index - 1 + count) % count); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [index, count, onChange, onClose]);

  const go = (d: number) => { setZoom(false); onChange((index + d + count) % count); };

  return (
    <div ref={dialog} className="fixed inset-0 z-[90] flex flex-col bg-black/95 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Imagem ampliada">
      <div className="flex items-center justify-between px-4 py-3 md:px-8">
        <p className="font-tech text-xs uppercase tracking-[.3em] text-[#b8bcc2]">{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</p>
        <button ref={closeBtn} onClick={onClose} aria-label="Fechar visualização" className="grid h-11 w-11 place-items-center border border-white/30 text-white hover:bg-[#f02b24]"><CloseIcon /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
        <button onClick={() => go(-1)} aria-label="Imagem anterior" className="absolute left-2 z-10 grid h-12 w-12 rotate-180 place-items-center border border-white/30 bg-black/40 text-white hover:bg-[#f02b24] md:left-6"><ArrowIcon /></button>
        <div
          className={`relative h-full w-full max-w-6xl overflow-hidden ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          role="button" tabIndex={0} aria-label="Alternar ampliação" aria-pressed={zoom}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setZoom(z => !z); } }}
          onClick={() => setZoom((z) => !z)}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
          }}
        >
          <div className="h-full w-full transition-transform duration-500 ease-out" style={{ transform: zoom ? "scale(2.2)" : "scale(1)", transformOrigin: origin }}>{render(index)}</div>
        </div>
        <button onClick={() => go(1)} aria-label="Próxima imagem" className="absolute right-2 z-10 grid h-12 w-12 place-items-center border border-white/30 bg-black/40 text-white hover:bg-[#f02b24] md:right-6"><ArrowIcon /></button>
      </div>
      <p className="px-4 py-4 text-center font-tech text-xs uppercase tracking-[.25em] text-[#9ea2a9]">{caption?.(index)} · clique para {zoom ? "reduzir" : "ampliar"}</p>
    </div>
  );
}
