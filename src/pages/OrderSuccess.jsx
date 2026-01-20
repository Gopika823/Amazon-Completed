import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        padding: 40,
        textAlign: "center",
      }}
    >
      <h2>🎉 Order Placed Successfully!</h2>
      <p>Thank you for shopping with us.</p>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => navigate("/orders")}>
          View Your Orders
        </button>

        <button
          onClick={() => navigate("/")}
          style={{ marginLeft: 10 }}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;
