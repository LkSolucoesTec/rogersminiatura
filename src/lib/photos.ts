/**
 * Fotografias demonstrativas (Pexels, licença gratuita) — veja ASSETS.md.
 * Para substituir: troque o arquivo em src/assets/photos/ mantendo o nome,
 * ou adicione novos arquivos .jpg e referencie a chave (nome sem extensão).
 */
const mods = import.meta.glob("../assets/photos/*.{jpg,jpeg,png,webp,avif}", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

export const photo = (key: string): string | undefined => Object.entries(mods).find(([path]) => path.split("/").pop()?.replace(/\.[^.]+$/, "") === key)?.[1];

/** Logotipo oficial: se existir src/assets/brand/logo.(png|webp|jpg|svg) ele substitui a versão vetorial. */
const logos = import.meta.glob("../assets/brand/logo.*", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
export const officialLogo: string | undefined = Object.values(logos)[0];

const heroAssets = import.meta.glob("../assets/hero/*.{png,webp,avif}", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
export const heroPhoto = (slug: string) => Object.entries(heroAssets).find(([path]) => path.split("/").pop()?.replace(/\.[^.]+$/, "") === slug)?.[1];
