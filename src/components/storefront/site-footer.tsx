import Link from "next/link";
import { ArrowUpRight, Camera, Shield } from "lucide-react";
import type { StoreSettings } from "@/src/lib/types";
import { CopyrightYear } from "./copyright-year";

export function SiteFooter({ settings }: { settings: StoreSettings }) {
  return (
    <footer className="site-footer" id="our-story">
      <div className="footer-main">
        <div>
          <div className="footer-brand">{settings.storeName}</div>
          <p className="footer-copy">
            Thoughtful textiles, made to be worn, loved and handed down. Rooted in craft,
            woven for the way we live today.
          </p>
        </div>
        <div>
          <div className="footer-heading">Discover</div>
          <div className="footer-links">
            <Link href="/#collection">New arrivals</Link>
            <Link href="/#collection">Silk sarees</Link>
            <Link href="/#collection">Everyday pieces</Link>
          </div>
        </div>
        <div>
          <div className="footer-heading">Here to help</div>
          <div className="footer-links">
            <a href="mailto:hello@loomandlegacy.in">Contact us <ArrowUpRight size={12} /></a>
            <Link href="/#collection">Care guide</Link>
            <Link href="/#collection">Shipping & returns</Link>
          </div>
        </div>
        <div>
          <div className="footer-heading">Stay close to the craft</div>
          <p className="footer-copy">Notes from the studio, new collections and the people behind every thread.</p>
          <a className="footer-links" href="https://instagram.com" target="_blank" rel="noreferrer">
            <span><Camera size={15} /> Follow along</span>
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© <CopyrightYear /> {settings.storeName}. Made with intention.</span>
        <Link className="footer-admin" href="/admin/login"><Shield size={12} /> Admin Login</Link>
      </div>
    </footer>
  );
}
