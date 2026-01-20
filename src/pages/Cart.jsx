import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "auto",
        padding: "30px",
        display: "flex",
        gap: "30px",
      }}
    >
      {/* LEFT: CART ITEMS */}
      <div style={{ flex: 2 }}>
        <h2 style={{ marginBottom: "20px" }}>Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          cart.map((item) => (
            <div
              key={item._id}
              style={{
                display: "flex",
                gap: "20px",
                borderBottom: "1px solid #ddd",
                padding: "15px 0",
                alignItems: "center",
              }}
            >
              {/* PRODUCT IMAGE */}
              <img
                src={item.image || "/product.png"}
                alt={item.title}
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "contain",
                  border: "1px solid #eee",
                  padding: "5px",
                  background: "#fff",
                }}
              />

              {/* PRODUCT DETAILS */}
              <div style={{ flex: 1 }}>
                <h4 style={{ marginBottom: "6px" }}>{item.title}</h4>

                <p style={{ color: "#B12704", fontWeight: "bold" }}>
                  ₹{item.price}
                </p>

                {/* QUANTITY CONTROLS */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: "10px",
                  }}
                >
                  <button onClick={() => decreaseQty(item._id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item._id)}>+</button>
                </div>

                {/* REMOVE */}
                <button
                  onClick={() => removeFromCart(item._id)}
                  style={{
                    marginTop: "8px",
                    background: "none",
                    border: "none",
                    color: "#007185",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* RIGHT: ORDER SUMMARY */}
      {cart.length > 0 && (
        <div
          style={{
            flex: 1,
            border: "1px solid #ddd",
            padding: "20px",
            height: "fit-content",
            background: "#f9f9f9",
          }}
        >
          <h3>Order Summary</h3>

          <p style={{ margin: "15px 0", fontSize: "16px" }}>
            Subtotal ({cart.length} items):{" "}
            <strong>₹{total}</strong>
          </p>

          <button
            onClick={() => navigate("/checkout")}
            style={{
              width: "100%",
              padding: "10px",
              background: "#ffd814",
              border: "1px solid #fcd200",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
