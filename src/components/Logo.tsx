import { useId } from "react";
import { officialLogo } from "../lib/photos";

/**
 * Logotipo Roger's Miniaturas.
 * Se o arquivo oficial existir em src/assets/brand/logo.(png|webp|jpg|svg), ele é usado automaticamente.
 * Caso contrário, renderiza esta recriação vetorial fiel à composição original (escudo, Mustang, placa metálica).
 */
export default function Logo({ className = "h-14 w-auto" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  if (officialLogo) return <img src={officialLogo} alt="Roger's Miniaturas — Colecione, Apaixone-se, Acelere" className={className} />;
  return (
    <svg viewBox="0 0 600 570" className={className} role="img" aria-label="Roger's Miniaturas — Colecione, Apaixone-se, Acelere" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`m${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset="0.28" stopColor="#8d9199" />
          <stop offset="0.5" stopColor="#e6e8eb" />
          <stop offset="0.75" stopColor="#6c7078" />
          <stop offset="1" stopColor="#d3d6db" />
        </linearGradient>
        <linearGradient id={`t${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.38" stopColor="#d6d9de" />
          <stop offset="0.52" stopColor="#7e838b" />
          <stop offset="0.7" stopColor="#e9ebee" />
          <stop offset="1" stopColor="#a4a8af" />
        </linearGradient>
        <linearGradient id={`r${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff3b32" />
          <stop offset="1" stopColor="#a30a0a" />
        </linearGradient>
        <radialGradient id={`bg${id}`} cx="0.5" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#25272b" />
          <stop offset="1" stopColor="#050505" />
        </radialGradient>
      </defs>

      {/* escudo */}
      <path d="M300 14 L554 142 L554 402 L300 558 L46 402 L46 142 Z" fill={`url(#m${id})`} />
      <path d="M300 30 L540 150 L540 396 L300 543 L60 396 L60 150 Z" fill={`url(#bg${id})`} />
      <path d="M300 48 L524 160 L524 388 L300 524 L76 388 L76 160 Z" fill="none" stroke="#e5231c" strokeWidth="5" />
      <path d="M300 62 L90 168 L90 380 L300 508 L510 380 L510 168 Z" fill="#070707" opacity="0.9" />
      <path d="M300 62l6.5 14h15l-12 9.5 4.5 15-14-9-14 9 4.5-15-12-9.5h15z" fill="#e5231c" />

      {/* linhas de velocidade */}
      <g stroke="#e5231c" strokeWidth="4" strokeLinecap="round" opacity="0.9">
        <path d="M410 128 L505 128" />
        <path d="M430 146 L510 146" />
        <path d="M420 164 L508 164" />
        <path d="M95 140 L170 140" />
        <path d="M95 158 L150 158" />
      </g>

      {/* Mustang (silhueta estilizada) */}
      <g>
        <path d="M112 262 L120 226 C123 214 134 206 152 202 L212 190 C240 160 280 146 330 146 L398 150 C426 152 444 162 458 180 L488 194 C500 200 506 212 506 228 L506 262 Z" fill="#0b0b0c" stroke="#d6d9de" strokeWidth="3" strokeLinejoin="round" />
        <path d="M232 192 C256 168 288 158 330 158 L392 162 C410 164 424 172 436 186 Z" fill="#14181d" stroke="#8d9199" strokeWidth="2" />
        <path d="M130 218 L496 218" stroke="#3a3d42" strokeWidth="2" />
        <g stroke="#f2f2f2" strokeWidth="9" strokeLinecap="round" opacity="0.95">
          <path d="M338 160 L452 190" />
          <path d="M318 162 L440 198" opacity="0.7" />
        </g>
        <g>
          <circle cx="190" cy="262" r="34" fill="#0a0a0a" stroke="#c9ccd1" strokeWidth="4" />
          <circle cx="190" cy="262" r="19" fill="none" stroke="#9a9ea5" strokeWidth="3" />
          <circle cx="190" cy="262" r="6" fill="#d6d9de" />
          <circle cx="430" cy="262" r="34" fill="#0a0a0a" stroke="#c9ccd1" strokeWidth="4" />
          <circle cx="430" cy="262" r="19" fill="none" stroke="#9a9ea5" strokeWidth="3" />
          <circle cx="430" cy="262" r="6" fill="#d6d9de" />
        </g>
        <ellipse cx="488" cy="214" rx="9" ry="12" fill="#f0f0f0" opacity="0.9" />
      </g>

      {/* placa ROGER'S */}
      <path d="M14 306 L52 290 L548 290 L586 306 L574 388 L524 408 L76 408 L26 388 Z" fill={`url(#m${id})`} />
      <path d="M32 312 L60 300 L540 300 L568 312 L558 380 L520 396 L80 396 L42 380 Z" fill="#141416" />
      <text x="300" y="382" textAnchor="middle" fontFamily="'Chakra Petch','Russo One',sans-serif" fontWeight="700" fontStyle="italic" fontSize="106" letterSpacing="2" fill={`url(#t${id})`} stroke="#2a2c30" strokeWidth="1.5" textLength="500" lengthAdjust="spacingAndGlyphs">
        ROGER’S
      </text>

      {/* MINIATURAS */}
      <g stroke="#e5231c" strokeWidth="4" strokeLinecap="round">
        <path d="M70 428 L160 428" />
        <path d="M70 440 L140 440" />
        <path d="M440 428 L530 428" />
        <path d="M460 440 L530 440" />
      </g>
      <text x="300" y="462" textAnchor="middle" fontFamily="'Chakra Petch','Russo One',sans-serif" fontWeight="700" fontStyle="italic" fontSize="58" fill={`url(#r${id})`} textLength="300" lengthAdjust="spacingAndGlyphs">
        MINIATURAS
      </text>

      <path d="M130 476 L470 476" stroke="#e5231c" strokeWidth="2" />
      <text x="300" y="498" textAnchor="middle" fontFamily="'Chakra Petch',sans-serif" fontWeight="600" fontSize="17" letterSpacing="3" fill="#d9dce0" textLength="340" lengthAdjust="spacing">
        COLECIONE • APAIXONE-SE • ACELERE
      </text>
      <text x="200" y="524" textAnchor="middle" fontFamily="'Chakra Petch',sans-serif" fontWeight="600" fontSize="14" letterSpacing="3" fill="#b8bcc2">EST.</text>
      <text x="400" y="524" textAnchor="middle" fontFamily="'Chakra Petch',sans-serif" fontWeight="600" fontSize="14" letterSpacing="3" fill="#b8bcc2">2024</text>

      {/* pistões cruzados */}
      <g transform="translate(300 520)">
        {[-24, 24].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <rect x="-9" y="-22" width="18" height="22" rx="3" fill={`url(#m${id})`} stroke="#3a3d42" />
            <path d="M-9 -15 H9 M-9 -9 H9" stroke="#3a3d42" strokeWidth="1.5" />
            <rect x="-2.5" y="0" width="5" height="22" fill="#9a9ea5" />
          </g>
        ))}
      </g>
    </svg>
  );
}
