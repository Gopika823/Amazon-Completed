import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      

      <div className="orders-container">
        <h2>Your Orders</h2>

        {orders.length === 0 ? (
          <p className="no-orders">You haven’t placed any orders yet.</p>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order._id}>
              {/* ORDER HEADER */}
              <div className="order-header">
                <div>
                  <p className="order-date">
                    Ordered on{" "}
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  <span className="order-status">
                    {order.status}
                  </span>
                </div>

                <div className="order-total">
                  <span>Total</span>
                  <strong>₹{order.totalAmount}</strong>
                </div>
              </div>

              {/* PAYMENT */}
              <p className="payment-method">
                Payment Method: <strong>{order.paymentMethod}</strong>
              </p>

              {/* ITEMS */}
              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <span>{item.title}</span>
                    <span>
                      ₹{item.price} × {item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

    </>
  );
};

export default Orders;
