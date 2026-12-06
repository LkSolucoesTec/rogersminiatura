import { useId, type ReactNode } from "react";

/**
 * Miniatura demonstrativa em vista superior, desenhada em SVG vetorial.
 * Perspectiva consistente, fundo transparente, leve e 100% offline.
 * Substitua por fotografias reais (PNG/WebP sem fundo) quando houver assets definitivos.
 */
export type CarBody = "muscle" | "gt" | "wedge" | "boxy" | "super" | "classic" | "truck" | "suv";

interface Shape {
  n: number; nw: number; fw: number; fy: number; ww: number; wy: number; rw: number; ry: number; tw: number; t: number;
  cy1: number; cy2: number; cw: number; wing?: boolean; scoop?: boolean; bed?: boolean; rack?: boolean; chrome?: boolean; fa: number; ra: number;
}

const SHAPES: Record<CarBody, Shape> = {
  muscle: { n: 8, nw: 46, fw: 86, fy: 118, ww: 78, wy: 255, rw: 88, ry: 385, tw: 70, t: 474, cy1: 196, cy2: 338, cw: 62, scoop: true, fa: 112, ra: 372 },
  gt: { n: 10, nw: 44, fw: 84, fy: 105, ww: 76, wy: 230, rw: 90, ry: 360, tw: 66, t: 468, cy1: 170, cy2: 322, cw: 60, wing: true, fa: 98, ra: 352 },
  wedge: { n: 6, nw: 24, fw: 82, fy: 150, ww: 70, wy: 265, rw: 88, ry: 395, tw: 72, t: 476, cy1: 205, cy2: 318, cw: 54, fa: 126, ra: 384 },
  boxy: { n: 14, nw: 60, fw: 82, fy: 92, ww: 80, wy: 240, rw: 84, ry: 400, tw: 80, t: 470, cy1: 172, cy2: 356, cw: 66, wing: true, fa: 96, ra: 380 },
  super: { n: 8, nw: 36, fw: 84, fy: 120, ww: 74, wy: 250, rw: 88, ry: 380, tw: 74, t: 474, cy1: 190, cy2: 322, cw: 58, wing: true, fa: 110, ra: 366 },
  classic: { n: 10, nw: 40, fw: 80, fy: 110, ww: 74, wy: 250, rw: 80, ry: 380, tw: 62, t: 470, cy1: 185, cy2: 350, cw: 56, chrome: true, fa: 106, ra: 368 },
  truck: { n: 12, nw: 56, fw: 84, fy: 80, ww: 84, wy: 200, rw: 84, ry: 300, tw: 84, t: 476, cy1: 104, cy2: 216, cw: 66, bed: true, fa: 76, ra: 392 },
  suv: { n: 12, nw: 56, fw: 82, fy: 90, ww: 82, wy: 240, rw: 82, ry: 380, tw: 80, t: 470, cy1: 140, cy2: 420, cw: 70, rack: true, fa: 92, ra: 388 },
};

const toRgb = (h: string) => {
  const s = h.replace("#", "");
  const f = s.length === 3 ? s.split("").map((c) => c + c).join("") : s;
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16));
};
export function shade(hex: string, amt: number) {
  const [r, g, b] = toRgb(hex);
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  const m = (c: number) => Math.round(c + (t - c) * p);
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}

const Both = ({ children }: { children: ReactNode }) => (
  <>
    <g>{children}</g>
    <g transform="translate(200 0) scale(-1 1)">{children}</g>
  </>
);

interface Props {
  body: CarBody;
  color: string;
  stripes?: string | null;
  horizontal?: boolean;
  crop?: "full" | "front" | "rear";
  lite?: boolean;
  className?: string;
  label?: string;
}

