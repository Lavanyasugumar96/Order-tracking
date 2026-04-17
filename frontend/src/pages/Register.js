import { useState } from "react";
import API from "../api/axios";
import "./Login.css"; // reuse same styles

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", {
        email,
        password,
      });

      alert("Registered successfully ✅");
      window.location.href = "/"; // go to login
    } catch (err) {
  console.error(err.response?.data || err.message);
  alert(err.response?.data?.message || "Registration failed ❌");
}
  };

  return (
    <div className="login">
      <div className="login-box">
        <h2>Register</h2>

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

        <button onClick={handleRegister}>Register</button>

        <p style={{ marginTop: "10px" }}>
          Already have an account?{" "}
          <a href="/">Login</a>
        </p>
      </div>
    </div>
  );
}