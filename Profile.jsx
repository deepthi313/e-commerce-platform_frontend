import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  if (!user) return <div className="center">Please login.</div>;
  return (
    <div>
      <h2>Profile</h2>
      <div>Name: {user.name || user.email}</div>
      <div>Email: {user.email}</div>
    </div>
  );
}