import Logo from "./Logo";
import { site } from "../config/site";
import { photo } from "../lib/photos";
import { Link } from "../lib/router";
import { SafeImg } from "./ProductImage";
import { ArrowIcon } from "./Icons";

export default function About() {
  return (
    <section id="sobre" className="relative overflow-hidden px-4 py-20 md:px-8 md:py-28" aria-labelledby="t-sobre">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2">
        {/* composição: foto + logotipo sobreposto */}
        <div className="relative mx-auto aspect-[5/4] w-full max-w-[640px]" data-reveal="left">
          <div className="absolute inset-0 right-[14%] top-[10%] overflow-hidden" style={{ clipPath: "polygon(0 0, 100% 0, 100% 86%, 88% 100%, 0 100%)" }}>
            <SafeImg src={photo("about")} alt="Fotografia ilustrativa de uma miniatura de Ferrari vermelha" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-transparent to-[#b50909]/30" aria-hidden="true" />
          </div>
          <div className="absolute bottom-0 right-0 top-0 hidden w-[2px] bg-gradient-to-b from-transparent via-[#f02b24] to-transparent md:block" aria-hidden="true" />
          <div className="carbon absolute -bottom-6 right-0 w-[52%] border border-white/15 p-3 shadow-[0_30px_60px_rgba(0,0,0,.7)]" style={{ clipPath: "polygon(18px 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100%,0 18px)" }}>
            <Logo className="h-auto w-full" />
          </div>
        </div>

        <div data-reveal>
          <p className="kicker">09 — Sobre a Roger's</p>
          <h2 id="t-sobre" className="h-section mt-3">{site.about.title}</h2>
          <div className="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-[#c6c9ce]">
            {site.about.paragraphs.map((t) => <p key={t}>{t}</p>)}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {[["Curadoria", "Modelos escolhidos com critério"], ["Atendimento", "Conversa direta, sem intermediários"], ["Canais oficiais", "WhatsApp e Mercado Livre"]].map(([a, b]) => (
              <li key={a} className="border-l-2 border-[#f02b24] pl-4">
                <p className="font-tech text-sm font-bold uppercase tracking-[.16em]">{a}</p>
                <p className="mt-1 text-xs text-[#9ea2a9]">{b}</p>
              </li>
            ))}
          </ul>
          <Link to="/catalogo" className="btn-ghost mt-9">Conhecer o catálogo <ArrowIcon width={16} /></Link>
          <p className="mt-5 text-xs text-white/35">{site.about.note}</p>
        </div>
      </div>
    </section>
  );
}
