import axios from "axios";
import React, { useState } from "react";

export default function UserRegister() {
  let [uname, setUname] = useState("");
  let [email, setemail] = useState("");
  let [password, setpassword] = useState("");
  let [role, setrole] = useState("");
  let [createdAt, setcreatedAt] = useState("");
  let [showPassword, setShowPassword] = useState(false);

  let registerUser = (e) => {
    e.preventDefault();

    // ✅ Auto-generate current time (HH:mm)
    const currentTime = new Date().toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });

    setcreatedAt(currentTime);

    let data = {
      uname,
      email,
      password,
      role,
      createdAt: currentTime,
    };

    axios
      .post("http://localhost:8080/register", data)
      .then((res) => {
        alert(res.data);
      })
      .catch(() => {
        alert("something else in your code");
      });
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h1 style={headingStyle}>User Registration</h1>

        <form onSubmit={registerUser} style={formStyle}>
          <label style={labelStyle}>Enter Name</label>
          <input
            type="text"
            onChange={(e) => setUname(e.target.value)}
            style={inputStyle}
          />

          <label style={labelStyle}>Enter Email</label>
          <input
            type="email"
            onChange={(e) => setemail(e.target.value)}
            style={inputStyle}
          />

          <label style={labelStyle}>Enter Password</label>
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              onChange={(e) => setpassword(e.target.value)}
              style={{ ...inputStyle, paddingRight: "40px" }}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={eyeStyle}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <label style={labelStyle}>Select Role</label>
          <select
            value={role}
            onChange={(e) => setrole(e.target.value)}
            style={inputStyle}
          >
            <option value="">-- Select Role --</option>
            <option value="CUSTOMER">CUSTOMER</option>
            <option value="SELLER">SELLER</option>
            <option value="ADMIN">ADMIN</option>
          </select>

          {/* ❌ Time input removed – auto generated */}

          <button type="submit" style={buttonStyle}>
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

/* ===== Inline Styles ===== */

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(120deg, #89f7fe, #66a6ff)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Arial, sans-serif",
};

const cardStyle = {
  width: "380px",
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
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
  background: "#66a6ff",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  fontSize: "16px",
  cursor: "pointer",
};

const eyeStyle = {
  position: "absolute",
  right: "10px",
  top: "50%",
  transform: "translateY(-50%)",
  cursor: "pointer",
  fontSize: "18px",
};
