import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/register", { name, email, password });

      // Save token & user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Registration success!");

      // Redirect to login or dashboard
      navigate("/"); // هنا كنرجعوا لل login page
    } catch (err) {
      // 🔹 هاد الجزء مهم باش نشوفو جميع التفاصيل
      console.log(err.response?.data);

      alert(
        "Registration failed: " +
          (err.response?.data?.message || // رسالة عامة
           JSON.stringify(err.response?.data) || // جميع validation errors
           err.message) // fallback
      );
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", marginTop: "50px" }}>
      <h2>Register</h2>

      <form
        onSubmit={handleRegister}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <input
          type="text"
          placeholder="Name"
          required
          onChange={(e) => setName(e.target.value)}
          style={{ marginBottom: "10px", padding: "8px" }}
        />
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
          Register
        </button>
      </form>

      <p
        style={{ cursor: "pointer", color: "blue", marginTop: "10px" }}
        onClick={() => navigate("/")}
      >
        Back to Login
      </p>
    </div>
  );
}