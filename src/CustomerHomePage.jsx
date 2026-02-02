import React, { useState, useEffect } from "react";
import NavBarCustomer from "./Componant/NavBarCustomer";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CustomerHomePage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [product, setAllProduct] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // Fetch all products
  useEffect(() => {
    axios
      .get("http://localhost:8080/findalldata")
      .then((res) => setAllProduct(res.data))
      .catch(() => alert("Something is wrong in API"));
  }, []);

  // Search product by name
  const searchProduct = (e) => {
    e.preventDefault();
    axios
      .get(`http://localhost:8080/findbyproName?name=${name}`)
      .then((res) => setAllProduct(res.data))
      .catch(() => alert("No products found"));
  };

  // Toggle checkbox selection
  const toggleSelect = (productItem) => {
    if (selectedProducts.some((p) => p.productId === productItem.productId)) {
      setSelectedProducts((prev) =>
        prev.filter((p) => p.productId !== productItem.productId),
      );
    } else {
      setSelectedProducts((prev) => [...prev, productItem]);
    }
  };

  // Add to Cart
  const addToCart = (productItem) => {
    setCart((prevCart) => [...prevCart, productItem]);
    alert(`${productItem.productName} added to cart`);
    // Later, you can send cart to backend if needed
  };

  // Buy Now (direct single product checkout)
  const buyNow = (productItem) => {
    navigate("/payment", { state: { products: [productItem] } });
  };

  // Buy Selected products (multiple products via checkbox)
  const buySelected = () => {
    if (selectedProducts.length === 0) return;
    navigate("/payment", { state: { products: selectedProducts } });
  };

  return (
    <div style={{ backgroundColor: "#f1f3f6", minHeight: "100vh" }}>
      <NavBarCustomer />

      {/* Search Bar */}
      <div
        style={{
          backgroundColor: "#2874f0",
          padding: "20px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <form onSubmit={searchProduct} style={{ width: "50%" }}>
          <input
            type="text"
            placeholder="Search for products, brands and more"
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "80%",
              padding: "10px",
              borderRadius: "4px 0 0 4px",
              border: "none",
              outline: "none",
            }}
          />
          <button
            type="submit"
            style={{
              width: "20%",
              padding: "10px",
              backgroundColor: "#ffe11b",
              border: "none",
              fontWeight: "bold",
              borderRadius: "0 4px 4px 0",
            }}
          >
            Search
          </button>
        </form>
      </div>

      {/* Product Section */}
      <h2
        style={{
          textAlign: "center",
          margin: "20px 0",
          fontWeight: "bold",
        }}
      >
        All Products
      </h2>

      <div className="container">
        <div className="row">
          {product.map((p) => (
            <div className="col-md-3 mb-4" key={p.productId}>
              <div
                className="card h-100"
                style={{
                  border: "none",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  cursor: "pointer",
                }}
              >
                <img
                  src={p.imageUrl}
                  alt={p.productName}
                  style={{
                    height: "200px",
                    objectFit: "contain",
                    padding: "10px",
                  }}
                />

                <div className="card-body">
                  {/* Checkbox for multiple selection */}
                  <input
                    type="checkbox"
                    checked={selectedProducts.some(
                      (prod) => prod.productId === p.productId,
                    )}
                    onChange={() => toggleSelect(p)}
                    style={{ marginBottom: "10px" }}
                  />

                  <h6
                    style={{
                      fontWeight: "bold",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {p.productName}
                  </h6>

                  <p style={{ fontSize: "14px", color: "#555" }}>
                    Brand: {p.brand}
                  </p>

                  <p style={{ fontSize: "16px", fontWeight: "bold" }}>
                    ₹{p.price}
                  </p>

                  <p style={{ fontSize: "13px", color: "green" }}>
                    Available: {p.stockQuantity}
                  </p>

                  {/* Add to Cart button */}
                  <button
                    className="btn btn-primary w-100 mb-1"
                    onClick={() => addToCart(p)}
                  >
                    Add to Cart
                  </button>

                  {/* Buy Now button */}
                  <button
                    className="btn btn-warning w-100"
                    onClick={() => buyNow(p)}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Buy Selected Button */}
      {selectedProducts.length > 0 && (
        <div style={{ textAlign: "center", margin: "20px 0" }}>
          <button className="btn btn-success btn-lg" onClick={buySelected}>
            Buy Selected ({selectedProducts.length})
          </button>
        </div>
      )}
    </div>
  );
}
