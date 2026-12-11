import { useState } from "react";
import "./Cards.css";

export default function Cards({ image, title, description }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article className="service-card">
      <img src={image} alt={title} className="service-card-image" />

      <div className="service-card-content">
        <h2>{title}</h2>
        <p className="service-card-description">
          {showDetails ? description : `${description.slice(0, 72).trim()}...`}
        </p>

        <button
          type="button"
          className="service-card-button"
          onClick={() => setShowDetails((value) => !value)}
          aria-expanded={showDetails}
        >
          {showDetails ? "Show less" : "Learn more"}
        </button>
      </div>
    </article>
  );
}
