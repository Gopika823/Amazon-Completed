import { useEffect, useState } from "react";
import "./Banner.css";

const images = [
  "https://m.media-amazon.com/images/I/61DUO0NqyyL._SX3000_.jpg",
  "https://m.media-amazon.com/images/I/71qid7QFWJL._SX3000_.jpg",
  "https://m.media-amazon.com/images/I/61TD5JLGhIL._SX3000_.jpg",
];

const Banner = () => {
  const [index, setIndex] = useState(0);

  // auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setIndex(index === 0 ? images.length - 1 : index - 1);
  };

  const nextSlide = () => {
    setIndex((index + 1) % images.length);
  };

  return (
    <div className="banner">
      <img src={images[index]} alt="banner" />

      <button className="nav left" onClick={prevSlide}>❮</button>
      <button className="nav right" onClick={nextSlide}>❯</button>
    </div>
  );
};

export default Banner;
