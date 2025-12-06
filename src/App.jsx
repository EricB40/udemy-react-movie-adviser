import { useEffect, useState } from "react";
import { MovieAPI } from "./api/movie";
import { BACKDROP_BASE_URL } from "./config";
import "./global.css";
import s from "./style.module.css";

export function App() {
  const [currentMovie, setCurrentMovie] = useState();

  async function fetchTopRated() {
    const topRated = await MovieAPI.fetchTopRated();
    if (topRated.length > 0) {
      setCurrentMovie(topRated[0]);
    }
  }

  useEffect(() => {
    fetchTopRated();
  }, []);
  console.log("----", currentMovie);
  //? `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55), url("${BACKDROP_BASE_URL}${currentMovie.backdrop_path}") no-repeat center / cover"))`
  return (
    <div
      className={s.main_container}
      style={{
        background: currentMovie
          ? `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url("https://image.tmdb.org/t/p/original/zfbjgQE1uSd9wiPTX4VzsLi0rGG.jpg") no-repeat center / cover`
          : "black",
      }}
    >
      <div className={s.header}>
        <div className="row">
          <div className="col-4">
            <div>Logo</div>
            <div>Subtitle</div>
          </div>
          <div className="col-sm-12 col-md-4">
            <input style={{ width: "100%" }} type="text"></input>
          </div>
        </div>
      </div>
      <div className={s.movie_detail}>Details</div>
      <div className={s.recommandations}>Recommandations</div>
    </div>
  );
}