export default function CarArt({ body, color, stripes, horizontal = false, crop = "full", lite = false, className, label }: Props) {
  const uid = useId().replace(/:/g, "");
  const p = SHAPES[body];
  const X = (v: number) => 100 + v;
  const half =
    `M100,${p.n} C${X(p.nw)},${p.n} ${X(p.fw - 8)},${p.n + 12} ${X(p.fw - 3)},${p.n + 48} ` +
    `C${X(p.fw)},${p.fy - 30} ${X(p.fw)},${p.fy} ${X(p.fw)},${p.fy + 14} ` +
    `C${X(p.fw)},${p.fy + 70} ${X(p.ww)},${p.wy - 60} ${X(p.ww)},${p.wy} ` +
    `C${X(p.ww)},${p.wy + 50} ${X(p.rw)},${p.ry - 60} ${X(p.rw)},${p.ry} ` +
    `C${X(p.rw)},${p.ry + 30} ${X(p.rw - 4)},${p.t - 22} ${X(p.tw)},${p.t - 6} ` +
    `C${X(p.tw - 16)},${p.t} 114,${p.t} 100,${p.t} Z`;

  const dark = shade(color, -0.6);
  const mid = shade(color, -0.35);
  const { cy1, cy2, cw } = p;
  const glass = `M${100 - cw + 9},${cy1} L${100 + cw - 9},${cy1} Q${100 + cw},${cy1 + 4} ${100 + cw},${cy1 + 30} L${100 + cw},${cy2 - 30} Q${100 + cw - 2},${cy2 - 2} ${100 + cw - 12},${cy2} L${100 - cw + 12},${cy2} Q${100 - cw + 2},${cy2 - 2} ${100 - cw},${cy2 - 30} L${100 - cw},${cy1 + 30} Q${100 - cw},${cy1 + 4} ${100 - cw + 9},${cy1} Z`;
  const roofTop = cy1 + (body === "suv" ? 40 : 28);
  const roofBot = cy2 - (body === "suv" ? 36 : 30);
  const rw2 = cw - 10;

  const vb = horizontal ? "0 0 480 200" : crop === "front" ? "10 0 180 200" : crop === "rear" ? "10 300 180 190" : "0 0 200 480";
  const stripeSegs: [number, number][] = stripes
    ? body === "suv" || body === "truck"
      ? []
      : [
          [p.n + 2, cy1 - 2],
          [roofTop, roofBot],
          [cy2 + 2, p.t - 2],
        ]
    : [];

  const content = (
    <>
      <defs>
        <linearGradient id={`b${uid}`} gradientUnits="userSpaceOnUse" x1="100" y1="0" x2={X(p.rw + 4)} y2="0">
          <stop offset="0" stopColor={shade(color, 0.3)} />
          <stop offset="0.42" stopColor={color} />
          <stop offset="1" stopColor={shade(color, -0.55)} />
        </linearGradient>
        <linearGradient id={`v${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="480">
          <stop offset="0" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.22" stopColor="#fff" stopOpacity="0.26" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#000" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#26323f" />
          <stop offset="0.45" stopColor="#0a0e13" />
          <stop offset="1" stopColor="#040608" />
        </linearGradient>
        <radialGradient id={`s${uid}`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.72" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0.38" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`c${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6d7178" />
          <stop offset="0.3" stopColor="#f4f5f7" />
          <stop offset="0.6" stopColor="#8d9199" />
          <stop offset="1" stopColor="#d4d7dc" />
        </linearGradient>
        <radialGradient id={`h${uid}`}>
          <stop offset="0" stopColor="#fff9e0" />
          <stop offset="0.5" stopColor="#ffe9a8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="100" cy="256" rx="124" ry="268" fill={`url(#s${uid})`} />

      {/* rodas */}
      <Both>
        <rect x={X(p.fw - 20)} y={p.fa - 31} width="28" height="62" rx="9" fill="#0b0b0c" stroke="#2c2d30" strokeWidth="1.2" />
        <rect x={X(p.fw + 2)} y={p.fa - 17} width="3.5" height="34" rx="1.7" fill={`url(#c${uid})`} />
        <rect x={X(p.rw - 20)} y={p.ra - 33} width="29" height="66" rx="9" fill="#0b0b0c" stroke="#2c2d30" strokeWidth="1.2" />
        <rect x={X(p.rw + 2)} y={p.ra - 18} width="3.5" height="36" rx="1.7" fill={`url(#c${uid})`} />
      </Both>

      {/* pára-choques cromados */}
      {p.chrome && (
        <>
          <rect x="52" y="1" width="96" height="9" rx="4.5" fill={`url(#c${uid})`} />
          <rect x="56" y={p.t - 8} width="88" height="9" rx="4.5" fill={`url(#c${uid})`} />
        </>
      )}

      {/* carroceria */}
      <Both>
        <path d={half} fill={`url(#b${uid})`} stroke={dark} strokeWidth="1.4" />
        <path d={half} fill={`url(#v${uid})`} />
      </Both>

      {/* caçamba */}
      {p.bed && (
        <g>
          <rect x="34" y="246" width="132" height={p.t - 262} rx="7" fill="#08090a" stroke={mid} strokeWidth="2" />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x="44" y={256 + i * 20} width="112" height="6" rx="3" fill="#15171a" />
          ))}
        </g>
      )}

      {/* detalhes do capô */}
      {!lite && (
        <>
          <Both>
            <path d={`M${X(p.fw * 0.66)},${p.fy - 40} Q${X(p.fw * 0.56)},${cy1 - 40} ${X(cw - 2)},${cy1 - 2}`} fill="none" stroke="#000" strokeOpacity="0.28" strokeWidth="1.2" />
            <path d={`M${X(p.fw * 0.66) + 1.2},${p.fy - 40} Q${X(p.fw * 0.56) + 1.2},${cy1 - 40} ${X(cw - 2) + 1.2},${cy1 - 2}`} fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="1" />
          </Both>
          {p.scoop && <rect x="80" y="74" width="40" height="98" rx="12" fill={mid} stroke="#000" strokeOpacity="0.35" />}
          {body === "wedge" && (
            <Both>
              <path d={`M${X(16)},${cy1 - 70} L${X(34)},${cy1 - 10}`} stroke="#000" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
              <path d={`M${X(36)},${cy2 + 14} L${X(52)},${cy2 + 70}`} stroke="#000" strokeOpacity="0.55" strokeWidth="7" strokeLinecap="round" />
            </Both>
          )}
          {(body === "super" || body === "gt") && (
            <Both>
              <rect x={X(14)} y={cy2 + 22} width="30" height="36" rx="4" fill="#06070a" opacity="0.75" />
            </Both>
          )}
        </>
      )}

      {/* vidros */}
      <path d={glass} fill={`url(#g${uid})`} stroke="#000" strokeWidth="1.5" strokeLinejoin="round" />
      {!lite && <path d={`M${100 - cw + 12},${cy1 + 3} L${100 + 8},${cy1 + 3} L${100 - 14},${cy1 + 26} L${100 - cw + 6},${cy1 + 26} Z`} fill="#fff" opacity="0.14" />}

      {/* teto */}
      <rect x={100 - rw2} y={roofTop} width={rw2 * 2} height={roofBot - roofTop} rx="20" fill={`url(#b${uid})`} stroke={dark} strokeWidth="1.1" />
      <rect x={100 - rw2} y={roofTop} width={rw2 * 2} height={roofBot - roofTop} rx="20" fill={`url(#v${uid})`} />

      {/* rack */}
      {p.rack && (
        <g fill="none" stroke="#0b0c0d" strokeWidth="3">
          <rect x="48" y={roofTop + 8} width="104" height={roofBot - roofTop - 16} rx="6" />
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1="48" x2="152" y1={roofTop + 8 + (roofBot - roofTop - 16) * f} y2={roofTop + 8 + (roofBot - roofTop - 16) * f} />
          ))}
        </g>
      )}

      {/* faixas */}
      {stripes &&
        stripeSegs.map(([a, b], i) => (
          <g key={i}>
            <rect x="85" y={a} width="12" height={b - a} fill={stripes} opacity="0.95" />
            <rect x="103" y={a} width="12" height={b - a} fill={stripes} opacity="0.95" />
          </g>
        ))}

      {/* retrovisores */}
      {!lite && (
        <Both>
          <rect x={X(cw - 3)} y={cy1 + 8} width="15" height="10" rx="4" fill={mid} stroke="#000" strokeOpacity="0.4" />
        </Both>
      )}

      {/* faróis e lanternas */}
      <Both>
        <ellipse cx={X(p.fw - 24)} cy={p.n + 32} rx={body === "wedge" ? 14 : 10} ry={body === "wedge" ? 3.5 : 6.5} fill={`url(#h${uid})`} transform={`rotate(${body === "wedge" ? 28 : 18} ${X(p.fw - 24)} ${p.n + 32})`} />
        <rect x={X(p.tw - 34)} y={p.t - 26} width="30" height="8" rx="3" fill="#ff2a2a" />
        <rect x={X(p.tw - 34)} y={p.t - 26} width="30" height="3" rx="1.5" fill="#fff" opacity="0.35" />
      </Both>

      {/* aerofólio */}
      {p.wing && (
        <g>
          <rect x="22" y={p.t - 46} width="156" height="22" rx="5" fill="#0d0e10" stroke="#2a2b2f" />
          <rect x="22" y={p.t - 46} width="156" height="5" rx="2.5" fill="#fff" opacity="0.18" />
          <rect x="20" y={p.t - 52} width="6" height="34" rx="3" fill="#191a1d" />
          <rect x="174" y={p.t - 52} width="6" height="34" rx="3" fill="#191a1d" />
        </g>
      )}
    </>
  );

  return (
    <svg
      viewBox={vb}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      {horizontal ? <g transform="translate(480 0) rotate(90)">{content}</g> : content}
    </svg>
  );
}
