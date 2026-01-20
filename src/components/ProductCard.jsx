import { useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";


const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToWishlist } = useWishlist();


  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product._id}`)}
    >
      <img src={product.image} alt={product.name} />
      <h4>{product.title}</h4>
      <p>₹{product.price}</p>
      <p>⭐ {product.rating}</p>
      <button>Add to Cart</button>




<button
  onClick={() => addToWishlist(product)}
  style={{
    background: "transparent",
    border: "none",
    color: "red",
    fontSize: 18,
    cursor: "pointer",
  }}
>
  ❤️ Add to Wishlist
</button>







    </div>
  );
};

export default ProductCard;
