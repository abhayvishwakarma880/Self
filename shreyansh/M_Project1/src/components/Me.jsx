import axios from "axios";

const instance = axios.create({
  method: "GET",
  baseURL: "https://imdb232.p.rapidapi.com/api/news/get-by-category",
  params: {
    limit: "25",
    category: "CELEBRITY",
  },
  headers: {
    "x-rapidapi-key": "e52dbeea43mshdc78e386a385905p136806jsnb95deb28c9f8",
    "x-rapidapi-host": "imdb232.p.rapidapi.com",
  },
});

export default instance;
