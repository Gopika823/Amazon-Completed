import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: 1200, margin: "auto", padding: 20 }}>
      <h2>Your Wishlist</h2>

      {wishlist.length === 0 ? (
        <p>No items in wishlist</p>
      ) : (
        wishlist.map((item) => (
          <div
            key={item._id}
            style={{
              display: "flex",
              gap: 20,
              borderBottom: "1px solid #ddd",
              padding: "15px 0",
            }}
          >
            <img
              src={item.image || "/product.png"}
              alt={item.title}
              width="120"
            />

            <div style={{ flex: 1 }}>
              <h4
                style={{ cursor: "pointer" }}
                onClick={() => navigate(`/product/${item._id}`)}
              >
                {item.title}
              </h4>
              <p>₹{item.price}</p>

              <button
                onClick={() => removeFromWishlist(item._id)}
                style={{
                  background: "#fff",
                  border: "1px solid #d00",
                  color: "#d00",
                  padding: "6px 12px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Wishlist;
