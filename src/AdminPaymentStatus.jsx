import React, { useState } from "react";
import axios from "axios";

export default function AdminPaymentStatus() {
  const [paymentId, setPaymentId] = useState("");
  const [payment, setPayment] = useState(null);

  const searchPayment = () => {
    if (!paymentId) {
      alert("Enter payment ID");
      return;
    }

    axios
      .get(`http://localhost:8080/findbyPayId?paymentId=${paymentId}`)
      .then((res) => setPayment(res.data))
      .catch(() => {
        alert("Payment not found");
        setPayment(null);
      });
  };

  return (
    <div style={{ background: "#f1f3f6", minHeight: "100vh", padding: 30 }}>
      <h2>💳 Payment Search</h2>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <input
          placeholder="Enter Payment ID"
          value={paymentId}
          onChange={(e) => setPaymentId(e.target.value)}
        />
        <button onClick={searchPayment}>Search</button>
      </div>

      {payment && (
        <div className="card shadow" style={{ width: 400 }}>
          <div className="card-body">
            <h5 className="text-primary">Payment ID: {payment.paymentId}</h5>
            <p>Order ID: {payment.orderId}</p>
            <p>User ID: {payment.userId}</p>
            <p>Amount: ₹{payment.amount}</p>
            <p>Method: {payment.paymentMethod}</p>
            <p>
              Status:{" "}
              <b
                style={{
                  color:
                    payment.paymentStatus === "SUCCESS" ? "green" : "orange",
                }}
              >
                {payment.paymentStatus}
              </b>
            </p>
            <p>Txn: {payment.transactionId}</p>
            <p>Date: {new Date(payment.paymentDate).toLocaleString()}</p>
          </div>
        </div>
      )}
    </div>
  );
}
