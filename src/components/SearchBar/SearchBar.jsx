import s from "./style.module.css";
import { HiDocumentSearch as Search } from "react-icons/hi";

export function SearchBar() {
  return (
    <>
      <Search size={27} className={s.icon} />
      <input type="text" placeholder="Search a Movie" className={s.input} />
    </>
  );
}
