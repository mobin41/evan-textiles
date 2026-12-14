import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, Boxes, CircleAlert, Plus, Sparkles } from "lucide-react";
import { getDresses } from "@/src/lib/data";
import { DressTable } from "@/src/components/admin/dress-table";

async function DashboardContent() {
  const allDresses = await getDresses();
  const outOfStock = allDresses.filter((dress) => dress.stockCount === 0).length;
  const featured = allDresses.filter((dress) => dress.isFeatured).length;

  return (
    <>
      <div className="admin-heading-row">
        <div>
          <h1 className="admin-page-title">Your studio, at a glance.</h1>
          <p className="admin-page-copy">A little look at what’s on the shelves today.</p>
        </div>
        <Link href="/admin/dresses/new" className="button-primary"><Plus size={14} /> Add a piece</Link>
      </div>
      <section className="stat-grid" aria-label="Store overview">
        <article className="stat-card">
          <div className="stat-head"><span>Total pieces</span><Boxes className="stat-icon" size={17} /></div>
          <strong className="stat-value">{allDresses.length}</strong><div className="stat-foot">Pieces in your collection</div>
        </article>
        <article className="stat-card">
          <div className="stat-head"><span>Out of stock</span><CircleAlert className="stat-icon" size={17} /></div>
          <strong className="stat-value">{outOfStock}</strong><div className="stat-foot">May be ready for a restock</div>
        </article>
        <article className="stat-card">
          <div className="stat-head"><span>Studio favourites</span><Sparkles className="stat-icon" size={17} /></div>
          <strong className="stat-value">{featured}</strong><div className="stat-foot">Featured in the storefront</div>
        </article>
      </section>
      <section>
        <div className="admin-heading-row">
          <div><h2 className="admin-panel-title">Recently added</h2><p className="admin-panel-copy">Your latest additions to the collection.</p></div>
          <Link className="text-link" href="/admin/dresses">View all <ArrowUpRight size={13} /></Link>
        </div>
        <DressTable dresses={allDresses.slice(0, 5)} />
      </section>
    </>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="admin-panel" aria-busy="true">Opening your studio overview…</div>}>
      <DashboardContent />
    </Suspense>
  );
}
