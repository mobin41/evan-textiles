"use client";

import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { createDress, updateDress } from "@/src/lib/actions/dresses";
import type { Dress } from "@/src/lib/catalog";
import { ImageUploader } from "./image-uploader";

const sizes = ["S", "M", "L", "XL", "XXL", "Free Size"];
const categories = ["Silk Sarees", "Kurtis", "Ethnic Wear", "Casuals", "Menswear", "Fabrics"];
const colors = [
  { label: "Ivory", value: "#e9e1d2" },
  { label: "Sage", value: "#829078" },
  { label: "Indigo", value: "#334b6b" },
  { label: "Saffron", value: "#d68b48" },
  { label: "Rose", value: "#b87881" },
  { label: "Maroon", value: "#812f42" },
];

export function DressForm({ dress }: { dress?: Dress }) {
  const action = dress ? updateDress.bind(null, dress.id) : createDress;
  return (
    <>
      <div className="admin-heading-row">
        <div>
          <Link className="breadcrumbs" href="/admin/dresses"><ArrowLeft size={13} /> Inventory</Link>
          <h1 className="admin-page-title">{dress ? "A little edit." : "A new piece."}</h1>
          <p className="admin-page-copy">Add the details that make this one special.</p>
        </div>
      </div>
      <form action={action} className="admin-panel">
        <h2 className="admin-panel-title">The essentials</h2>
        <p className="admin-panel-copy">A clear name and a few thoughtful details go a long way.</p>
        <div className="form-grid">
          <label className="form-field">
            <span className="form-label">Piece name</span>
            <input className="form-input" name="name" required minLength={2} maxLength={120} defaultValue={dress?.name} placeholder="e.g. Meenakari Garden Silk Saree" />
          </label>
          <label className="form-field">
            <span className="form-label">Category</span>
            <select className="form-select" name="category" required defaultValue={dress?.category ?? categories[0]}>
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <label className="form-field">
            <span className="form-label">Fabric type</span>
            <input className="form-input" name="fabricType" required maxLength={80} defaultValue={dress?.fabricType} placeholder="e.g. Kanchipuram silk" />
          </label>
          <label className="form-field">
            <span className="form-label">Price (₹)</span>
            <input className="form-input" name="price" type="number" min="1" step="1" required defaultValue={dress?.price} />
          </label>
          <label className="form-field">
            <span className="form-label">Offer price (optional)</span>
            <input className="form-input" name="discountPrice" type="number" min="1" step="1" defaultValue={dress?.discountPrice ?? ""} />
          </label>
          <label className="form-field">
            <span className="form-label">Pieces in stock</span>
            <input className="form-input" name="stockCount" type="number" min="0" step="1" required defaultValue={dress?.stockCount ?? 0} />
          </label>
          <fieldset className="form-field form-span" style={{ border: 0, padding: 0 }}>
            <legend className="form-label" style={{ marginBottom: 9 }}>Available sizes</legend>
            <div className="choice-grid">
              {sizes.map((size) => (
                <label key={size} className="choice-label">
                  <input type="checkbox" name="sizes" value={size} defaultChecked={dress?.sizes.includes(size) ?? false} /> {size}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="form-field form-span" style={{ border: 0, padding: 0 }}>
            <legend className="form-label" style={{ marginBottom: 9 }}>Colour story</legend>
            <div className="choice-grid">
              {colors.map((color) => (
                <label key={color.value} className="choice-label">
                  <input type="checkbox" name="colors" value={color.value} defaultChecked={dress?.colors.includes(color.value) ?? false} />
                  <span className="color-swatch" style={{ width: 15, height: 15, background: color.value }} /> {color.label}
                </label>
              ))}
              <label className="choice-label">
                Custom
                <input type="color" name="colors" defaultValue="#8d7b69" aria-label="Custom dress color" />
              </label>
              {dress?.colors.filter((color) => !colors.some((preset) => preset.value === color)).map((color) => (
                <label key={color} className="choice-label">
                  <input type="checkbox" name="colors" value={color} defaultChecked />
                  <span className="color-swatch" style={{ width: 15, height: 15, background: /^#[\da-f]{6}$/i.test(color) ? color : "#aaa" }} />
                  {color}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="form-field form-span">
            <span className="form-label">Story behind this piece</span>
            <textarea className="form-textarea" name="description" required minLength={10} maxLength={5000} defaultValue={dress?.description} placeholder="Describe the craft, fabric, fit and the moments this piece is made for…" />
          </label>
          <div className="form-field form-span">
            <span className="form-label">Product imagery</span>
            <ImageUploader initialImages={dress?.images} />
            <span className="form-help">The first image is used as the collection cover.</span>
          </div>
          <label className="choice-label form-span" style={{ width: "fit-content" }}>
            <input type="checkbox" name="isFeatured" defaultChecked={dress?.isFeatured ?? false} />
            Feature this piece in the storefront
          </label>
        </div>
        <div className="form-actions">
          <Link href="/admin/dresses" className="button-outline">Cancel</Link>
          <button className="button-primary" type="submit"><Save size={14} /> Save piece</button>
        </div>
      </form>
    </>
  );
}
