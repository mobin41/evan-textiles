import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DressForm } from "@/src/components/admin/dress-form";
import { getDress } from "@/src/lib/data";

async function EditDressContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const dress = await getDress(id);
  if (!dress) notFound();
  return <DressForm dress={dress} />;
}

export default function EditDressPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="admin-panel" aria-busy="true">Loading this piece…</div>}>
      <EditDressContent params={params} />
    </Suspense>
  );
}
