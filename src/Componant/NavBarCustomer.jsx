import React from "react";
import { Link } from "react-router-dom";

export default function NavBarCustomer() {
  const navStyle = {
    backgroundColor: "#1e293b", // dark blue
    padding: "15px 30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };

  const headingStyle = {
    color: "#38bdf8", // sky blue
    margin: 0,
    fontSize: "22px",
    fontWeight: "bold",
  };

  const ulStyle = {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    margin: 0,
    padding: 0,
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#f8fafc", // light white
    fontSize: "16px",
    fontWeight: "500",
    padding: "8px 12px",
    borderRadius: "6px",
    transition: "0.3s",
  };

  return (
    <div>
      <nav style={navStyle}>
        <h1 style={headingStyle}>My Store</h1>

        <ul style={ulStyle}>
          <li>
            <Link
              to="/searchProduct"
              style={{ ...linkStyle, backgroundColor: "#f59e0b" }}
            >
              Search Product
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
