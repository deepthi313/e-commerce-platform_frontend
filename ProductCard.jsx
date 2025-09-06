import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product._id || product.id}`}>
        <img src={product.images?.[0] || product.image || "/placeholder.png"} alt={product.name} />
      </Link>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="muted">{product.category}</p>
        <div className="row">
          <div className="price">₹{product.price}</div>
          <Link to={`/product/${product._id || product.id}`} className="btn-small">View</Link>
        </div>
      </div>
    </div>
  );
}