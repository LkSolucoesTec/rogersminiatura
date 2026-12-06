import { useEffect, useRef, useState, type ReactNode } from "react";
import { hasWhatsApp, site } from "../config/site";

/* ---------- Aviso global (configuração pendente) ---------- */
export interface Notice {
  title: string;
  body: string;
  copy?: string;
  copyLabel?: string;
}
export const notify = (n: Notice) => window.dispatchEvent(new CustomEvent("rm:notice", { detail: n }));

export function NoticeHost() {
  const [n, setN] = useState<Notice | null>(null);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = (e: Event) => {
      setCopied(false);
      setN((e as CustomEvent<Notice>).detail);
    };
    window.addEventListener("rm:notice", on);
    return () => window.removeEventListener("rm:notice", on);
  }, []);
  useEffect(() => {
    if (!n) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && setN(null);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      prev?.focus?.();
    };
  }, [n]);
  if (!n) return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-5" role="dialog" aria-modal="true" aria-labelledby="notice-title">
      <button aria-label="Fechar aviso" tabIndex={-1} className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setN(null)} />
      <div ref={ref} className="frame chamfer relative w-full max-w-md" style={{ animation: "page-in .35s both" }}>
        <div className="inner chamfer p-7">
          <p className="font-tech text-[11px] tracking-[.3em] text-[#f02b24]">AVISO</p>
          <h2 id="notice-title" className="mt-2 font-display text-2xl uppercase leading-tight">{n.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#b8bcc2]">{n.body}</p>
          {n.copy && (
            <div className="mt-4 border border-white/10 bg-black/40 p-3 text-xs leading-relaxed text-[#d8dade]">{n.copy}</div>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            {n.copy && (
              <button
                className="btn-ghost"
                onClick={() => {
                  navigator.clipboard?.writeText(n.copy!).then(() => setCopied(true)).catch(() => setCopied(false));
                }}
              >
                {copied ? "Mensagem copiada" : n.copyLabel ?? "Copiar mensagem"}
              </button>
            )}
            <button className="btn-red" onClick={() => setN(null)}>Entendi</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- WhatsApp ---------- */
export const waUrl = (message: string) =>
  hasWhatsApp() ? `https://wa.me/${site.whatsapp.number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}` : null;

export const productMessage = (name: string, scale: string) =>
  `Olá! Estava navegando pelo site da Roger's Miniaturas e gostaria de saber mais sobre a miniatura ${name}, escala ${scale}. Ela está disponível?`;

export function WhatsAppButton({ message = site.whatsapp.defaultMessage, className = "btn-ghost", children }: { message?: string; className?: string; children: ReactNode }) {
  const url = waUrl(message);
  if (url)
    return (
      <a className={className} href={url} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        notify({
          title: "WhatsApp em configuração",
          body: "O número oficial da Roger's ainda não foi cadastrado neste site. Copie a mensagem abaixo e envie assim que o canal estiver ativo.",
          copy: message,
        })
      }
    >
      {children}
    </button>
  );
}

/* ---------- Mercado Livre ---------- */
export function MarketplaceButton({ url, className = "btn-red", children }: { url?: string | null; className?: string; children: ReactNode }) {
  const candidate = url || site.mercadoLivre.storeUrl;
  const target = /^https:\/\//i.test(candidate) ? candidate : "";
  if (target)
    return (
      <a className={className} href={target} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        notify({
          title: "Anúncio em configuração",
          body: "O link do Mercado Livre ainda não foi cadastrado para este item. Consulte novamente quando o canal oficial estiver disponível.",
        })
      }
    >
      {children}
    </button>
  );
}

export function InstagramLink({ className, children }: { className?: string; children: ReactNode }) {
  if (/^https:\/\//i.test(site.instagram.url))
    return (
      <a className={className} href={site.instagram.url} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  return (
    <button
      type="button"
      className={className}
      onClick={() => notify({ title: "Instagram em configuração", body: "O perfil oficial do Instagram ainda não foi cadastrado. Volte em breve." })}
    >
      {children}
    </button>
  );
}
