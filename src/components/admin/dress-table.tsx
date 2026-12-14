"use client";

import { Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { deleteDress } from "@/src/lib/actions/dresses";
import type { Dress } from "@/src/lib/catalog";
import { formatPrice } from "@/src/lib/format";

export function DressTable({ dresses }: { dresses: Dress[] }) {
  if (!dresses.length) {
    return (
      <div className="empty-state">
        <h3>Your collection begins here.</h3>
        <p>Add your first piece to see it in the inventory.</p>
        <Link className="button-primary" href="/admin/dresses/new">Add a piece</Link>
      </div>
    );
  }
  return (
    <div className="table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Piece</th><th>Category</th><th>Fabric</th><th>Price</th><th>Stock</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {dresses.map((dress) => (
            <tr key={dress.id}>
              <td>
                <div className="table-product">
                  {dress.images[0]
                    ? <img className="table-thumb" src={dress.images[0]} alt="" />
                    : <span className="table-thumb" />}
                  <span>{dress.name}</span>
                </div>
              </td>
              <td>{dress.category}</td>
              <td>{dress.fabricType}</td>
              <td>{formatPrice(dress.discountPrice ?? dress.price)}</td>
              <td>
                <span className="stock-status">
                  <span className={`stock-dot ${dress.stockCount === 0 ? "out" : ""}`} />
                  {dress.stockCount === 0 ? "Out of stock" : `${dress.stockCount} in stock`}
                </span>
              </td>
              <td>
                <div className="table-actions">
                  <Link className="table-action" href={`/admin/dresses/${dress.id}/edit`} aria-label={`Edit ${dress.name}`}>
                    <Pencil size={14} />
                  </Link>
                  <form action={deleteDress} onSubmit={(event) => {
                    if (!window.confirm(`Remove "${dress.name}" from the collection?`)) event.preventDefault();
                  }}>
                    <input type="hidden" name="id" value={dress.id} />
                    <button className="table-action delete" type="submit" aria-label={`Delete ${dress.name}`}>
                      <Trash2 size={14} />
                    </button>
                  </form>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
