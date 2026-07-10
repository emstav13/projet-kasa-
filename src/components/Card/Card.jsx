import { Link } from "react-router-dom";
import "./Card.scss";

function Card({ logement }) {
  return (
    <Link
      to={`/logement/${logement.id}`}
      className="card"
    >
      <img
        src={logement.cover}
        alt={logement.title}
        className="card__image"
      />

      <div className="card__overlay"></div>

      <h2 className="card__title">
        {logement.title}
      </h2>
    </Link>
  );
}

export default Card;