import React, { useState } from "react";
import api from "../api/api";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);
    try {
      const res = await api.post("/auth/login", { email, password });
      // backend expected to return { token, user }
      login(res.data.user, res.data.token);
      navigate("/");
    } catch (error) {
      setErr(error.response?.data?.message || error.message);
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Login</h2>
      {err && <div className="error">{err}</div>}
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
      <button className="btn" type="submit">Login</button>
    </form>
  );
}