"use client";

import { ImagePlus, X } from "lucide-react";
import { useState } from "react";

export function LogoUploader({ initialLogo = "" }: { initialLogo?: string }) {
  const [logo, setLogo] = useState(initialLogo);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function upload(file?: File) {
    if (!file) return;
    setPending(true);
    setError("");
    try {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/upload", { method: "POST", body });
      const result: unknown = await response.json();
      if (!response.ok || !result || typeof result !== "object" || !("url" in result) || typeof result.url !== "string") {
        const reason = result && typeof result === "object" && "error" in result && typeof result.error === "string"
          ? result.error
          : "Unable to upload the logo.";
        throw new Error(reason);
      }
      setLogo(result.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Unable to upload the logo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <input type="hidden" name="logoUrl" value={logo} />
      {logo ? (
        <div className="image-preview" style={{ width: 110, height: 110, aspectRatio: "auto" }}>
          <img src={logo} alt="Current store logo" />
          <button type="button" className="image-remove" aria-label="Remove logo" onClick={() => setLogo("")}>
            <X size={13} />
          </button>
        </div>
      ) : (
        <label className="upload-control" style={{ width: 150, height: 110 }}>
          <ImagePlus size={19} />
          <span>{pending ? "Uploading…" : "Upload a logo"}</span>
          <input
            type="file"
            accept="image/*"
            disabled={pending}
            onChange={(event) => {
              void upload(event.currentTarget.files?.[0]);
              event.currentTarget.value = "";
            }}
          />
        </label>
      )}
      {error && <p className="image-error" role="alert">{error}</p>}
      <p className="form-help">A transparent PNG looks lovely. Max 8 MB.</p>
    </div>
  );
}
