import React, { useState } from "react";
import { useLocation } from "react-router-dom";

export default function CheckoutPage() {
  const location = useLocation();
  const { products } = location.state || { products: [] };
  const [address, setAddress] = useState("");

  const total = products.reduce((sum, p) => sum + p.price, 0);

  const handleBuy = () => {
    alert(`Order placed for ${products.length} products. Total ₹${total}`);
  };

  return React.createElement(
    "div",
    { style: { padding: "20px" } },
    React.createElement("h2", null, "Checkout"),
    React.createElement("h4", null, "Products:"),
    React.createElement(
      "ul",
      null,
      products.map((p) =>
        React.createElement(
          "li",
          { key: p.productId },
          p.productName + " - ₹" + p.price,
        ),
      ),
    ),
    React.createElement("h4", null, "Total: ₹" + total),
    React.createElement("h4", null, "Delivery Address:"),
    React.createElement("textarea", {
      rows: 4,
      value: address,
      onChange: (e) => setAddress(e.target.value),
      placeholder: "Enter your address",
      style: { width: "100%", padding: "10px" },
    }),
    React.createElement(
      "button",
      {
        onClick: handleBuy,
        className: "btn btn-primary",
        style: { marginTop: "20px" },
      },
      "Buy & Pay ₹" + total,
    ),
  );
}
