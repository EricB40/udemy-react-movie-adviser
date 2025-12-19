import { SMALL_IMG_COVER_BASE_URL } from "../../config";
import s from "./style.module.css";

/* below, onclick(movie) correspond à setCurrentMovie envoyé par App */
export function MovieListItem({ movie, onClick }) {
  return (
    <div className={s.container} onClick={() => onClick(movie)}>
      <img
        className={s.img}
        alt={movie.original_title}
        src={SMALL_IMG_COVER_BASE_URL + movie.backdrop_path}
      />
      <div className={s.title}>{movie.original_title}</div>
    </div>
  );
}
