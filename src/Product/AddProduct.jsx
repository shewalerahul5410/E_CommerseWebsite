import axios from "axios";
import React, { useState } from "react";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [price, setPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [sellerId, setSellerId] = useState("");
  const [active, setActive] = useState(true);

  let addproduct = (e) => {
    e.preventDefault();
    let alldata = {
      name,
      brand,
      category,
      description,
      imageUrl,
      price,
      stockQuantity,
      sellerId,
      active,
    };

    axios
      .post("http://localhost:8080/crateProduct", alldata)
      .then((res) => {
        alert(res.data);
      })
      .catch(() => {
        alert("something else");
      });
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>Add New Product</h2>

        <form onSubmit={addproduct} style={formStyle}>
          {/* LEFT COLUMN */}
          <div style={columnStyle}>
            <label style={labelStyle}>Product Name</label>
            <input
              style={inputStyle}
              onChange={(e) => setName(e.target.value)}
            />

            <label style={labelStyle}>Brand</label>
            <input
              style={inputStyle}
              onChange={(e) => setBrand(e.target.value)}
            />

            <label style={labelStyle}>Category</label>
            <input
              style={inputStyle}
              onChange={(e) => setCategory(e.target.value)}
            />

            <label style={labelStyle}>Description</label>
            <input
              style={inputStyle}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* RIGHT COLUMN */}
          <div style={columnStyle}>
            <label style={labelStyle}>Image URL</label>
            <input
              style={inputStyle}
              placeholder="https://image-url"
              onChange={(e) => setImageUrl(e.target.value)}
            />

            <label style={labelStyle}>Price</label>
            <input
              type="number"
              style={inputStyle}
              onChange={(e) => setPrice(e.target.value)}
            />

            <label style={labelStyle}>Stock Quantity</label>
            <input
              type="number"
              style={inputStyle}
              onChange={(e) => setStockQuantity(e.target.value)}
            />

            <label style={labelStyle}>Seller ID</label>
            <input
              type="number"
              style={inputStyle}
              onChange={(e) => setSellerId(e.target.value)}
            />
          </div>
        </form>

        <div style={footerStyle}>
          <div>
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
            />{" "}
            Active
          </div>

          <button style={buttonStyle} onClick={addproduct}>
            Add Product
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===== Flipkart Style Inline CSS ===== */

const pageStyle = {
  minHeight: "100vh",
  backgroundColor: "#f1f3f6",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Arial, sans-serif",
};

const cardStyle = {
  width: "900px",
  background: "#fff",
  padding: "25px",
  borderRadius: "6px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
};

const headingStyle = {
  marginBottom: "20px",
  color: "#2874f0",
  fontWeight: "bold",
};

const formStyle = {
  display: "flex",
  gap: "30px",
};

const columnStyle = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
};

const labelStyle = {
  marginTop: "10px",
  fontSize: "14px",
  fontWeight: "600",
  color: "#555",
};

const inputStyle = {
  marginTop: "5px",
  padding: "10px",
  borderRadius: "4px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

const footerStyle = {
  marginTop: "25px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const buttonStyle = {
  padding: "12px 30px",
  backgroundColor: "#fb641b",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
};
