export interface Edition {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  artist: string;
  paperStock: string;
  inkColors: string[];
  dimensions: string;
  priceCents: number;
  totalCopies: number;
  releaseDate: string;
  pickupLocation: string;
  status: "active" | "sold_out" | "upcoming";
  heroColor: string;
  accentColor: string;
}

export interface Reservation {
  id: string;
  editionSlug: string;
  editionTitle: string;
  copyNumber: number;
  customerEmail: string;
  customerName: string;
  stripeSessionId: string;
  amountPaidCents: number;
  confirmedAt: string;
  pickupCode: string;
}

export interface CheckoutMetadata {
  editionSlug: string;
  editionTitle: string;
  copyNumber: string;
}
