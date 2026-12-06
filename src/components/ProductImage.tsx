import { useState } from "react";
import CarArt from "./CarArt";
import { photo } from "../lib/photos";
import type { Product } from "../lib/products";

/** Visual de vitrine: fundo de estúdio + miniatura. kind: arte vetorial (full/front/rear) ou fotografia ambiente. */
export type Shot = { kind: "art"; crop: "full" | "front" | "rear" } | { kind: "photo" } | { kind: "real"; src: string };

export const shotsFor = (p: Product): Shot[] => p.images?.length ? p.images.map(src => ({ kind: "real", src })) : [
  { kind: "photo" },
];

export function Placeholder({ text = "Imagem indisponível" }: { text?: string }) {
  return (
    <div className="grid h-full w-full place-items-center bg-[#15161a] text-center">
      <div>
        <CarArt lite body="gt" color="#3a3d44" className="mx-auto h-24 w-auto opacity-60" />
        <p className="mt-2 font-tech text-[.7rem] uppercase tracking-[.25em] text-[#8e9298]">{text}</p>
      </div>
    </div>
  );
}

export function SafeImg({ src, alt, className, priority = false }: { src?: string; alt: string; className?: string; priority?: boolean }) {
  const [bad, setBad] = useState<string>();
  if (!src || bad === src) return <Placeholder />;
  return <img src={src} alt={alt} className={className} loading={priority ? "eager" : "lazy"} decoding="async" onError={() => setBad(src)} />;
}

export default function ProductImage({ product, shot = shotsFor(product)[0], className = "", priority = false, horizontal = false }: { product: Product; shot?: Shot; className?: string; priority?: boolean; horizontal?: boolean }) {
  if (shot.kind === "real") return <div className={`relative overflow-hidden bg-[#15161a] ${className}`}><SafeImg src={photo(shot.src)} alt={product.name} className="h-full w-full object-contain" priority={priority} /></div>;
  if (shot.kind === "photo")
    return (
      <div className={`relative overflow-hidden bg-[#0e0e10] ${className}`}>
        <SafeImg src={photo(product.photo)} alt={`Fotografia ambiente de miniatura automotiva (ilustrativa) — categoria ${product.category}`} className="h-full w-full object-cover" priority={priority} />
        <span className="absolute bottom-2 left-2 bg-black/70 px-2 py-1 font-tech text-[.62rem] uppercase tracking-[.2em] text-[#b8bcc2]">Foto ilustrativa</span>
      </div>
    );
  return <div className={`relative overflow-hidden bg-[#15161a] ${className}`}><SafeImg src={photo(product.photo)} alt="Imagem ilustrativa da categoria, não do produto específico" className="h-full w-full object-cover" priority={priority} /><span className="absolute bottom-2 left-2 bg-black/80 px-2 py-1 text-xs">Imagem da categoria</span></div>;
}
