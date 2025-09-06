import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import { useCart } from "../contexts/CartContext";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { add } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    api.get(`/products/${id}`)
      .then((r) => { if (mounted) setProduct(r.data); })
      .catch(() => {})
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, [id]);

  if (loading) return <div className="center">Loading...</div>;
  if (!product) return <div className="center">Product not found</div>;

  const handleAdd = () => {
    add(product, 1);
    navigate("/cart");
  };

  return (
    <div className="product-page">
      <img src={product.images?.[0] || product.image || "/placeholder.png"} alt={product.name} />
      <div className="details">
        <h2>{product.name}</h2>
        <p className="price">₹{product.price}</p>
        <p>{product.description}</p>
        <button className="btn" onClick={handleAdd}>Add to cart</button>
      </div>
    </div>
  );
}