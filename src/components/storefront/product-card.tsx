"use client";

import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { useState } from "react";
import type { Dress } from "@/src/lib/catalog";
import { formatPrice } from "@/src/lib/format";

export function ProductCard({ dress }: { dress: Dress }) {
  const [saved, setSaved] = useState(false);
  const image = dress.images[0];
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link href={`/dress/${dress.id}`} aria-label={`View ${dress.name}`}>
          {image ? (
            <img className="product-image" src={image} alt={dress.name} loading="lazy" />
          ) : (
            <div className="product-image" role="img" aria-label="No product image" />
          )}
        </Link>
        <span className={`product-badge ${dress.stockCount === 0 ? "sold-out" : ""}`}>
          {dress.stockCount === 0 ? "Sold out" : dress.isFeatured ? "Studio favourite" : dress.fabricType}
        </span>
        <button
          type="button"
          className="product-heart"
          aria-label={saved ? "Remove from saved pieces" : "Save this piece"}
          aria-pressed={saved}
          onClick={() => setSaved((value) => !value)}
        >
          <Heart size={15} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-info">
        <div className="product-category">{dress.category}</div>
        <h3 className="product-title">{dress.name}</h3>
        <p className="product-description">{dress.description}</p>
        <div className="product-price-row">
          <span className="product-price">{formatPrice(dress.discountPrice ?? dress.price)}</span>
          {dress.discountPrice && <span className="product-old-price">{formatPrice(dress.price)}</span>}
        </div>
        <div className="product-sizes">
          {dress.sizes.slice(0, 5).map((size) => <span key={size}>{size}</span>)}
        </div>
        <Link className="product-card-link" href={`/dress/${dress.id}`}>
          View details <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}
