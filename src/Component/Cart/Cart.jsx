import { useState } from "react";
import "./Cart.css";

// Checkout steps: "cart" → "address" → "payment" → "success"
const STEPS = ["cart", "address", "payment", "success"];

const Cart = ({
  cart,
  increaseQty,
  decreaseQty,
  setShowCart,
  removeFromCart,
  setCart,
}) => {
  const [step, setStep] = useState("cart");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [orderId, setOrderId] = useState("");
  const [paying, setPaying] = useState(false);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    pincode: "",
    flat: "",
    area: "",
    city: "",
    state: "",
  });

  // ── Totals ─────────────────────────────────────────────
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const delivery = subtotal > 5000 ? 0 : 99;
  const total = subtotal + delivery;

  // ── Address helpers ────────────────────────────────────
  const handleAddress = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const addressValid = () =>
    address.name.trim() &&
    address.phone.trim().length === 10 &&
    address.pincode.trim().length === 6 &&
    address.flat.trim() &&
    address.area.trim() &&
    address.city.trim() &&
    address.state.trim();

  // ── Razorpay dummy payment ─────────────────────────────
  const handlePay = () => {
    if (paymentMethod === "upi" && !upiId.includes("@")) {
      alert("Please enter a valid UPI ID (e.g. name@upi)");
      return;
    }

    setPaying(true);

    // Simulate Razorpay gateway delay (1.5s) then show success
    setTimeout(() => {
      setPaying(false);
      // Generate a dummy Razorpay-style order ID
      const dummyOrderId =
        "pay_" +
        Math.random().toString(36).substring(2, 10).toUpperCase();
      setOrderId(dummyOrderId);
      setStep("success");
      setCart([]); // clear cart after payment
    }, 1500);
  };

  // ── Step: Cart ─────────────────────────────────────────
  if (step === "cart") {
    return (
      <div className="cart-page">
        <div className="cart-header">
          <h1>
            My Cart{" "}
            <span className="cart-count">
              ({cart.reduce((s, i) => s + i.quantity, 0)} items)
            </span>
          </h1>
          <button className="continue-btn" onClick={() => setShowCart(false)}>
            ← Continue Shopping
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p className="empty-icon">🛒</p>
            <p className="empty-text">Your cart is empty</p>
            <button className="continue-btn" onClick={() => setShowCart(false)}>
              Browse Products
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-img-wrap">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-image"
                    />
                  </div>

                  <div className="cart-details">
                    <p className="cart-cat">{item.category || "General"}</p>
                    <h3 className="cart-name">{item.name}</h3>
                    <p className="cart-unit-price">
                      ₹{item.price.toLocaleString("en-IN")} each
                    </p>

                    <div className="cart-buttons">
                      <button
                        className="qty-btn"
                        onClick={() => decreaseQty(item.id)}
                      >
                        −
                      </button>
                      <span className="qty-display">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => increaseQty(item.id)}
                      >
                        +
                      </button>
                      <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-total">
                    <h3>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <h2 className="summary-title">Price Details</h2>

              <div className="summary-row">
                <span>Price ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Charges</span>
                <span className={delivery === 0 ? "free-delivery" : ""}>
                  {delivery === 0 ? "Free" : `₹${delivery}`}
                </span>
              </div>

              {delivery > 0 && (
                <p className="delivery-hint">
                  Add ₹{(5000 - subtotal).toLocaleString("en-IN")} more for free delivery
                </p>
              )}

              <div className="summary-divider" />

              <div className="summary-total">
                <span>Total Amount</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>

              <button
                className="checkout-btn"
                onClick={() => setStep("address")}
              >
                Proceed to Checkout →
              </button>

              <button
                className="continue-btn full-width"
                onClick={() => setShowCart(false)}
              >
                ← Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── Step: Address ──────────────────────────────────────
  if (step === "address") {
    return (
      <div className="cart-page">
        <div className="checkout-stepper">
          <div className="step done">🛒 Cart</div>
          <div className="step-line done" />
          <div className="step active">📦 Address</div>
          <div className="step-line" />
          <div className="step">💳 Payment</div>
          <div className="step-line" />
          <div className="step">✅ Confirm</div>
        </div>

        <div className="address-layout">
          <div className="address-form-wrap">
            <h2 className="section-heading">Delivery Address</h2>

            <div className="form-row two-col">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  name="name"
                  placeholder="John Doe"
                  value={address.name}
                  onChange={handleAddress}
                />
              </div>
              <div className="form-group">
                <label>Mobile Number *</label>
                <input
                  name="phone"
                  placeholder="10-digit number"
                  maxLength={10}
                  value={address.phone}
                  onChange={handleAddress}
                />
              </div>
            </div>

            <div className="form-row two-col">
              <div className="form-group">
                <label>Pincode *</label>
                <input
                  name="pincode"
                  placeholder="6-digit pincode"
                  maxLength={6}
                  value={address.pincode}
                  onChange={handleAddress}
                />
              </div>
              <div className="form-group">
                <label>City *</label>
                <input
                  name="city"
                  placeholder="City"
                  value={address.city}
                  onChange={handleAddress}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Flat / House No. / Building *</label>
              <input
                name="flat"
                placeholder="Flat no., Building name"
                value={address.flat}
                onChange={handleAddress}
              />
            </div>

            <div className="form-group">
              <label>Area / Colony / Street *</label>
              <input
                name="area"
                placeholder="Area, Colony, Street"
                value={address.area}
                onChange={handleAddress}
              />
            </div>

            <div className="form-group">
              <label>State *</label>
              <select name="state" value={address.state} onChange={handleAddress}>
                <option value="">Select State</option>
                {[
                  "Andhra Pradesh","Assam","Bihar","Delhi","Goa","Gujarat",
                  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
                  "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Odisha",
                  "Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
                  "Uttar Pradesh","Uttarakhand","West Bengal",
                ].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="form-actions">
              <button className="continue-btn" onClick={() => setStep("cart")}>
                ← Back
              </button>
              <button
                className="checkout-btn inline"
                onClick={() => addressValid() && setStep("payment")}
                disabled={!addressValid()}
              >
                Deliver Here →
              </button>
            </div>
          </div>

          {/* Mini order summary */}
          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            {cart.map((i) => (
              <div key={i.id} className="summary-item-row">
                <span className="summary-item-name">
                  {i.name} × {i.quantity}
                </span>
                <span>₹{(i.price * i.quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}
            <div className="summary-divider" />
            <div className="summary-total">
              <span>Total</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Step: Payment (Razorpay-style UI) ─────────────────
  if (step === "payment") {
    return (
      <div className="cart-page">
        <div className="checkout-stepper">
          <div className="step done">🛒 Cart</div>
          <div className="step-line done" />
          <div className="step done">📦 Address</div>
          <div className="step-line done" />
          <div className="step active">💳 Payment</div>
          <div className="step-line" />
          <div className="step">✅ Confirm</div>
        </div>

        <div className="payment-layout">
          {/* Razorpay-style payment panel */}
          <div className="rzp-panel">
            {/* Razorpay header */}
            <div className="rzp-header">
              <div className="rzp-brand">
                <span className="rzp-logo">🔷</span>
                <span className="rzp-name">Razorpay</span>
                <span className="rzp-secure">🔒 Secure Payment</span>
              </div>
              <div className="rzp-amount">
                <p className="rzp-label">Amount to Pay</p>
                <h2 className="rzp-total">₹{total.toLocaleString("en-IN")}</h2>
              </div>
            </div>

            {/* Payment method tabs */}
            <div className="rzp-methods">
              {[
                { id: "upi", icon: "📱", label: "UPI" },
                { id: "card", icon: "💳", label: "Card" },
                { id: "netbanking", icon: "🏦", label: "Net Banking" },
                { id: "wallet", icon: "👛", label: "Wallet" },
              ].map((m) => (
                <button
                  key={m.id}
                  className={`rzp-method-tab ${paymentMethod === m.id ? "active" : ""}`}
                  onClick={() => setPaymentMethod(m.id)}
                >
                  <span>{m.icon}</span>
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            {/* UPI */}
            {paymentMethod === "upi" && (
              <div className="rzp-section">
                <p className="rzp-section-title">Enter UPI ID</p>
                <div className="upi-row">
                  <input
                    className="rzp-input"
                    placeholder="yourname@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                  />
                  <button className="rzp-verify-btn">Verify</button>
                </div>
                <p className="rzp-hint">
                  Popular: GPay, PhonePe, Paytm, BHIM
                </p>
                <div className="upi-apps">
                  {["G Pay", "PhonePe", "Paytm", "BHIM"].map((app) => (
                    <div key={app} className="upi-app-chip">
                      {app}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Card */}
            {paymentMethod === "card" && (
              <div className="rzp-section">
                <p className="rzp-section-title">Card Details</p>
                <input
                  className="rzp-input"
                  placeholder="Card Number (16 digits)"
                  maxLength={19}
                />
                <div className="card-row">
                  <input
                    className="rzp-input"
                    placeholder="MM / YY"
                    maxLength={5}
                  />
                  <input
                    className="rzp-input"
                    placeholder="CVV"
                    maxLength={3}
                    type="password"
                  />
                </div>
                <input className="rzp-input" placeholder="Name on Card" />
                <p className="rzp-hint">✅ Visa, Mastercard, RuPay accepted</p>
              </div>
            )}

            {/* Net Banking */}
            {paymentMethod === "netbanking" && (
              <div className="rzp-section">
                <p className="rzp-section-title">Select Your Bank</p>
                <div className="bank-grid">
                  {[
                    "SBI", "HDFC", "ICICI", "Axis",
                    "Kotak", "PNB", "BOB", "Yes Bank",
                  ].map((bank) => (
                    <div key={bank} className="bank-chip">
                      🏦 {bank}
                    </div>
                  ))}
                </div>
                <select className="rzp-select">
                  <option>-- Other Banks --</option>
                  <option>Canara Bank</option>
                  <option>Union Bank</option>
                  <option>IndusInd Bank</option>
                </select>
              </div>
            )}

            {/* Wallet */}
            {paymentMethod === "wallet" && (
              <div className="rzp-section">
                <p className="rzp-section-title">Select Wallet</p>
                <div className="bank-grid">
                  {["Paytm", "Amazon Pay", "Mobikwik", "Freecharge"].map(
                    (w) => (
                      <div key={w} className="bank-chip">
                        👛 {w}
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Pay button */}
            <button
              className={`rzp-pay-btn ${paying ? "paying" : ""}`}
              onClick={handlePay}
              disabled={paying}
            >
              {paying ? (
                <>
                  <span className="spinner" /> Processing...
                </>
              ) : (
                `Pay ₹${total.toLocaleString("en-IN")}`
              )}
            </button>

            <p className="rzp-footer">
              🔒 Your payment is secured by Razorpay — 256-bit SSL encryption
            </p>
          </div>

          {/* Order summary */}
          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            <p className="delivery-address-preview">
              📦 Deliver to: <strong>{address.name}</strong>
              <br />
              {address.flat}, {address.area}, {address.city} — {address.pincode}
            </p>
            <div className="summary-divider" />
            {cart.map((i) => (
              <div key={i.id} className="summary-item-row">
                <span className="summary-item-name">
                  {i.name} × {i.quantity}
                </span>
                <span>₹{(i.price * i.quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}
            <div className="summary-divider" />
            <div className="summary-row">
              <span>Delivery</span>
              <span className={delivery === 0 ? "free-delivery" : ""}>
                {delivery === 0 ? "Free" : `₹${delivery}`}
              </span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>

        <button
          className="continue-btn"
          style={{ marginTop: 16 }}
          onClick={() => setStep("address")}
        >
          ← Change Address
        </button>
      </div>
    );
  }

  // ── Step: Success ──────────────────────────────────────
  if (step === "success") {
    return (
      <div className="cart-page">
        <div className="success-page">
          <div className="success-icon">✅</div>
          <h1 className="success-title">Order Placed Successfully!</h1>
          <p className="success-sub">
            Thank you, <strong>{address.name}</strong>! Your order has been confirmed.
          </p>

          <div className="success-card">
            <div className="success-row">
              <span>Order ID</span>
              <strong>{orderId}</strong>
            </div>
            <div className="success-row">
              <span>Amount Paid</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>
            <div className="success-row">
              <span>Payment Method</span>
              <strong>
                {paymentMethod === "upi"
                  ? `UPI (${upiId || "UPI App"})`
                  : paymentMethod === "card"
                  ? "Debit / Credit Card"
                  : paymentMethod === "netbanking"
                  ? "Net Banking"
                  : "Wallet"}
              </strong>
            </div>
            <div className="success-row">
              <span>Deliver To</span>
              <strong>
                {address.flat}, {address.area}, {address.city},{" "}
                {address.state} — {address.pincode}
              </strong>
            </div>
            <div className="success-row">
              <span>Estimated Delivery</span>
              <strong>
                {(() => {
                  const d = new Date();
                  d.setDate(d.getDate() + 3);
                  return d.toDateString();
                })()}
              </strong>
            </div>
          </div>

          <div className="success-actions">
            <button
              className="checkout-btn inline"
              onClick={() => {
                setStep("cart");
                setShowCart(false);
              }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }
};

export default Cart;
