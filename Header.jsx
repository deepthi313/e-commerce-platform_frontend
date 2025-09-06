import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";

export default function Header() {
  const { items } = useCart();
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="container nav">
        <div className="logo"><Link to="/">ShopSimple</Link></div>

        <div className="nav-right">
          <Link to="/cart" className="cart-link">Cart ({items.reduce((s,i)=>s+i.qty,0)})</Link>
          {!user ? (
            <Link to="/login">Login</Link>
          ) : (
            <>
              <Link to="/profile">{user.name || user.email}</Link>
              <button className="btn-ghost" onClick={logout}>Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
