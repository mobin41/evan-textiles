import { Save } from "lucide-react";
import { Suspense } from "react";
import { getStoreSettings } from "@/src/lib/data";
import { updateBranding } from "@/src/lib/actions/settings";
import { LogoUploader } from "@/src/components/admin/logo-uploader";

async function BrandingContent() {
  const settings = await getStoreSettings();
  return (
    <>
      <h1 className="admin-page-title">Your name, your story.</h1>
      <p className="admin-page-copy">A few quiet details that make the whole store feel like yours.</p>
      <form className="admin-panel" action={updateBranding}>
        <h2 className="admin-panel-title">Store identity</h2>
        <p className="admin-panel-copy">Your name and mark appear throughout the storefront and studio.</p>
        <div className="form-grid">
          <label className="form-field form-span">
            <span className="form-label">Textiles store name</span>
            <input className="form-input" name="storeName" minLength={2} maxLength={120} required defaultValue={settings.storeName} />
          </label>
          <label className="form-field form-span">
            <span className="form-label">A little tagline</span>
            <input className="form-input" name="tagline" maxLength={180} defaultValue={settings.tagline ?? ""} placeholder="A story woven into every thread." />
          </label>
          <div className="form-field form-span">
            <span className="form-label">Store logo</span>
            <LogoUploader initialLogo={settings.logoUrl ?? ""} />
          </div>
        </div>
        <div className="form-actions"><button className="button-primary" type="submit"><Save size={14} /> Save identity</button></div>
      </form>
      <div className="notice-box" style={{ marginTop: 16 }}>
        Changes update the storefront name, footer, admin studio and browser title immediately.
      </div>
    </>
  );
}

export default function BrandingPage() {
  return (
    <Suspense fallback={<div className="admin-panel" aria-busy="true">Loading your store identity…</div>}>
      <BrandingContent />
    </Suspense>
  );
}
