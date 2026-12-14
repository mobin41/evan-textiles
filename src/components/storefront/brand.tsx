import { Flower2 } from "lucide-react";

export function BrandMark({ logoUrl, size = 40 }: { logoUrl: string | null; size?: number }) {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt=""
        className="brand-mark-image"
        style={{ width: size, height: size, objectFit: "contain" }}
      />
    );
  }
  return (
    <span className="brand-mark" style={{ width: size, height: size }} aria-hidden="true">
      <Flower2 size={size * 0.53} strokeWidth={1.2} />
    </span>
  );
}
