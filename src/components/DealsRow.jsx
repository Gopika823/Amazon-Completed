// src/components/DealsRow.jsx
import "./DealsRow.css";

const DealsRow = ({ title, subtitle, images }) => {
  return (
    <section className="deals-row">
      <h3 className="deals-title">
        {title} <span>{subtitle}</span>
      </h3>

      <div className="deals-scroll">
        {images.map((img, index) => (
          <div className="deal-card" key={index}>
            <img src={img} alt="deal" />
            <p className="deal-price">{subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DealsRow;
