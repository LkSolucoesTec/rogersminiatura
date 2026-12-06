import Logo from "./Logo";
import { site, hasWhatsApp } from "../config/site";
import { categories } from "../lib/products";
import { InstagramLink, MarketplaceButton, WhatsAppButton } from "../lib/commerce";
import { Link, SectionLink } from "../lib/router";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

const pending = <span className="text-white/35">A definir</span>;

export default function Footer() {
  const col = "font-tech text-[.7rem] font-bold uppercase tracking-[.3em] text-[#f02b24]";
  const li = "block py-1.5 text-sm text-[#b8bcc2] transition hover:text-white";
  return (
    <footer id="contato" className="carbon relative overflow-hidden border-t border-white/10 pt-20" aria-label="Rodapé">
      <span className="outline-text pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[19vw] leading-none opacity-50" aria-hidden="true">ROGER'S</span>
      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-4 pb-14 md:px-8 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div>
          <Logo className="h-32 w-auto" />
          <p className="mt-5 font-tech text-sm font-semibold tracking-[.22em] text-[#d8dade]">{site.brand.slogan.join(" • ")}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#9ea2a9]">{site.brand.concept} Miniaturas automotivas para quem coleciona com paixão.</p>
        </div>
        <nav aria-label="Navegação rápida">
          <h2 className={col}>Navegação</h2>
          <div className="mt-3">
            <SectionLink id="inicio" className={li}>Início</SectionLink>
            <Link to="/catalogo" className={li}>Catálogo</Link>
            <SectionLink id="colecoes" className={li}>Coleções</SectionLink>
            <SectionLink id="escalas" className={li}>Escalas</SectionLink>
            <Link to="/blog" className={li}>Diário da garagem</Link>
            <SectionLink id="sobre" className={li}>Sobre</SectionLink>
            <SectionLink id="como-comprar" className={li}>Como comprar</SectionLink>
          </div>
        </nav>
        <nav aria-label="Categorias">
          <h2 className={col}>Categorias</h2>
          <div className="mt-3">
            {categories.map((c) => <Link key={c.id} to={`/catalogo?categoria=${c.id}`} className={li}>{c.name}</Link>)}
          </div>
        </nav>
        <div>
          <h2 className={col}>Fale com a gente</h2>
          <ul className="mt-3 space-y-1 text-sm text-[#b8bcc2]">
            <li className="py-1.5">WhatsApp: {hasWhatsApp() ? site.whatsapp.display || site.whatsapp.number : pending}</li>
            <li className="py-1.5">Instagram: {site.instagram.handle || pending}</li>
            <li className="py-1.5">E-mail: {site.contact.email || pending}</li>
            <li className="py-1.5">Local: {site.contact.location || pending}</li>
            <li className="py-1.5">Atendimento: {site.contact.hours || pending}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <WhatsAppButton className="btn-ghost !min-h-[44px] !px-4"><WhatsAppIcon width={16} height={16} /> WhatsApp</WhatsAppButton>
            <MarketplaceButton className="btn-ghost !min-h-[44px] !px-4">Mercado Livre</MarketplaceButton>
            <InstagramLink className="btn-ghost !min-h-[44px] !px-4"><InstagramIcon width={16} height={16} /> Instagram</InstagramLink>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10 bg-black/60">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-[#8e9298] md:px-8">
          <p>© {new Date().getFullYear()} {site.brand.name}. Todos os direitos reservados.</p>
          <p className="max-w-xl text-center md:text-right">Vendas realizadas exclusivamente pelos canais oficiais (WhatsApp e Mercado Livre). Produtos, preços e disponibilidade exibidos são demonstrativos. · Desenvolvido por {site.developer.name}</p>
        </div>
      </div>
    </footer>
  );
}
