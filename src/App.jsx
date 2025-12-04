import { MovieAPI } from "./api/movie";
import "./global.css";
import s from "./style.module.css";

// pour tester notre fetch:
MovieAPI.fetchTopRated();

export function App() {
  return (
    <div className={s.main_container}>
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
