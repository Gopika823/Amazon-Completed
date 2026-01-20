import { useEffect, useState } from "react";
import axios from "axios";
import Banner from "../components/Banner";
import HomeSection from "../components/HomeSection";
import ProductCard from "../components/ProductCard";
import "../styles/Home.css";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="home">
      {/* BANNER / ADS */}
      <Banner />

      {/* HOME SECTIONS (like Amazon cards) */}
      <div className="home-sections">
        <HomeSection
          title="Appliances for your home"
          subtitle="Up to 50% off"
          image="https://www.shutterstock.com/image-photo/set-home-kitchen-appliances-room-260nw-2473408983.jpg"
          link="/category/home-appliances"
        />

        


        <HomeSection
          title="Fashion deals"
          subtitle="Upto 60% off"
          image="https://img.freepik.com/free-photo/female-friends-out-shopping-together_53876-25041.jpg"
          link="/category/fashion"
        />
      </div>

      {/* PRODUCT GRID */}
      <h2 className="home-title">Recommended Products</h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
