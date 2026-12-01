import { useEffect, useState } from "react";
import axios from "axios";
import { IonContent, IonIcon, IonPage } from "@ionic/react";
import { searchOutline } from "ionicons/icons";

import TopBar from "../components/TopBar";
import BottomButtonBar from "../components/BottomButtonBar";
import CardHome from "../components/CardHome";

import "./Home.css";
import redemptionPoster from "../redemption.jpg";
import catchMePoster from "../CatchME.jpg";
import findingNemoPoster from "../FindingNemo.jpg";

const Home = () => {
  const [dataMovies, setDataMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    axios
      // Saat development lewat proxy Vite (/api), saat build langsung ke server API.
      .get(import.meta.env.DEV ? "/api/movies" : "https://apimovie.de.deplexo.com/movies")
      .then((response) => {
        setDataMovies(Array.isArray(response.data) ? response.data : []);
      })
      .catch((error) => {
        console.error("Gagal mengambil data film:", error);
        setErrorMessage("Gagal mengambil data film dari server.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const getPoster = (title) => {
    const posters = {
      "The Shawshank Redemption": redemptionPoster,
      "Catch Me If You Can": catchMePoster,
      "Finding Nemo": findingNemoPoster,
    };

    return posters[title] || findingNemoPoster;
  };

  const filteredMovies = dataMovies.filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="home-page">
          <h1>Welcome to MovieList</h1>

          <div className="home-search">
            <IonIcon icon={searchOutline} />
            <input type="text" placeholder="Cari film favorit..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>

          <h2>Recommended Movies</h2>

          {loading ? (
            <p>Memuat data film...</p>
          ) : errorMessage ? (
            <p>{errorMessage}</p>
          ) : filteredMovies.length > 0 ? (
            <div className="movie-list">
              {filteredMovies.map((movie) => (
                <CardHome
                  key={movie.id}
                  movie={{
                    ...movie,
                    poster: getPoster(movie.title),
                  }}
                />
              ))}
            </div>
          ) : (
            <div>
              <h3>Film tidak ditemukan</h3>
              <p>Coba masukkan judul film yang berbeda.</p>
            </div>
          )}
        </div>
      </IonContent>

      <BottomButtonBar active="dashboard" />
    </IonPage>
  );
};

export default Home;
