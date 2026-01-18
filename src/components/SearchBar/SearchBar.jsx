import s from "./style.module.css";
import { HiDocumentSearch as Search } from "react-icons/hi";

export function SearchBar({ onSubmit }) {
  function submit(e) {
    if (e.key === "Enter" && e.target.value.trim() !== "") {
      onSubmit(e.target.value);
    }
  }

  return (
    <>
      <Search size={27} className={s.icon} />
      <input
        type="text"
        placeholder="Search a Movie"
        className={s.input}
        onKeyUp={submit}
      />
    </>
  );
}
