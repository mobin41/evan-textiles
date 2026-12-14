"use client";

import { ImagePlus, X } from "lucide-react";
import { useState } from "react";

export function ImageUploader({ initialImages = [] }: { initialImages?: string[] }) {
  const [images, setImages] = useState(initialImages);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function uploadFiles(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    setUploading(true);
    const remaining = Math.max(0, 10 - images.length);
    if (files.length > remaining) {
      setUploading(false);
      setError("A piece can have up to 10 images.");
      return;
    }

    try {
      const newImages: string[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.set("file", file);
        const response = await fetch("/api/upload", { method: "POST", body: formData });
        const result: unknown = await response.json();
        if (!response.ok || !result || typeof result !== "object" || !("url" in result) || typeof result.url !== "string") {
          const reason =
            result && typeof result === "object" && "error" in result && typeof result.error === "string"
              ? result.error
              : "Unable to upload this image.";
          throw new Error(reason);
        }
        newImages.push(result.url);
      }
      setImages((current) => [...current, ...newImages]);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Unable to upload this image.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div
      className="image-drop"
      onDragOver={(event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
      }}
      onDrop={(event) => {
        event.preventDefault();
        void uploadFiles(event.dataTransfer.files);
      }}
    >
      {images.map((image, index) => (
        <div className="image-preview" key={`${image}-${index}`}>
          <img src={image} alt={`Product image ${index + 1}`} />
          <input type="hidden" name="images" value={image} />
          <button
            type="button"
            className="image-remove"
            aria-label={`Remove product image ${index + 1}`}
            onClick={() => setImages((current) => current.filter((_, itemIndex) => itemIndex !== index))}
          >
            <X size={13} />
          </button>
        </div>
      ))}
      {images.length < 10 && (
        <label className="upload-control">
          <ImagePlus size={19} />
          <span>{uploading ? "Uploading…" : "Add images"}</span>
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={uploading}
            onChange={(event) => {
              void uploadFiles(event.currentTarget.files);
              event.currentTarget.value = "";
            }}
          />
        </label>
      )}
      {error && <div className="image-error" role="alert">{error}</div>}
      {!images.length && <span className="form-help form-span">Upload at least one product image. Images are stored securely in Cloudinary.</span>}
    </div>
  );
}
