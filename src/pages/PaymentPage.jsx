import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import upiQR from "../assets/NaviQR.png";
import { useOrders } from "../context/OrderContext";
import "./PaymentPage.css";

function PaymentPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { addOrder } = useOrders();

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [bank, setBank] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!state) {
    return (
      <section className="payment-page">
        <p>No film selected. Please go back and choose Buy or Rent from a film card.</p>
        <button onClick={() => navigate("/films")}>Back to Films</button>
      </section>
    );
  }

  const { title, poster, type, amount, imdbID } = state;

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      addOrder({ title, poster, type, amount, imdbID });
    }, 1500);
  };

  if (isSuccess) {
    return (
      <section className="payment-page">
        <div className="payment-success">
          <div className="success-icon">✓</div>
          <h2>Payment Successful!</h2>
          <p>
            You've successfully {type === "Buy" ? "purchased" : "rented"}{" "}
            <strong>{title}</strong>
          </p>
          <p className="paid-amount">₹{amount} paid</p>
          <button onClick={() => navigate("/films")}>Back to Films</button>
        </div>
      </section>
    );
  }

  return (
    <section className="payment-page">
      <div className="payment-card">
        <div className="payment-summary">
          <img src={poster} alt={title} />
          <div>
            <h3>{title}</h3>
            <p>{type} - ₹{amount}</p>
          </div>
        </div>

        <form className="payment-form" onSubmit={handlePayment}>
          <div className="method-toggle">
            <button
              type="button"
              className={paymentMethod === "upi" ? "active" : ""}
              onClick={() => setPaymentMethod("upi")}
            >
              UPI
            </button>
            <button
              type="button"
              className={paymentMethod === "netbanking" ? "active" : ""}
              onClick={() => setPaymentMethod("netbanking")}
            >
              Net Banking
            </button>
          </div>

          {paymentMethod === "upi" ? (
            <div className="upi-qr-box">
              <img src={upiQR} alt="UPI QR Code" className="upi-qr-img" />
              <p className="upi-instruction">
                Scan this QR code using any UPI app (GPay, PhonePe, Paytm) to pay ₹{amount}
              </p>
            </div>
          ) : (
            <select value={bank} onChange={(e) => setBank(e.target.value)} required>
              <option value="">Select your bank</option>
              <option value="sbi">State Bank of India</option>
              <option value="hdfc">HDFC Bank</option>
              <option value="icici">ICICI Bank</option>
              <option value="axis">Axis Bank</option>
            </select>
          )}

          <button type="submit" className="pay-btn" disabled={isProcessing}>
            {isProcessing
              ? "Processing..."
              : paymentMethod === "upi"
              ? "I've Paid"
              : `Pay ₹${amount}`}
          </button>

          <p className="payment-note">
            This is a demo checkout — no real payment is processed.
          </p>
        </form>
      </div>
    </section>
  );
}

export default PaymentPage;