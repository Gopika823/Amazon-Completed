import { useNavigate } from "react-router-dom";

const HomeSection = ({ title, subtitle, image, link }) => {
  const navigate = useNavigate();

  return (
    <div className="home-section" onClick={() => navigate(link)}>
      <h3>{title}</h3>
      <img src={image} alt={title} />
      <p className="section-link">{subtitle}</p>
    </div>
  );
};

export default HomeSection;
