import axios from "axios";
import React, { useState } from "react";

export default function SearchProducts() {
  const [name, setName] = useState("");
  const [products, setProducts] = useState([]);

  let searchproductsbyname = (e) => {
    e.preventDefault();

    axios
      .get(`http://localhost:8080/findbyproName?name=${name}`)
      .then((res) => {
        setProducts(res.data);
      })
      .catch(() => {
        alert("No products found");
      });
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Search Products</h2>

      {/* Search Form */}
      <form onSubmit={searchproductsbyname} className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Enter product name"
          onChange={(e) => setName(e.target.value)}
        />
        <button className="btn btn-primary mt-2" type="submit">
          Search
        </button>
      </form>

      {/* Product Cards */}
      <div className="row">
        {products.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card h-100 shadow">
              <img
                src={p.imageUrl || "https://via.placeholder.com/300"}
                alt={p.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">Brand: {p.brand}</p>
                <p className="card-text fw-bold">₹ {p.price}</p>
                <p className="card-text fw-bold">Stock: {p.stockQuantity}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
