import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import InspiredSection from "../components/InspiredSection";
import HomeApplianceSubHeader from "../components/HomeApplianceSubHeader";
import "../styles/HomeAppliances.css";

const ITEMS_PER_PAGE = 8;

const HomeAppliances = () => {
  const [products, setProducts] = useState([]);
  const [fashion, setFashion] = useState([]);
  const [filter, setFilter] = useState("all");
  const [price, setPrice] = useState("all");
  const [page, setPage] = useState(1);

  // 🔹 FETCH HOME APPLIANCES ONLY
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/products/category/home-appliances")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  // 🔹 FETCH FASHION ONLY (INSPIRED SECTION)
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/products/category/Fashion")
      .then((res) => setFashion(res.data))
      .catch((err) => console.error(err));
  }, []);

  // 🔹 FILTER LOGIC (USING TITLE FIELD)
  const filteredProducts = products.filter((p) => {
    const title = p.title?.toLowerCase() || "";

    if (filter === "micro" && !title.includes("oven")) return false;
    if (filter === "fan" && !title.includes("fan")) return false;

    if (price === "low" && p.price > 10000) return false;
    if (price === "mid" && (p.price < 10000 || p.price > 20000)) return false;

    return true;
  });

  // 🔹 PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );

  const start = (page - 1) * ITEMS_PER_PAGE;
  const visibleProducts = filteredProducts.slice(
    start,
    start + ITEMS_PER_PAGE
  );

  // 🔹 RESET PAGE WHEN FILTER CHANGES
  useEffect(() => {
    setPage(1);
  }, [filter, price]);

  return (
    <>
      {/* ✅ SUB HEADER */}
      <HomeApplianceSubHeader />

      <div className="appliances-wrapper">
        {/* SIDEBAR */}
        <aside className="appliances-sidebar">
          <h4>Category</h4>

          <label>
            <input
              type="radio"
              name="filter"
              checked={filter === "all"}
              onChange={() => setFilter("all")}
            />{" "}
            All
          </label>

          <label>
            <input
              type="radio"
              name="filter"
              onChange={() => setFilter("micro")}
            />{" "}
            Microwave Oven
          </label>

          <label>
            <input
              type="radio"
              name="filter"
              onChange={() => setFilter("fan")}
            />{" "}
            Table Fan
          </label>

          <h4>Price</h4>

          <label>
            <input
              type="radio"
              name="price"
              checked={price === "all"}
              onChange={() => setPrice("all")}
            />{" "}
            All
          </label>

          <label>
            <input
              type="radio"
              name="price"
              onChange={() => setPrice("low")}
            />{" "}
            Under ₹10,000
          </label>

          <label>
            <input
              type="radio"
              name="price"
              onChange={() => setPrice("mid")}
            />{" "}
            ₹10,000 – ₹20,000
          </label>
        </aside>

        {/* CONTENT */}
        <main className="appliances-content">
          <h2 className="appliances-title">
            Home Appliances | Up to 50% Off
          </h2>

          {/* NO ITEMS MESSAGE */}
          {visibleProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px" }}>
              <h3>No items found</h3>
              <p>Try changing filters</p>
            </div>
          ) : (
            <div className="appliances-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          {/* PAGINATION */}
          {visibleProducts.length > 0 && (
            <div className="appliances-pagination">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>
              <span>
                {page} / {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </div>
          )}

          {/* INSPIRED SECTION */}
          <InspiredSection products={fashion} />
        </main>
      </div>
    </>
  );
};

export default HomeAppliances;
