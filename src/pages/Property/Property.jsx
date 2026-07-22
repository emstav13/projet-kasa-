import Collapse from "../../components/Collapse/Collapse";
import "./Property.scss";
import { useParams, Navigate } from "react-router-dom";

import logements from "../../data/logements.json";

import Slideshow from "../../components/Slideshow/Slideshow";
import Tags from "../../components/Tags/Tags";
import Host from "../../components/Host/Host";
import Rating from "../../components/Rating/Rating";

function Property() {
  const { id } = useParams();

  const logement = logements.find(
    (logement) => logement.id === id
  );
 
  if (!logement) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className="property">
      <Slideshow pictures={logement.pictures} />

      <section className="property__info">
        <div className="property__left">
          <h1>{logement.title}</h1>

          <p>{logement.location}</p>

          <Tags tags={logement.tags} />
        </div>

        <div className="property__right">
          <Host host={logement.host} />

          <Rating rating={Number(logement.rating)} />
        </div>
      </section>

      <section className="property__collapse">
        <Collapse title="Description">
          <p>{logement.description}</p>
        </Collapse>

        <Collapse title="Équipements">
          <ul>
            {logement.equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>
        </Collapse>
      </section>
    </div>
  );
}

export default Property;