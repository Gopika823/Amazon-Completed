import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    // 🔒 BASIC VALIDATION
    if (
      !address.name ||
      !address.phone ||
      !address.street ||
      !address.city ||
      !address.state ||
      !address.pincode
    ) {
      alert("Please fill all address fields");
      return;
    }

    await axios.post("http://localhost:4000/api/orders", {
      items: cart,
      totalAmount,
      address,
      paymentMethod,
    });

    clearCart();
    navigate("/order-success");
  };

  return (
    <>
      <div style={{ maxWidth: "1000px", margin: "auto", padding: "30px" }}>
        <h2>Checkout</h2>

        {/* ADDRESS */}
        <div style={{ border: "1px solid #ddd", padding: "20px", marginBottom: "20px" }}>
          <h3>Delivery Address</h3>

          <input
            placeholder="Full Name"
            onChange={(e) => setAddress({ ...address, name: e.target.value })}
          />
          <input
            placeholder="Phone Number"
            onChange={(e) => setAddress({ ...address, phone: e.target.value })}
          />
          <input
            placeholder="Street Address"
            onChange={(e) => setAddress({ ...address, street: e.target.value })}
          />
          <input
            placeholder="City"
            onChange={(e) => setAddress({ ...address, city: e.target.value })}
          />
          <input
            placeholder="State"
            onChange={(e) => setAddress({ ...address, state: e.target.value })}
          />
          <input
            placeholder="Pincode"
            onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
          />
        </div>

        {/* PAYMENT */}
        <div style={{ border: "1px solid #ddd", padding: "20px", marginBottom: "20px" }}>
          <h3>Payment Method</h3>

          <label>
            <input
              type="radio"
              checked={paymentMethod === "COD"}
              onChange={() => setPaymentMethod("COD")}
            />{" "}
            Cash on Delivery
          </label>

          <br />

          <label>
            <input
              type="radio"
              checked={paymentMethod === "UPI"}
              onChange={() => setPaymentMethod("UPI")}
            />{" "}
            UPI (Demo)
          </label>
        </div>

        {/* ORDER SUMMARY */}
        <div style={{ border: "1px solid #ddd", padding: "20px" }}>
          <h3>Order Summary</h3>

          {cart.map((item) => (
            <p key={item._id}>
              {item.title} × {item.quantity} = ₹
              {item.price * item.quantity}
            </p>
          ))}

          <hr />

          <h3>Total: ₹{totalAmount}</h3>

          <button
            onClick={handlePlaceOrder}
            style={{
              marginTop: "15px",
              padding: "12px 25px",
              background: "#ffa41c",
              border: "none",
              cursor: "pointer",
            }}
          >
            Place Order
          </button>
        </div>
      </div>

    
    </>
  );
};

export default Checkout;
