/**
 * Garage Selector — modelos em destaque na hero.
 * Cada item aponta para um produto do catálogo (slug). Para trocar um modelo,
 * altere o slug e o texto monumental. As cores (c1/c2) definem a iluminação da cena.
 * Todos os modelos são DEMONSTRATIVOS — não representam estoque confirmado.
 */
export interface HeroItem {
  slug: string;
  big: string; // nome monumental
  short: string; // rótulo no painel semicircular
  c1: string; // luz principal (rgb)
  c2: string; // sombra da cena (rgb)
}

export const heroItems: HeroItem[] = [
  { slug: "ford-mustang-shelby-gt500", big: "MUSTANG", short: "Mustang Shelby", c1: "rgb(200,22,28)", c2: "rgb(86,6,10)" },
  { slug: "ferrari-f40", big: "FERRARI", short: "Ferrari F40", c1: "rgb(140,12,22)", c2: "rgb(44,4,8)" },
  { slug: "porsche-911-gt3-rs", big: "911 GT3 RS", short: "Porsche 911 GT3 RS", c1: "rgb(206,58,18)", c2: "rgb(98,18,6)" },
  { slug: "nissan-skyline-gt-r-r34", big: "SKYLINE R34", short: "Skyline GT-R R34", c1: "rgb(176,20,44)", c2: "rgb(58,6,26)" },
  { slug: "lamborghini-huracan", big: "LAMBORGHINI", short: "Lamborghini", c1: "rgb(182,26,14)", c2: "rgb(72,8,4)" },
];
