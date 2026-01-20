import { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

const ProductDetails = () => {
  const { id } = useParams();
   const navigate = useNavigate(); 
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/products")
      .then((res) => {
        const selectedProduct = res.data.find(
          (item) => item._id === id
        );
        setProduct(selectedProduct);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return <p style={{ padding: 20 }}>Loading product...</p>;
  }

  return (
    <>
     

      <div style={{ maxWidth: "1200px", margin: "auto", padding: "30px" }}>
        {/* PRODUCT TOP SECTION */}
        <div style={{ display: "flex", gap: "40px" }}>
        <div className="product-image">
  <img
    src={product.image || "/product.png"}
    alt={product.title}
    style={{
      width: "260px",
      height: "260px",
      objectFit: "contain",
      border: "1px solid #ddd",
      padding: "10px",
      background: "#fff",
    }}
  />
</div>


          {/* DETAILS */}
          <div>
            <h2>{product.title}</h2>
            <p><strong>Brand:</strong> {product.brand}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Price:</strong> ₹{product.price}</p>
            <p><strong>Rating:</strong> ⭐ {product.rating}</p>

            <p style={{ marginTop: "10px" }}>
              {product.description}
            </p>

           <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
  <button
    onClick={() => addToCart(product)}
    style={{
      padding: "10px 20px",
      background: "#ffd814",
      border: "1px solid #fcd200",
      cursor: "pointer",
    }}
  >
    Add to Cart
  </button>

  <button
    onClick={() => {
      addToCart(product);
      navigate("/checkout");
    }}
    style={{
      padding: "10px 20px",
      background: "#ffa41c",
      border: "1px solid #ff8f00",
      cursor: "pointer",
    }}
  >
    Buy Now
  </button>
</div>

          </div>
        </div>

        <hr style={{ margin: "30px 0" }} />

        {/* FEATURES */}
        {product.features && product.features.length > 0 && (
          <>
            <h3>Features</h3>
            <ul>
              {product.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
            <hr style={{ margin: "30px 0" }} />
          </>
        )}

        {/* REVIEWS */}
        <h3>Customer Reviews</h3>

        {product.reviews && product.reviews.length > 0 ? (
          product.reviews.map((review) => (
            <div
              key={review._id}
              style={{
                borderBottom: "1px solid #ddd",
                padding: "12px 0",
              }}
            >
              <p><strong>{review.user}</strong></p>
              <p>⭐ {review.rating}</p>
              <p>{review.comment}</p>
              <small>{review.date}</small>
            </div>
          ))
        ) : (
          <p>No reviews yet</p>
        )}
      </div>

    
    </>
  );
};

export default ProductDetails;
