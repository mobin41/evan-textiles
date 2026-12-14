"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { useState } from "react";
import type { Dress } from "@/src/lib/catalog";
import { formatPrice } from "@/src/lib/format";
import { ProductCard } from "./product-card";

export function DressDetail({
  dress,
  related,
}: {
  dress: Dress;
  related: Dress[];
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(dress.sizes[0] ?? "");
  const mainImage = dress.images[selectedImage];
  const message = encodeURIComponent(
    `Hello, I'm interested in ${dress.name}${selectedSize ? ` in size ${selectedSize}` : ""}.`,
  );
  const contactPhone = process.env.NEXT_PUBLIC_STORE_WHATSAPP?.replace(/\D/g, "") ?? "";
  const whatsappUrl = `https://wa.me/${contactPhone}?text=${message}`;

  return (
    <div className="detail-page">
      <div className="breadcrumbs">
        <Link href="/"><ArrowLeft size={12} /> Back to collection</Link>
        <span>/</span><span>{dress.category}</span>
      </div>
      <section className="detail-grid">
        <div className="detail-gallery">
          <div className="thumbnail-list" aria-label="Product images">
            {dress.images.map((image, index) => (
              <button
                type="button"
                key={`${image}-${index}`}
                className={`thumbnail ${selectedImage === index ? "active" : ""}`}
                aria-label={`Show product image ${index + 1}`}
                aria-pressed={selectedImage === index}
                onClick={() => setSelectedImage(index)}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>
          {mainImage ? (
            <img className="detail-main-image" src={mainImage} alt={dress.name} />
          ) : (
            <div className="detail-main-image" role="img" aria-label="No product image available" />
          )}
        </div>
        <div className="detail-info">
          <span className="eyebrow">{dress.category} · {dress.fabricType}</span>
          <h1>{dress.name}</h1>
          <div>
            <span className="detail-price">{formatPrice(dress.discountPrice ?? dress.price)}</span>
            {dress.discountPrice && <span className="detail-old-price">{formatPrice(dress.price)}</span>}
          </div>
          <p className="detail-description">{dress.description}</p>
          <div className="spec-list">
            <div><span className="spec-label">Fabric</span><span className="spec-value">{dress.fabricType}</span></div>
            <div><span className="spec-label">Care</span><span className="spec-value">Gentle hand wash</span></div>
          </div>
          <div className="spec-label" style={{ marginTop: 20 }}>Choose your size</div>
          <div className="size-options">
            {dress.sizes.map((size) => (
              <button
                type="button"
                key={size}
                className={`size-button ${selectedSize === size ? "selected" : ""}`}
                aria-pressed={selectedSize === size}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
          <div className="spec-label">Colour story</div>
          <div className="color-swatches">
            {dress.colors.map((color, index) => (
              <span
                key={`${color}-${index}`}
                className="color-swatch"
                style={{ backgroundColor: /^#[\da-f]{6}$/i.test(color) ? color : "#b8aa91" }}
                aria-label={color}
                title={color}
              />
            ))}
          </div>
          <div className="stock-note">
            <Check size={14} />
            {dress.stockCount > 0
              ? dress.stockCount < 5
                ? `Only ${dress.stockCount} left in this small batch`
                : "In stock · Ready to be yours"
              : "This piece is currently out of stock"}
          </div>
          <a
            className="whatsapp-button"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-disabled={dress.stockCount === 0}
            onClick={(event) => {
              if (!dress.stockCount) event.preventDefault();
            }}
          >
            <MessageCircle size={16} /> {dress.stockCount ? "Buy now / inquire on WhatsApp" : "Currently unavailable"}
            <ArrowUpRight size={14} />
          </a>
          <p className="detail-note">Questions about fit or fabric? We’re happy to help you choose.</p>
        </div>
      </section>
      {related.length > 0 && (
        <section className="related-section">
          <div className="section-heading">
            <div><span className="eyebrow">From the same thoughtful edit</span><h2>You may also love</h2></div>
            <Link href="/#collection" className="text-link">View all pieces <ArrowUpRight size={13} /></Link>
          </div>
          <div className="product-grid">
            {related.map((item) => <ProductCard key={item.id} dress={item} />)}
          </div>
        </section>
      )}
    </div>
  );
}
