import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import HomeAppliances from "./pages/HomeAppliances";
import FashionDeals from "./pages/FashionDeals";
import Wishlist from "./pages/Wishlist";


import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

import { WishlistProvider } from "./context/WishlistContext";


function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
            <WishlistProvider>
          <Routes>

            {/* 🔹 DEFAULT → LOGIN */}
            <Route path="/" element={<Navigate to="/login" />} />

            {/* 🔹 PUBLIC ROUTES */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* 🔹 PROTECTED ROUTES */}
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <>
                    <Header />
                    <Home />
                    <Footer />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <>
                    <Header />
                    <Cart />
                    <Footer />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/orders"
              element={
                <ProtectedRoute>
                  <>
                    <Header />
                    <Orders />
                    <Footer />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <>
                    <Header />
                    <Checkout />
                    <Footer />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/order-success"
              element={
                <ProtectedRoute>
                  <>
                    <Header />
                    <OrderSuccess />
                    <Footer />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/product/:id"
              element={
                <ProtectedRoute>
                  <>
                    <Header />
                    <ProductDetails />
                    <Footer />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/category/home-appliances"
              element={
                <ProtectedRoute>
                  <>
                    <Header />
                    <HomeAppliances />
                    <Footer />
                  </>
                </ProtectedRoute>
              }
            />

            <Route
              path="/category/fashion"
              element={
                <ProtectedRoute>
                  <>
                    <Header />
                    <FashionDeals />
                    <Footer />
                  </>
                </ProtectedRoute>
              }
            />

          
      <Route
  path="/wishlist"
  element={
    <ProtectedRoute>
      <>
        <Header />
        <Wishlist />
        <Footer />
      </>
    </ProtectedRoute>
  }
/>

   

          </Routes>
           </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
