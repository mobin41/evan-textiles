"use server";

import { randomInt } from "node:crypto";
import { desc, eq } from "drizzle-orm";
import { compare, hash } from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/src/db";
import { adminUsers, otpVerifications } from "@/src/db/schema";
import {
  createAdminSession,
  createPendingAdminSession,
  destroyAdminSession,
  getAdminSessionId,
  getPendingAdminId,
  PENDING_COOKIE,
} from "@/src/lib/auth";
import { loginSchema } from "@/src/lib/validation";

export type AuthState = { error?: string; requiresOtp?: boolean; delivery?: string };

async function sendOtp(
  method: "EMAIL" | "SMS",
  destination: string | null,
  code: string,
) {
  if (!destination) {
    throw new Error(
      method === "EMAIL"
        ? "Add a recovery email before using email verification."
        : "Add a recovery phone number before using SMS verification.",
    );
  }

  if (method === "EMAIL" && process.env.RESEND_API_KEY && process.env.EMAIL_FROM) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM,
        to: [destination],
        subject: "Your Evan Textiles sign-in code",
        text: `Your sign-in code is ${code}. It expires in 5 minutes.`,
      }),
    });
    if (!response.ok) throw new Error("Unable to send the verification email.");
    return;
  }

  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_FROM_NUMBER;
  if (method === "SMS" && accountSid && authToken && fromNumber) {
    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          To: destination,
          From: fromNumber,
          Body: `Your Evan Textiles sign-in code is ${code}. It expires in 5 minutes.`,
        }),
      },
    );
    if (!response.ok) throw new Error("Unable to send the verification SMS.");
    return;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      method === "EMAIL"
        ? "Configure RESEND_API_KEY and EMAIL_FROM to deliver email codes."
        : "Configure Twilio credentials to deliver SMS codes.",
    );
  }
  console.info(`[local 2FA] ${method} code for ${destination}: ${code}`);
}

export async function loginAction(
  _previousState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const credentials = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });
  if (!credentials.success) return { error: "Enter a username and password." };

  const [admin] = await getDb()
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.username, credentials.data.username))
    .limit(1);
  if (!admin || !(await compare(credentials.data.password, admin.passwordHash))) {
    return { error: "Those sign-in details don’t match. Please try again." };
  }

  if (admin.isTwoFactorEnabled) {
    const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
    const database = getDb();
    await database
      .delete(otpVerifications)
      .where(eq(otpVerifications.adminId, admin.id));
    await database.insert(otpVerifications).values({
      adminId: admin.id,
      otpCode: await hash(code, 12),
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });
    await sendOtp(
      admin.twoFactorMethod,
      admin.twoFactorMethod === "EMAIL" ? admin.email : admin.phone,
      code,
    );
    await createPendingAdminSession(admin.id);
    return {
      requiresOtp: true,
      delivery:
        admin.twoFactorMethod === "EMAIL"
          ? `We sent a code to ${admin.email}`
          : `We sent a code to ${admin.phone}`,
    };
  }

  await createAdminSession(admin.id);
  redirect("/admin/dashboard");
}

export async function verifyOtpAction(
  _previousState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const adminId = await getPendingAdminId();
  if (!adminId) return { error: "Your verification session expired. Sign in again." };

  const code = String(formData.get("code") ?? "").trim();
  if (!/^(?:\d{6}|[A-Za-z0-9]{8})$/.test(code)) {
    return { error: "Enter a valid six-digit code or eight-character backup code." };
  }

  const database = getDb();
  const [admin] = await database
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.id, adminId))
    .limit(1);
  if (!admin?.isTwoFactorEnabled) {
    return { error: "Two-factor verification is no longer available for this account." };
  }

  if (/^\d{6}$/.test(code)) {
    const [otp] = await database
      .select()
      .from(otpVerifications)
      .where(eq(otpVerifications.adminId, adminId))
      .orderBy(desc(otpVerifications.expiresAt))
      .limit(1);

    if (!otp || otp.expiresAt <= new Date() || !(await compare(code, otp.otpCode))) {
      return { error: "That code is incorrect or has expired." };
    }
    await database
      .delete(otpVerifications)
      .where(eq(otpVerifications.adminId, adminId));
  } else {
    const matchedIndex = await Promise.all(
      admin.backupCodes.map((backupCode) => compare(code.toUpperCase(), backupCode)),
    ).then((matches) => matches.findIndex(Boolean));
    if (matchedIndex < 0) return { error: "That backup code is invalid or already used." };
    await database
      .update(adminUsers)
      .set({
        backupCodes: admin.backupCodes.filter((_, index) => index !== matchedIndex),
      })
      .where(eq(adminUsers.id, adminId));
    await database
      .delete(otpVerifications)
      .where(eq(otpVerifications.adminId, adminId));
  }

  await createAdminSession(adminId);
  redirect("/admin/dashboard");
}

export async function logoutAction() {
  const adminId = await getAdminSessionId();
  if (adminId) await destroyAdminSession();
  else {
    const cookieStore = await cookies();
    cookieStore.delete(PENDING_COOKIE);
  }
  redirect("/");
}
