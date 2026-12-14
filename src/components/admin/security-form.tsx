"use client";

import { KeyRound, Save, ShieldCheck } from "lucide-react";
import { useActionState, useState } from "react";
import {
  regenerateBackupCodes,
  updateSecuritySettings,
  type SecurityState,
} from "@/src/lib/actions/settings";
import { BackupCodesDialog } from "./backup-codes-dialog";
import { Switch } from "@/src/components/ui/switch";

type Settings = {
  username: string;
  email: string | null;
  phone: string | null;
  isTwoFactorEnabled: boolean;
  twoFactorMethod: "EMAIL" | "SMS";
  backupCodeCount: number;
};

export function SecurityForm({ settings }: { settings: Settings }) {
  const [state, save, savePending] = useActionState<SecurityState, FormData>(
    updateSecuritySettings,
    {},
  );
  const [regenState, regenerate, regenPending] = useActionState<SecurityState, FormData>(
    regenerateBackupCodes,
    {},
  );
  const [dismissedCodes, setDismissedCodes] = useState<string[] | null>(null);
  const codes = state.backupCodes ?? regenState.backupCodes;
  const showCodes = Boolean(codes && dismissedCodes !== codes);

  return (
    <>
      <form action={save} className="admin-panel">
        <h2 className="admin-panel-title">Your sign-in details</h2>
        <p className="admin-panel-copy">A strong password and a way to reach you keep your studio yours.</p>
        <div className="form-grid">
          <label className="form-field">
            <span className="form-label">Admin username</span>
            <input className="form-input" name="username" required minLength={3} maxLength={80} defaultValue={settings.username} />
          </label>
          <label className="form-field">
            <span className="form-label">New password</span>
            <input className="form-input" name="password" type="password" minLength={10} autoComplete="new-password" placeholder="Leave blank to keep current" />
            <span className="form-help">At least 10 characters. Your current password is never shown.</span>
          </label>
          <label className="form-field">
            <span className="form-label">Recovery email</span>
            <input className="form-input" type="email" name="email" defaultValue={settings.email ?? ""} placeholder="you@example.com" />
          </label>
          <label className="form-field">
            <span className="form-label">Recovery phone</span>
            <input className="form-input" type="tel" name="phone" defaultValue={settings.phone ?? ""} placeholder="+14155550123" />
            <span className="form-help">Include the country code when using SMS.</span>
          </label>
        </div>
        <div className="toggle-row">
          <div>
            <div className="toggle-title">Two-factor authentication</div>
            <div className="toggle-copy">Ask for a one-time code each time this account signs in.</div>
          </div>
          <Switch name="isTwoFactorEnabled" defaultChecked={settings.isTwoFactorEnabled} aria-label="Enable two-factor authentication" />
        </div>
        <div className="form-grid" style={{ paddingTop: 10 }}>
          <label className="form-field">
            <span className="form-label">Code delivery method</span>
            <select className="form-select" name="twoFactorMethod" defaultValue={settings.twoFactorMethod}>
              <option value="EMAIL">Email</option>
              <option value="SMS">SMS</option>
            </select>
          </label>
        </div>
        {state.error && <p className="form-error" role="alert">{state.error}</p>}
        {state.success && <p className="form-success" role="status">{state.success}</p>}
        <div className="form-actions">
          <button className="button-primary" type="submit" disabled={savePending}>
            <Save size={14} /> {savePending ? "Saving…" : "Save security settings"}
          </button>
        </div>
      </form>

      <section className="admin-panel">
        <div className="admin-heading-row">
          <div><h2 className="admin-panel-title">Recovery codes</h2><p className="admin-panel-copy">Keep a few one-time keys tucked away for a rainy day.</p></div>
          <ShieldCheck size={20} color="#596349" />
        </div>
        <div className="notice-box">
          {settings.isTwoFactorEnabled
            ? `${settings.backupCodeCount} recovery codes remain. Regenerating them invalidates all previous codes.`
            : "Turn on two-factor authentication to create recovery codes."}
        </div>
        {regenState.error && <p className="form-error" role="alert" style={{ marginTop: 12 }}>{regenState.error}</p>}
        {regenState.success && <p className="form-success" role="status" style={{ marginTop: 12 }}>{regenState.success}</p>}
        <form action={regenerate}>
          <button className="button-outline" type="submit" style={{ marginTop: 16 }} disabled={regenPending || !settings.isTwoFactorEnabled}>
            <KeyRound size={14} /> {regenPending ? "Making new codes…" : "Regenerate backup codes"}
          </button>
        </form>
      </section>
      {showCodes && codes && (
        <BackupCodesDialog codes={codes} onClose={() => setDismissedCodes(codes)} />
      )}
    </>
  );
}
