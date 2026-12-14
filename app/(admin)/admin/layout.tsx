import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink, LogOut, UserRound } from "lucide-react";
import { eq } from "drizzle-orm";
import { getDb } from "@/src/db";
import { adminUsers } from "@/src/db/schema";
import { getAdminSessionId } from "@/src/lib/auth";
import { getStoreSettings } from "@/src/lib/data";
import { logoutAction } from "@/src/lib/actions/auth";
import { BrandMark } from "@/src/components/storefront/brand";
import { AdminMobileNavigation, AdminNavigation } from "@/src/components/admin/admin-navigation";

async function AdminWorkspace({ children }: { children: ReactNode }) {
  const adminId = await getAdminSessionId();
  if (!adminId) redirect("/admin/login");
  const [admin, settings] = await Promise.all([
    getDb()
      .select({ username: adminUsers.username })
      .from(adminUsers)
      .where(eq(adminUsers.id, adminId))
      .limit(1)
      .then((rows) => rows[0]),
    getStoreSettings(),
  ]);
  if (!admin) redirect("/admin/login");

  return (
    <div className="admin-layout">
      <title>{settings.storeName} · Studio</title>
      <aside className="admin-sidebar">
        <Link href="/admin/dashboard" className="admin-brand">
          <BrandMark logoUrl={settings.logoUrl} />
          <div className="brand-name">{settings.storeName}</div>
          <div className="brand-tagline">{settings.tagline ?? "A story woven into every thread."}</div>
        </Link>
        <div className="admin-nav-label">Workspace</div>
        <AdminNavigation />
        <div className="admin-sidebar-bottom">
          <a className="admin-sidebar-button" href="/" target="_blank" rel="noreferrer">
            <ExternalLink size={14} /> View live store
          </a>
          <form action={logoutAction}>
            <button type="submit" className="admin-sidebar-button" style={{ width: "100%" }}>
              <LogOut size={14} /> Log out
            </button>
          </form>
        </div>
      </aside>
      <div>
        <div className="mobile-admin-top">
          <Link className="brand-lockup" href="/admin/dashboard">
            <BrandMark logoUrl={settings.logoUrl} size={30} />
            <span className="brand-name">{settings.storeName}</span>
          </Link>
          <span className="admin-user"><UserRound size={14} /> {admin.username}</span>
        </div>
        <AdminMobileNavigation />
        <main className="admin-content">
          <header className="admin-topbar">
            <div>
              <div className="admin-overline">Evan Textiles · Studio</div>
              <div className="admin-topbar-title">Good things are in the making.</div>
            </div>
            <div className="admin-user"><UserRound size={15} /> Signed in as {admin.username}</div>
          </header>
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#f6f7f4" }} />}>
      <AdminWorkspace>{children}</AdminWorkspace>
    </Suspense>
  );
}
