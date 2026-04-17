import { useState } from "react";
import "./Login.css";
import API from "../api/axios";   // 👈 IMPORTANT

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);  // ✅ save token
      window.location.href = "/orders";               // ✅ redirect
    } catch (err) {
      alert("Invalid credentials ❌");
    }
  };

  return (
    <div className="login">
      <div className="login-box">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <p style={{ marginTop: "10px" }}>
  Don't have an account?{" "}
  <a href="/register">Register</a>
</p>

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}