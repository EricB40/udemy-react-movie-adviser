import { MovieListItem } from "../MovieListItem/MovieListItem";
import s from "./style.module.css";

export function MovieList({ movieList, onClickItem }) {
  return (
    <>
      <div className={s.title}>Vous pourriez aimer:</div>
      <div className={s.list}>
        {movieList.map((movie) => {
          return (
            <span className={s.list_element} key={movie.id}>
              <MovieListItem movie={movie} onClick={onClickItem} />
            </span>
          );
        })}
      </div>
    </>
  );
}
