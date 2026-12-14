import { Suspense } from "react";
import { getStoreSettings } from "@/src/lib/data";
import { AuthForm } from "@/src/components/admin/auth-form";
import { BrandMark } from "@/src/components/storefront/brand";
import { Card } from "@/src/components/ui/card";
import Link from "next/link";

async function AdminLoginContent() {
  const settings = await getStoreSettings();
  return (
    <main className="auth-shell">
      <title>{settings.storeName} · Admin sign in</title>
      <section className="auth-art" aria-label="Textile studio">
        <Link className="auth-home" href="/">{settings.storeName}</Link>
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
          alt="Quiet, sunlit textile studio"
        />
        <div className="auth-art-copy">
          <span className="eyebrow" style={{ color: "#e7c2a9" }}>A place for the people behind the pieces</span>
          <h2>Every detail tells a story.</h2>
          <p>Studio access · {settings.storeName}</p>
        </div>
      </section>
      <section className="auth-panel">
        <Card className="auth-card">
          <div className="auth-brand">
            <BrandMark logoUrl={settings.logoUrl} />
            <div className="brand-name">{settings.storeName}</div>
            <div className="brand-tagline">{settings.tagline ?? "A story woven into every thread."}</div>
          </div>
          <AuthForm />
        </Card>
      </section>
    </main>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#f2efe7" }} />}>
      <AdminLoginContent />
    </Suspense>
  );
}
