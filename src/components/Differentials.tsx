const items = [
  { t: "Paixão automotiva", d: "Curadoria de quem vive o universo das máquinas.", a: -62 },
  { t: "Miniaturas selecionadas", d: "Escalas, fabricantes e acabamentos escolhidos a dedo.", a: -20 },
  { t: "Atendimento direto", d: "Tire dúvidas e consulte disponibilidade pelo WhatsApp.", a: 22 },
  { t: "Compra pelo Mercado Livre", d: "Finalize o pedido pela plataforma, direto no anúncio.", a: 64 },
];

function Gauge({ angle }: { angle: number }) {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0 md:h-16 md:w-16" aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="#0e0e10" stroke="#5a5e65" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
      {Array.from({ length: 13 }).map((_, i) => {
        const a = (-120 + i * 20) * (Math.PI / 180);
        const r1 = 21, r2 = i % 3 === 0 ? 16.5 : 18.5;
        return <line key={i} x1={32 + r1 * Math.sin(a)} y1={32 - r1 * Math.cos(a)} x2={32 + r2 * Math.sin(a)} y2={32 - r2 * Math.cos(a)} stroke={i > 8 ? "#f02b24" : "#b8bcc2"} strokeWidth={i % 3 === 0 ? 1.8 : 1} />;
      })}
      <g className="origin-center transition-transform duration-[900ms] ease-out group-hover:rotate-[24deg]" style={{ transformOrigin: "32px 32px", transform: `rotate(${angle}deg)` }}>
        <path d="M32 32 L30.4 31 L32 12 L33.6 31 Z" fill="#f02b24" />
      </g>
      <circle cx="32" cy="32" r="3.2" fill="#d9dce0" />
    </svg>
  );
}

export default function Differentials() {
  return (
    <section aria-label="Diferenciais da Roger's" className="relative border-y border-white/10 bg-[#0d0d0e]">
      <div className="ruler absolute inset-x-0 top-0 opacity-60" aria-hidden="true" />
      <ul data-stagger className="mx-auto grid max-w-[1400px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <li key={it.t} className={`group relative flex items-center gap-4 px-6 py-7 md:px-8 ${i > 0 ? "lg:border-l" : ""} border-white/10 ${i % 2 === 1 ? "sm:border-l" : ""} ${i > 0 ? "border-t sm:border-t-0" : ""} ${i > 1 ? "sm:border-t lg:border-t-0" : ""}`}>
            <Gauge angle={it.a} />
            <div>
              <h3 className="font-tech text-[.95rem] font-bold uppercase tracking-[.14em]">{it.t}</h3>
              <p className="mt-1 text-[.82rem] leading-snug text-[#9ea2a9]">{it.d}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
