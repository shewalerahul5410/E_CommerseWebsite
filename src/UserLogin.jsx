import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:8080/login", { email, password })
      .then((res) => {
        // ✅ SAFELY READ ROLE
        const role = res.data?.role?.trim().toUpperCase();
        const userEmail = res.data?.email;

        if (!role) {
          alert("Role not found from backend");
          return;
        }

        // ✅ Save data
        localStorage.setItem("role", role);
        localStorage.setItem("email", userEmail);

        // ✅ Role-based navigation
        if (role === "ADMIN") {
          nav("/adminhome");
        } else if (role === "SELLER") {
          nav("/sellerhome");
        } else if (role === "CUSTOMER") {
          nav("/custohome");
        } else {
          alert("Invalid Role: " + role);
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Invalid email or password");
      });
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={headingStyle}>User Login</h1>

        <form onSubmit={handleLogin} style={formStyle}>
          <label style={labelStyle}>Enter Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            required
          />

          <label style={labelStyle}>Enter Password</label>
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ ...inputStyle, paddingRight: "40px" }}
              required
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={eyeStyle}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit" style={buttonStyle}>
            Login
          </button>
        </form>

        <br />
        <p style={{ textAlign: "center" }}>
          Already registered?
          <button style={registerBtn} onClick={() => nav("/register")}>
            Register
          </button>
        </p>
      </div>
    </div>
  );
}

/* ===== Inline Styles ===== */

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #667eea, #764ba2)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Arial, sans-serif",
};

const cardStyle = {
  width: "350px",
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
};

const headingStyle = {
  textAlign: "center",
  marginBottom: "20px",
  color: "#333",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
};

const labelStyle = {
  marginTop: "10px",
  fontWeight: "bold",
  color: "#555",
};

const inputStyle = {
  marginTop: "5px",
  padding: "8px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  marginTop: "20px",
  padding: "10px",
  background: "#667eea",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  fontSize: "16px",
  cursor: "pointer",
};

const registerBtn = {
  marginLeft: "5px",
  background: "transparent",
  border: "none",
  color: "#667eea",
  cursor: "pointer",
  fontWeight: "bold",
};

const eyeStyle = {
  position: "absolute",
  right: "10px",
  top: "50%",
  transform: "translateY(-50%)",
  cursor: "pointer",
  fontSize: "18px",
};
