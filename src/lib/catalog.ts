import type { InferSelectModel } from "drizzle-orm";
import type { dresses } from "@/src/db/schema";

export type Dress = InferSelectModel<typeof dresses>;

export const previewDresses: Dress[] = [
  {
    id: "c77f8de8-1a55-4c06-bc4b-ae19c31a7021",
    name: "Meenakari Garden Silk Saree",
    description:
      "A luminous handwoven Kanchipuram silk saree, finished with a traditional zari border and a rich contrast blouse piece. Made for celebrations that become family stories.",
    category: "Silk Sarees",
    fabricType: "Kanchipuram Silk",
    price: "18900.00",
    discountPrice: "16900.00",
    sizes: ["Free Size"],
    colors: ["#8b1e3f", "#d9a441"],
    stockCount: 6,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=85",
    ],
    isFeatured: true,
    createdAt: new Date("2026-10-12T10:00:00.000Z"),
    updatedAt: new Date("2026-11-18T10:00:00.000Z"),
  },
  {
    id: "1b830699-55b0-4d34-a397-78e98e481ae2",
    name: "Saffron Dusk Chanderi Suit",
    description:
      "Light-as-air Chanderi cotton-silk with delicate hand embroidery. A thoughtfully tailored set for long lunches and slow evenings.",
    category: "Ethnic Wear",
    fabricType: "Chanderi Cotton Silk",
    price: "7800.00",
    discountPrice: null,
    sizes: ["S", "M", "L", "XL"],
    colors: ["#d77b45", "#efe1c7"],
    stockCount: 12,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=1200&q=85",
    ],
    isFeatured: true,
    createdAt: new Date("2026-10-18T10:00:00.000Z"),
    updatedAt: new Date("2026-11-20T10:00:00.000Z"),
  },
  {
    id: "6ce5a827-369f-46a1-884c-c63958ec88da",
    name: "Indigo Bloom Everyday Kurta",
    description:
      "A relaxed-fit kurta in breathable, hand-block printed cotton. Finished with subtle gathers and a soft, easy drape for all-day wear.",
    category: "Kurtis",
    fabricType: "Handloom Cotton",
    price: "2850.00",
    discountPrice: "2450.00",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#273b58", "#d5a755"],
    stockCount: 18,
    images: [
      "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=85",
    ],
    isFeatured: false,
    createdAt: new Date("2026-10-23T10:00:00.000Z"),
    updatedAt: new Date("2026-11-21T10:00:00.000Z"),
  },
  {
    id: "f36fd0c0-e9c2-4819-946f-af7eaf3c9824",
    name: "Ivory Heirloom Linen Set",
    description:
      "An easy, polished two-piece set cut from naturally textured linen. The kind of considered essential you will reach for season after season.",
    category: "Casuals",
    fabricType: "Pure Linen",
    price: "6400.00",
    discountPrice: null,
    sizes: ["S", "M", "L", "XL"],
    colors: ["#e8dfd1", "#75836e"],
    stockCount: 9,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    ],
    isFeatured: true,
    createdAt: new Date("2026-10-28T10:00:00.000Z"),
    updatedAt: new Date("2026-11-24T10:00:00.000Z"),
  },
  {
    id: "34ef67af-d89d-4355-952b-51b6461c5f9e",
    name: "Monsoon Rose Georgette Saree",
    description:
      "A fluid georgette saree in a painterly rose palette, finished with a delicately worked edge. Includes an unstitched matching blouse piece.",
    category: "Silk Sarees",
    fabricType: "Georgette",
    price: "9200.00",
    discountPrice: null,
    sizes: ["Free Size"],
    colors: ["#b96b77", "#f0d8c8"],
    stockCount: 0,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=85",
    ],
    isFeatured: false,
    createdAt: new Date("2026-11-02T10:00:00.000Z"),
    updatedAt: new Date("2026-11-28T10:00:00.000Z"),
  },
  {
    id: "2f0f7d96-1715-4cfe-8772-45a1f020dcc4",
    name: "The Sunday Cotton Shirt",
    description:
      "A crisp, easy-to-style shirt made from soft, breathable cotton. Cut with a relaxed shoulder and thoughtful, mother-of-pearl inspired buttons.",
    category: "Menswear",
    fabricType: "Organic Cotton",
    price: "3200.00",
    discountPrice: null,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["#f1ede4", "#87918b"],
    stockCount: 14,
    images: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=85",
    ],
    isFeatured: false,
    createdAt: new Date("2026-11-07T10:00:00.000Z"),
    updatedAt: new Date("2026-11-29T10:00:00.000Z"),
  },
];
