import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { nanoid } from "nanoid";
import type { Reservation } from "./types";
import { getEdition } from "./editions";

const STORE_PATH = process.env.VERCEL
  ? "/tmp/pressrun-reservations.json"
  : join(process.cwd(), "data", "reservations.json");

function ensureStore(): Reservation[] {
  const dir = join(process.cwd(), "data");
  if (!process.env.VERCEL && !existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  if (!existsSync(STORE_PATH)) {
    writeFileSync(STORE_PATH, "[]", "utf-8");
    return [];
  }
  try {
    return JSON.parse(readFileSync(STORE_PATH, "utf-8")) as Reservation[];
  } catch {
    return [];
  }
}

function writeStore(reservations: Reservation[]): void {
  writeFileSync(STORE_PATH, JSON.stringify(reservations, null, 2), "utf-8");
}

export function getReservations(): Reservation[] {
  return ensureStore();
}

export function getReservationsForEdition(editionSlug: string): Reservation[] {
  return ensureStore().filter((r) => r.editionSlug === editionSlug);
}

export function getReservationBySessionId(
  sessionId: string
): Reservation | undefined {
  return ensureStore().find((r) => r.stripeSessionId === sessionId);
}

export function getRemainingCopies(editionSlug: string): number {
  const edition = getEdition(editionSlug);
  if (!edition) return 0;
  const claimed = getReservationsForEdition(editionSlug).length;
  return Math.max(0, edition.totalCopies - claimed);
}

export function getNextCopyNumber(editionSlug: string): number | null {
  const edition = getEdition(editionSlug);
  if (!edition) return null;
  const claimed = getReservationsForEdition(editionSlug).length;
  if (claimed >= edition.totalCopies) return null;
  return claimed + 1;
}

export function isEditionSoldOut(editionSlug: string): boolean {
  return getRemainingCopies(editionSlug) === 0;
}

function generatePickupCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function createReservation(data: {
  editionSlug: string;
  editionTitle: string;
  copyNumber: number;
  customerEmail: string;
  customerName: string;
  stripeSessionId: string;
  amountPaidCents: number;
}): Reservation {
  const reservations = ensureStore();

  const existing = reservations.find(
    (r) => r.stripeSessionId === data.stripeSessionId
  );
  if (existing) return existing;

  const reservation: Reservation = {
    id: nanoid(12),
    editionSlug: data.editionSlug,
    editionTitle: data.editionTitle,
    copyNumber: data.copyNumber,
    customerEmail: data.customerEmail,
    customerName: data.customerName,
    stripeSessionId: data.stripeSessionId,
    amountPaidCents: data.amountPaidCents,
    confirmedAt: new Date().toISOString(),
    pickupCode: generatePickupCode(),
  };

  reservations.push(reservation);
  writeStore(reservations);
  return reservation;
}
