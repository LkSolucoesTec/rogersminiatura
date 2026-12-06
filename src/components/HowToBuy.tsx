import { site, hasWhatsApp } from "../config/site";
import { MarketplaceButton, WhatsAppButton } from "../lib/commerce";
import { WhatsAppIcon, ArrowIcon } from "./Icons";

export default function HowToBuy() {
  const mlOk = !!site.mercadoLivre.storeUrl;
  const waOk = hasWhatsApp();
  return (
    <section id="como-comprar" className="relative overflow-hidden py-20 md:py-28" aria-labelledby="t-comprar">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8" data-reveal>
        <p className="kicker">10 — Como comprar</p>
        <h2 id="t-comprar" className="h-section mt-3 max-w-3xl">Dois caminhos. <span className="text-[#f02b24]">Uma só garagem.</span></h2>
      </div>

      <div className="relative mt-12 grid lg:grid-cols-2">
        {/* canal 1 */}
        <div className="carbon relative px-6 py-14 md:px-12 lg:py-20 lg:pl-[max(2rem,calc((100vw-1400px)/2+2rem))] lg:pr-24" style={{ clipPath: undefined }} data-reveal="left">
          <div className="lg:[clip-path:polygon(0_0,100%_0,calc(100%-70px)_100%,0_100%)] absolute inset-0 -z-0 bg-gradient-to-br from-[#26282c] to-[#0e0e10]" aria-hidden="true" />
          <span className="outline-text pointer-events-none absolute right-10 top-4 font-wide text-[8rem] leading-none opacity-60 lg:right-28" aria-hidden="true">01</span>
          <div className="relative max-w-md">
            <p className="font-tech text-xs font-bold uppercase tracking-[.3em] text-[#b8bcc2]">Canal oficial</p>
            <h3 className="mt-3 font-display text-4xl uppercase leading-none md:text-5xl">Mercado Livre</h3>
            <p className="mt-5 text-[1.02rem] leading-relaxed text-[#c6c9ce]">Acesse nossa loja e finalize sua compra diretamente pela plataforma.</p>
            <ol className="mt-6 space-y-2 font-tech text-sm uppercase tracking-[.14em] text-[#9ea2a9]">
              <li><b className="mr-3 text-[#f02b24]">A</b>Escolha a miniatura</li>
              <li><b className="mr-3 text-[#f02b24]">B</b>Abra o anúncio</li>
              <li><b className="mr-3 text-[#f02b24]">C</b>Conclua no Mercado Livre</li>
            </ol>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MarketplaceButton className="btn-red">Comprar no Mercado Livre <ArrowIcon width={16} /></MarketplaceButton>
              {!mlOk && <span className="font-tech text-[.68rem] uppercase tracking-[.2em] text-white/40">Link da loja em configuração</span>}
            </div>
          </div>
        </div>

        {/* canal 2 */}
        <div className="relative px-6 py-14 md:px-12 lg:-ml-[70px] lg:py-20 lg:pl-32 lg:pr-[max(2rem,calc((100vw-1400px)/2+2rem))]" data-reveal="right">
          <div className="lg:[clip-path:polygon(70px_0,100%_0,100%_100%,0_100%)] absolute inset-0 -z-0 bg-[radial-gradient(90%_120%_at_80%_0%,#f02b24,#8d0707_55%,#3a0303)]" aria-hidden="true" />
          <span className="outline-text pointer-events-none absolute right-6 top-4 font-wide text-[8rem] leading-none opacity-50 [-webkit-text-stroke:1px_rgba(255,255,255,.4)]" aria-hidden="true">02</span>
          <div className="relative max-w-md">
            <p className="font-tech text-xs font-bold uppercase tracking-[.3em] text-white/80">Atendimento direto</p>
            <h3 className="mt-3 font-display text-4xl uppercase leading-none md:text-5xl">WhatsApp</h3>
            <p className="mt-5 text-[1.02rem] leading-relaxed text-white/90">Converse com a Roger's, consulte disponibilidade e encontre a próxima miniatura da sua coleção.</p>
            <ol className="mt-6 space-y-2 font-tech text-sm uppercase tracking-[.14em] text-white/75">
              <li><b className="mr-3 text-white">A</b>Escolha a miniatura</li>
              <li><b className="mr-3 text-white">B</b>Envie a mensagem pronta</li>
              <li><b className="mr-3 text-white">C</b>Confirme disponibilidade</li>
            </ol>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <WhatsAppButton className="btn-ghost !bg-black/70 !shadow-none"><WhatsAppIcon width={18} height={18} /> Consultar pelo WhatsApp</WhatsAppButton>
              {!waOk && <span className="font-tech text-[.68rem] uppercase tracking-[.2em] text-white/60">Número em configuração</span>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
