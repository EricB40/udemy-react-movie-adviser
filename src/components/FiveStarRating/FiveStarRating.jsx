import s from "./style.module.css";
import { IoIosStar, IoIosStarOutline, IoIosStarHalf } from "react-icons/io";

export function FiveStarRating({ rating }) {
  // on utilise des icones de la librairie react bootstrap icons:
  // dans un nouveau Terminal: > npm i react-bootstrap-icons@1.8.4
  // Déclarer un tableau d'étoiles (jsx) vides
  const starList = [];
  //Stocker dans une variable le nombre d'étoiles pleines
  console.log(rating);
  const IoIosStarCount = Math.floor(rating);
  console.log("Nombre etoiles pleines: ", IoIosStarCount);
  // Stocker si oui ou non il y a une demi-Etoile
  const hasIoIosStarHalf = rating - IoIosStarCount >= 0.5;
  // le nombre d'étoiles vides
  const IoIosStarOutlineCount = 5 - IoIosStarCount - (hasIoIosStarHalf ? 1 : 0);
  // pusher dans le tableau
  for (let i = 1; i <= IoIosStarCount; i++) {
    starList.push(<IoIosStar key={"star-fill" + i} />);
  }
  if (hasIoIosStarHalf) {
    starList.push(<IoIosStarHalf key={"star-half"} />);
  }
  for (let i = 1; i <= IoIosStarOutlineCount; i++) {
    starList.push(<IoIosStarOutline key={"star-empty" + i} />);
  }

  return <div>{starList}</div>;
}
