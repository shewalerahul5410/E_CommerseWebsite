import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminHomePage() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [payments, setPayments] = useState([]);

  const [name, setName] = useState("");
  const [productId, setProductId] = useState("");
  const [paymentId, setPaymentId] = useState("");

  // 🔹 Load all products
  useEffect(() => {
    axios
      .get("http://localhost:8080/findalldata")
      .then((res) => setProducts(res.data))
      .catch(() => alert("Product API error"));
  }, []);

  // 🔍 Search product by name
  const searchProduct = (e) => {
    e.preventDefault();
    axios
      .get(`http://localhost:8080/findbyproName?name=${name}`)
      .then((res) => setProducts(res.data))
      .catch(() => alert("Product not found"));
  };

  // 🔍 Search product by ID
  const searchProductById = (e) => {
    e.preventDefault();
    axios
      .get(`http://localhost:8080/findbyid?id=${productId}`)
      .then((res) =>
        setProducts(Array.isArray(res.data) ? res.data : [res.data]),
      )
      .catch(() => alert("Product not found"));
  };

  // ❌ Delete product
  const deleteProduct = (id) => {
    if (!window.confirm("Delete this product?")) return;

    axios
      .delete(`http://localhost:8080/deletebyid?id=${id}`)
      .then(() => {
        setProducts((prev) => prev.filter((p) => p.productId !== id));
        alert("Product deleted");
      })
      .catch(() => alert("Delete failed"));
  };

  return (
    <div>
      {/* ✅ DIRECT NAVBAR (NO IMPORT) */}
      <nav
        style={{
          backgroundColor: "#2874f0",
          padding: "12px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "white",
        }}
      >
        <h4
          style={{ margin: 0, cursor: "pointer" }}
          onClick={() => navigate("/adminhome")}
        >
          Admin Panel
        </h4>

        <div style={{ display: "flex", gap: "15px" }}>
          <button
            onClick={() => navigate("/adminhome/createProduct")}
            style={{
              background: "white",
              color: "#2874f0",
              border: "none",
              padding: "6px 12px",
              cursor: "pointer",
            }}
          >
            ➕ Create Product
          </button>

          <button
            onClick={() => navigate("/adminhome/adminpayment")}
            style={{
              background: "white",
              color: "#2874f0",
              border: "none",
              padding: "6px 12px",
              cursor: "pointer",
            }}
          >
            💳 Payments
          </button>
          <button
            onClick={() => navigate("/adminhome/findbyallIds")}
            style={{
              background: "white",
              color: "#2874f0",
              border: "none",
              padding: "6px 12px",
              cursor: "pointer",
            }}
          >
            FindAll Data
          </button>
        </div>
      </nav>

      <div style={{ backgroundColor: "#f1f3f6", minHeight: "100vh" }}>
        {/* 🔎 SEARCH BAR */}
        <div
          style={{
            backgroundColor: "#6b246b",
            padding: "20px",
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <form onSubmit={searchProduct}>
            <input
              placeholder="Search product name"
              onChange={(e) => setName(e.target.value)}
            />
            <button>Search</button>
          </form>

          <form onSubmit={searchProductById}>
            <input
              placeholder="Search product ID"
              onChange={(e) => setProductId(e.target.value)}
            />
            <button>Search</button>
          </form>
        </div>

        {/* 🛒 PRODUCTS */}
        <h3 className="text-center mt-4">All Products</h3>
        <div className="container">
          <div className="row">
            {products.map((p) => (
              <div className="col-md-3 mb-4" key={p.productId}>
                <div className="card h-100 shadow">
                  <img
                    src={p.imageUrl}
                    alt={p.productName}
                    style={{ height: 180, objectFit: "contain" }}
                  />
                  <div className="card-body">
                    <h6>{p.productName}</h6>
                    <p>₹{p.price}</p>
                    <p style={{ color: "green" }}>Stock: {p.stockQuantity}</p>
                    <button
                      className="btn btn-danger w-100"
                      onClick={() => deleteProduct(p.productId)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
