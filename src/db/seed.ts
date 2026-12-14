import { config } from "dotenv";
import { hash } from "bcryptjs";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import { adminUsers, storeSettings } from "./schema";

config({ path: ".env.local" });
config();

async function seed() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is required to seed the database.");

  const client = postgres(url, { prepare: false, max: 1 });
  try {
    const database = drizzle(client);
    const [admin] = await database
      .select({ id: adminUsers.id })
      .from(adminUsers)
      .where(eq(adminUsers.username, "admin"))
      .limit(1);

    if (!admin) {
      await database.insert(adminUsers).values({
        username: "admin",
        passwordHash: await hash("Admin@123", 12),
      });
      console.info("Created default admin account (admin / Admin@123). Change it after signing in.");
    }

    const [settings] = await database
      .select({ id: storeSettings.id })
      .from(storeSettings)
      .limit(1);
    if (!settings) {
      await database.insert(storeSettings).values({
        storeName: "Evan Textiles",
        tagline: "A story woven into every thread.",
      });
      console.info("Created the initial store settings.");
    }
  } finally {
    await client.end();
  }
}

seed().catch((error: unknown) => {
  console.error("Database seed failed:", error);
  process.exitCode = 1;
});
