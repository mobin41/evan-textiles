import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSessionId } from "@/src/lib/auth";

export async function POST(request: Request) {
  if (!(await getAdminSessionId())) {
    return NextResponse.json({ error: "Admin sign-in is required to upload images." }, { status: 401 });
  }
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      { error: "Image uploads require Cloudinary credentials." },
      { status: 503 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 8 * 1024 * 1024 + 128 * 1024) {
    return NextResponse.json({ error: "Images must be smaller than 8 MB." }, { status: 413 });
  }
  const incoming = await request.formData();
  const file = incoming.get("file");
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"]);
  if (!(file instanceof File) || !allowedTypes.has(file.type)) {
    return NextResponse.json({ error: "Choose an image file to upload." }, { status: 400 });
  }
  if (file.size > 8 * 1024 * 1024) {
    return NextResponse.json({ error: "Images must be smaller than 8 MB." }, { status: 413 });
  }

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signature = createHash("sha1")
    .update(`folder=loom-legacy&timestamp=${timestamp}${apiSecret}`)
    .digest("hex");
  const upload = new FormData();
  upload.set("file", file);
  upload.set("api_key", apiKey);
  upload.set("timestamp", timestamp);
  upload.set("folder", "loom-legacy");
  upload.set("signature", signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
    { method: "POST", body: upload },
  );
  const result: unknown = await response.json();
  if (
    !response.ok ||
    !result ||
    typeof result !== "object" ||
    !("secure_url" in result) ||
    typeof result.secure_url !== "string"
  ) {
    return NextResponse.json({ error: "Cloudinary could not store this image." }, { status: 502 });
  }
  return NextResponse.json({ url: result.secure_url });
}
