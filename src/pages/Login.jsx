import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // باش نقدر navigate بين pages

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/login", { email, password });

      // Save token & user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login success!");

      // 🔹 Redirect مباشرة لل Dashboard
      navigate("/dashboard");
    } catch (err) {
      console.log(err.response?.data || err);
      alert(
        "Login failed: " +
          (err.response?.data?.message || JSON.stringify(err.response?.data) || err.message)
      );
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", marginTop: "50px" }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column" }}>
        <input
          type="email"
          placeholder="Email"
          required
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginBottom: "10px", padding: "8px" }}
        />
        <input
          type="password"
          placeholder="Password"
          required
          onChange={(e) => setPassword(e.target.value)}
          style={{ marginBottom: "10px", padding: "8px" }}
        />
        <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>
          Login
        </button>
      </form>

      {/* Link to Register page */}
      <p
        style={{ cursor: "pointer", color: "blue", marginTop: "10px" }}
        onClick={() => navigate("/register")}
      >
        Create account
      </p>
    </div>
  );
}