import type { Edition } from "./types";

export const editions: Edition[] = [
  {
    slug: "coastal-fog",
    title: "Coastal Fog",
    subtitle: "Dawn at Muir Beach",
    description:
      "A two-color letterpress study of marine layer rolling over coastal bluffs. Printed from hand-carved linoleum blocks on 110lb cotton rag, each impression carries the slight variation that makes letterpress irreplaceable.",
    artist: "Jordan Ellis",
    paperStock: "110lb Crane's Lettra Flourescent White",
    inkColors: ["Prussian Blue", "Warm Gray"],
    dimensions: '18" × 24"',
    priceCents: 8500,
    totalCopies: 25,
    releaseDate: "2026-03-15",
    pickupLocation: "Ellis Press Studio, 441 Clement St, San Francisco",
    status: "active",
    heroColor: "#3D5A73",
    accentColor: "#8BA4B8",
  },
  {
    slug: "night-bloom",
    title: "Night Bloom",
    subtitle: "Evening Primrose Series №3",
    description:
      "Deep burgundy and gold ink on midnight navy stock. A botanical specimen rendered in the tradition of 19th-century naturalist prints — but cut from wood type ornaments and hand-set metal type.",
    artist: "Jordan Ellis",
    paperStock: "130lb French Paper Poptone Black Licorice",
    inkColors: ["Burgundy", "Metallic Gold"],
    dimensions: '16" × 20"',
    priceCents: 12000,
    totalCopies: 15,
    releaseDate: "2026-04-01",
    pickupLocation: "Ellis Press Studio, 441 Clement St, San Francisco",
    status: "active",
    heroColor: "#4A1C2E",
    accentColor: "#C9A227",
  },
  {
    slug: "signal-fire",
    title: "Signal Fire",
    subtitle: "Geometric Warning №7",
    description:
      "Bold wood type geometry in flame orange and charcoal. Inspired by vintage maritime distress signals and WPA-era public safety posters. A single-plate run with deliberate ink starvation on the edges.",
    artist: "Jordan Ellis",
    paperStock: "100lb Mohawk Superfine Eggshell",
    inkColors: ["Flame Orange", "Charcoal"],
    dimensions: '12" × 18"',
    priceCents: 6500,
    totalCopies: 30,
    releaseDate: "2026-02-28",
    pickupLocation: "Ellis Press Studio, 441 Clement St, San Francisco",
    status: "active",
    heroColor: "#C45C26",
    accentColor: "#2C2824",
  },
];

export function getEdition(slug: string): Edition | undefined {
  return editions.find((e) => e.slug === slug);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(cents / 100);
}
