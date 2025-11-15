import axios from "axios";

const instance = axios.create({
  // baseURL: 'https://api.themoviedb.org/3/',
  baseURL: 'https://www.omdbapi.com/',
  // headers: {
  //   accept: "application/json",
  //   Authorization:
  //   "Bearer eyJhbGci0iJIUzI1NiJ9.eyJhdWQiOiIyMjM2NjdkMTIzOTg3MWZjNGIZZWVlZjhkMGQ2ZGVmOCIsInN1YiI6IjYxZmQyNWFjZWV1MTg2MDA5MTFkOTZjNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQuPjuX67gktlPrFCrY6ZuR7Xm5bZESAcyqvSu8swmOLI"
  //   Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyMjM2NjdkMTIzOTg3MWZjNGJlZWVmOGQwZDJkZWY4Iiwic3ViIjoiNjFmZDI1YWNlZTE4NjAwOTExZDk2YzQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.FuPjuX67gktlPrFCrY6ZuR7Xm5bZESAcyqvSu8swmOLI"

  // }
})

export default instance;