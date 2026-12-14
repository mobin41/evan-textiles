"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Boxes,
  Shield,
  Store,
} from "lucide-react";

const links = [
  { href: "/admin/dashboard", label: "Overview", icon: BarChart3 },
  { href: "/admin/dresses", label: "Dress inventory", icon: Boxes },
];
const settingsLinks = [
  { href: "/admin/settings/branding", label: "Store branding", icon: Store },
  { href: "/admin/settings/security", label: "Security & access", icon: Shield },
];

function NavigationLink({ href, label, icon: Icon }: (typeof links)[number]) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/admin/dashboard" && pathname.startsWith(`${href}/`));
  return (
    <Link href={href} className={`admin-nav-link ${active ? "active" : ""}`}>
      <Icon size={16} strokeWidth={1.6} /> {label}
    </Link>
  );
}

export function AdminNavigation() {
  return (
    <>
      <div className="admin-nav">
        {links.map((link) => <NavigationLink key={link.href} {...link} />)}
      </div>
      <div className="admin-nav-label">Your studio</div>
      <div className="admin-nav">
        {settingsLinks.map((link) => <NavigationLink key={link.href} {...link} />)}
      </div>
    </>
  );
}

export function AdminMobileNavigation() {
  return (
    <nav className="mobile-admin-nav" aria-label="Admin navigation">
      {[...links, ...settingsLinks].map((link) => <NavigationLink key={link.href} {...link} />)}
    </nav>
  );
}
