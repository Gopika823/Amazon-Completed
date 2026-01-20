import "./InspiredSection.css";

const InspiredSection = ({ products }) => {
  const scroll = (direction) => {
    const container = document.getElementById("inspired-row");
    const scrollAmount = 300;

    if (direction === "left") {
      container.scrollLeft -= scrollAmount;
    } else {
      container.scrollLeft += scrollAmount;
    }
  };

  return (
    <div className="inspired-wrapper">
      <div className="inspired-header">
        <h3>Inspired by your browsing history</h3>
        <span>Page 1 of 2</span>
      </div>

      <div className="inspired-container">
        <button className="scroll-btn left" onClick={() => scroll("left")}>
          ❮
        </button>

        <div className="inspired-row" id="inspired-row">
          {products.map((p) => (
            <div className="inspired-card" key={p._id}>
              <img src={p.image} alt={p.title} />
              <p className="title">{p.title}</p>
              <p className="price">₹{p.price}</p>
              <p className="rating">⭐ {p.rating}</p>
            </div>
          ))}
        </div>

        <button className="scroll-btn right" onClick={() => scroll("right")}>
          ❯
        </button>
      </div>

      <div className="signin-box">
        <p>See personalized recommendations</p>
        <button>Sign in</button>
        <span>
          New customer? <a href="/signup">Start here</a>
        </span>
      </div>
    </div>
  );
};

export default InspiredSection;
