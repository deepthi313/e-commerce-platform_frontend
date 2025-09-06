import React, { useEffect, useState } from "react";
import api from "../api/api";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    api.get("/products")
      .then((r) => { if (mounted) setProducts(r.data || []); })
      .catch((e) => console.error("Failed to fetch products", e))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  if (loading) return <div className="center">Loading products...</div>;

  return (
    <div>
      <h2>Featured Products</h2>
      <div className="grid">
        {products.map((p) => <ProductCard key={p._id || p.id} product={p} />)}
      </div>
    </div>
  );
}