import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function CartPage() {
  const { items, updateQty, remove, total } = useCart();
  const navigate = useNavigate();

  const checkout = () => {
    // Redirect to login if not authenticated or call backend to create order
    navigate("/login");
  };

  if (items.length === 0)
    return <div className="center">Your cart is empty. <Link to="/">Shop now</Link></div>;

  return (
    <div>
      <h2>Your Cart</h2>
      <div className="cart-list">
        {items.map((it) => (
          <div className="cart-item" key={it.product}>
            <img src={it.image || "/placeholder.png"} alt={it.name} />
            <div>
              <Link to={`/product/${it.product}`}>{it.name}</Link>
              <div>₹{it.price}</div>
              <input type="number" value={it.qty} min={1}
                onChange={(e) => updateQty(it.product, Math.max(1, Number(e.target.value)))} />
              <button onClick={() => remove(it.product)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h3>Summary</h3>
        <p>Total: ₹{total}</p>
        <button className="btn" onClick={checkout}>Proceed to Checkout</button>
      </div>
    </div>
  );
}