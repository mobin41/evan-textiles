import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cacheTag } from "next/cache";
import { DressDetail } from "@/src/components/storefront/dress-detail";
import { getDress, getDresses } from "@/src/lib/data";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return getDressMetadata(id);
}

async function getDressMetadata(id: string): Promise<Metadata> {
  "use cache";
  cacheTag(`dress-${id}`);
  const dress = await getDress(id);
  return dress
    ? { title: dress.name, description: dress.description }
    : { title: "Piece not found" };
}

export default async function DressPage({ params }: Props) {
  const { id } = await params;
  const [dress, allDresses] = await Promise.all([getDress(id), getDresses()]);
  if (!dress) notFound();

  const related = allDresses
    .filter((item) => item.id !== dress.id && item.category === dress.category)
    .slice(0, 4);
  return <DressDetail dress={dress} related={related} />;
}
