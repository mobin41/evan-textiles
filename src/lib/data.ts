import { eq, desc } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/src/db";
import { dresses, storeSettings } from "@/src/db/schema";
import { previewDresses } from "@/src/lib/catalog";
import { formatPrice } from "@/src/lib/format";

export const defaultStoreSettings = {
  id: 1,
  storeName: "Evan Textiles",
  logoUrl: null,
  tagline: "A story woven into every thread.",
  updatedAt: new Date(0),
};

export async function getStoreSettings() {
  if (!isDatabaseConfigured()) return defaultStoreSettings;

  try {
    const [settings] = await getDb().select().from(storeSettings).limit(1);
    return settings ?? defaultStoreSettings;
  } catch (error) {
    console.warn("Unable to load store settings; using defaults.", error);
    return defaultStoreSettings;
  }
}

export async function getDresses() {
  if (!isDatabaseConfigured()) return previewDresses;
  try {
    return await getDb().select().from(dresses).orderBy(desc(dresses.createdAt));
  } catch (error) {
    console.warn("Unable to load dresses; using the preview catalogue.", error);
    return previewDresses;
  }
}

export async function getDress(id: string) {
  if (!isDatabaseConfigured()) {
    return previewDresses.find((dress) => dress.id === id) ?? null;
  }

  try {
    const [dress] = await getDb().select().from(dresses).where(eq(dresses.id, id)).limit(1);
    return dress ?? null;
  } catch (error) {
    console.warn("Unable to load dress; using the preview catalogue.", error);
    return previewDresses.find((dress) => dress.id === id) ?? null;
  }
}

export { formatPrice };
