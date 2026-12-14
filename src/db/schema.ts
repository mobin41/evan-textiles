import {
  boolean,
  decimal,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  integer,
  uuid,
} from "drizzle-orm/pg-core";

export const twoFactorMethodEnum = pgEnum("two_factor_method", ["EMAIL", "SMS"]);

export const storeSettings = pgTable("store_settings", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  storeName: text("storeName").notNull().default("Evan Textiles"),
  logoUrl: text("logoUrl"),
  tagline: text("tagline"),
  updatedAt: timestamp("updatedAt", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").primaryKey().defaultRandom(),
  username: text("username").notNull().unique(),
  passwordHash: text("passwordHash").notNull(),
  email: text("email"),
  phone: text("phone"),
  isTwoFactorEnabled: boolean("isTwoFactorEnabled").notNull().default(false),
  twoFactorMethod: twoFactorMethodEnum("twoFactorMethod")
    .notNull()
    .default("EMAIL"),
  backupCodes: jsonb("backupCodes").$type<string[]>().notNull().default([]),
});

export const otpVerifications = pgTable("otp_verifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  adminId: uuid("adminId")
    .notNull()
    .references(() => adminUsers.id, { onDelete: "cascade" }),
  otpCode: text("otpCode").notNull(),
  expiresAt: timestamp("expiresAt", { withTimezone: true }).notNull(),
});

export const dresses = pgTable("dresses", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  fabricType: text("fabricType").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  discountPrice: decimal("discountPrice", { precision: 10, scale: 2 }),
  sizes: text("sizes").array().notNull().default([]),
  colors: text("colors").array().notNull().default([]),
  stockCount: integer("stockCount").notNull().default(0),
  images: text("images").array().notNull().default([]),
  isFeatured: boolean("isFeatured").notNull().default(false),
  createdAt: timestamp("createdAt", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updatedAt", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
