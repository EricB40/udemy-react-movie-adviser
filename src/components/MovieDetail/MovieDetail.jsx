import s from "./style.module.css";

export function MovieDetail({ movie }) {
  return (
    <div>
      <div className={s.title}>{movie.original_title}</div>
      <div className={s.rating}>{movie.vote_average / 2}</div>
      <div className={s.overview}>{movie.overview}</div>
    </div>
  );
}
