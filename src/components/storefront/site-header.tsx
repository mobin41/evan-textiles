import Link from "next/link";
import { ArrowUpRight, Menu, Search, ShoppingBag } from "lucide-react";
import type { StoreSettings } from "@/src/lib/types";
import { BrandMark } from "./brand";

export function SiteHeader({ settings }: { settings: StoreSettings }) {
  return (
    <>
      <div className="announcement">Complimentary delivery on orders over ₹5,000 · Made with care, always</div>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand-lockup" href="/" aria-label={`${settings.storeName} home`}>
            <BrandMark logoUrl={settings.logoUrl} />
            <span>
              <span className="brand-name">{settings.storeName}</span>
              <span className="brand-tagline">{settings.tagline ?? "A story woven into every thread."}</span>
            </span>
          </Link>
          <nav className="header-nav" aria-label="Main navigation">
            <Link href="/#collection">New arrivals</Link>
            <Link href="/#collection">Sarees</Link>
            <Link href="/#collection">Everyday wear</Link>
            <Link href="/#our-story">Our story</Link>
          </nav>
          <div className="header-tools">
            <details className="mobile-menu">
              <summary aria-label="Open navigation menu"><Menu size={19} strokeWidth={1.5} /></summary>
              <nav className="mobile-menu-panel" aria-label="Mobile navigation">
                <Link href="/#collection">New arrivals</Link>
                <Link href="/#collection">Sarees</Link>
                <Link href="/#collection">Everyday wear</Link>
                <Link href="/#our-story">Our story</Link>
              </nav>
            </details>
            <Link href="/#collection" className="header-icon" aria-label="Search collection">
              <Search size={18} strokeWidth={1.5} />
            </Link>
            <Link href="/#collection" className="header-icon" aria-label="Browse collection">
              <ShoppingBag size={18} strokeWidth={1.5} />
            </Link>
            <Link href="/#collection" className="header-cta">
              Explore <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
