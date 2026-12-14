"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/src/db";
import { dresses } from "@/src/db/schema";
import { getAdminSessionId } from "@/src/lib/auth";
import { dressFormSchema } from "@/src/lib/validation";

function parseDress(formData: FormData) {
  const parsed = dressFormSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    category: formData.get("category"),
    fabricType: formData.get("fabricType"),
    price: formData.get("price"),
    discountPrice: formData.get("discountPrice") || undefined,
    sizes: formData.getAll("sizes"),
    colors: formData.getAll("colors"),
    stockCount: formData.get("stockCount"),
    images: formData.getAll("images"),
    isFeatured: formData.get("isFeatured") === "on",
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Please check the dress details.");
  }
  return parsed.data;
}

async function requireAdmin() {
  if (!(await getAdminSessionId())) throw new Error("You must be signed in as an admin.");
}

export async function createDress(formData: FormData) {
  await requireAdmin();
  const dress = parseDress(formData);
  await getDb().insert(dresses).values({
    ...dress,
    price: dress.price.toFixed(2),
    discountPrice: dress.discountPrice ? dress.discountPrice.toFixed(2) : null,
  });
  revalidatePath("/");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/dresses");
}

export async function updateDress(id: string, formData: FormData) {
  await requireAdmin();
  const dress = parseDress(formData);
  await getDb()
    .update(dresses)
    .set({
      ...dress,
      price: dress.price.toFixed(2),
      discountPrice: dress.discountPrice ? dress.discountPrice.toFixed(2) : null,
      updatedAt: new Date(),
    })
    .where(eq(dresses.id, id));
  revalidatePath("/");
  revalidatePath(`/dress/${id}`);
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/dresses");
}

export async function deleteDress(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid dress ID.");
  await getDb().delete(dresses).where(eq(dresses.id, id));
  revalidatePath("/");
  revalidatePath(`/dress/${id}`);
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/dresses");
}
