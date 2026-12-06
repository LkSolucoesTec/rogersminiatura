import raw from "../data/catalog.json";
import type { CarBody } from "../components/CarArt";

export type Availability = "available" | "inquire" | "preorder" | "soldout";
export type CategoryId = "jdm" | "muscle" | "super" | "classicos" | "motorsport" | "offroad";

export interface Product {
  id: string;
  slug: string;
  name: string;
  make: string;
  maker: string;
  category: CategoryId;
  scale: string;
  color: string;
  year: number | null;
  description: string;
  price: number | null;
  availability: Availability;
  material: string | null;
  packaging: string | null;
  mercadoLivreUrl: string | null;
  featured: boolean;
  isNew: boolean;
  special: boolean;
  art: { body: CarBody; color: string; stripes: string | null };
  photo: string;
  images?: string[];
  demo?: boolean;
}

export const products = raw as unknown as Product[];

export const categories: { id: CategoryId; name: string; tagline: string; photo: string }[] = [
  { id: "jdm", name: "JDM", tagline: "Lendas das ruas japonesas, do Skyline ao Supra.", photo: "cat-jdm" },
  { id: "muscle", name: "American Muscle", tagline: "Motores grandes, capôs longos, atitude americana.", photo: "cat-muscle" },
  { id: "super", name: "Superesportivos", tagline: "Cunhas, curvas e cores que param o tráfego.", photo: "cat-super" },
  { id: "classicos", name: "Clássicos", tagline: "Design atemporal e nostalgia sobre quatro rodas.", photo: "cat-classic" },
  { id: "motorsport", name: "Motorsport", tagline: "Pinturas de pista, números e patrocinadores.", photo: "cat-motorsport" },
  { id: "offroad", name: "Off-road & Pick-ups", tagline: "Robustez para qualquer terreno, em escala.", photo: "cat-offroad" },
];

export const categoryName = (id: string) => categories.find((c) => c.id === id)?.name ?? id;

/** Montadoras em destaque na home (ordem de exibição). */
export const featuredMakes = ["Ferrari", "Ford", "Porsche", "Nissan", "BMW", "Lamborghini", "Chevrolet", "Mercedes-Benz"];

/** Fabricantes de miniaturas em destaque. */
export const featuredMakers = ["Hot Wheels", "Mini GT", "Tarmac Works", "Matchbox", "Maisto", "Bburago", "Herpa"];

export const allScales = ["1:18", "1:24", "1:32", "1:43", "1:64", "1:87"];

export const availabilityLabel: Record<Availability, string> = {
  available: "Disponível",
  inquire: "Consultar disponibilidade",
  preorder: "Sob encomenda",
  soldout: "Indisponível",
};

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const uniq = (arr: string[]) => Array.from(new Set(arr)).sort((a, b) => a.localeCompare(b, "pt-BR"));
export const allMakes = () => uniq(products.map((p) => p.make));
export const allMakers = () => uniq(products.map((p) => p.maker));
export const scalesInCatalog = () =>
  allScales.filter((s) => products.some((p) => p.scale === s)).concat(
    uniq(products.map((p) => p.scale)).filter((s) => !allScales.includes(s)),
  );

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);

export const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export interface Filters {
  q: string;
  category: string;
  make: string;
  maker: string;
  scale: string;
  availability: string;
  sort: string;
}
export const emptyFilters: Filters = { q: "", category: "", make: "", maker: "", scale: "", availability: "", sort: "relevance" };

export function applyFilters(list: Product[], f: Filters): Product[] {
  const q = norm(f.q.trim());
  const out = list.filter(
    (p) =>
      (!q || norm(`${p.name} ${p.make} ${p.maker} ${p.color} ${p.scale} ${categoryName(p.category)}`).includes(q)) &&
      (!f.category || p.category === f.category) &&
      (!f.make || p.make === f.make) &&
      (!f.maker || p.maker === f.maker) &&
      (!f.scale || p.scale === f.scale) &&
      (!f.availability || p.availability === f.availability),
  );
  const idx = (p: Product) => products.indexOf(p);
  switch (f.sort) {
    case "price-asc":
      return out.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    case "price-desc":
      return out.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    case "name":
      return out.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    case "new":
      return out.sort((a, b) => Number(b.isNew) - Number(a.isNew) || idx(b) - idx(a));
    default:
      return out.sort((a, b) => Number(b.featured) - Number(a.featured) || idx(a) - idx(b));
  }
}

export const scaleLengthCm = (scale: string) => {
  const d = parseInt(scale.split(":")[1] || "1", 10);
  return 450 / d; // carro de referência: 4,5 m
};
