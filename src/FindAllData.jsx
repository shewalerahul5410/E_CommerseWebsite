import React, { useState } from "react";
import axios from "axios";

export default function FindAllData() {
  const [orderId, setOrderId] = useState("");
  const [sid, setSellerid] = useState("");
  const [items, setItems] = useState([]);

  const getOrderItems = () => {
    axios
      .get(`http://localhost:8080/findOrderId?orderId=${orderId}`)
      .then((res) => {
        setItems(res.data);
      })
      .catch((err) => {
        console.error(err);
        setItems([]);
      });
  };

  //   const getSeelerItems = () => {
  //     axios
  //       .get(`http://localhost:8080/findSellerId?sellerId=${sid}`)
  //       .then((res) => {
  //         alert("success");
  //         setItems(res.data);
  //       })
  //       .catch((err) => {
  //         console.error(err);
  //         alert("error");
  //         setItems([]);
  //       });
  //   };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Order Items</h2>

      {/* Search */}
      <input
        type="number"
        placeholder="Enter Order ID"
        value={orderId}
        onChange={(e) => setOrderId(e.target.value)}
      />
      <button onClick={getOrderItems}>Search</button>
      <hr />

      {/* Search find by seller id
      <input
        type="number"
        placeholder="Enter seller ID"
        value={sid}
        onChange={(e) => setSellerid(e.target.value)}
      />
      <button onClick={getSeelerItems}>Search</button>
      <hr /> */}

      {/* Card View */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {items.map((item) => (
          <div
            key={item.orderItemId}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            {/* Product Image */}
            <img
              src={item.product.imageUrl}
              alt={item.product.productName}
              style={{
                width: "100%",
                height: "160px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />

            <h3 style={{ margin: "10px 0" }}>{item.product.productName}</h3>

            <p>
              <b>Brand:</b> {item.product.brand}
            </p>
            <p>
              <b>Category:</b> {item.product.category}
            </p>
            <p>
              <b>Seller ID:</b> {item.product.sellerId}
            </p>
            <p>
              <b>Quantity:</b> {item.quantity}
            </p>

            <hr />

            <p>
              <b>Price:</b> ₹{item.price}
            </p>
            <p>
              <b>Subtotal:</b> ₹{item.subtotal}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
