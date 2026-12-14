import type { storeSettings } from "@/src/db/schema";
import type { InferSelectModel } from "drizzle-orm";

export type StoreSettings = InferSelectModel<typeof storeSettings>;
