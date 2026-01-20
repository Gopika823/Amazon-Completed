import "./FashionCategoryBar.css";
import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Men's Clothing", img: "https://plus.unsplash.com/premium_photo-1725075088969-73798c9b422c?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWVucyUyMHNoaXJ0fGVufDB8fDB8fHww", link: "/category/fashion/men" },
  { name: "Women's Clothing", img: "https://www.shutterstock.com/image-photo/female-models-posing-ethnic-tradional-260nw-2151611279.jpg", link: "/category/fashion/women" },
  { name: "Footwear", img: "https://img.freepik.com/free-vector/classic-women-men-shoes-realistic-light-wood-floor-background-with-red-high-heels-pink-pumps-illustration_1284-65187.jpg?semt=ais_hybrid&w=740&q=80", link: "/category/fashion/footwear" },
  { name: "Luggage & Bags", img: "https://m.media-amazon.com/images/I/41lTTV4FTgL._AC_UY1000_.jpg", link: "/category/fashion/bags" },
  { name: "Jewellery", img: "https://png.pngtree.com/thumb_back/fh260/background/20240914/pngtree-intricate-gold-jewelry-with-red-gemstones-on-wooden-background-image_16205554.jpg", link: "/category/fashion/jewellery" },
  { name: "Watches", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWZaT6ZWupuxQBe7QBseJ6Y7RY8QnTuw5aqA&s", link: "/category/fashion/watches" },
  { name: "Beauty", img: "https://t4.ftcdn.net/jpg/02/73/55/33/360_F_273553300_sBBxIPpLSn5iC5vC8FwzFh6BJDKvUeaC.jpg", link: "/category/fashion/beauty" },
  { name: "Handbags", img: "https://media.istockphoto.com/id/626234448/photo/luxury-handbags.jpg?s=612x612&w=0&k=20&c=Zz4OsUc67DLv5wLftwYd1_NeYmQmb4RCBuaCVttpM4w=", link: "/category/fashion/handbags" },
  { name: "Kid’s Fashion", img: "https://t4.ftcdn.net/jpg/04/64/71/65/360_F_464716593_LD9IBzIJwlRMwQzjqVwHLL7XeupROIlS.jpg", link: "/category/fashion/kids" },
];

const FashionCategoryBar = () => {
  const navigate = useNavigate();

  return (
    <div className="fashion-bar">
      <div className="fashion-scroll">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="fashion-item"
            onClick={() => navigate(cat.link)}
          >
            <div className="fashion-img">
              <img src={cat.img} alt={cat.name} />
            </div>
            <p>{cat.name}</p>
          </div>
        ))}
      </div>

      <button className="fashion-arrow">›</button>
    </div>
  );
};

export default FashionCategoryBar;
