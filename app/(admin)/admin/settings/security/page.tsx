import { eq } from "drizzle-orm";
import { getDb } from "@/src/db";
import { adminUsers } from "@/src/db/schema";
import { getAdminSessionId } from "@/src/lib/auth";
import { SecurityForm } from "@/src/components/admin/security-form";

async function SecuritySettingsContent() {
  const adminId = await getAdminSessionId();
  if (!adminId) return null;
  const [admin] = await getDb()
    .select({
      username: adminUsers.username,
      email: adminUsers.email,
      phone: adminUsers.phone,
      isTwoFactorEnabled: adminUsers.isTwoFactorEnabled,
      twoFactorMethod: adminUsers.twoFactorMethod,
      backupCodes: adminUsers.backupCodes,
    })
    .from(adminUsers)
    .where(eq(adminUsers.id, adminId))
    .limit(1);
  if (!admin) return null;

  return (
    <>
      <h1 className="admin-page-title">A little extra peace of mind.</h1>
      <p className="admin-page-copy">Manage how you sign in and how to get back in if you’re locked out.</p>
      <SecurityForm settings={{
        username: admin.username,
        email: admin.email,
        phone: admin.phone,
        isTwoFactorEnabled: admin.isTwoFactorEnabled,
        twoFactorMethod: admin.twoFactorMethod,
        backupCodeCount: admin.backupCodes.length,
      }} />
    </>
  );
}

export default function SecuritySettingsPage() {
  return (
    <Suspense fallback={<div className="admin-panel" aria-busy="true">Loading security settings…</div>}>
      <SecuritySettingsContent />
    </Suspense>
  );
}
import { Suspense } from "react";
