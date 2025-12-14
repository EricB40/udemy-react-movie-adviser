import { useEffect, useState } from "react";
import { MovieAPI } from "./api/movie";
import { BACKDROP_BASE_URL } from "./config";
import "./global.css";
import s from "./style.module.css";
import { MovieDetail } from "./components/MovieDetail/MovieDetail";
import { Logo } from "./components/Logo/Logo";
import logo from "./assets/images/logo.png";
import { MovieListItem } from "./components/MovieListItem/MovieListItem";

/* Pour utiliser une image dans notre dossier assets/image, il suffit de l'importer de cette manière, et ce 'logo' se comporte
comme une variable contenant le chemin d'accès */

/* on utilise un useEffect pour éviter de refaire un fetch sur le serveur à chaque render */
/* Il est interdit d'incorporer une fonction asynchrone directement dans le useEffect, c'est pourquoi on créee la fonction asynchrone
fetchTopRated et on l'appele dans la fonction anonyme du useEffect, () => {fetchRopRated();} */

export function App() {
  const [currentMovie, setCurrentMovie] = useState();
  const [recommendationList, setRecommendationList] = useState([]);
  const logoAlt = "the screen logo";

  async function fetchTopRated() {
    const topRated = await MovieAPI.fetchTopRated();
    if (topRated.length > 0) {
      setCurrentMovie(topRated[0]);
    }
  }

  async function fetchRecommendationList(movieId) {
    const recommendationList = await MovieAPI.fetchRecommandations(movieId);
    if (recommendationList.length > 0) {
      setRecommendationList(recommendationList.slice(0, 10));
    }
  }

  function setMovieFromRecommendations(movie) {
    alert(JSON.stringify(movie));
  }

  useEffect(() => {
    fetchTopRated();
  }, []);
  /* On crée aussi un useEffect qui va être à l'écoute de tout changement du currentMovie
  pour mettre à jour la liste de recommendations, c'est à dire qui appellera la fonction fetchRecommendationList: */
  useEffect(() => {
    if (currentMovie) {
      fetchRecommendationList(currentMovie.id);
    }
  }, [currentMovie]);

  console.log("----", recommendationList);
  //? `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55), url("${BACKDROP_BASE_URL}${currentMovie.backdrop_path}") no-repeat center / cover"))`
  return (
    <div
      className={s.main_container}
      style={{
        background: currentMovie
          ? `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url("${BACKDROP_BASE_URL}${currentMovie.backdrop_path}") no-repeat center / cover`
          : "black",
      }}
    >
      <div className={s.header}>
        <div className="row">
          <div className="col-4">
            <Logo
              image={logo}
              title="WhaToWatch"
              subtitle="Find a movie you may like!"
              alt={logoAlt}
            />
          </div>
          <div className="col-sm-12 col-md-4">
            <input style={{ width: "100%" }} type="text"></input>
          </div>
        </div>
      </div>
      <div className={s.movie_detail}>
        {currentMovie && <MovieDetail movie={currentMovie} />}
      </div>
      <div className={s.recommandations}>
        {currentMovie && (
          <MovieListItem
            movie={currentMovie}
            onClick={setMovieFromRecommendations}
          />
        )}
      </div>
    </div>
  );
}
