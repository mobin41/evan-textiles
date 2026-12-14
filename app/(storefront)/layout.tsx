import { Suspense, type ReactNode } from "react";
import { getStoreSettings } from "@/src/lib/data";
import { SiteFooter } from "@/src/components/storefront/site-footer";
import { SiteHeader } from "@/src/components/storefront/site-header";

async function StorefrontFrame({ children }: { children: ReactNode }) {
  const settings = await getStoreSettings();
  return (
    <>
      <title>{settings.storeName}</title>
      <SiteHeader settings={settings} />
      <main className="site-main">{children}</main>
      <SiteFooter settings={settings} />
    </>
  );
}

export default function StorefrontLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--paper)" }} />}>
      <StorefrontFrame>{children}</StorefrontFrame>
    </Suspense>
  );
}
