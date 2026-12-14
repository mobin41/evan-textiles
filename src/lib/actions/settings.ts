"use server";

import { randomInt } from "node:crypto";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { hash } from "bcryptjs";
import { getDb } from "@/src/db";
import { adminUsers, storeSettings } from "@/src/db/schema";
import { getAdminSessionId } from "@/src/lib/auth";

async function requireAdmin() {
  const id = await getAdminSessionId();
  if (!id) throw new Error("You must be signed in as an admin.");
  return id;
}

export async function updateBranding(formData: FormData) {
  await requireAdmin();
  const storeName = String(formData.get("storeName") ?? "").trim();
  const tagline = String(formData.get("tagline") ?? "").trim();
  const logoUrl = String(formData.get("logoUrl") ?? "").trim();
  if (storeName.length < 2 || storeName.length > 120) {
    throw new Error("Store name must be between 2 and 120 characters.");
  }
  if (tagline.length > 180) throw new Error("Tagline must be 180 characters or fewer.");
  if (
    logoUrl &&
    (!/^https:\/\//i.test(logoUrl) || logoUrl.length > 2048)
  ) {
    throw new Error("Logo URL must be a secure HTTPS address.");
  }

  const database = getDb();
  const [existing] = await database.select({ id: storeSettings.id }).from(storeSettings).limit(1);
  if (existing) {
    await database
      .update(storeSettings)
      .set({
        storeName,
        tagline: tagline || null,
        logoUrl: logoUrl || null,
        updatedAt: new Date(),
      })
      .where(eq(storeSettings.id, existing.id));
  } else {
    await database.insert(storeSettings).values({
      storeName,
      tagline: tagline || null,
      logoUrl: logoUrl || null,
      updatedAt: new Date(),
    });
  }
  revalidatePath("/", "layout");
  revalidatePath("/admin", "layout");
}

export type SecurityState = { error?: string; backupCodes?: string[]; success?: string };

function createBackupCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 8 }, () => alphabet[randomInt(alphabet.length)]).join("");
}

async function saveBackupCodes(adminId: string) {
  const codes = Array.from({ length: 8 }, createBackupCode);
  const hashes = await Promise.all(codes.map((code) => hash(code, 12)));
  await getDb().update(adminUsers).set({ backupCodes: hashes }).where(eq(adminUsers.id, adminId));
  return codes;
}

export async function updateSecuritySettings(
  _previousState: SecurityState,
  formData: FormData,
): Promise<SecurityState> {
  const adminId = await requireAdmin();
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const twoFactorMethod: "EMAIL" | "SMS" =
    formData.get("twoFactorMethod") === "SMS" ? "SMS" : "EMAIL";
  const isTwoFactorEnabled = formData.get("isTwoFactorEnabled") === "on";

  if (!/^[a-zA-Z0-9._-]{3,80}$/.test(username)) {
    return { error: "Username must be 3–80 characters (letters, numbers, . _ or -)." };
  }
  if (password && password.length < 10) {
    return { error: "New password must be at least 10 characters long." };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid recovery email address." };
  }
  if (phone && !/^\+[1-9]\d{7,14}$/.test(phone)) {
    return { error: "Enter a phone number in international format, for example +14155550123." };
  }
  if (isTwoFactorEnabled && twoFactorMethod === "EMAIL" && !email) {
    return { error: "Add a recovery email before enabling email verification." };
  }
  if (isTwoFactorEnabled && twoFactorMethod === "SMS" && !phone) {
    return { error: "Add a recovery phone number before enabling SMS verification." };
  }

  const database = getDb();
  const values = {
    username,
    email: email || null,
    phone: phone || null,
    twoFactorMethod,
    isTwoFactorEnabled,
    ...(password ? { passwordHash: await hash(password, 12) } : {}),
  };
  const [beforeUpdate] = await database
    .select({ isTwoFactorEnabled: adminUsers.isTwoFactorEnabled })
    .from(adminUsers)
    .where(eq(adminUsers.id, adminId))
    .limit(1);
  try {
    await database.update(adminUsers).set(values).where(eq(adminUsers.id, adminId));
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "23505"
    ) {
      return { error: "That username is already in use." };
    }
    throw error;
  }

  let backupCodes: string[] | undefined;
  if (isTwoFactorEnabled) {
    if (!beforeUpdate?.isTwoFactorEnabled) {
      backupCodes = await saveBackupCodes(adminId);
    } else {
      const [existing] = await database
        .select({ backupCodes: adminUsers.backupCodes })
        .from(adminUsers)
        .where(eq(adminUsers.id, adminId))
        .limit(1);
      if (!existing?.backupCodes.length) backupCodes = await saveBackupCodes(adminId);
    }
  }
  revalidatePath("/admin/settings/security");
  return {
    success: "Security settings saved.",
    ...(backupCodes ? { backupCodes } : {}),
  };
}

export async function regenerateBackupCodes(
  _previousState: SecurityState,
  _formData: FormData,
): Promise<SecurityState> {
  void _previousState;
  void _formData;
  const adminId = await requireAdmin();
  const [admin] = await getDb()
    .select({ isTwoFactorEnabled: adminUsers.isTwoFactorEnabled })
    .from(adminUsers)
    .where(eq(adminUsers.id, adminId))
    .limit(1);
  if (!admin?.isTwoFactorEnabled) {
    return { error: "Enable two-factor authentication before generating backup codes." };
  }
  const backupCodes = await saveBackupCodes(adminId);
  revalidatePath("/admin/settings/security");
  return { backupCodes, success: "New backup codes are ready. Save them somewhere safe." };
}
