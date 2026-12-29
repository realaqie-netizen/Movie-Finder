const API_KEY = "87c0745138078fa0fb504cacbc03ec2f";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  console.log("API KEY:", API_KEY);
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();

  console.log("REQUEST URL:", `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);

  return data.results;
};
