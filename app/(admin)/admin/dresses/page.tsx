import Link from "next/link";
import { Suspense } from "react";
import { Plus } from "lucide-react";
import { DressTable } from "@/src/components/admin/dress-table";
import { getDresses } from "@/src/lib/data";

async function DressesContent() {
  const allDresses = await getDresses();
  return (
    <>
      <div className="admin-heading-row">
        <div>
          <h1 className="admin-page-title">Dress inventory</h1>
          <p className="admin-page-copy">Keep every considered piece in its place.</p>
        </div>
        <Link href="/admin/dresses/new" className="button-primary"><Plus size={14} /> Add a piece</Link>
      </div>
      <DressTable dresses={allDresses} />
    </>
  );
}

export default function DressesPage() {
  return (
    <Suspense fallback={<div className="admin-panel" aria-busy="true">Loading the collection…</div>}>
      <DressesContent />
    </Suspense>
  );
}
