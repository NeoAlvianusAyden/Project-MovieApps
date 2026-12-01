import { IonIcon } from "@ionic/react";
import { star } from "ionicons/icons";

import "./CardHome.css";

const CardHome = ({ movie, onDetailClick }) => {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={movie.poster} alt={movie.title} />
      </div>

      <div className="movie-card-info">
        <h3>{movie.title}</h3>

        <div className="movie-card-bottom">
          <span className="movie-rating">
            <IonIcon icon={star} />
            {movie.rating}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CardHome;
