"use client";

import { Check, Copy, Download, X } from "lucide-react";
import { useState } from "react";

export function BackupCodesDialog({
  codes,
  onClose,
}: {
  codes: string[];
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  async function copyAll() {
    await navigator.clipboard.writeText(codes.join("\n"));
    setCopied(true);
  }
  function download() {
    const blob = new Blob(
      [`Evan Textiles recovery codes\nGenerated ${new Date().toLocaleString()}\n\n${codes.join("\n")}\n\nEach code can only be used once.`],
      { type: "text/plain" },
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "loom-legacy-backup-codes.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="codes-modal" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="codes-card" role="dialog" aria-modal="true" aria-labelledby="codes-title">
        <div className="admin-heading-row">
          <div><span className="eyebrow">Keep these somewhere safe</span><h2 className="admin-panel-title" id="codes-title">Your backup codes</h2></div>
          <button type="button" className="table-action" onClick={onClose} aria-label="Close dialog"><X size={17} /></button>
        </div>
        <p className="admin-panel-copy">Each code works once. We only keep encrypted versions, so this is the only time you’ll see them.</p>
        <div className="codes-grid">{codes.map((code) => <code className="backup-code" key={code}>{code}</code>)}</div>
        <div className="notice-box">Save these codes before closing this window. If you lose your authenticator, any one code can get you back in.</div>
        <div className="form-actions">
          <button type="button" className="button-outline" onClick={download}><Download size={14} /> Download .txt</button>
          <button type="button" className="button-primary" onClick={() => void copyAll()}>
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy all"}
          </button>
        </div>
      </section>
    </div>
  );
}
