import { z } from "zod";

const stringArray = z.array(z.string().trim().min(1).max(80)).max(30);

export const dressFormSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().min(10).max(5000),
  category: z.string().trim().min(2).max(80),
  fabricType: z.string().trim().min(2).max(80),
  price: z.coerce.number().positive().max(10_000_000),
  discountPrice: z.coerce.number().positive().max(10_000_000).optional(),
  sizes: stringArray.min(1),
  colors: stringArray,
  stockCount: z.coerce.number().int().min(0).max(1_000_000),
  images: z.array(z.string().url().refine((url) => url.startsWith("https://"))).min(1).max(10),
  isFeatured: z.boolean(),
}).superRefine((dress, context) => {
  if (dress.discountPrice !== undefined && dress.discountPrice >= dress.price) {
    context.addIssue({
      code: "custom",
      path: ["discountPrice"],
      message: "Offer price must be lower than the original price.",
    });
  }
});

export const loginSchema = z.object({
  username: z.string().trim().min(1).max(80),
  password: z.string().min(1).max(200),
});
