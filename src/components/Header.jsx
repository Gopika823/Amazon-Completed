import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "./Header.css";

const Header = () => {
  const { user, logout } = useAuth();
    const { cart } = useCart(); // ✅ GET CART




// ✅ TOTAL CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
















  return (
    <>
      {/* TOP HEADER */}
      <header className="header">
        <div className="header-left">
          <Link to="/" className="logo">
            amazon<span>.in</span>
          </Link>
        </div>
<div className="header-location">
  <span className="small-text">Delivering to Surat 394210</span> <br />
  
    <span className="update-location"> Update location</span>
  
</div>
        <div className="header-search">
          <input type="text" placeholder="Search Amazon.in" />
          <button className="search-btn">🔍</button>
        </div>

        <div className="header-right">
          {/* ACCOUNT & LISTS */}
          <div className="account-wrapper">
            <div className="nav-item">
              <span className="small-text">
                Hello, {user ? user.email : "sign in"}
              </span>
              <span className="bold-text">Account & Lists</span>
            </div>

            {/* DROPDOWN */}
            <div className="account-dropdown">
              <div className="dropdown-left">
                <h4>Your Lists</h4>
                <p>Create a Wish List</p>
                <p>Wish from Any Website</p>
                <p>Baby Wishlist</p>
                <p>Discover Your Style</p>
                <p>Explore Showroom</p>
              </div>

              <div className="dropdown-right">
                <h4>Your Account</h4>
                <Link to="/orders">Your Orders</Link>
                <p>Your Wishlist</p>
                <p>Your Prime Membership</p>
                <p>Your Recommendations</p>

               
              </div>
            </div>
          </div>


          {/* return */}


           {/* RETURNS */}
          <Link to="/orders" className="nav-item">
            <span className="small-text">Returns</span>
            <span className="bold-text">& Orders</span>
          </Link>
          <Link to="/wishlist">❤️ Wishlist</Link>


       {/* 🛒 CART WITH COUNT */}
         <Link to="/cart" className="cart">
  <span className="cart-icon">🛒</span>

  {/* 🔴 CART COUNT */}
  {cartCount > 0 && (
    <span className="cart-badge">{cartCount}</span>
  )}

  <span className="cart-text">Cart</span>
</Link>

        </div>

        
      </header>

      {/* SUB HEADER */}
      <nav className="sub-header">
        <Link to="/home" className="sub-link">
          ☰ All
        </Link>
        <span>Amazon miniTV</span>
        <span>Best Sellers</span>
        <span>Mobiles</span>
        <span>Customer Service</span>
        <span>Electronics</span>
        <span>Fashion</span>

         {user && (
                  <button className="logout-link" onClick={logout}>
                    Logout
                  </button>
                )}
      </nav>
    </>
  );
};

export default Header;
