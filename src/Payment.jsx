import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import "./Payment.css";

export default function Payment() {
  const location = useLocation();

  // ✅ Add quantity to each product
  const [products, setProducts] = useState(
    (location.state?.products || []).map((p) => ({
      ...p,
      quantity: 1,
    })),
  );

  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [password, setPassword] = useState("");

  // ✅ EXACT BACKEND FIELD MATCH
  const [address, setAddress] = useState({
    fullName: "",
    mobileNumber: "",
    addressLine1: "",
    addressLine2: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  // ✅ Quantity handlers
  const increaseQty = (index) => {
    const updated = [...products];
    updated[index].quantity += 1;
    setProducts(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...products];
    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
      setProducts(updated);
    }
  };

  // ✅ Total Amount Calculation
  const totalAmount = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0,
  );

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleAddressOk = () => {
    for (let key in address) {
      if (!address[key]) {
        alert("Please fill all address fields");
        return;
      }
    }
    setStep(2);
  };

  const handlePayment = async () => {
    if (!paymentMethod) {
      alert("Select payment method");
      return;
    }

    if (password !== "1234") {
      alert("Invalid password");
      return;
    }

    // ✅ BACKEND SAFE PAYLOAD
    const orderPayload = {
      userId: 102,
      orderStatus: "CREATED",
      paymentStatus: "PENDING",
      paymentMethod: paymentMethod,
      totalAmount: totalAmount,

      shippingAddress: address,

      orderItems: products.map((p) => ({
        product: {
          productId: Number(p.productId ?? p.id),
        },
        quantity: p.quantity,
        price: p.price,
      })),
    };

    console.log("FINAL PAYLOAD 👉", orderPayload);

    try {
      await axios.post("http://localhost:8080/createOrder", orderPayload, {
        headers: { "Content-Type": "application/json" },
      });
      setStep(3);
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Order creation failed");
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-wrapper">
        {/* LEFT */}
        <div className="checkout-left">
          {step === 1 && (
            <div className="card">
              <h2>🚚 Delivery Address</h2>

              <div className="form-grid">
                <input
                  name="fullName"
                  placeholder="Full Name"
                  onChange={handleAddressChange}
                />
                <input
                  name="mobileNumber"
                  placeholder="Mobile Number"
                  onChange={handleAddressChange}
                />
                <input
                  name="addressLine1"
                  placeholder="Address Line 1"
                  onChange={handleAddressChange}
                />
                <input
                  name="addressLine2"
                  placeholder="Address Line 2"
                  onChange={handleAddressChange}
                />
                <input
                  name="landmark"
                  placeholder="Landmark"
                  onChange={handleAddressChange}
                />
                <input
                  name="city"
                  placeholder="City"
                  onChange={handleAddressChange}
                />
                <input
                  name="state"
                  placeholder="State"
                  onChange={handleAddressChange}
                />
                <input
                  name="pincode"
                  placeholder="Pincode"
                  onChange={handleAddressChange}
                />
              </div>

              <button className="btn-primary" onClick={handleAddressOk}>
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="card">
              <h2>💳 Payment Method</h2>

              <label>
                <input type="radio" onChange={() => setPaymentMethod("COD")} />{" "}
                Cash on Delivery
              </label>

              <label>
                <input type="radio" onChange={() => setPaymentMethod("UPI")} />{" "}
                UPI
              </label>

              <label>
                <input
                  type="radio"
                  onChange={() => setPaymentMethod("ONLINE")}
                />{" "}
                Card / Net Banking
              </label>

              <input
                type="password"
                placeholder="Password = 1234"
                onChange={(e) => setPassword(e.target.value)}
              />

              <button className="btn-pay" onClick={handlePayment}>
                Pay ₹{totalAmount}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="card success">
              <h1>✅ Order Placed Successfully</h1>
              <p>Thank you for shopping with us</p>
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div className="checkout-right">
          <div className="card">
            <h3>🛒 Order Summary</h3>

            {products.map((p, index) => (
              <div key={index} className="summary-item">
                <div>
                  <strong>{p.productName}</strong>
                  <div className="qty-controls">
                    <button onClick={() => decreaseQty(index)}>-</button>
                    <span>{p.quantity}</span>
                    <button onClick={() => increaseQty(index)}>+</button>
                  </div>
                </div>
                <span>₹{p.price * p.quantity}</span>
              </div>
            ))}

            <hr />
            <div className="summary-total">
              <span>Total</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
