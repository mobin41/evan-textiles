"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Dress } from "@/src/lib/catalog";
import { ProductCard } from "./product-card";

const categories = ["All pieces", "Silk Sarees", "Kurtis", "Ethnic Wear", "Casuals", "Menswear"];

export function Catalog({ dresses }: { dresses: Dress[] }) {
  const [category, setCategory] = useState("All pieces");
  const [search, setSearch] = useState("");
  const [fabric, setFabric] = useState("All fabrics");
  const [priceRange, setPriceRange] = useState("Any price");
  const [sort, setSort] = useState("featured");
  const fabrics = useMemo(
    () => ["All fabrics", ...new Set(dresses.map((dress) => dress.fabricType))],
    [dresses],
  );
  const visible = useMemo(() => {
    const filtered = dresses.filter((dress) => {
      const query = search.trim().toLowerCase();
      const matchesQuery =
        !query ||
        `${dress.name} ${dress.category} ${dress.fabricType}`.toLowerCase().includes(query);
      const price = Number(dress.discountPrice ?? dress.price);
      const matchesPrice =
        priceRange === "Any price" ||
        (priceRange === "Under ₹3,000" && price < 3000) ||
        (priceRange === "₹3,000–₹8,000" && price >= 3000 && price <= 8000) ||
        (priceRange === "Above ₹8,000" && price > 8000);
      return (
        (category === "All pieces" || dress.category === category) &&
        (fabric === "All fabrics" || dress.fabricType === fabric) &&
        matchesPrice &&
        matchesQuery
      );
    });
    if (sort === "price-low") return filtered.sort((a, b) => Number(a.discountPrice ?? a.price) - Number(b.discountPrice ?? b.price));
    if (sort === "price-high") return filtered.sort((a, b) => Number(b.discountPrice ?? b.price) - Number(a.discountPrice ?? a.price));
    if (sort === "newest") return filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    return filtered.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }, [category, dresses, fabric, priceRange, search, sort]);

  return (
    <section className="collection" id="collection">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Considered pieces, made to last</span>
          <h2>Find your forever piece.</h2>
        </div>
        <p>Small-batch textiles with a sense of place. Each piece chosen for its beautiful hand, thoughtful detail and everyday ease.</p>
      </div>
      <div className="catalog-toolbar">
        <div className="category-pills" aria-label="Filter by category">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={`pill ${category === item ? "active" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="catalog-tools">
          <label className="search-field">
            <Search size={15} aria-hidden="true" />
            <input
              aria-label="Search textiles"
              placeholder="Search the collection"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <label className="sr-only" htmlFor="fabric-filter">Fabric type</label>
          <select
            id="fabric-filter"
            className="filter-select"
            value={fabric}
            onChange={(event) => setFabric(event.target.value)}
          >
            {fabrics.map((item) => <option key={item}>{item}</option>)}
          </select>
          <label className="sr-only" htmlFor="price-filter">Price range</label>
          <select
            id="price-filter"
            className="filter-select"
            value={priceRange}
            onChange={(event) => setPriceRange(event.target.value)}
          >
            <option>Any price</option>
            <option>Under ₹3,000</option>
            <option>₹3,000–₹8,000</option>
            <option>Above ₹8,000</option>
          </select>
          <label className="sr-only" htmlFor="sort-filter">Sort collection</label>
          <select
            id="sort-filter"
            className="filter-select"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </div>
      </div>
      <p className="results-count">{visible.length} thoughtfully chosen {visible.length === 1 ? "piece" : "pieces"}</p>
      <div className="product-grid">
        {visible.length ? visible.map((dress) => <ProductCard key={dress.id} dress={dress} />) : (
          <div className="empty-state">
            <h3>No pieces found just yet.</h3>
            <p>Try a different search or category and discover something lovely.</p>
          </div>
        )}
      </div>
    </section>
  );
}
