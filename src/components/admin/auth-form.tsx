"use client";

import { ArrowLeft, ArrowRight, KeyRound, LockKeyhole, ShieldCheck } from "lucide-react";
import { useActionState, useState } from "react";
import {
  loginAction,
  verifyOtpAction,
  type AuthState,
} from "@/src/lib/actions/auth";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

export function AuthForm() {
  const [useBackup, setUseBackup] = useState(false);
  const [loginState, login, loginPending] = useActionState<AuthState, FormData>(
    loginAction,
    {},
  );
  const [verifyState, verify, verifyPending] = useActionState<AuthState, FormData>(
    verifyOtpAction,
    {},
  );

  if (loginState.requiresOtp) {
    return (
      <>
        <h1 className="auth-title">One last step.</h1>
        <p className="auth-subtitle">
          {loginState.delivery ?? "Enter your six-digit verification code to continue."}
        </p>
        <form action={verify}>
          <label className="form-field">
            <span className="form-label">{useBackup ? "8-character backup code" : "6-digit verification code"}</span>
            <Input
              className="otp-input"
              name="code"
              inputMode={useBackup ? "text" : "numeric"}
              autoComplete="one-time-code"
              pattern={useBackup ? "[A-Za-z0-9]{8}" : "[0-9]{6}"}
              maxLength={useBackup ? 8 : 6}
              placeholder={useBackup ? "ABCD1234" : "••••••"}
              required
              autoFocus
            />
          </label>
          {verifyState.error && <p className="form-error" role="alert">{verifyState.error}</p>}
          <Button className="auth-submit" type="submit" disabled={verifyPending}>
            {verifyPending ? "Verifying…" : "Verify & continue"} <ArrowRight size={14} />
          </Button>
        </form>
        <button className="auth-back" type="button" onClick={() => setUseBackup((value) => !value)}>
          <KeyRound size={13} /> {useBackup ? "Use a verification code instead" : "Use a backup code instead"}
        </button>
        <button className="auth-back" type="button" onClick={() => window.location.reload()}>
          <ArrowLeft size={13} /> Back to sign in
        </button>
      </>
    );
  }

  return (
    <>
      <h1 className="auth-title">Welcome back.</h1>
      <p className="auth-subtitle">Sign in to your studio to tend to the details.</p>
      <form action={login}>
        <label className="form-field">
          <span className="form-label">Username</span>
          <Input name="username" autoComplete="username" required autoFocus />
        </label>
        <label className="form-field">
          <span className="form-label">Password</span>
          <Input name="password" type="password" autoComplete="current-password" required />
        </label>
        {loginState.error && <p className="form-error" role="alert">{loginState.error}</p>}
        <Button className="auth-submit" type="submit" disabled={loginPending}>
          <LockKeyhole size={14} /> {loginPending ? "Signing in…" : "Sign in securely"} <ArrowRight size={14} />
        </Button>
      </form>
      <p className="auth-subtitle" style={{ margin: "20px 0 0", fontSize: 10 }}>
        <ShieldCheck size={13} /> Your studio access is protected.
      </p>
    </>
  );
}
