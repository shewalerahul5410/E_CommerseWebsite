import React from "react";
import { Link } from "react-router-dom";

export default function NavBarAdmin() {
  const navStyle = {
    backgroundColor: "#1e293b",
    padding: "15px 30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };

  const headingStyle = {
    color: "#38bdf8",
    margin: 0,
    fontSize: "22px",
    fontWeight: "bold",
  };

  const ulStyle = {
    listStyle: "none",
    display: "flex",
    gap: "15px",
    margin: 0,
    padding: 0,
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "500",
    padding: "8px 14px",
    borderRadius: "6px",
  };

  return (
    <nav style={navStyle}>
      <h1 style={headingStyle}>My Store (Admin)</h1>

      <ul style={ulStyle}>
        <li>
          <Link to="/admin" style={{ ...linkStyle, background: "#3b82f6" }}>
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/createProduct"
            style={{ ...linkStyle, background: "#22c55e" }}
          >
            Create Product
          </Link>
        </li>

        <li>
          <Link
            to="/admin/products"
            style={{ ...linkStyle, background: "#ec4899" }}
          >
            Products
          </Link>
        </li>

        <li>
          <Link
            to="/admin/payments"
            style={{ ...linkStyle, background: "#f59e0b" }}
          >
            Payments 💳
          </Link>
        </li>
      </ul>
    </nav>
  );
}
