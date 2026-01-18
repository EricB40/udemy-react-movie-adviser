import { useEffect, useState } from "react";
import { MovieAPI } from "./api/movie";
import { BACKDROP_BASE_URL } from "./config";
import "./global.css";
import s from "./style.module.css";
import { MovieDetail } from "./components/MovieDetail/MovieDetail";
import { Logo } from "./components/Logo/Logo";
import logo from "./assets/images/logo.png";
import { MovieList } from "./components/MovieList/MovieList";
import { SearchBar } from "./components/SearchBar/SearchBar";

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
    try {
      const topRated = await MovieAPI.fetchTopRated();
      if (topRated.length > 0) {
        setCurrentMovie(topRated[0]);
      }
    } catch (err) {
      alert("Erreur lors de la requête serveur");
    }
  }

  async function fetchRecommendationList(movieId) {
    try {
      const recommendationList = await MovieAPI.fetchRecommendations(movieId);
      if (recommendationList.length > 0) {
        setRecommendationList(recommendationList.slice(0, 10));
      }
    } catch (err) {
      alert("Erreur lors de la requête serveur");
    }
  }

  async function searchMovie(searchString) {
    try {
      const searchResponse = await MovieAPI.fetchByTitle(searchString);
      if (searchResponse.length > 0) {
        setCurrentMovie(searchResponse[0]);
      }
    } catch (err) {
      alert("Erreur lors de la requête serveur");
    }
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
              subtitle="Trouvez le film que vous aimez!"
              alt={logoAlt}
            />
          </div>
          <div className="col-md-12 col-lg-4">
            <SearchBar onSubmit={searchMovie} />
          </div>
        </div>
      </div>
      <div className={s.movie_detail}>
        {currentMovie && <MovieDetail movie={currentMovie} />}
      </div>
      <div className={s.recommendations}>
        {recommendationList && recommendationList.length > 0 && (
          <MovieList
            movieList={recommendationList}
            onClickItem={setCurrentMovie}
          />
        )}
      </div>
    </div>
  );
}
