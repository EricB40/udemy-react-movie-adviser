import axios from "axios";
import { BASE_URL, API_KEY_PARAM } from "../config.js";

// stockage de l'URL de base(quand on selectionne un GET sur le site, on a le lien en haut):
// on voit https://api.themoviedb.org/3/movie/top_rated, on va donc prendre https://api.themoviedb.org/3/
// const BASE_URL = "https://api.themoviedb.org/3/"; << déplacé dans un nouveau fichier config.js
// dans toutes les requêtes, il faut qu'on utilise notre clé d'API au format ?api_keyxxxxxxxxxxxx
// const API_KEY_PARAM = "?api_key=e5bc24733faead5a0fb63205c87058be"; << déplacé dans le fichier config.js
// On créée un fichier config.js pour y placer ces constantes et on les importe

export class MovieAPI {
  /* Au lieu d'utiliser fetch() de JS qui nécessite d'utiliser 2 promesses, on utilise la librairie AXIOS, on va à la racine du projet
  avec GIT BASH et >npm i axios -  on vérifie son istallation en checkant  package.json, on a bien la ligne "axios": "^1.13.2", */
  // async car c'est une méthode qui prend du temps, qui nous permet d'utiliser 'await'
  // static pour éviter d'avoir à appeler un constructeur de l'objet
  static async fetchTopRated() {
    // Attention d'utiliser des backquotes [ ` ] dans la requête pour pouvoir utiliser des variables.
    // on utilise l'objet data de la réponse à la requête.
    // quand on teste l'objet JSON sur le site sur un lecteur json (ex: notepad++) on voit qu'on utilise le TABLEAU 'results'
    const response = await axios.get(
      `${BASE_URL}movie/top_rated${API_KEY_PARAM}&language=fr-FR`,
    );

    return response.data.results;
  }
  // même type de fetch pour créer une liste de  recommandations(en rapport avec le film sélectionné), le lien sur le site Movies/Recommandations
  static async fetchRecommendations(movieId) {
    const response = await axios.get(
      `${BASE_URL}movie/${movieId}/recommendations${API_KEY_PARAM}&language=fr-FR`,
    );
    return response.data.results;
  }
  static async fetchByTitle(searchString) {
    const response = await axios.get(
      `${BASE_URL}search/movie${API_KEY_PARAM}&query=${searchString}&language=fr-FR`,
    );
    return response.data.results;
  }
}
